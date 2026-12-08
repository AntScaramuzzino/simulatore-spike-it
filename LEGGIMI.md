# Simulatore SPIKE in italiano

Versione italiana del [lego-spike-simulator](https://github.com/alexandrehardy/lego-spike-simulator)
di Alexandre Hardy. Software libero, licenza GNU GPL v2 (vedi `COPYING.md`). Non è un prodotto LEGO.

Modifiche rispetto all'originale (dicembre 2026):

- testi dei blocchi e dei menu a tendina in italiano, con i nomi dell'App SPIKE 3 dove noti (`src/lib/blockly/blocks.ts`);
- tavolozze, finestre, suggerimenti e messaggi dell'interfaccia in italiano (`src/components/`, `src/lib/blockly/`);
- messaggi propri di Blockly in italiano (`blockly/msg/it`).

I nomi interni dei blocchi (opcode) non sono cambiati: i file `.llsp3` restano compatibili.

Per ricostruire: `npm ci` e poi `npx vite build`; il risultato è nella cartella `dist`.

Altre modifiche:

- la velocità di movimento predefinita è 50 % come sull'hub vero (nell'originale era 0: senza il blocco «imposta velocità di movimento» il robot restava fermo) (`src/lib/spike/vm.ts`);
- riquadro «Modelli pronti» nella schermata iniziale, con i file della cartella `modelli/`.

Cartella `modelli/`: `Robot_Base_motrice_3.mpd` e `Scena_WRO_InHouse_Livello1.spk` sono i file di esempio dell'autore originale; i tre tappeti di allenamento (2360 × 1140 mm) e il programma di prova sono stati creati per questa versione.

Cartella `modelli/tappeti-fll/`: tappeti di gara FLL Challenge dal 2018-19 al 2026-27. Le immagini sono di FIRST e del Gruppo LEGO e **non** sono coperte dalla GPL: vedi `AVVISO.txt` nella cartella.

Vista libera e robot spostabile (`src/components/ScenePreview.svelte`, `SpikeSimulator.svelte`):

- la scena si vede anche prima di avviare il programma, quando sono caricati robot e tappeto;
- trascinando lo sfondo si gira la vista, la rotellina fa lo zoom, tasto destro o Maiusc + trascina sposta la vista, doppio clic la riporta all'inizio;
- trascinando il robot lo si sposta: da fermi cambia la posizione di partenza, durante l'esecuzione sposta il robot in corsa; i pulsanti in basso lo girano di 1° o 15°.

Cartella `modelli/campo-bioglow/`: campo BIOGLOW 2026-27 con i modelli delle missioni. Modelli e posizioni dal progetto FLL Sim di martijas (github.com/martijas/fll-sim), pezzi dalla LDraw Parts Library (CC BY 4.0). **Non** sono coperti dalla GPL: vedi `CREDITI.txt` nella cartella.

Interfaccia rivista (dicembre 2026):

- il simulatore è aperto all'avvio, con una schermata iniziale in tre passi e il pulsante «Prova subito»;
- «Modelli pronti» carica robot, tappeti e programma con un clic (`src/components/ReadyModels.svelte`), anche dal pulsante «Modelli» della barra;
- pulsanti della barra con la scritta sotto l'icona, «Avvia» verde e «Ferma» rosso;
- tappeto più luminoso, comandi della vista più grandi, aiuto richiudibile, fuoco da tastiera visibile, animazioni spente se il sistema lo chiede.
