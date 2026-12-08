<script lang="ts">
    import * as Blockly from 'blockly/core';
    import {
        type Model,
        componentStore,
        findPartTransform,
        resolveFromZip,
        setRobotFromFile,
        setRobotFromContent,
        setStudioMode
    } from '$lib/ldraw/components';
    import { type CompiledModel, WebGLCompiler } from '$lib/ldraw/gl';
    import {
        VM,
        Hub,
        type Namespace,
        StringValue,
        ListValue,
        codeStore,
        type PortType,
        Port,
        Motor,
        LightSensor,
        UltraSoundSensor,
        ForceSensor,
        Wheel
    } from '$lib/spike/vm';
    import { genId } from '$lib/blockly/genid';
    import { copyScene, sceneStore } from '$lib/spike/scene';
    import ReadyModels from '$components/ReadyModels.svelte';
    import { createEventDispatcher } from 'svelte';
    const dispatchEvent = createEventDispatcher();
    import HubWidget from '$components/HubWidget.svelte';
    import RobotPreview from '$components/RobotPreview.svelte';
    import ScenePreview from '$components/ScenePreview.svelte';
    import ColourSensor from '$components/ColourSensor.svelte';
    import DistanceSensor from '$components/DistanceSensor.svelte';
    import ForceCheckSensor from '$components/ForceCheckSensor.svelte';
    import * as m4 from '$lib/ldraw/m4';
    import JSZip from 'jszip';

    export let runSimulation: boolean = false;
    export let workspace: Blockly.WorkspaceSvg | undefined;
    export let connectorOpen = false;
    export let sceneOpen = false;
    export let wheelsOpen = false;
    export let hub = new Hub();
    export let camera: 'top' | 'left' | 'right' | 'front' | 'back' | 'adaptive' = 'adaptive';
    export let robotFocus = false;
    export let tilt = true;

    let compiler = new WebGLCompiler();

    interface SensorView {
        id: number | 'none';
        port: PortType;
        type: string;
    }

    let numberOfLoads = 0;
    let vm: VM | undefined;
    let hubImage = '0000000000000000000000000';
    let hubCentreButtonColour = '#ffffff';
    let compiledRobot: CompiledModel | undefined = $componentStore.robotModel
        ? compiler.compileModel($componentStore.robotModel, { rescale: false })
        : undefined;
    let sensors: SensorView[] = [];
    let lastFrame: number = 0;
    let scene = copyScene($sceneStore);
    let id = genId();
    let scenePreview: ScenePreview | undefined;

    // Copia la scena salvata tenendo i modelli già preparati per il disegno
    function refreshScene(store: typeof $sceneStore) {
        const old = scene;
        const fresh = copyScene(store);
        if (old && old.robot.compiled && !fresh.robot.compiled && old.robot.bricks === fresh.robot.bricks) {
            fresh.robot.compiled = old.robot.compiled;
        }
        for (let i = 0; i < fresh.objects.length; i++) {
            const before = old?.objects[i];
            if (before && before.compiled && !fresh.objects[i].compiled && before.bricks === fresh.objects[i].bricks) {
                fresh.objects[i].compiled = before.compiled;
            }
        }
        scene = fresh;
    }

    function syncIdleScene(running: boolean, store: typeof $sceneStore) {
        if (!running) {
            refreshScene(store);
        }
    }

    function normaliseAngle(angle: number) {
        return ((angle % 360.0) + 360.0) % 360.0;
    }

    // Il robot è stato lasciato in un punto nuovo: da fermi diventa la posizione di partenza
    function robotDropped(event: CustomEvent<{ x: number; z: number; rotation: number }>) {
        if (runSimulation) {
            return;
        }
        const detail = event.detail;
        sceneStore.update((old) => ({
            ...old,
            robot: {
                ...old.robot,
                position: { x: detail.x, y: old.robot.position ? old.robot.position.y : 0.0, z: detail.z },
                rotation: normaliseAngle(detail.rotation)
            }
        }));
    }

    function rotateRobot(degrees: number) {
        if (runSimulation) {
            scene.robot.rotation = normaliseAngle((scene.robot.rotation ?? 0.0) + degrees);
        } else {
            sceneStore.update((old) => ({
                ...old,
                robot: { ...old.robot, rotation: normaliseAngle((old.robot.rotation ?? 0.0) + degrees) }
            }));
        }
    }

    function robotToStart() {
        const start = $sceneStore.robot;
        if (start.position && scene.robot.position) {
            scene.robot.position.x = start.position.x;
            scene.robot.position.z = start.position.z;
        }
        scene.robot.rotation = start.rotation ?? 0.0;
    }

    const partNames: Record<string, string> = {
        '54696': 'motor',
        '54696p01': 'motor',
        '68488': 'motor',
        '54675': 'motor',
        '37308': 'light',
        '37316': 'distance',
        '37312': 'force',
        '39367p01': 'wheel', // Diameter 56mm
        '49295p01': 'wheel' // Diameter 88mm
    };
    const partRadius: Record<string, number> = {
        '39367p01': 28,
        '49295p01': 44
    };

    function connectPorts(hub: Hub, robot: Model) {
        for (const subpart of robot.subparts) {
            if (subpart.model) {
                if (subpart.port) {
                    // Ignore the hub for the moment, we only have one
                    const part = subpart.modelNumber.replace('.dat', '');
                    const type = partNames[part];
                    const port = subpart.port.port as PortType;
                    if (type === 'motor') {
                        hub.ports[port] = new Port('motor');
                        hub.ports[port].motor = new Motor(subpart.id);
                    } else if (type === 'light') {
                        hub.ports[port] = new Port('light');
                        hub.ports[port].light = new LightSensor(subpart.id);
                    } else if (type === 'distance') {
                        hub.ports[port] = new Port('distance');
                        hub.ports[port].ultra = new UltraSoundSensor(subpart.id);
                    } else if (type === 'force') {
                        hub.ports[port] = new Port('force');
                        hub.ports[port].force = new ForceSensor(subpart.id);
                    }
                }
                connectPorts(hub, subpart.model);
            }
        }
    }

    function connectWheels(hub: Hub, robot: Model) {
        for (const subpart of robot.subparts) {
            if (subpart.model) {
                if (subpart.port) {
                    // Ignore the hub for the moment, we only have one
                    const part = subpart.modelNumber.replace('.dat', '');
                    const type = partNames[part];
                    const port = subpart.port.port as PortType;
                    if (type === 'wheel') {
                        const radius = partRadius[part] ?? 1;
                        const gearing = subpart.gear_ratio ?? 1;
                        hub.wheels.push(
                            new Wheel(subpart.id, radius, gearing, port, m4.identity())
                        );
                    }
                }
                connectWheels(hub, subpart.model);
            }
        }
    }

    function loadWheelTransforms(hub: Hub, robot: Model) {
        for (const wheel of hub.wheels) {
            const result = findPartTransform(robot, wheel.id);
            if (result) {
                let matrix = m4.identity();
                if (compiledRobot) {
                    matrix = m4.translate(matrix, 0.0, compiledRobot.bbox.min.y, 0.0);
                    matrix = m4.translate(
                        matrix,
                        compiledRobot.recenter.x,
                        compiledRobot.recenter.y,
                        compiledRobot.recenter.z
                    );
                }
                matrix = m4.axisRotate(matrix, [1.0, 0.0, 0.0], Math.PI);
                matrix = m4.scale(matrix, 0.4, 0.4, 0.4);
                matrix = m4.multiply(matrix, result.forward);
                wheel.locationTransform = matrix;
                wheel.applyTransform();
            } else {
                console.log('Error');
            }
        }
    }

    async function loadRobot() {
        const element = document.getElementById('load_robot');
        if (element) {
            const fileElement = element as HTMLInputElement;
            if (fileElement.files) {
                if (fileElement.files.length > 0) {
                    const first = fileElement.files[0];
                    numberOfLoads++;
                    if (first.name.toLowerCase().endsWith('.io')) {
                        const zip = new JSZip();
                        const zipFile = await zip.loadAsync(first);
                        const file = zipFile.file('model2.ldr');
                        if (file) {
                            const content = await file.async('string');
                            try {
                                setStudioMode(true);
                                const robot = setRobotFromContent(content);
                                compiledRobot = compiler.compileModel(robot, { rescale: false });
                                hub.reload();
                                hub = hub;
                            } finally {
                                setStudioMode(false);
                            }
                        }
                    } else {
                        const robot = await setRobotFromFile(first);
                        compiledRobot = compiler.compileModel(robot, { rescale: false });
                        hub.reload();
                        connectPorts(hub, robot);
                        connectWheels(hub, robot);
                        loadWheelTransforms(hub, robot);
                        hub = hub;
                    }
                }
            }
        }
    }

    function loadLibrary() {
        const element = document.getElementById('load_library');
        if (element) {
            const fileElement = element as HTMLInputElement;
            if (fileElement.files) {
                if (fileElement.files.length > 0) {
                    const first = fileElement.files[0];
                    numberOfLoads++;
                    resolveFromZip(first);
                }
            }
        }
    }

    function handleHubEvent(event: string, value: string) {
        if (event == 'screen') {
            hubImage = value;
        }
        if (event == 'hubButtonColour') {
            hubCentreButtonColour = value;
        }
    }

    function stepVM(timestamp: number) {
        if (!vm) {
            return;
        }
        if (vm.id != vm.hub.id) {
            return;
        }
        const frameTime = timestamp - lastFrame;
        if (vm.state == 'running') {
            if (lastFrame > 0) {
                let seconds = frameTime / 1000.0;
                if (seconds > 2.0) {
                    // Browser must have paused us
                    // don't do more than 2 seconds
                    seconds = 2.0;
                }
                vm.step(seconds, scene);
            } else {
                vm.step(0.0, scene);
            }
            requestAnimationFrame(stepVM);
        }
        lastFrame = timestamp;
    }

    function startOrPauseSimulation(start: boolean) {
        if (start) {
            if (vm) {
                vm.stop();
                hubImage = '0000000000000000000000000';
                hubCentreButtonColour = '#ffffff';
            }
            const selected = Blockly.common.getSelected();
            if (selected) {
                selected.unselect();
            }
            hub.setEventHandler(handleHubEvent);
            hub.reset();
            let sensorList: SensorView[] = [];
            if (hub.ports.A.type != 'none') {
                sensorList.push({ id: hub.ports.A.id(), port: 'A', type: hub.ports.A.type });
            }
            if (hub.ports.B.type != 'none') {
                sensorList.push({ id: hub.ports.B.id(), port: 'B', type: hub.ports.B.type });
            }
            if (hub.ports.C.type != 'none') {
                sensorList.push({ id: hub.ports.C.id(), port: 'C', type: hub.ports.C.type });
            }
            if (hub.ports.D.type != 'none') {
                sensorList.push({ id: hub.ports.D.id(), port: 'D', type: hub.ports.D.type });
            }
            if (hub.ports.E.type != 'none') {
                sensorList.push({ id: hub.ports.E.id(), port: 'E', type: hub.ports.E.type });
            }
            if (hub.ports.F.type != 'none') {
                sensorList.push({ id: hub.ports.F.id(), port: 'F', type: hub.ports.F.type });
            }
            sensors = sensorList;
            const globals: Namespace = {};
            if (workspace) {
                let variables = workspace.getVariablesOfType('Number');
                for (let i = 0; i < variables.length; i++) {
                    globals[variables[i].name] = new StringValue('0');
                }
                variables = workspace.getVariablesOfType('String');
                for (let i = 0; i < variables.length; i++) {
                    globals[variables[i].name] = new StringValue('0');
                }
                variables = workspace.getVariablesOfType('list');
                for (let i = 0; i < variables.length; i++) {
                    globals[variables[i].name] = new ListValue([]);
                }
            }
            hub = hub;
            refreshScene($sceneStore);
            vm = new VM(id, hub, globals, $codeStore.events, $codeStore.procedures, workspace);
            vm.start();
            lastFrame = 0;
            requestAnimationFrame(stepVM);
        } else {
            if (vm) {
                vm.stop();
                hubImage = '0000000000000000000000000';
                hubCentreButtonColour = '#ffffff';
            }
        }
    }

    function hubLeftPress() {
        if (vm) {
            vm.hub.leftPressed = true;
        }
    }

    function hubRightPress() {
        if (vm) {
            vm.hub.rightPressed = true;
        }
    }

    function hubLeftRelease() {
        if (vm) {
            vm.hub.leftPressed = false;
        }
    }

    function hubRightRelease() {
        if (vm) {
            vm.hub.rightPressed = false;
        }
    }

    $: startOrPauseSimulation(runSimulation);
    $: syncIdleScene(runSimulation, $sceneStore);
    $: showScene = runSimulation || (!!$sceneStore.map && !!compiledRobot);

    let readyModels: ReadyModels | undefined;
    let showHelp = true;
    try {
        showHelp = localStorage.getItem('spike-it-aiuto') !== 'no';
    } catch (e) {
        showHelp = true;
    }
    function toggleHelp() {
        showHelp = !showHelp;
        try {
            localStorage.setItem('spike-it-aiuto', showHelp ? 'si' : 'no');
        } catch (e) {
            // la preferenza non viene ricordata, niente di grave
        }
    }
