<script lang="ts">
    // Modelli pronti: robot, tappeti e programmi caricati con un clic
    import { createEventDispatcher } from 'svelte';
    import { componentStore } from '$lib/ldraw/components';
    import { sceneStore } from '$lib/spike/scene';

    const dispatch = createEventDispatcher();

    type Target = 'load_robot' | 'load_scene_file' | 'load_project';
    interface Item {
        name: string;
        note?: string;
        file: string;
        target: Target;
    }

    const robot: Item = {
        name: 'Base motrice 3',
        note: 'Ruote su C e D, sensore di colore su B',
        file: 'modelli/Robot_Base_motrice_3.mpd',
        target: 'load_robot'
    };
    const training: Item[] = [
        { name: 'Griglia da 10 cm', note: 'Per misurare distanze e curve', file: 'modelli/Tappeto_griglia_10cm.spk', target: 'load_scene_file' },
        { name: 'Segui la linea nera', note: 'Linea da 25 mm con curve', file: 'modelli/Tappeto_segui_linea.spk', target: 'load_scene_file' },
        { name: 'Colori e distanze', note: 'Strisce colorate ogni 25 cm', file: 'modelli/Tappeto_colori_e_distanze.spk', target: 'load_scene_file' }
    ];
    const field: Item = {
        name: 'Campo BIOGLOW con le missioni',
        note: 'Scena pesante. I modelli sono fermi: il robot non li urta',
        file: 'modelli/campo-bioglow/Campo_FLL_2026-27_BIOGLOW_con_missioni.spk',
        target: 'load_scene_file'
    };
    const program: Item = {
        name: 'Programma di prova',
        note: 'Motori C+D, avanti 2 rotazioni. Sostituisce i blocchi presenti',
        file: 'modelli/Programma_di_prova.llsp3',
        target: 'load_project'
    };
    const seasons = [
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
    let season = seasons[0].file;

    let busy = '';
    let message = '';
    let failed = false;

    async function load(item: Item) {
        if (busy) {
            return;
        }
        busy = item.file;
        failed = false;
        message = `Carico «${item.name}»…`;
        try {
            const response = await fetch(item.file);
            if (!response.ok) {
                throw new Error(String(response.status));
            }
            const blob = await response.blob();
            const name = item.file.split('/').pop() ?? 'modello';
            const file = new File([blob], name);
            const input = document.getElementById(item.target) as HTMLInputElement | null;
            if (!input) {
                throw new Error('input');
            }
            const transfer = new DataTransfer();
            transfer.items.add(file);
            input.files = transfer.files;
            input.dispatchEvent(new Event('change', { bubbles: true }));
            message = `«${item.name}» caricato.`;
            dispatch('loaded', { target: item.target });
        } catch (e) {
            failed = true;
            message = `Non riesco a caricare «${item.name}». Controlla la connessione e riprova, oppure scarica il file e caricalo a mano.`;
        } finally {
            busy = '';
        }
    }

    // Robot e tappeto a quadretti in un colpo solo
    export async function quickStart() {
        await load(robot);
        await load(training[0]);
    }

    function loadSeason() {
        const entry = seasons.find((s) => s.file == season);
        if (entry) {
            load({
                name: `Tappeto ${entry.name}`,
                file: `modelli/tappeti-fll/Tappeto_FLL_${entry.file}.spk`,
                target: 'load_scene_file'
            });
        }
    }

    $: hasRobot = !!$componentStore.robotModel;
    $: hasMat = !!$sceneStore.map;
</script>

<div class="ready">
    <div class="status" aria-live="polite">
        <span class="chip" class:done={hasRobot}>{hasRobot ? 'Robot caricato' : 'Robot da caricare'}</span>
        <span class="chip" class:done={hasMat}>{hasMat ? 'Tappeto caricato' : 'Tappeto da caricare'}</span>
        {#if message}
            <span class="message" class:failed role={failed ? 'alert' : 'status'}>{message}</span>
        {/if}
    </div>

    <h3>1. Robot</h3>
    <div class="row">
        <div class="text">
            <div class="name">{robot.name}</div>
            <div class="note">{robot.note}</div>
        </div>
        <a class="download" href={robot.file} download aria-label="Scarica il file di {robot.name}">Scarica</a>
        <button class="load" disabled={!!busy} on:click={() => load(robot)}>
            {busy == robot.file ? 'Carico…' : 'Carica'}
        </button>
    </div>

    <h3>2. Tappeto di allenamento</h3>
    {#each training as item}
        <div class="row">
            <div class="text">
                <div class="name">{item.name}</div>
                <div class="note">{item.note}</div>
            </div>
            <a class="download" href={item.file} download aria-label="Scarica il file di {item.name}">Scarica</a>
            <button class="load" disabled={!!busy} on:click={() => load(item)}>
                {busy == item.file ? 'Carico…' : 'Carica'}
            </button>
        </div>
    {/each}

    <h3>Tappeti di gara FIRST LEGO League</h3>
    <div class="row">
        <div class="text">
            <label class="name" for="ready_season">Stagione</label>
            <select id="ready_season" bind:value={season}>
                {#each seasons as s}
                    <option value={s.file}>{s.name}</option>
                {/each}
            </select>
        </div>
        <a class="download" href="modelli/tappeti-fll/Tappeto_FLL_{season}.spk" download aria-label="Scarica il tappeto scelto">Scarica</a>
        <button class="load" disabled={!!busy} on:click={loadSeason}>Carica</button>
    </div>
    <div class="row">
        <div class="text">
            <div class="name">{field.name}</div>
            <div class="note">{field.note}</div>
        </div>
        <a class="download" href={field.file} download aria-label="Scarica il file di {field.name}">Scarica</a>
        <button class="load" disabled={!!busy} on:click={() => load(field)}>
            {busy == field.file ? 'Carico…' : 'Carica'}
        </button>
    </div>
    <p class="credits">
        Immagini dei tappeti © FIRST e Gruppo LEGO, per l'uso nelle attività FIRST LEGO League. Modelli
        delle missioni dal progetto
        <a href="https://github.com/martijas/fll-sim" target="_blank" rel="noopener">FLL Sim</a> di martijas;
        pezzi dalla LDraw Parts Library (CC BY 4.0).
        <a href="modelli/campo-bioglow/CREDITI.txt" target="_blank" rel="noopener">Crediti e limiti</a>
    </p>

    <h3>3. Programma</h3>
    <div class="row">
        <div class="text">
            <div class="name">{program.name}</div>
            <div class="note">{program.note}</div>
        </div>
        <a class="download" href={program.file} download aria-label="Scarica il file di {program.name}">Scarica</a>
        <button class="load secondary" disabled={!!busy} on:click={() => load(program)}>
            {busy == program.file ? 'Carico…' : 'Carica'}
        </button>
    </div>
</div>

<style>
    .ready {
        color: #0f172a;
        font-size: 15px;
        line-height: 1.5;
    }
    h3 {
        font-size: 13px;
        font-weight: 700;
        letter-spacing: 0.04em;
        text-transform: uppercase;
        color: #475569;
        margin: 16px 0 6px;
    }
    .status {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        align-items: center;
    }
    .chip {
        border: 1px solid #cbd5e1;
        background: #f1f5f9;
        color: #334155;
        border-radius: 999px;
        padding: 2px 12px;
        font-size: 13px;
        font-weight: 600;
    }
    .chip.done {
        border-color: #15803d;
        background: #dcfce7;
        color: #14532d;
    }
    .chip.done::before {
        content: '✓ ';
    }
    .message {
        font-size: 13px;
        color: #334155;
    }
    .message.failed {
        color: #b91c1c;
        font-weight: 600;
    }
    .row {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 8px 12px;
        border: 1px solid #e2e8f0;
        border-radius: 10px;
        background: #ffffff;
        margin-bottom: 6px;
    }
    .text {
        flex: 1;
        min-width: 0;
    }
    .name {
        font-weight: 600;
    }
    .note {
        font-size: 13px;
        color: #475569;
    }
    select {
        display: block;
        margin-top: 2px;
        min-height: 40px;
        width: 100%;
        max-width: 280px;
        border: 1px solid #94a3b8;
        border-radius: 8px;
        padding: 4px 8px;
        font-size: 15px;
        background: #ffffff;
        color: #0f172a;
    }
    .download {
        font-size: 13px;
        color: #1d4ed8;
        text-decoration: underline;
        padding: 10px 4px;
    }
    .load {
        min-width: 88px;
        min-height: 44px;
        border-radius: 10px;
        border: 1px solid #166534;
        background: #15803d;
        color: #ffffff;
        font-weight: 700;
        font-size: 15px;
        cursor: pointer;
        transition: background-color 150ms ease-out;
    }
    .load:hover:not(:disabled) {
        background: #166534;
    }
    .load.secondary {
        background: #ffffff;
        color: #14532d;
    }
    .load.secondary:hover:not(:disabled) {
        background: #dcfce7;
    }
    .load:disabled {
        opacity: 0.5;
        cursor: progress;
    }
    .credits {
        font-size: 12px;
        color: #475569;
        margin: 4px 2px 0;
    }
    .credits a {
        color: #1d4ed8;
        text-decoration: underline;
    }
</style>
