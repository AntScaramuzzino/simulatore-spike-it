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

    const fllMats = [
        { file: '2026-27_BIOGLOW', name: '2026-27 BIOGLOW' },
        { file: '2025-26_UNEARTHED', name: '2025-26 UNEARTHED' },
        { file: '2024-25_SUBMERGED', name: '2024-25 SUBMERGED' },
        { file: '2023-24_MASTERPIECE', name: '2023-24 MASTERPIECE' },
        { file: '2022-23_SUPERPOWERED', name: '2022-23 SUPERPOWERED' },
        { file: '2021-22_CARGO_CONNECT', name: '2021-22 CARGO CONNECT' },
        { file: '2020-21_REPLAY', name: '2020-21 REPLAY' },
        { file: '2019-20_CITY_SHAPER', name: '2019-20 CITY SHAPER' },
        { file: '2018-19_INTO_ORBIT', name: '2018-19 INTO ORBIT' }
    ];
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
        <div class="m-2 text-sm text-gray-600">
            Versione italiana del LEGO Spike Simulator di Alexandre Hardy, software libero con
            licenza GNU GPL v2 (<a
                href="https://github.com/alexandrehardy/lego-spike-simulator"
                target="_blank">codice sorgente originale</a
            >). Non è un prodotto LEGO.
        </div>
        <div class="m-2 p-3 rounded-lg border border-gray-300 bg-gray-50">
            <div class="font-bold">Modelli pronti</div>
            <div class="text-sm">
                Scarica i file, poi caricali: il robot con l'icona del robot, il tappeto con l'icona
                della scena («Carica» → «Carica scena completa»), il programma dal pannello del codice.
            </div>
            <ul class="list-disc ml-6 mt-1">
                <li><a class="underline" href="modelli/Robot_Base_motrice_3.mpd" download>Robot: Base motrice 3</a> (ruote su C e D, sensore di colore su B)</li>
                <li><a class="underline" href="modelli/Tappeto_griglia_10cm.spk" download>Tappeto: griglia da 10 cm</a></li>
                <li><a class="underline" href="modelli/Tappeto_segui_linea.spk" download>Tappeto: segui la linea nera</a></li>
                <li><a class="underline" href="modelli/Tappeto_colori_e_distanze.spk" download>Tappeto: colori e distanze</a></li>
                <li><a class="underline" href="modelli/Scena_WRO_InHouse_Livello1.spk" download>Scena di gara WRO (esempio dell'autore)</a></li>
                <li><a class="underline" href="modelli/Programma_di_prova.llsp3" download>Programma di prova</a> (motori C+D, avanti 2 rotazioni)</li>
            </ul>
            <div class="font-bold mt-2">Campo BIOGLOW 2026-27 con le missioni</div>
            <ul class="list-disc ml-6 mt-1">
                <li>
                    <a class="underline" href="modelli/campo-bioglow/Campo_FLL_2026-27_BIOGLOW_con_missioni.spk" download
                        >Tavolo, tappeto e modelli delle 15 missioni</a
                    > (scena pesante; i modelli sono fermi, il robot non li urta)
                </li>
            </ul>
            <div class="text-xs text-gray-600 mt-1">
                Modelli e posizioni dal progetto <a class="underline" href="https://github.com/martijas/fll-sim" target="_blank">FLL Sim</a>
                di martijas; pezzi dalla LDraw Parts Library (CC BY 4.0).
                <a class="underline" href="modelli/campo-bioglow/CREDITI.txt" target="_blank">Crediti e limiti</a>
            </div>
            <div class="font-bold mt-2">Tappeti di gara FIRST LEGO League</div>
            <ul class="list-disc ml-6 mt-1">
                {#each fllMats as mat}
                    <li><a class="underline" href="modelli/tappeti-fll/Tappeto_FLL_{mat.file}.spk" download>{mat.name}</a></li>
                {/each}
            </ul>
            <div class="text-xs text-gray-600 mt-1">
                Immagini dei tappeti © FIRST e Gruppo LEGO, per l'uso nelle attività FIRST LEGO League.
                Solo l'immagine del tavolo: i modelli delle missioni non sono oggetti 3D.
            </div>
        </div>
        <div class="m-2">
            Per costruire il modello del robot usa LeoCAD (<a href="https://www.leocad.org/" target="_blank">https://www.leocad.org/</a
            >) oppure BrickLink Studio (<a
                href="https://www.bricklink.com/v3/studio/download.page"
                target="_blank">https://www.bricklink.com/v3/studio/download.page</a
            >). Poi carica il robot qui.
        </div>
        <div class="m-2">
            <span
                >Carica il robot cliccando
                <img class="inline mx-2" alt="robot" width="32" height="32" src="icons/Robot.svg" />
                l'icona del robot. Poi prepara o carica la scena in cui farlo muovere cliccando
                <img class="inline mx-2" alt="scene" width="32" height="32" src="icons/Scene.svg" />
                l'icona della scena.</span
            >
        </div>
        <div class="m-2">
            Per vedere il modello può servire la libreria dei pezzi LDraw, il file complete.zip (<a
                href="https://library.ldraw.org/updates?latest"
                target="_blank">https://library.ldraw.org/updates?latest</a
            >). Se mancano dei pezzi, l'icona
            <img class="inline mx-2" alt="scene" width="32" height="32" src="icons/Library.svg" /> della libreria saltella: cliccala per caricarli.
        </div>
        <div class="m-2">
            Carica sempre il robot prima della libreria: dalla libreria vengono presi solo i pezzi che mancano.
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
                    <div class="absolute left-2 bottom-2 flex flex-row flex-wrap gap-1 items-center">
                        <button class="view-button" title="Gira il robot di 15° a sinistra" on:click={() => rotateRobot(15)}>⟲ 15°</button>
                        <button class="view-button" title="Gira il robot di 1° a sinistra" on:click={() => rotateRobot(1)}>⟲ 1°</button>
                        <button class="view-button" title="Gira il robot di 1° a destra" on:click={() => rotateRobot(-1)}>⟳ 1°</button>
                        <button class="view-button" title="Gira il robot di 15° a destra" on:click={() => rotateRobot(-15)}>⟳ 15°</button>
                        {#if runSimulation}
                            <button class="view-button" title="Riporta il robot alla posizione di partenza" on:click={robotToStart}>Robot alla partenza</button>
                        {/if}
                        <button class="view-button" title="Torna alla vista iniziale" on:click={() => scenePreview?.resetView()}>Vista iniziale</button>
                    </div>
                    <div class="absolute left-2 top-1 text-xs text-gray-300 pointer-events-none">
                        Trascina il robot per spostarlo{runSimulation ? '' : ' (posizione di partenza)'} ·
                        trascina lo sfondo per girare la vista<br />
                        rotellina: zoom · tasto destro o Maiusc + trascina: sposta la vista · doppio clic: vista iniziale
                    </div>
                {:else}
                    <div class="flex flex-col w-full h-full">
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
    .view-button {
        background: rgba(255, 255, 255, 0.92);
        color: #111827;
        border: 1px solid #9ca3af;
        border-radius: 6px;
        padding: 2px 8px;
        font-size: 13px;
        line-height: 20px;
    }
    .view-button:hover {
        background: #ffffff;
    }
</style>