</script>

<div class="flex flex-col h-full p-2 overflow-y-scroll relative">
    {#key numberOfLoads}
        <input
            type="file"
            id="load_robot"
            class="hidden"
            accept=".ldr,.mpd,.io"
            on:change={loadRobot}
        />
        <input type="file" id="load_library" class="hidden" accept=".zip" on:change={loadLibrary} />
    {/key}
    {#if !compiledRobot && !runSimulation}
        <div class="start">
            <h2>Simulatore SPIKE</h2>
            <p class="lead">
                Scrivi il programma con i blocchi, scegli un robot e un tappeto, poi premi <b>Avvia</b>.
            </p>
            <div class="hero">
                <button class="quick" on:click={() => readyModels?.quickStart()}>Prova subito</button>
                <span>Carica il robot «Base motrice 3» e il tappeto a quadretti.</span>
            </div>
            <ReadyModels bind:this={readyModels} />
            <details>
                <summary>Usare un robot costruito da te</summary>
                <p>
                    Costruisci il modello con
                    <a href="https://www.leocad.org/" target="_blank" rel="noopener">LeoCAD</a> oppure
                    <a href="https://www.bricklink.com/v3/studio/download.page" target="_blank" rel="noopener">BrickLink Studio</a>,
                    poi caricalo con il pulsante <b>Robot</b> (file .ldr, .mpd o .io). Con <b>Porte</b> e
                    <b>Ruote</b> dici al simulatore a quali porte sono collegati motori, sensori e ruote.
                </p>
                <p>
                    Se mancano dei pezzi, il pulsante <b>Pezzi</b> si mette in evidenza: cliccalo e carica
                    la libreria LDraw, il file complete.zip che trovi su
                    <a href="https://library.ldraw.org/updates?latest" target="_blank" rel="noopener">library.ldraw.org</a>.
                    Carica sempre prima il robot e poi la libreria.
                </p>
            </details>
            <p class="about">
                Versione italiana del LEGO Spike Simulator di Alexandre Hardy, software libero con licenza
                GNU GPL v2 (<a href="https://github.com/alexandrehardy/lego-spike-simulator" target="_blank" rel="noopener">sorgente originale</a>,
                <a href="https://github.com/AntScaramuzzino/simulatore-spike-it" target="_blank" rel="noopener">sorgente di questa versione</a>).
                Non è un prodotto LEGO.
            </p>
        </div>
    {/if}

    <div class="w-full h-full relative overflow-hidden" hidden={!compiledRobot && !runSimulation}>
        <div class="flex flex-row w-full h-full">
            <div class="flex flex-col">
                <div class="mx-3 my-0 h-min">
                    <HubWidget
                        image={hubImage}
                        centreButtonColour={hubCentreButtonColour}
                        on:leftPress={hubLeftPress}
                        on:rightPress={hubRightPress}
                        on:leftRelease={hubLeftRelease}
                        on:rightRelease={hubRightRelease}
                    />
                </div>
                {#if runSimulation}
                    {#each sensors as sensor}
                        {#if sensor.type == 'light'}
                            <span class="text-sm mt-2">
                                Porta {sensor.port}: sensore di colore
                            </span>
                            <ColourSensor
                                id={`sensor_view_${sensor.port}`}
                                {scene}
                                class="h-14 w-14"
                                map={$sceneStore.map}
                                lightSensorId={sensor.id}
                                {hub}
                                port={sensor.port}
                            />
                        {:else if sensor.type == 'force'}
                            <span class="text-sm mt-2">
                                Porta {sensor.port}: sensore di forza
                            </span>
                            <ForceCheckSensor
                                id={`sensor_view_${sensor.port}`}
                                {scene}
                                class="h-14 w-14"
                                map={$sceneStore.map}
                                forceSensorId={sensor.id}
                                {hub}
                                port={sensor.port}
                            />
                        {:else if sensor.type == 'distance'}
                            <span class="text-sm mt-2">
                                Porta {sensor.port}: sensore di distanza
                            </span>
                            <DistanceSensor
                                id={`sensor_view_${sensor.port}`}
                                {scene}
                                class="h-14 w-14"
                                map={$sceneStore.map}
                                distanceSensorId={sensor.id}
                                {hub}
                                port={sensor.port}
                            />
                        {/if}
                    {/each}
                {/if}
            </div>
            <div class="overflow-hidden w-full h-full relative">
                {#if showScene}
                    <ScenePreview
                        bind:this={scenePreview}
                        id="scene_preview"
                        {scene}
                        class="h-full w-full"
                        rotate={false}
                        {camera}
                        {robotFocus}
                        {tilt}
                        select="#all"
                        dimMap={true}
                        interactive={true}
                        enabled={!connectorOpen && !sceneOpen && !wheelsOpen}
                        on:robotdrop={robotDropped}
                    />
                    <div class="absolute left-2 bottom-2 flex flex-row flex-wrap gap-2 items-center">
                        <div class="group" role="group" aria-label="Gira il robot">
                            <button class="view-button" title="Gira il robot di 15° a sinistra" aria-label="Gira il robot di 15 gradi a sinistra" on:click={() => rotateRobot(15)}>
                                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7" /><path d="M3 4v5h5" /></svg>
                                15°
                            </button>
                            <button class="view-button" title="Gira il robot di 1° a sinistra" aria-label="Gira il robot di 1 grado a sinistra" on:click={() => rotateRobot(1)}>
                                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7" /><path d="M3 4v5h5" /></svg>
                                1°
                            </button>
                            <button class="view-button" title="Gira il robot di 1° a destra" aria-label="Gira il robot di 1 grado a destra" on:click={() => rotateRobot(-1)}>
                                1°
                                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a9 9 0 1 1-3-6.7" /><path d="M21 4v5h-5" /></svg>
                            </button>
                            <button class="view-button" title="Gira il robot di 15° a destra" aria-label="Gira il robot di 15 gradi a destra" on:click={() => rotateRobot(-15)}>
                                15°
                                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a9 9 0 1 1-3-6.7" /><path d="M21 4v5h-5" /></svg>
                            </button>
                        </div>
                        {#if runSimulation}
                            <button class="view-button" title="Riporta il robot alla posizione di partenza" on:click={robotToStart}>Robot alla partenza</button>
                        {/if}
                        <button class="view-button" title="Torna alla vista iniziale" on:click={() => scenePreview?.resetView()}>Vista iniziale</button>
                        <button class="view-button" aria-expanded={showHelp} on:click={toggleHelp}>{showHelp ? 'Nascondi aiuto' : 'Aiuto'}</button>
                    </div>
                    {#if showHelp}
                        <div class="help-box">
                            <b>Robot</b>: trascinalo per spostarlo{runSimulation ? '' : ' (diventa la posizione di partenza)'}.<br />
                            <b>Vista</b>: trascina lo sfondo per girarla, rotellina per lo zoom, tasto destro o
                            Maiusc + trascina per spostarla, doppio clic per tornare all'inizio.
                        </div>
                    {/if}
                {:else}
                    <div class="flex flex-col w-full h-full">
                        {#if compiledRobot && !$sceneStore.map}
                            <div class="next-step" role="status">
                                <span>Robot caricato. Ora scegli un tappeto.</span>
                                <button class="quick small" on:click={() => dispatchEvent('openmodels')}>Scegli il tappeto</button>
                            </div>
                        {/if}
                        {#if compiledRobot}
                            <div class="absolute right-0 top-0 text-white px-2 mx-2 my-1">
                                {Math.ceil(compiledRobot.bbox.max.x - compiledRobot.bbox.min.x)}mm x
                                {Math.ceil(compiledRobot.bbox.max.z - compiledRobot.bbox.min.z)}mm x
                                {Math.ceil(compiledRobot.bbox.max.y - compiledRobot.bbox.min.y)}mm
                            </div>
                        {/if}
                        <RobotPreview
                            id="robot_preview"
                            class="w-full h-full"
                            robotModel={$componentStore.robotModel}
                            {compiledRobot}
                            enabled={!connectorOpen && !sceneOpen && !wheelsOpen}
                        />
                    </div>
                {/if}
            </div>
        </div>
    </div>
</div>

<style>
    .start {
        max-width: 760px;
        margin: 0 auto;
        padding: 8px 12px 32px;
        color: #0f172a;
    }
    .start h2 {
        font-size: 24px;
        font-weight: 700;
        margin: 4px 0 2px;
    }
    .lead {
        font-size: 16px;
        line-height: 1.5;
        color: #334155;
        margin: 0 0 12px;
    }
    .hero {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 12px;
        padding: 12px;
        border-radius: 12px;
        background: #f0fdf4;
        border: 1px solid #86efac;
        margin-bottom: 12px;
        font-size: 15px;
        color: #14532d;
    }
    .quick {
        min-height: 48px;
        padding: 0 22px;
        border-radius: 12px;
        border: 1px solid #166534;
        background: #15803d;
        color: #ffffff;
        font-size: 17px;
        font-weight: 700;
        cursor: pointer;
        transition: background-color 150ms ease-out;
    }
    .quick:hover {
        background: #166534;
    }
    .quick.small {
        min-height: 40px;
        font-size: 15px;
        padding: 0 14px;
    }
    .start details {
        margin-top: 16px;
        border: 1px solid #e2e8f0;
        border-radius: 10px;
        padding: 8px 12px;
        font-size: 15px;
        line-height: 1.5;
    }
    .start summary {
        cursor: pointer;
        font-weight: 600;
        min-height: 32px;
    }
    .start details p {
        margin: 8px 0 0;
        color: #334155;
    }
    .start a {
        color: #1d4ed8;
        text-decoration: underline;
    }
    .about {
        margin-top: 16px;
        font-size: 12px;
        color: #475569;
    }
    .next-step {
        position: absolute;
        left: 50%;
        bottom: 16px;
        transform: translateX(-50%);
        z-index: 5;
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 8px 8px 8px 16px;
        border-radius: 14px;
        background: #ffffff;
        border: 1px solid #86efac;
        box-shadow: 0 4px 16px rgba(15, 23, 42, 0.25);
        font-size: 15px;
        font-weight: 600;
        color: #14532d;
        white-space: nowrap;
    }
    .group {
        display: inline-flex;
        gap: 2px;
    }
    .help-box {
        position: absolute;
        left: 8px;
        top: 8px;
        max-width: 420px;
        padding: 8px 12px;
        border-radius: 10px;
        background: rgba(15, 23, 42, 0.82);
        color: #f8fafc;
        font-size: 13px;
        line-height: 1.5;
        pointer-events: none;
    }
    .view-button {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        min-height: 40px;
        background: rgba(255, 255, 255, 0.95);
        color: #0f172a;
        border: 1px solid #94a3b8;
        border-radius: 8px;
        padding: 0 10px;
        font-size: 14px;
        font-weight: 600;
        cursor: pointer;
        transition: background-color 150ms ease-out;
    }
    .view-button:hover {
        background: #e2e8f0;
    }
</style>
