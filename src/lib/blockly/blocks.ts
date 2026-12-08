export const blocks = [
    {
        type: 'bargraphmonitor_custom-color',
        message0: '%1',
        args0: [
            { type: 'bargraphmonitor_custom-color', name: 'field_bargraphmonitor_custom-color' }
        ],
        output: 'String'
    },
    {
        type: 'displaymonitor_custom-image',
        message0: '%1',
        args0: [{ type: 'displaymonitor_custom-image', name: 'field_displaymonitor_custom-image' }],
        output: 'String'
    },
    {
        type: 'event_broadcast_menu',
        message0: '%1',
        args0: [
            {
                type: 'field_variable_getter',
                name: 'BROADCAST_OPTION',
                create: true,
                variable: 'messaggio1',
                variableTypes: ['broadcast'],
                defaultType: 'broadcast'
            }
        ],
        output: 'broadcast'
    },
    {
        type: 'flipperevents_color-selector',
        message0: '%1',
        args0: [
            {
                type: 'field_grid_dropdown',
                columns: 3,
                contentSize: 'max-content',
                name: 'field_flipperevents_color-selector',
                options: [
                    [{ src: 'colours/Circle0.svg', width: 25, height: 25, alt: 'Colour0' }, '1'],
                    [{ src: 'colours/Circle2.svg', width: 25, height: 25, alt: 'Colour3' }, '3'],
                    [{ src: 'colours/Circle3.svg', width: 25, height: 25, alt: 'Colour4' }, '4'],
                    [{ src: 'colours/Circle5.svg', width: 25, height: 25, alt: 'Colour6' }, '6'],
                    [{ src: 'colours/Circle6.svg', width: 25, height: 25, alt: 'Colour7' }, '7'],
                    [{ src: 'colours/Circle8.svg', width: 25, height: 25, alt: 'Colour9' }, '9'],
                    [{ src: 'colours/Circle9.svg', width: 25, height: 25, alt: 'Colour10' }, '10'],
                    [{ src: 'colours/Circle10.svg', width: 25, height: 25, alt: 'Colour0' }, '0'],
                    [
                        {
                            src: 'colours/CircleNone.svg',
                            width: 25,
                            height: 25,
                            alt: 'Colour None'
                        },
                        '-1'
                    ]
                ]
            }
        ],
        output: 'String'
    },
    {
        type: 'flipperevents_color-sensor-selector',
        message0: '%1',
        args0: [
            {
                type: 'field_grid_dropdown',
                name: 'field_flipperevents_color-sensor-selector',
                columns: 2,
                maxItems: 1,
                minItems: 1,
                options: [
                    ['A', 'A'],
                    ['B', 'B'],
                    ['C', 'C'],
                    ['D', 'D'],
                    ['E', 'E'],
                    ['F', 'F']
                ]
            }
        ],
        output: 'String'
    },
    {
        type: 'flipperevents_custom-tilted',
        message0: '%1',
        args0: [
            {
                type: 'field_dropdown',
                name: 'field_flipperevents_custom-tilted',
                options: [
                    ['in avanti', '1'],
                    ['all\'indietro', '2'],
                    ['a sinistra', '3'],
                    ['a destra', '4']
                ]
            }
        ],
        output: 'String'
    },
    {
        type: 'flipperevents_distance-sensor-selector',
        message0: '%1',
        args0: [
            {
                type: 'field_grid_dropdown',
                name: 'field_flipperevents_distance-sensor-selector',
                columns: 2,
                maxItems: 1,
                minItems: 1,
                options: [
                    ['A', 'A'],
                    ['B', 'B'],
                    ['C', 'C'],
                    ['D', 'D'],
                    ['E', 'E'],
                    ['F', 'F']
                ]
            }
        ],
        output: 'String'
    },
    {
        type: 'flipperevents_force-sensor-selector',
        message0: '%1',
        args0: [
            {
                type: 'field_grid_dropdown',
                name: 'field_flipperevents_force-sensor-selector',
                columns: 2,
                maxItems: 1,
                minItems: 1,
                options: [
                    ['A', 'A'],
                    ['B', 'B'],
                    ['C', 'C'],
                    ['D', 'D'],
                    ['E', 'E'],
                    ['F', 'F']
                ]
            }
        ],
        output: 'String'
    },
    {
        type: 'flipperlight_color-matrix-selector',
        message0: '%1',
        args0: [
            {
                type: 'flipperlight_color-matrix-selector',
                name: 'field_flipperlight_color-matrix-selector'
            }
        ],
        output: 'String'
    },
    {
        type: 'flipperlight_color-selector-vertical',
        message0: '%1',
        args0: [
            {
                type: 'field_dropdown',
                name: 'field_flipperlight_color-selector-vertical',
                options: [
                    [
                        { src: 'colours/CenterLight0.svg', width: 25, height: 10, alt: 'Colour0' },
                        '1'
                    ],
                    [
                        { src: 'colours/CenterLight1.svg', width: 25, height: 10, alt: 'Colour1' },
                        '2'
                    ],
                    [
                        { src: 'colours/CenterLight2.svg', width: 25, height: 10, alt: 'Colour2' },
                        '3'
                    ],
                    [
                        { src: 'colours/CenterLight3.svg', width: 25, height: 10, alt: 'Colour3' },
                        '4'
                    ],
                    [
                        { src: 'colours/CenterLight4.svg', width: 25, height: 10, alt: 'Colour4' },
                        '5'
                    ],
                    [
                        { src: 'colours/CenterLight5.svg', width: 25, height: 10, alt: 'Colour5' },
                        '6'
                    ],
                    [
                        { src: 'colours/CenterLight6.svg', width: 25, height: 10, alt: 'Colour6' },
                        '7'
                    ],
                    [
                        { src: 'colours/CenterLight7.svg', width: 25, height: 10, alt: 'Colour7' },
                        '8'
                    ],
                    [
                        { src: 'colours/CenterLight8.svg', width: 25, height: 10, alt: 'Colour8' },
                        '9'
                    ],
                    [
                        { src: 'colours/CenterLight9.svg', width: 25, height: 10, alt: 'Colour9' },
                        '10'
                    ],
                    [
                        {
                            src: 'colours/CenterLight10.svg',
                            width: 25,
                            height: 10,
                            alt: 'Colour10'
                        },
                        '0'
                    ]
                ]
            }
        ],
        output: 'String'
    },
    {
        type: 'flipperlight_custom-icon-direction',
        message0: '%1',
        args0: [
            {
                type: 'field_grid_dropdown',
                name: 'field_flipperlight_custom-icon-direction',
                columns: 2,
                contentSize: 'max-content',
                options: [
                    [
                        {
                            src: 'icons/FieldAcw.svg',
                            width: '25',
                            height: '25',
                            alt: 'anticlockwise'
                        },
                        'counterclockwise'
                    ],
                    [
                        { src: 'icons/FieldCw.svg', width: '25', height: '25', alt: 'clockwise' },
                        'clockwise'
                    ]
                ]
            }
        ],
        output: 'String'
    },
    {
        type: 'flipperlight_distance-sensor-selector',
        message0: '%1',
        args0: [
            {
                type: 'field_grid_dropdown',
                name: 'field_flipperlight_distance-sensor-selector',
                columns: 2,
                maxItems: 1,
                minItems: 1,
                options: [
                    ['A', 'A'],
                    ['B', 'B'],
                    ['C', 'C'],
                    ['D', 'D'],
                    ['E', 'E'],
                    ['F', 'F']
                ]
            }
        ],
        output: 'String'
    },
    {
        type: 'flipperlight_led-selector',
        message0: '%1',
        args0: [
            {
                type: 'field_ultra_sound',
                name: 'field_flipperlight_led-selector'
            }
        ],
        output: 'String'
    },
    {
        type: 'flipperlight_matrix-3x3-color-image',
        message0: '%1',
        args0: [
            {
                type: 'flipperlight_matrix-3x3-color-image',
                name: 'field_flipperlight_matrix-3x3-color-image'
            }
        ],
        output: 'String'
    },
    {
        type: 'flipperlight_matrix-5x5-brightness-image',
        message0: '%1',
        args0: [
            {
                type: 'field_bitmap',
                name: 'field_flipperlight_matrix-5x5-brightness-image',
                width: 5,
                height: 5,
                value: '9909999099000009000909990',
                buttons: {
                    randomize: false,
                    clear: true
                },
                fieldHeight: 30
            }
        ],
        output: 'String'
    },
    {
        type: 'flipperlight_matrix-pixel-index',
        message0: '%1',
        args0: [
            {
                type: 'field_dropdown',
                name: 'field_flipperlight_matrix-pixel-index',
                options: [
                    ['1', '1'],
                    ['2', '2'],
                    ['3', '3'],
                    ['4', '4'],
                    ['5', '5']
                ]
            }
        ],
        output: 'String'
    },
    {
        type: 'flipperlight_menu_orientation',
        message0: '%1',
        args0: [
            {
                type: 'field_dropdown',
                name: 'orientation',
                options: [
                    ['verticale', '1'],
                    ['sinistra', '2'],
                    ['destra', '3'],
                    ['capovolto', '4']
                ]
            }
        ],
        output: 'String'
    },
    {
        type: 'flippermoremotor_menu_acceleration',
        message0: '%1',
        args0: [
            {
                type: 'field_dropdown',
                name: 'acceleration',
                options: [
                    ['lenta', '1000 1000'],
                    ['media', '3000 3000'],
                    ['veloce', '10000 10000']
                ]
            }
        ],
        output: 'String'
    },
    {
        type: 'flippermoremotor_multiple-port-selector',
        message0: '%1',
        args0: [
            {
                type: 'field_grid_dropdown',
                name: 'field_flippermoremotor_multiple-port-selector',
                columns: 2,
                maxItems: 6,
                minItems: 1,
                separator: '',
                options: [
                    ['A', 'A'],
                    ['B', 'B'],
                    ['C', 'C'],
                    ['D', 'D'],
                    ['E', 'E'],
                    ['F', 'F']
                ]
            }
        ],
        output: 'String'
    },
    {
        type: 'flippermoremotor_single-motor-selector',
        message0: '%1',
        args0: [
            {
                type: 'field_grid_dropdown',
                name: 'field_flippermoremotor_single-motor-selector',
                columns: 2,
                maxItems: 1,
                minItems: 1,
                options: [
                    ['A', 'A'],
                    ['B', 'B'],
                    ['C', 'C'],
                    ['D', 'D'],
                    ['E', 'E'],
                    ['F', 'F']
                ]
            }
        ],
        output: 'String'
    },
    {
        type: 'flippermoremove_menu_acceleration',
        message0: '%1',
        args0: [
            {
                type: 'field_dropdown',
                name: 'acceleration',
                options: [
                    ['lenta', '1000 1000'],
                    ['media', '3000 3000'],
                    ['veloce', '10000 10000']
                ]
            }
        ],
        output: 'String'
    },
    {
        type: 'flippermoresensors_color-sensor-selector',
        message0: '%1',
        args0: [
            {
                type: 'field_grid_dropdown',
                name: 'field_flippermoresensors_color-sensor-selector',
                columns: 2,
                maxItems: 1,
                minItems: 1,
                options: [
                    ['A', 'A'],
                    ['B', 'B'],
                    ['C', 'C'],
                    ['D', 'D'],
                    ['E', 'E'],
                    ['F', 'F']
                ]
            }
        ],
        output: 'String'
    },
    {
        type: 'flippermotor_custom-angle',
        message0: '%1',
        args0: [
            {
                type: 'field_angle',
                name: 'field_flippermotor_custom-angle',
                value: '0',
                mode: 'compass',
                precision: 1
            }
        ],
        output: 'Number'
    },
    {
        type: 'flippermotor_custom-icon-direction',
        message0: '%1',
        args0: [
            {
                type: 'field_grid_dropdown',
                name: 'field_flippermotor_custom-icon-direction',
                columns: 2,
                contentSize: 'max-content',
                options: [
                    [
                        {
                            src: 'icons/FieldAcw.svg',
                            width: '25',
                            height: '25',
                            alt: 'anticlockwise'
                        },
                        'counterclockwise'
                    ],
                    [
                        { src: 'icons/FieldCw.svg', width: '25', height: '25', alt: 'clockwise' },
                        'clockwise'
                    ]
                ]
            }
        ],
        output: 'String'
    },
    {
        type: 'flippermotor_multiple-port-selector',
        message0: '%1',
        args0: [
            {
                type: 'field_grid_dropdown',
                name: 'field_flippermotor_multiple-port-selector',
                columns: 2,
                maxItems: 6,
                minItems: 1,
                separator: '',
                options: [
                    ['A', 'A'],
                    ['B', 'B'],
                    ['C', 'C'],
                    ['D', 'D'],
                    ['E', 'E'],
                    ['F', 'F']
                ]
            }
        ],
        output: 'String'
    },
    {
        type: 'flippermotor_single-motor-selector',
        message0: '%1',
        args0: [
            {
                type: 'field_grid_dropdown',
                name: 'field_flippermotor_single-motor-selector',
                columns: 2,
                maxItems: 1,
                minItems: 1,
                options: [
                    ['A', 'A'],
                    ['B', 'B'],
                    ['C', 'C'],
                    ['D', 'D'],
                    ['E', 'E'],
                    ['F', 'F']
                ]
            }
        ],
        output: 'String'
    },
    {
        type: 'flippermove_custom-icon-direction',
        message0: '%1',
        args0: [
            {
                type: 'field_grid_dropdown',
                name: 'field_flippermove_custom-icon-direction',
                columns: 2,
                contentSize: 'max-content',
                options: [
                    [
                        { src: 'icons/FieldFw.svg', width: '25', height: '25', alt: 'forward' },
                        'forward'
                    ],
                    [
                        { src: 'icons/FieldBw.svg', width: '25', height: '25', alt: 'backward' },
                        'back'
                    ]
                ]
            }
        ],
        output: 'String'
    },
    {
        type: 'flippermove_custom-set-move-distance-number',
        message0: '%1',
        args0: [
            { type: 'field_number', name: 'field_flippermove_custom-set-move-distance-number' }
        ],
        output: 'String'
    },
    {
        type: 'flippermove_movement-port-selector',
        message0: '%1',
        args0: [
            {
                type: 'field_grid_dropdown',
                name: 'field_flippermove_movement-port-selector',
                columns: 2,
                maxItems: 2,
                minItems: 2,
                sorted: false,
                separator: '',
                options: [
                    ['A', 'A'],
                    ['B', 'B'],
                    ['C', 'C'],
                    ['D', 'D'],
                    ['E', 'E'],
                    ['F', 'F']
                ]
            }
        ],
        output: 'String'
    },
    {
        type: 'flippermove_rotation-wheel',
        message0: '%1',
        args0: [
            {
                type: 'field_angle',
                name: 'field_flippermove_rotation-wheel',
                value: '0',
                mode: 'steering',
                precision: 1
            }
        ],
        output: 'Number'
    },
    {
        type: 'flippermusic_menu_DRUM',
        message0: '%1',
        args0: [{ type: 'flippermusic_menu_DRUM', name: 'field_flippermusic_menu_DRUM' }],
        output: 'String'
    },
    {
        type: 'flippermusic_menu_INSTRUMENT',
        message0: '%1',
        args0: [
            { type: 'flippermusic_menu_INSTRUMENT', name: 'field_flippermusic_menu_INSTRUMENT' }
        ],
        output: 'String'
    },
    {
        type: 'flippersensors_color-selector',
        message0: '%1',
        args0: [
            {
                type: 'field_grid_dropdown',
                columns: 3,
                contentSize: 'max-content',
                name: 'field_flippersensors_color-selector',
                options: [
                    [{ src: 'colours/Circle0.svg', width: 25, height: 25, alt: 'Colour0' }, '1'],
                    [{ src: 'colours/Circle2.svg', width: 25, height: 25, alt: 'Colour3' }, '3'],
                    [{ src: 'colours/Circle3.svg', width: 25, height: 25, alt: 'Colour4' }, '4'],
                    [{ src: 'colours/Circle5.svg', width: 25, height: 25, alt: 'Colour6' }, '6'],
                    [{ src: 'colours/Circle6.svg', width: 25, height: 25, alt: 'Colour7' }, '7'],
                    [{ src: 'colours/Circle8.svg', width: 25, height: 25, alt: 'Colour9' }, '9'],
                    [{ src: 'colours/Circle9.svg', width: 25, height: 25, alt: 'Colour10' }, '10'],
                    [{ src: 'colours/Circle10.svg', width: 25, height: 25, alt: 'Colour0' }, '0'],
                    [
                        {
                            src: 'colours/CircleNone.svg',
                            width: 25,
                            height: 25,
                            alt: 'Colour None'
                        },
                        '-1'
                    ]
                ]
            }
        ],
        output: 'String'
    },
    {
        type: 'flippersensors_color-sensor-selector',
        message0: '%1',
        args0: [
            {
                type: 'field_grid_dropdown',
                name: 'field_flippersensors_color-sensor-selector',
                columns: 2,
                maxItems: 1,
                minItems: 1,
                options: [
                    ['A', 'A'],
                    ['B', 'B'],
                    ['C', 'C'],
                    ['D', 'D'],
                    ['E', 'E'],
                    ['F', 'F']
                ]
            }
        ],
        output: 'String'
    },
    {
        type: 'flippersensors_custom-tilted',
        message0: '%1',
        args0: [
            {
                type: 'field_dropdown',
                name: 'field_flippersensors_custom-tilted',
                options: [
                    ['in avanti', '1'],
                    ['all\'indietro', '2'],
                    ['a sinistra', '3'],
                    ['a destra', '4']
                ]
            }
        ],
        output: 'String'
    },
    {
        type: 'flippersensors_distance-sensor-selector',
        message0: '%1',
        args0: [
            {
                type: 'field_grid_dropdown',
                name: 'field_flippersensors_distance-sensor-selector',
                columns: 2,
                maxItems: 1,
                minItems: 1,
                options: [
                    ['A', 'A'],
                    ['B', 'B'],
                    ['C', 'C'],
                    ['D', 'D'],
                    ['E', 'E'],
                    ['F', 'F']
                ]
            }
        ],
        output: 'String'
    },
    {
        type: 'flippersensors_force-sensor-selector',
        message0: '%1',
        args0: [
            {
                type: 'field_grid_dropdown',
                name: 'field_flippersensors_force-sensor-selector',
                columns: 2,
                maxItems: 1,
                minItems: 1,
                options: [
                    ['A', 'A'],
                    ['B', 'B'],
                    ['C', 'C'],
                    ['D', 'D'],
                    ['E', 'E'],
                    ['F', 'F']
                ]
            }
        ],
        output: 'String'
    },
    {
        type: 'flippersound_custom-piano',
        message0: '%1',
        args0: [
            {
                type: 'field_number',
                name: 'field_flippersound_custom-piano',
                precision: 1,
                min: 48,
                max: 108
            }
        ],
        output: 'Number'
    },
    {
        type: 'flippersound_sound-selector',
        message0: '%1',
        args0: [
            {
                type: 'field_sound',
                name: 'field_flippersound_sound-selector'
            }
        ],
        output: 'String'
    },
    {
        type: 'linegraphmonitor_custom-color',
        message0: '%1',
        args0: [
            { type: 'linegraphmonitor_custom-color', name: 'field_linegraphmonitor_custom-color' }
        ],
        output: 'String'
    },
    {
        type: 'math_integer',
        message0: '%1',
        args0: [
            {
                type: 'field_number',
                name: 'NUM',
                precision: 1
            }
        ],
        output: 'Number'
    },
    {
        type: 'math_positive_number',
        message0: '%1',
        args0: [
            {
                type: 'field_number',
                name: 'NUM',
                min: 1
            }
        ],
        output: 'Number'
    },
    {
        type: 'math_whole_number',
        message0: '%1',
        args0: [
            {
                type: 'field_number',
                name: 'NUM',
                min: 0,
                precision: 1
            }
        ],
        output: 'Number'
    },
    {
        type: 'note',
        message0: '%1',
        args0: [{ type: 'note', name: 'field_note' }],
        output: 'String'
    },
    {
        type: 'weather_menu_forecastTo',
        message0: '%1',
        args0: [{ type: 'weather_menu_forecastTo', name: 'field_weather_menu_forecastTo' }],
        output: 'String'
    },
    {
        type: 'control_forever',
        id: 'control_forever',
        message0: 'per sempre',
        message1: '%1',
        message2: '%1',
        lastDummyAlign2: 'RIGHT',
        args1: [
            {
                type: 'input_statement',
                name: 'SUBSTACK'
            }
        ],
        args2: [
            {
                type: 'field_image',
                src: 'icons/repeat.svg',
                width: 24,
                height: 24,
                alt: '*',
                flip_rtl: true
            }
        ],
        colour: '#ffb515',
        previousStatement: null,
        nextStatement: null,
        extensions: ['shadow_input']
    },
    {
        type: 'control_if',
        message0: 'se %1 allora',
        message1: '%1',
        args0: [
            {
                type: 'input_value',
                name: 'CONDITION',
                check: 'Boolean'
            }
        ],
        args1: [
            {
                type: 'input_statement',
                name: 'SUBSTACK'
            }
        ],
        previousStatement: null,
        nextStatement: null,
        colour: '#ffb515',
        extensions: ['shadow_input']
    },
    {
        type: 'control_if_else',
        message0: 'se %1 allora',
        message1: '%1',
        message2: 'altrimenti',
        message3: '%1',
        args0: [
            {
                type: 'input_value',
                name: 'CONDITION',
                check: 'Boolean'
            }
        ],
        args1: [
            {
                type: 'input_statement',
                name: 'SUBSTACK'
            }
        ],
        args3: [
            {
                type: 'input_statement',
                name: 'SUBSTACK2'
            }
        ],
        previousStatement: null,
        nextStatement: null,
        colour: '#ffb515',
        extensions: ['shadow_input']
    },
    {
        type: 'control_repeat',
        id: 'control_repeat',
        message0: 'ripeti %1',
        message1: '%1',
        message2: '%1',
        lastDummyAlign2: 'RIGHT',
        args0: [
            {
                type: 'input_value',
                name: 'TIMES',
                check: ['String', 'Number'],
                shadow: {
                    type: 'math_whole_number',
                    fields: {
                        NUM: '10'
                    }
                }
            }
        ],
        args1: [
            {
                type: 'input_statement',
                name: 'SUBSTACK'
            }
        ],
        args2: [
            {
                type: 'field_image',
                src: 'icons/repeat.svg',
                width: 24,
                height: 24,
                alt: '*',
                flip_rtl: true
            }
        ],
        previousStatement: null,
        nextStatement: null,
        colour: '#ffb515',
        extensions: ['shadow_input']
    },
    {
        type: 'control_repeat_until',
        message0: 'ripeti fino a quando %1',
        message1: '%1',
        message2: '%1',
        lastDummyAlign2: 'RIGHT',
        args0: [
            {
                type: 'input_value',
                name: 'CONDITION',
                check: 'Boolean'
            }
        ],
        args1: [
            {
                type: 'input_statement',
                name: 'SUBSTACK'
            }
        ],
        args2: [
            {
                type: 'field_image',
                src: 'icons/repeat.svg',
                width: 24,
                height: 24,
                alt: '*',
                flip_rtl: true
            }
        ],
        previousStatement: null,
        nextStatement: null,
        colour: '#ffb515',
        extensions: ['shadow_input']
    },
    {
        type: 'control_wait',
        id: 'control_wait',
        message0: 'attendi %1 secondi',
        args0: [
            {
                type: 'input_value',
                name: 'DURATION',
                check: ['String', 'Number'],
                shadow: {
                    type: 'math_positive_number',
                    fields: {
                        NUM: '1'
                    }
                }
            }
        ],
        previousStatement: null,
        nextStatement: null,
        colour: '#ffb515',
        extensions: ['shadow_input']
    },
    {
        type: 'control_wait_until',
        message0: 'attendi fino a quando %1',
        args0: [
            {
                type: 'input_value',
                name: 'CONDITION',
                check: 'Boolean'
            }
        ],
        previousStatement: null,
        nextStatement: null,
        colour: '#ffb515',
        extensions: ['shadow_input']
    },
    {
        type: 'data_addtolist',
        message0: 'aggiungi %1 a %2',
        args0: [
            {
                type: 'input_value',
                name: 'ITEM',
                shadow: {
                    type: 'text',
                    fields: {
                        TEXT: 'thing'
                    }
                }
            },
            {
                type: 'field_variable_getter',
                name: 'LIST',
                variableTypes: ['list'],
                defaultType: 'list'
            }
        ],
        inputsInline: true,
        previousStatement: null,
        nextStatement: null,
        colour: '#ff9835',
        extensions: ['shadow_input']
    },
    {
        type: 'data_changevariableby',
        message0: 'cambia %1 di %2',
        args0: [
            {
                type: 'field_variable_getter',
                name: 'VARIABLE',
                variableTypes: ['Number', 'String'],
                defaultType: 'Number'
            },
            {
                type: 'input_value',
                name: 'VALUE',
                check: ['String', 'Number'],
                shadow: {
                    type: 'math_number',
                    fields: {
                        NUM: '1'
                    }
                }
            }
        ],
        inputsInline: true,
        previousStatement: null,
        nextStatement: null,
        colour: '#ff9835',
        extensions: ['shadow_input']
    },
    {
        type: 'data_deletealloflist',
        message0: 'cancella tutto da %1',
        args0: [
            {
                type: 'field_variable_getter',
                name: 'LIST',
                variableTypes: ['list'],
                defaultType: 'list'
            }
        ],
        inputsInline: true,
        previousStatement: null,
        nextStatement: null,
        colour: '#ff9835',
        extensions: ['shadow_input']
    },
    {
        type: 'data_deleteoflist',
        message0: 'cancella %1 da %2',
        args0: [
            {
                type: 'input_value',
                name: 'INDEX',
                check: ['String', 'Number'],
                shadow: {
                    type: 'math_integer',
                    fields: {
                        field_math_integer: '1'
                    }
                }
            },
            {
                type: 'field_variable_getter',
                name: 'LIST',
                variableTypes: ['list'],
                defaultType: 'list'
            }
        ],
        inputsInline: true,
        previousStatement: null,
        nextStatement: null,
        colour: '#ff9835',
        extensions: ['shadow_input']
    },
    {
        type: 'data_insertatlist',
        message0: 'inserisci %1 alla posizione %2 di %3',
        args0: [
            {
                type: 'input_value',
                name: 'ITEM',
                shadow: {
                    type: 'text',
                    fields: {
                        TEXT: 'thing'
                    }
                }
            },
            {
                type: 'input_value',
                name: 'INDEX',
                check: ['String', 'Number'],
                shadow: {
                    type: 'math_integer',
                    fields: {
                        NUM: '1'
                    }
                }
            },
            {
                type: 'field_variable_getter',
                name: 'LIST',
                variableTypes: ['list'],
                defaultType: 'list'
            }
        ],
        inputsInline: true,
        previousStatement: null,
        nextStatement: null,
        colour: '#ff9835',
        extensions: ['shadow_input']
    },
    {
        type: 'data_itemnumoflist',
        message0: 'posizione di %1 in %2',
        args0: [
            {
                type: 'input_value',
                name: 'ITEM',
                shadow: {
                    type: 'text',
                    fields: {
                        TEXT: 'thing'
                    }
                }
            },
            {
                type: 'field_variable_getter',
                name: 'LIST',
                variableTypes: ['list'],
                defaultType: 'list'
            }
        ],
        inputsInline: true,
        output: 'Number',
        outputShape: 2,
        colour: '#ff9835',
        extensions: ['shadow_input']
    },
    {
        type: 'data_itemoflist',
        message0: 'elemento %1 di %2',
        args0: [
            {
                type: 'input_value',
                name: 'INDEX',
                check: ['String', 'Number'],
                shadow: {
                    type: 'math_integer',
                    fields: {
                        NUM: '1'
                    }
                }
            },
            {
                type: 'field_variable_getter',
                name: 'LIST',
                variableTypes: ['list'],
                defaultType: 'list'
            }
        ],
        inputsInline: true,
        output: null,
        outputShape: 2,
        colour: '#ff9835',
        extensions: ['shadow_input']
    },
    {
        type: 'data_lengthoflist',
        message0: 'lunghezza di %1',
        args0: [
            {
                type: 'field_variable_getter',
                name: 'LIST',
                variableTypes: ['list'],
                defaultType: 'list'
            }
        ],
        inputsInline: true,
        output: 'Number',
        colour: '#ff9835',
        extensions: ['shadow_input']
    },
    {
        type: 'data_listcontainsitem',
        message0: '%1 contiene %2?',
        args0: [
            {
                type: 'field_variable_getter',
                name: 'LIST',
                variableTypes: ['list'],
                defaultType: 'list'
            },
            {
                type: 'input_value',
                name: 'ITEM',
                shadow: {
                    type: 'text',
                    fields: {
                        TEXT: 'thing'
                    }
                }
            }
        ],
        inputsInline: true,
        output: 'Boolean',
        colour: '#ff9835',
        extensions: ['shadow_input']
    },
    {
        type: 'data_listcontents',
        message0: '%1',
        args0: [
            {
                type: 'field_variable_getter',
                text: '',
                name: 'LIST',
                variableTypes: ['list'],
                defaultType: 'list',
                fixed: true
            }
        ],
        inputsInline: true,
        checkboxInFlyout: true,
        output: 'list',
        colour: '#ff9835',
        extensions: ['shadow_input']
    },
    {
        type: 'data_replaceitemoflist',
        message0: 'sostituisci elemento %1 di %2 con %3',
        args0: [
            {
                type: 'input_value',
                name: 'INDEX',
                check: ['String', 'Number'],
                shadow: {
                    type: 'math_integer',
                    fields: {
                        NUM: '1'
                    }
                }
            },
            {
                type: 'field_variable_getter',
                name: 'LIST',
                variableTypes: ['list'],
                defaultType: 'list'
            },
            {
                type: 'input_value',
                name: 'ITEM',
                shadow: {
                    type: 'text',
                    fields: {
                        TEXT: 'thing'
                    }
                }
            }
        ],
        inputsInline: true,
        previousStatement: null,
        nextStatement: null,
        colour: '#ff9835',
        extensions: ['shadow_input']
    },
    {
        type: 'data_setvariableto',
        message0: 'imposta %1 su %2',
        args0: [
            {
                type: 'field_variable_getter',
                name: 'VARIABLE',
                variableTypes: ['Number', 'String'],
                defaultType: 'Number'
            },
            {
                type: 'input_value',
                name: 'VALUE',
                shadow: {
                    type: 'text',
                    fields: {
                        TEXT: '0'
                    }
                }
            }
        ],
        inputsInline: true,
        previousStatement: null,
        nextStatement: null,
        colour: '#ff9835',
        extensions: ['shadow_input']
    },
    {
        type: 'data_variable',
        message0: '%1',
        lastDummyAlign0: 'CENTRE',
        args0: [
            {
                type: 'field_variable_getter',
                text: '',
                name: 'VARIABLE',
                variableTypes: ['Number', 'String'],
                defaultType: 'Number',
                fixed: true
            }
        ],
        inputsInline: true,
        checkboxInFlyout: true,
        output: 'Number',
        colour: '#ff9835',
        extensions: ['shadow_input']
    },
    {
        type: 'event_broadcast',
        id: 'event_broadcast',
        message0: 'trasmetti %1',
        args0: [
            {
                type: 'input_value',
                name: 'BROADCAST_INPUT',
                check: ['broadcast'],
                shadow: {
                    type: 'event_broadcast_menu',
                    fields: {
                        BROADCAST_OPTION: 'message1'
                    }
                }
            }
        ],
        inputsInline: true,
        previousStatement: null,
        nextStatement: null,
        colour: '#f5c402',
        extensions: ['shadow_input']
    },
    {
        type: 'event_broadcastandwait',
        message0: 'trasmetti %1 e attendi',
        args0: [
            {
                type: 'input_value',
                name: 'BROADCAST_INPUT',
                check: 'broadcast',
                shadow: {
                    type: 'event_broadcast_menu',
                    fields: {
                        BROADCAST_OPTION: 'message1'
                    }
                }
            }
        ],
        inputsInline: true,
        previousStatement: null,
        nextStatement: null,
        colour: '#f5c402',
        extensions: ['shadow_input']
    },
    {
        type: 'event_whenbroadcastreceived',
        id: 'event_whenbroadcastreceived',
        message0: 'alla ricezione di %1',
        args0: [
            {
                type: 'field_variable_getter',
                name: 'BROADCAST_OPTION',
                variable: 'messaggio1',
                variableTypes: ['broadcast'],
                defaultType: 'broadcast'
            }
        ],
        inputsInline: true,
        colour: '#f5c402',
        nextStatement: null,
        extensions: ['shadow_input']
    },
    {
        type: 'flippercontrol_stop',
        message0: 'arresta %1',
        args0: [
            {
                type: 'field_dropdown',
                name: 'STOP_OPTION',
                options: [
                    ['tutti', 'all'],
                    ['ed esci dal programma', 'program'],
                    ['questo stack', 'this']
                ]
            }
        ],
        inputsInline: true,
        colour: '#ffb515',
        tooltip: 'flippercontrol_stop',
        previousStatement: null,
        extensions: ['shadow_input']
    },
    {
        type: 'flippercontrol_stopOtherStacks',
        message0: 'arresta altri stack',
        args0: [],
        colour: '#ffb515',
        tooltip: 'flippercontrol_stopOtherStacks',
        previousStatement: null,
        nextStatement: null,
        extensions: ['shadow_input']
    },
    {
        type: 'flipperevents_whenButton',
        message0: '%3 quando il pulsante %1 %2',
        args0: [
            {
                type: 'field_dropdown',
                name: 'BUTTON',
                options: [
                    ['sinistra', 'left'],
                    ['destra', 'right']
                ]
            },
            {
                type: 'field_dropdown',
                name: 'EVENT',
                options: [
                    ['premuto', 'pressed'],
                    ['rilasciato', 'released']
                ]
            },
            {
                type: 'field_image',
                src: 'icons/EventsHub.svg',
                width: 24,
                height: 24
            }
        ],
        inputsInline: true,
        colour: '#f5c402',
        tooltip: 'flipperevents_whenButton',
        nextStatement: null,
        extensions: ['shadow_input']
    },
    {
        type: 'flipperevents_whenColor',
        message0: '%3 %1 quando il colore è %2',
        args0: [
            {
                type: 'input_value',
                check: 'String',
                name: 'PORT',
                shadow: {
                    type: 'flipperevents_color-sensor-selector',
                    fields: { 'field_flipperevents_color-sensor-selector': 'A' }
                }
            },
            {
                type: 'input_value',
                check: 'String',
                name: 'OPTION',
                shadow: {
                    type: 'flipperevents_color-selector',
                    fields: {
                        'field_flipperevents_color-selector': '9'
                    }
                }
            },
            {
                type: 'field_image',
                src: 'icons/EventsLight.svg',
                width: 24,
                height: 24
            }
        ],
        inputsInline: true,
        colour: '#f5c402',
        tooltip: 'flipperevents_whenColor',
        nextStatement: null,
        extensions: ['shadow_input']
    },
    {
        type: 'flipperevents_whenCondition',
        message0: 'quando %1',
        args0: [
            {
                type: 'input_value',
                name: 'CONDITION',
                check: 'Boolean'
            }
        ],
        inputsInline: true,
        colour: '#f5c402',
        tooltip: 'flipperevents_whenCondition',
        nextStatement: null,
        extensions: ['shadow_input']
    },
    {
        type: 'flipperevents_whenDistance',
        message0: '%5 %1 quando %2  %3  %4',
        args0: [
            {
                type: 'input_value',
                check: 'String',
                name: 'PORT',
                shadow: {
                    type: 'flipperevents_distance-sensor-selector',
                    fields: { 'field_flipperevents_distance-sensor-selector': 'A' }
                }
            },
            {
                type: 'field_dropdown',
                name: 'COMPARATOR',
                options: [
                    ['distanza minore di', '<'],
                    ['esattamente a', '='],
                    ['distanza maggiore di', '>']
                ]
            },
            {
                type: 'input_value',
                name: 'VALUE',
                value: 36,
                check: ['String', 'Number']
            },
            {
                type: 'field_dropdown',
                name: 'UNIT',
                options: [
                    ['%', '%'],
                    ['cm', 'cm'],
                    ['pollici', 'inches']
                ]
            },
            {
                type: 'field_image',
                src: 'icons/EventsUltra.svg',
                width: 24,
                height: 24
            }
        ],
        inputsInline: true,
        colour: '#f5c402',
        tooltip: 'flipperevents_whenDistance',
        nextStatement: null,
        extensions: ['shadow_input']
    },
    {
        type: 'flipperevents_whenGesture',
        message0: '%2 quando %1',
        args0: [
            {
                type: 'field_dropdown',
                name: 'EVENT',
                options: [
                    ['scosso', 'shake'],
                    ['toccato', 'tapped'],
                    ['in caduta', 'freefall']
                ]
            },
            {
                type: 'field_image',
                src: 'icons/EventsPressure.svg',
                width: 24,
                height: 24
            }
        ],
        inputsInline: true,
        colour: '#f5c402',
        tooltip: 'flipperevents_whenGesture',
        nextStatement: null,
        extensions: ['shadow_input']
    },
    {
        type: 'flipperevents_whenOrientation',
        message0: '%2 quando %1 è su',
        args0: [
            {
                type: 'field_dropdown',
                name: 'VALUE',
                options: [
                    ['parte anteriore', 'front'],
                    ['parte posteriore', 'back'],
                    ['parte superiore', 'top'],
                    ['parte inferiore', 'bottom'],
                    ['lato sinistro', 'left side'],
                    ['lato destro', 'right side']
                ]
            },
            {
                type: 'field_image',
                src: 'icons/EventsHub.svg',
                width: 24,
                height: 24
            }
        ],
        inputsInline: true,
        colour: '#f5c402',
        tooltip: 'flipperevents_whenOrientation',
        nextStatement: null,
        extensions: ['shadow_input']
    },
    {
        type: 'flipperevents_whenPressed',
        message0: '%3 %1 quando %2',
        args0: [
            {
                type: 'input_value',
                check: 'String',
                name: 'PORT',
                shadow: {
                    type: 'flipperevents_force-sensor-selector',
                    fields: { 'field_flipperevents_force-sensor-selector': 'A' }
                }
            },
            {
                type: 'field_dropdown',
                name: 'OPTION',
                options: [
                    ['premuto', 'pressed'],
                    ['premuto con forza', 'hard-pressed'],
                    ['rilasciato', 'released'],
                    ['pressione cambiata', 'pressure changed']
                ]
            },
            {
                type: 'field_image',
                src: 'icons/EventsPressure.svg',
                width: 24,
                height: 24
            }
        ],
        inputsInline: true,
        colour: '#f5c402',
        tooltip: 'flipperevents_whenPressed',
        nextStatement: null,
        extensions: ['shadow_input']
    },
    {
        type: 'flipperevents_whenProgramStarts',
        message0: '%1 all\'avvio del programma',
        args0: [
            {
                type: 'field_image',
                src: 'icons/EventsStart.svg',
                width: 24,
                height: 24
            }
        ],
        inputsInline: true,
        colour: '#f5c402',
        tooltip: 'flipperevents_whenProgramStarts',
        nextStatement: null,
        extensions: ['shadow_input']
    },
    {
        type: 'flipperevents_whenTilted',
        message0: '%2 quando è inclinato %1',
        args0: [
            {
                type: 'input_value',
                check: 'String',
                name: 'VALUE',
                shadow: {
                    type: 'flipperevents_custom-tilted',
                    fields: {
                        'field_flipperevents_custom-tilted': '1'
                    }
                }
            },
            {
                type: 'field_image',
                src: 'icons/EventsHub.svg',
                width: 24,
                height: 24
            }
        ],
        inputsInline: true,
        colour: '#f5c402',
        tooltip: 'flipperevents_whenTilted',
        nextStatement: null,
        extensions: ['shadow_input']
    },
    {
        type: 'flipperevents_whenTimer',
        message0: 'quando il timer > %1',
        args0: [
            {
                type: 'input_value',
                name: 'VALUE',
                value: 36,
                check: ['String', 'Number']
            }
        ],
        inputsInline: true,
        colour: '#f5c402',
        tooltip: 'flipperevents_whenTimer',
        nextStatement: null,
        extensions: ['shadow_input']
    },
    {
        type: 'flipperlight_centerButtonLight',
        message0: '%2 imposta la luce del pulsante centrale su %1',
        args0: [
            {
                type: 'input_value',
                check: 'String',
                name: 'COLOR',
                shadow: {
                    type: 'flipperlight_color-selector-vertical',
                    fields: {
                        'field_flipperlight_color-selector-vertical': '9'
                    }
                }
            },
            {
                type: 'field_image',
                src: 'icons/Light.svg',
                width: 24,
                height: 24
            }
        ],
        inputsInline: true,
        colour: '#9b6af6',
        tooltip: 'flipperlight_centerButtonLight',
        previousStatement: null,
        nextStatement: null,
        extensions: ['shadow_input']
    },
    {
        type: 'flipperlight_lightDisplayImageOn',
        message0: '%2 attiva %1',
        args0: [
            {
                type: 'input_value',
                check: 'String',
                name: 'MATRIX',
                shadow: {
                    type: 'flipperlight_matrix-5x5-brightness-image',
                    fields: {
                        'field_flipperlight_matrix-5x5-brightness-image':
                            '9909999099000009000909990'
                    }
                }
            },
            {
                type: 'field_image',
                src: 'icons/Light.svg',
                width: 24,
                height: 24
            }
        ],
        inputsInline: true,
        colour: '#9b6af6',
        tooltip: 'flipperlight_lightDisplayImageOn',
        previousStatement: null,
        nextStatement: null,
        extensions: ['shadow_input']
    },
    {
        type: 'flipperlight_lightDisplayImageOnForTime',
        message0: '%3 attiva %1 per %2 secondi',
        args0: [
            {
                type: 'input_value',
                check: 'String',
                name: 'MATRIX',
                shadow: {
                    type: 'flipperlight_matrix-5x5-brightness-image',
                    fields: {
                        'field_flipperlight_matrix-5x5-brightness-image':
                            '9909999099000009000909990'
                    }
                }
            },
            {
                type: 'input_value',
                name: 'VALUE',
                check: ['String', 'Number'],
                value: 36,
                shadow: {
                    type: 'math_number',
                    fields: {
                        NUM: 2
                    }
                }
            },
            {
                type: 'field_image',
                src: 'icons/Light.svg',
                width: 24,
                height: 24
            }
        ],
        inputsInline: true,
        colour: '#9b6af6',
        tooltip: 'flipperlight_lightDisplayImageOnForTime',
        previousStatement: null,
        nextStatement: null,
        extensions: ['shadow_input']
    },
    {
        type: 'flipperlight_lightDisplayOff',
        message0: '%1 disattiva pixel',
        args0: [
            {
                type: 'field_image',
                src: 'icons/Light.svg',
                width: 24,
                height: 24
            }
        ],
        inputsInline: true,
        colour: '#9b6af6',
        tooltip: 'flipperlight_lightDisplayOff',
        previousStatement: null,
        nextStatement: null,
        extensions: ['shadow_input']
    },
    {
        type: 'flipperlight_lightDisplayRotate',
        message0: '%2 ruota %1',
        args0: [
            {
                type: 'input_value',
                check: 'String',
                name: 'DIRECTION',
                shadow: {
                    type: 'flipperlight_custom-icon-direction',
                    fields: {
                        'field_flipperlight_custom-icon-direction': 'clockwise'
                    }
                }
            },
            {
                type: 'field_image',
                src: 'icons/Light.svg',
                width: 24,
                height: 24
            }
        ],
        inputsInline: true,
        colour: '#9b6af6',
        tooltip: 'flipperlight_lightDisplayRotate',
        previousStatement: null,
        nextStatement: null,
        extensions: ['shadow_input']
    },
    {
        type: 'flipperlight_lightDisplaySetBrightness',
        message0: '%2 imposta la luminosità dei pixel sul %1 %%',
        args0: [
            {
                type: 'input_value',
                name: 'BRIGHTNESS',
                value: 2,
                check: ['String', 'Number'],
                shadow: {
                    type: 'math_number',
                    fields: {
                        NUM: '75'
                    }
                }
            },
            {
                type: 'field_image',
                src: 'icons/Light.svg',
                width: 24,
                height: 24
            }
        ],
        inputsInline: true,
        colour: '#9b6af6',
        tooltip: 'flipperlight_lightDisplaySetBrightness',
        previousStatement: null,
        nextStatement: null,
        extensions: ['shadow_input']
    },
    {
        type: 'flipperlight_lightDisplaySetOrientation',
        message0: '%2 imposta l\'orientamento su %1',
        args0: [
            {
                type: 'input_value',
                check: 'String',
                name: 'ORIENTATION',
                shadow: {
                    type: 'flipperlight_menu_orientation',
                    fields: {
                        orientation: '1'
                    }
                }
            },
            {
                type: 'field_image',
                src: 'icons/Light.svg',
                width: 24,
                height: 24
            }
        ],
        inputsInline: true,
        colour: '#9b6af6',
        tooltip: 'flipperlight_lightDisplaySetOrientation',
        previousStatement: null,
        nextStatement: null,
        extensions: ['shadow_input']
    },
    {
        type: 'flipperlight_lightDisplaySetPixel',
        message0: '%4 imposta pixel su %1 , %2 al %3 %%',
        args0: [
            {
                type: 'input_value',
                check: ['String', 'Number'],
                name: 'X',
                shadow: {
                    type: 'flipperlight_matrix-pixel-index',
                    fields: {
                        'field_flipperlight_matrix-pixel-index': '1'
                    }
                }
            },
            {
                type: 'input_value',
                check: ['String', 'Number'],
                name: 'Y',
                shadow: {
                    type: 'flipperlight_matrix-pixel-index',
                    fields: {
                        'field_flipperlight_matrix-pixel-index': '1'
                    }
                }
            },
            {
                type: 'input_value',
                name: 'BRIGHTNESS',
                value: 2,
                check: ['String', 'Number'],
                shadow: {
                    type: 'math_number',
                    fields: {
                        NUM: '100'
                    }
                }
            },
            {
                type: 'field_image',
                src: 'icons/Light.svg',
                width: 24,
                height: 24
            }
        ],
        inputsInline: true,
        colour: '#9b6af6',
        tooltip: 'flipperlight_lightDisplaySetPixel',
        previousStatement: null,
        nextStatement: null,
        extensions: ['shadow_input']
    },
    {
        type: 'flipperlight_lightDisplayText',
        message0: '%2 scrivi %1',
        args0: [
            {
                type: 'input_value',
                name: 'TEXT',
                value: 51,
                check: ['String', 'Number'],
                shadow: {
                    type: 'text',
                    fields: {
                        TEXT: 'Ciao'
                    }
                }
            },
            {
                type: 'field_image',
                src: 'icons/Light.svg',
                width: 24,
                height: 24
            }
        ],
        inputsInline: true,
        colour: '#9b6af6',
        tooltip: 'flipperlight_lightDisplayText',
        previousStatement: null,
        nextStatement: null,
        extensions: ['shadow_input']
    },
    {
        type: 'flipperlight_ultrasonicLightUp',
        message0: '%3 %1 illumina di %2',
        args0: [
            {
                type: 'input_value',
                check: 'String',
                name: 'PORT',
                shadow: {
                    type: 'flipperlight_distance-sensor-selector',
                    fields: { 'field_flipperlight_distance-sensor-selector': 'A' }
                }
            },
            {
                type: 'input_value',
                check: 'String',
                name: 'VALUE',
                shadow: {
                    type: 'flipperlight_led-selector',
                    fields: {
                        'field_flipperlight_led-selector': '100 100 100 100'
                    }
                }
            },
            {
                type: 'field_image',
                src: 'icons/UltraSound.svg',
                width: 24,
                height: 24
            }
        ],
        inputsInline: true,
        colour: '#9b6af6',
        tooltip: 'flipperlight_ultrasonicLightUp',
        previousStatement: null,
        nextStatement: null,
        extensions: ['shadow_input']
    },
    {
        type: 'flippermoremotor_motorGoToRelativePosition',
        message0: '%4 %1 vai alla posizione relativa %2 al %3 %% di velocità',
        args0: [
            {
                type: 'input_value',
                check: 'String',
                name: 'PORT',
                shadow: {
                    type: 'flippermoremotor_multiple-port-selector',
                    fields: { 'field_flippermoremotor_multiple-port-selector': 'A' }
                }
            },
            {
                type: 'input_value',
                name: 'POSITION',
                check: ['String', 'Number'],
                shadow: {
                    type: 'math_number',
                    fields: {
                        NUM: '0'
                    }
                }
            },
            {
                type: 'input_value',
                name: 'SPEED',
                check: ['String', 'Number'],
                value: 29,
                shadow: {
                    type: 'math_number',
                    fields: {
                        NUM: '100'
                    }
                }
            },
            {
                type: 'field_image',
                src: 'icons/Motors.svg',
                width: 24,
                height: 24
            }
        ],
        inputsInline: true,
        colour: '#0090f5',
        tooltip: 'flippermoremotor_motorGoToRelativePosition',
        previousStatement: null,
        nextStatement: null,
        extensions: ['shadow_input']
    },
    {
        type: 'flippermoremotor_motorSetAcceleration',
        message0: '%3 %1 imposta accelerazione su %2',
        args0: [
            {
                type: 'input_value',
                check: 'String',
                name: 'PORT',
                shadow: {
                    type: 'flippermoremotor_multiple-port-selector',
                    fields: { 'field_flippermoremotor_multiple-port-selector': 'A' }
                }
            },
            {
                type: 'input_value',
                name: 'ACCELERATION',
                check: ['Number', 'String'],
                shadow: {
                    type: 'flippermoremotor_menu_acceleration',
                    fields: {
                        acceleration: '3000 3000'
                    }
                }
            },
            {
                type: 'field_image',
                src: 'icons/Motors.svg',
                width: 24,
                height: 24
            }
        ],
        inputsInline: true,
        colour: '#0090f5',
        tooltip: 'flippermoremotor_motorSetAcceleration',
        previousStatement: null,
        nextStatement: null,
        extensions: ['shadow_input']
    },
    {
        type: 'flippermoremotor_motorSetStopMethod',
        message0: '%3 %1 imposta motori su %2 all\'arresto',
        args0: [
            {
                type: 'input_value',
                check: 'String',
                name: 'PORT',
                shadow: {
                    type: 'flippermoremotor_multiple-port-selector',
                    fields: { 'field_flippermoremotor_multiple-port-selector': 'A' }
                }
            },
            {
                type: 'field_dropdown',
                name: 'STOP',
                options: [
                    ['frenata', '1'],
                    ['posizione di blocco', '2'],
                    ['sblocca motori', '0']
                ]
            },
            {
                type: 'field_image',
                src: 'icons/Motors.svg',
                width: 24,
                height: 24
            }
        ],
        inputsInline: true,
        colour: '#0090f5',
        tooltip: 'flippermoremotor_motorSetStopMethod',
        previousStatement: null,
        nextStatement: null,
        extensions: ['shadow_input']
    },
    {
        type: 'flippermoremotor_motorStartPower',
        message0: '%3 %1 avvia motore a una potenza del %2 %%',
        args0: [
            {
                type: 'input_value',
                check: 'String',
                name: 'PORT',
                shadow: {
                    type: 'flippermoremotor_multiple-port-selector',
                    fields: { 'field_flippermoremotor_multiple-port-selector': 'A' }
                }
            },
            {
                type: 'input_value',
                name: 'POWER',
                check: ['Number', 'String'],
                shadow: {
                    type: 'math_number',
                    fields: {
                        NUM: '100'
                    }
                }
            },
            {
                type: 'field_image',
                src: 'icons/Motors.svg',
                width: 24,
                height: 24
            }
        ],
        inputsInline: true,
        colour: '#0090f5',
        tooltip: 'flippermoremotor_motorStartPower',
        previousStatement: null,
        nextStatement: null,
        extensions: ['shadow_input']
    },
    {
        type: 'flippermoremotor_motorSetDegreeCounted',
        message0: '%3 %1 imposta posizione relativa su %2',
        args0: [
            {
                type: 'input_value',
                check: 'String',
                name: 'PORT',
                shadow: {
                    type: 'flippermoremotor_multiple-port-selector',
                    fields: { 'field_flippermoremotor_multiple-port-selector': 'A' }
                }
            },
            {
                type: 'input_value',
                name: 'VALUE',
                check: ['Number', 'String'],
                shadow: {
                    type: 'math_number',
                    fields: {
                        NUM: '0'
                    }
                }
            },
            {
                type: 'field_image',
                src: 'icons/Motors.svg',
                width: 24,
                height: 24
            }
        ],
        inputsInline: true,
        colour: '#0090f5',
        tooltip: 'flippermoremotor_motorSetDegreeCounted',
        previousStatement: null,
        nextStatement: null,
        extensions: ['shadow_input']
    },
    {
        type: 'flippermoremotor_power',
        message0: '%2 %1 potenza',
        args0: [
            {
                type: 'input_value',
                check: 'String',
                name: 'PORT',
                shadow: {
                    type: 'flippermoremotor_single-motor-selector',
                    fields: { 'field_flippermoremotor_single-motor-selector': 'A' }
                }
            },
            {
                type: 'field_image',
                src: 'icons/Motors.svg',
                width: 24,
                height: 24
            }
        ],
        inputsInline: true,
        colour: '#0090f5',
        tooltip: 'flippermoremotor_power',
        output: 'Number',
        extensions: ['shadow_input']
    },
    {
        type: 'flippermoremotor_position',
        message0: '%2 %1 posizione relativa',
        args0: [
            {
                type: 'input_value',
                check: 'String',
                name: 'PORT',
                shadow: {
                    type: 'flippermoremotor_single-motor-selector',
                    fields: { 'field_flippermoremotor_single-motor-selector': 'A' }
                }
            },
            {
                type: 'field_image',
                src: 'icons/Motors.svg',
                width: 24,
                height: 24
            }
        ],
        inputsInline: true,
        colour: '#0090f5',
        tooltip: 'flippermoremotor_position',
        output: 'Number',
        extensions: ['shadow_input']
    },
    {
        type: 'flippermoremove_movementSetStopMethod',
        message0: '%2 imposta motori di movimento su %1 all\'arresto',
        args0: [
            {
                type: 'field_dropdown',
                name: 'STOP',
                options: [
                    ['frenata', '1'],
                    ['posizione di blocco', '2'],
                    ['sblocca motori', '0']
                ]
            },
            {
                type: 'field_image',
                src: 'icons/Movement.svg',
                width: 24,
                height: 24
            }
        ],
        inputsInline: true,
        colour: '#ff4ccd',
        tooltip: 'flippermoremove_movementSetStopMethod',
        previousStatement: null,
        nextStatement: null,
        extensions: ['shadow_input']
    },
    {
        type: 'flippermoremove_movementSetAcceleration',
        message0: '%2 imposta accelerazione del movimento su %1',
        args0: [
            {
                type: 'input_value',
                name: 'ACCELERATION',
                check: ['Number', 'String'],
                shadow: {
                    type: 'flippermoremove_menu_acceleration',
                    fields: {
                        acceleration: '3000 3000'
                    }
                }
            },
            {
                type: 'field_image',
                src: 'icons/Movement.svg',
                width: 24,
                height: 24
            }
        ],
        inputsInline: true,
        colour: '#ff4ccd',
        tooltip: 'flippermoremotor_motorSetAcceleration',
        previousStatement: null,
        nextStatement: null,
        extensions: ['shadow_input']
    },
    {
        type: 'flippermoremove_startDualSpeed',
        message0: '%3 avvia movimento alla velocità del %1 %2 %%',
        args0: [
            {
                type: 'input_value',
                name: 'LEFT',
                check: ['String', 'Number'],
                shadow: {
                    type: 'math_number',
                    fields: {
                        NUM: '50'
                    }
                }
            },
            {
                type: 'input_value',
                name: 'RIGHT',
                check: ['String', 'Number'],
                shadow: {
                    type: 'math_number',
                    fields: {
                        NUM: '50'
                    }
                }
            },
            {
                type: 'field_image',
                src: 'icons/Movement.svg',
                width: 24,
                height: 24
            }
        ],
        inputsInline: true,
        colour: '#ff4ccd',
        tooltip: 'flippermoremove_startDualSpeed',
        previousStatement: null,
        nextStatement: null,
        extensions: ['shadow_input']
    },
    {
        type: 'flippermoresensors_setOrientation',
        message0: '%2 imposta l\'orientamento del sensore su %1',
        args0: [
            {
                type: 'field_dropdown',
                name: 'UP',
                options: [
                    ['davanti', 'front'],
                    ['dietro', 'back'],
                    ['sopra', 'up'],
                    ['sotto', 'down'],
                    ['lato sinistro', 'leftside'],
                    ['lato destro', 'rightside']
                ]
            },
            {
                type: 'field_image',
                src: 'icons/SensorHub.svg',
                width: 24,
                height: 24
            }
        ],
        colour: '#3fccf1',
        tooltip: 'flippermoresensors_setOrientation',
        previousStatement: null,
        nextStatement: null,
        extensions: ['shadow_input']
    },
    {
        type: 'flippermoresensors_acceleration',
        message0: '%2 accelerazione %1',
        args0: [
            {
                type: 'field_dropdown',
                name: 'AXIS',
                options: [
                    ['x', 'x'],
                    ['y', 'y'],
                    ['z', 'z']
                ]
            },
            {
                type: 'field_image',
                src: 'icons/SensorHub.svg',
                width: 24,
                height: 24
            }
        ],
        inputsInline: true,
        colour: '#34ccf1',
        tooltip: 'flippermoresensors_acceleration',
        output: 'Number',
        extensions: ['shadow_input']
    },
    {
        type: 'flippermoresensors_angularVelocity',
        message0: '%2 velocità angolare %1',
        args0: [
            {
                type: 'field_dropdown',
                name: 'AXIS',
                options: [
                    ['x', 'x'],
                    ['y', 'y'],
                    ['z', 'z']
                ]
            },
            {
                type: 'field_image',
                src: 'icons/SensorHub.svg',
                width: 24,
                height: 24
            }
        ],
        inputsInline: true,
        colour: '#34ccf1',
        tooltip: 'flippermoresensors_angularVelocity',
        output: 'Number',
        extensions: ['shadow_input']
    },
    {
        type: 'flippermoresensors_orientation',
        message0: '%1 orientamento',
        args0: [
            {
                type: 'field_image',
                src: 'icons/SensorHub.svg',
                width: 24,
                height: 24
            }
        ],
        inputsInline: true,
        colour: '#34ccf1',
        tooltip: 'flippermoresensors_orientation',
        output: 'Number',
        extensions: ['shadow_input']
    },
    {
        type: 'flippermoresensors_motion',
        message0: '%1 gesto',
        args0: [
            {
                type: 'field_image',
                src: 'icons/SensorHub.svg',
                width: 24,
                height: 24
            }
        ],
        inputsInline: true,
        colour: '#34ccf1',
        tooltip: 'flippermoresensors_motion',
        output: 'Number',
        extensions: ['shadow_input']
    },
    {
        type: 'flippermoresensors_rawColor',
        message0: '%3 %1 raw %2',
        args0: [
            {
                type: 'input_value',
                check: 'String',
                name: 'PORT',
                shadow: {
                    type: 'flippermoresensors_color-sensor-selector',
                    fields: { 'field_flippermoresensors_color-sensor-selector': 'A' }
                }
            },
            {
                type: 'field_dropdown',
                name: 'COLOR',
                options: [
                    ['rosso', '0'],
                    ['verde', '1'],
                    ['blu', '2']
                ]
            },
            {
                type: 'field_image',
                src: 'icons/SensorLight.svg',
                width: 24,
                height: 24
            }
        ],
        inputsInline: true,
        colour: '#34ccf1',
        tooltip: 'flippermoresensors_rawColor',
        output: 'Number',
        extensions: ['shadow_input']
    },
    {
        type: 'flippermotor_absolutePosition',
        message0: '%2 %1 posizione',
        args0: [
            {
                type: 'input_value',
                check: 'String',
                name: 'PORT',
                shadow: {
                    type: 'flippermotor_single-motor-selector',
                    fields: { 'field_flippermotor_single-motor-selector': 'A' }
                }
            },
            {
                type: 'field_image',
                src: 'icons/Motors.svg',
                width: 24,
                height: 24
            }
        ],
        inputsInline: true,
        colour: '#0090f5',
        tooltip: 'flippermotor_absolutePosition',
        output: 'Number',
        extensions: ['shadow_input']
    },
    {
        type: 'flippermotor_motorGoDirectionToPosition',
        message0: '%4 %1 vai %2 alla posizione %3',
        args0: [
            {
                type: 'input_value',
                check: 'String',
                name: 'PORT',
                shadow: {
                    type: 'flippermotor_multiple-port-selector',
                    fields: { 'field_flippermotor_multiple-port-selector': 'A' }
                }
            },
            {
                type: 'field_dropdown',
                name: 'DIRECTION',
                options: [
                    ['al percorso più corto', 'shortest'],
                    ['in senso orario', 'clockwise'],
                    ['in senso antiorario', 'counterclockwise']
                ]
            },
            {
                type: 'input_value',
                check: ['String', 'Number'],
                name: 'POSITION',
                shadow: {
                    type: 'flippermotor_custom-angle',
                    fields: {
                        'field_flippermotor_custom-angle': '0'
                    }
                }
            },
            {
                type: 'field_image',
                src: 'icons/Motors.svg',
                width: 24,
                height: 24
            }
        ],
        inputsInline: true,
        colour: '#0090f5',
        tooltip: 'flippermotor_motorGoDirectionToPosition',
        previousStatement: null,
        nextStatement: null,
        extensions: ['shadow_input']
    },
    {
        type: 'flippermotor_motorSetSpeed',
        message0: '%3 %1 imposta velocità sul %2 %%',
        args0: [
            {
                type: 'input_value',
                check: 'String',
                name: 'PORT',
                shadow: {
                    type: 'flippermotor_multiple-port-selector',
                    fields: { 'field_flippermotor_multiple-port-selector': 'A' }
                }
            },
            {
                type: 'input_value',
                name: 'SPEED',
                check: ['String', 'Number'],
                value: 29,
                shadow: {
                    type: 'math_number',
                    fields: {
                        NUM: '75'
                    }
                }
            },
            {
                type: 'field_image',
                src: 'icons/Motors.svg',
                width: 24,
                height: 24
            }
        ],
        inputsInline: true,
        colour: '#0090f5',
        tooltip: 'flippermotor_motorSetSpeed',
        previousStatement: null,
        nextStatement: null,
        extensions: ['shadow_input']
    },
    {
        type: 'flippermotor_motorStartDirection',
        message0: '%3 %1 avvia motore %2',
        args0: [
            {
                type: 'input_value',
                check: 'String',
                name: 'PORT',
                shadow: {
                    type: 'flippermotor_multiple-port-selector',
                    fields: { 'field_flippermotor_multiple-port-selector': 'A' }
                }
            },
            {
                type: 'input_value',
                check: 'String',
                name: 'DIRECTION',
                shadow: {
                    type: 'flippermotor_custom-icon-direction',
                    fields: { 'field_flippermotor_custom-icon-direction': 'clockwise' }
                }
            },
            {
                type: 'field_image',
                src: 'icons/Motors.svg',
                width: 24,
                height: 24
            }
        ],
        inputsInline: true,
        colour: '#0090f5',
        tooltip: 'flippermotor_motorStartDirection',
        previousStatement: null,
        nextStatement: null,
        extensions: ['shadow_input']
    },
    {
        type: 'flippermotor_motorStop',
        message0: '%2 %1 arresta motore',
        args0: [
            {
                type: 'input_value',
                check: 'String',
                name: 'PORT',
                shadow: {
                    type: 'flippermotor_multiple-port-selector',
                    fields: { 'field_flippermotor_multiple-port-selector': 'A' }
                }
            },
            {
                type: 'field_image',
                src: 'icons/Motors.svg',
                width: 24,
                height: 24
            }
        ],
        inputsInline: true,
        colour: '#0090f5',
        tooltip: 'flippermotor_motorStop',
        previousStatement: null,
        nextStatement: null,
        extensions: ['shadow_input']
    },
    {
        type: 'flippermotor_motorTurnForDirection',
        message0: '%5 %1 esegui %2 per %3  %4',
        args0: [
            {
                type: 'input_value',
                check: 'String',
                name: 'PORT',
                shadow: {
                    type: 'flippermotor_multiple-port-selector',
                    fields: { 'field_flippermotor_multiple-port-selector': 'A' }
                }
            },
            {
                type: 'input_value',
                check: 'String',
                name: 'DIRECTION',
                shadow: {
                    type: 'flippermotor_custom-icon-direction',
                    fields: { 'field_flippermotor_custom-icon-direction': 'clockwise' }
                }
            },
            {
                type: 'input_value',
                name: 'VALUE',
                value: 36,
                check: ['String', 'Number']
            },
            {
                type: 'field_dropdown',
                name: 'UNIT',
                options: [
                    ['rotazioni', 'rotations'],
                    ['gradi', 'degrees'],
                    ['secondi', 'seconds']
                ]
            },
            {
                type: 'field_image',
                src: 'icons/Motors.svg',
                width: 24,
                height: 24
            }
        ],
        inputsInline: true,
        colour: '#0090f5',
        tooltip: 'flippermotor_motorTurnForDirection',
        previousStatement: null,
        nextStatement: null,
        extensions: ['shadow_input']
    },
    {
        type: 'flippermotor_speed',
        message0: '%2 %1 velocità',
        args0: [
            {
                type: 'input_value',
                check: 'String',
                name: 'PORT',
                shadow: {
                    type: 'flippermotor_single-motor-selector',
                    fields: { 'field_flippermotor_single-motor-selector': 'A' }
                }
            },
            {
                type: 'field_image',
                src: 'icons/Motors.svg',
                width: 24,
                height: 24
            }
        ],
        inputsInline: true,
        colour: '#0090f5',
        tooltip: 'flippermotor_speed',
        output: 'Number',
        extensions: ['shadow_input']
    },
    {
        type: 'flippermove_move',
        message0: '%4 muovi %1 per %2  %3',
        args0: [
            {
                type: 'input_value',
                check: 'String',
                name: 'DIRECTION',
                shadow: {
                    type: 'flippermove_custom-icon-direction',
                    fields: { 'field_flippermove_custom-icon-direction': 'forward' }
                }
            },
            {
                type: 'input_value',
                name: 'VALUE',
                value: 36,
                check: ['String', 'Number'],
                shadow: {
                    type: 'math_number',
                    fields: {
                        NUM: '10'
                    }
                }
            },
            {
                type: 'field_dropdown',
                name: 'UNIT',
                options: [
                    ['rotazioni', 'rotations'],
                    ['gradi', 'degrees'],
                    ['secondi', 'seconds'],
                    ['cm', 'cm'],
                    ['pollici', 'inches']
                ]
            },
            {
                type: 'field_image',
                src: 'icons/Movement.svg',
                width: 24,
                height: 24
            }
        ],
        inputsInline: true,
        colour: '#ff4ccd',
        tooltip: 'flippermove_move',
        previousStatement: null,
        nextStatement: null,
        extensions: ['shadow_input']
    },
    {
        type: 'flippermove_movementSpeed',
        message0: '%2 imposta velocità di movimento sul %1 %%',
        args0: [
            {
                type: 'input_value',
                name: 'SPEED',
                check: ['String', 'Number'],
                value: 29,
                shadow: {
                    type: 'math_number',
                    fields: {
                        NUM: 50
                    }
                }
            },
            {
                type: 'field_image',
                src: 'icons/Movement.svg',
                width: 24,
                height: 24
            }
        ],
        inputsInline: true,
        colour: '#ff4ccd',
        tooltip: 'flippermove_movementSpeed',
        previousStatement: null,
        nextStatement: null,
        extensions: ['shadow_input']
    },
    {
        type: 'flippermove_setDistance',
        message0: '%3 imposta rotazione di 1 motore a %1  %2 con spostamento',
        args0: [
            {
                type: 'input_value',
                check: ['String', 'Number'],
                name: 'DISTANCE',
                shadow: {
                    type: 'flippermove_custom-set-move-distance-number',
                    fields: {
                        'field_flippermove_custom-set-move-distance-number': '17.5'
                    }
                }
            },
            {
                type: 'field_dropdown',
                name: 'UNIT',
                options: [
                    ['cm', 'cm'],
                    ['pollici', 'inches']
                ]
            },
            {
                type: 'field_image',
                src: 'icons/Movement.svg',
                width: 24,
                height: 24
            }
        ],
        inputsInline: true,
        colour: '#ff4ccd',
        tooltip: 'flippermove_setDistance',
        previousStatement: null,
        nextStatement: null,
        extensions: ['shadow_input']
    },
    {
        type: 'flippermove_setMovementPair',
        message0: '%2 imposta motori di movimento su %1',
        args0: [
            {
                type: 'input_value',
                check: 'String',
                name: 'PAIR',
                shadow: {
                    type: 'flippermove_movement-port-selector',
                    fields: {
                        'field_flippermove_movement-port-selector': 'AB'
                    }
                }
            },
            {
                type: 'field_image',
                src: 'icons/Movement.svg',
                width: 24,
                height: 24
            }
        ],
        inputsInline: true,
        colour: '#ff4ccd',
        tooltip: 'flippermove_setMovementPair',
        previousStatement: null,
        nextStatement: null,
        extensions: ['shadow_input']
    },
    {
        type: 'flippermove_startMove',
        message0: '%2 avvia movimento %1',
        args0: [
            {
                type: 'input_value',
                check: 'String',
                name: 'DIRECTION',
                shadow: {
                    type: 'flippermove_custom-icon-direction',
                    fields: { 'field_flippermove_custom-icon-direction': 'forward' }
                }
            },
            {
                type: 'field_image',
                src: 'icons/Movement.svg',
                width: 24,
                height: 24
            }
        ],
        inputsInline: true,
        colour: '#ff4ccd',
        tooltip: 'flippermove_startMove',
        previousStatement: null,
        nextStatement: null,
        extensions: ['shadow_input']
    },
    {
        type: 'flippermove_startSteer',
        message0: '%2 avvia movimento %1',
        args0: [
            {
                type: 'input_value',
                check: ['String', 'Number'],
                name: 'STEERING',
                shadow: {
                    type: 'flippermove_rotation-wheel',
                    fields: {
                        'field_flippermove_rotation-wheel': '30'
                    }
                }
            },
            {
                type: 'field_image',
                src: 'icons/Movement.svg',
                width: 24,
                height: 24
            }
        ],
        inputsInline: true,
        colour: '#ff4ccd',
        tooltip: 'flippermove_startSteer',
        previousStatement: null,
        nextStatement: null,
        extensions: ['shadow_input']
    },
    {
        type: 'flippermove_steer',
        message0: '%4 muovi %1 per %2  %3',
        args0: [
            {
                type: 'input_value',
                check: ['String', 'Number'],
                name: 'STEERING',
                shadow: {
                    type: 'flippermove_rotation-wheel',
                    fields: {
                        'field_flippermove_rotation-wheel': '30'
                    }
                }
            },
            {
                type: 'input_value',
                name: 'VALUE',
                value: 36,
                check: ['String', 'Number'],
                shadow: {
                    type: 'math_number',
                    fields: {
                        NUM: '10'
                    }
                }
            },
            {
                type: 'field_dropdown',
                name: 'UNIT',
                options: [
                    ['rotazioni', 'rotations'],
                    ['gradi', 'degrees'],
                    ['secondi', 'seconds']
                ]
            },
            {
                type: 'field_image',
                src: 'icons/Movement.svg',
                width: 24,
                height: 24
            }
        ],
        inputsInline: true,
        colour: '#ff4ccd',
        tooltip: 'flippermove_steer',
        previousStatement: null,
        nextStatement: null,
        extensions: ['shadow_input']
    },
    {
        type: 'flippermove_stopMove',
        message0: '%1 arresta movimento',
        args0: [
            {
                type: 'field_image',
                src: 'icons/Movement.svg',
                width: 24,
                height: 24
            }
        ],
        inputsInline: true,
        colour: '#ff4ccd',
        tooltip: 'flippermove_stopMove',
        previousStatement: null,
        nextStatement: null,
        extensions: ['shadow_input']
    },
    {
        type: 'flipperoperator_isInBetween',
        message0: '%1 è tra %2 e %3 ?',
        args0: [
            {
                type: 'input_value',
                name: 'VALUE',
                value: 36
            },
            {
                type: 'input_value',
                name: 'LOW',
                value: 20
            },
            {
                type: 'input_value',
                name: 'HIGH',
                value: 13
            }
        ],
        inputsInline: true,
        colour: '#00b94d',
        tooltip: 'flipperoperator_isInBetween',
        output: 'Boolean',
        extensions: ['shadow_input']
    },
    {
        type: 'flippersensors_buttonIsPressed',
        message0: '%3 è %1 il pulsante %2 ?',
        args0: [
            {
                type: 'field_dropdown',
                name: 'BUTTON',
                options: [
                    ['sinistra', 'left'],
                    ['destra', 'right']
                ]
            },
            {
                type: 'field_dropdown',
                name: 'EVENT',
                options: [
                    ['premuto', 'pressed'],
                    ['rilasciato', 'released']
                ]
            },
            {
                type: 'field_image',
                src: 'icons/SensorHub.svg',
                width: 24,
                height: 24
            }
        ],
        inputsInline: true,
        colour: '#3fccf1',
        tooltip: 'flippersensors_buttonIsPressed',
        output: 'Boolean',
        extensions: ['shadow_input']
    },
    {
        type: 'flippersensors_color',
        message0: '%2 %1 colore',
        args0: [
            {
                type: 'input_value',
                check: 'String',
                name: 'PORT',
                shadow: {
                    type: 'flippersensors_color-sensor-selector',
                    fields: { 'field_flippersensors_color-sensor-selector': 'A' }
                }
            },
            {
                type: 'field_image',
                src: 'icons/SensorLight.svg',
                width: 24,
                height: 24
            }
        ],
        inputsInline: true,
        colour: '#3fccf1',
        tooltip: 'flippersensors_color',
        output: 'Number',
        extensions: ['shadow_input']
    },
    {
        type: 'flippersensors_distance',
        message0: '%3 %1 distanza in %2',
        args0: [
            {
                type: 'input_value',
                check: 'String',
                name: 'PORT',
                shadow: {
                    type: 'flippersensors_distance-sensor-selector',
                    fields: { 'field_flippersensors_distance-sensor-selector': 'A' }
                }
            },
            {
                type: 'field_dropdown',
                name: 'UNIT',
                options: [
                    ['%', '%'],
                    ['cm', 'cm'],
                    ['pollici', 'inches']
                ]
            },
            {
                type: 'field_image',
                src: 'icons/SensorUltra.svg',
                width: 24,
                height: 24
            }
        ],
        inputsInline: true,
        colour: '#3fccf1',
        tooltip: 'flippersensors_distance',
        output: 'Number',
        extensions: ['shadow_input']
    },
    {
        type: 'flippersensors_force',
        message0: '%3 %1 pressione in %2',
        args0: [
            {
                type: 'input_value',
                check: 'String',
                name: 'PORT',
                shadow: {
                    type: 'flippersensors_force-sensor-selector',
                    fields: { 'field_flippersensors_force-sensor-selector': 'A' }
                }
            },
            {
                type: 'field_dropdown',
                name: 'UNIT',
                options: [
                    ['newton', 'newton'],
                    ['%', '%']
                ]
            },
            {
                type: 'field_image',
                src: 'icons/SensorPressure.svg',
                width: 24,
                height: 24
            }
        ],
        inputsInline: true,
        colour: '#3fccf1',
        tooltip: 'flippersensors_force',
        output: 'Number',
        extensions: ['shadow_input']
    },
    {
        type: 'flippersensors_isColor',
        message0: '%3 %1 il colore è %2 ?',
        args0: [
            {
                type: 'input_value',
                check: 'String',
                name: 'PORT',
                shadow: {
                    type: 'flippersensors_color-sensor-selector',
                    fields: { 'field_flippersensors_color-sensor-selector': 'A' }
                }
            },
            {
                type: 'input_value',
                check: 'String',
                name: 'VALUE',
                shadow: {
                    type: 'flippersensors_color-selector',
                    fields: {
                        'field_flippersensors_color-selector': '9'
                    }
                }
            },
            {
                type: 'field_image',
                src: 'icons/SensorLight.svg',
                width: 24,
                height: 24
            }
        ],
        inputsInline: true,
        colour: '#3fccf1',
        tooltip: 'flippersensors_isColor',
        output: 'Boolean',
        extensions: ['shadow_input']
    },
    {
        type: 'flippersensors_isDistance',
        message0: '%5 %1 è %2  %3  %4 ?',
        args0: [
            {
                type: 'input_value',
                check: 'String',
                name: 'PORT',
                shadow: {
                    type: 'flippersensors_distance-sensor-selector',
                    fields: { 'field_flippersensors_distance-sensor-selector': 'A' }
                }
            },
            {
                type: 'field_dropdown',
                name: 'COMPARATOR',
                options: [
                    ['distanza minore di', '<'],
                    ['esattamente a', '='],
                    ['distanza maggiore di', '>']
                ]
            },
            {
                type: 'input_value',
                name: 'VALUE',
                value: 36,
                check: ['String', 'Number'],
                shadow: {
                    type: 'math_number',
                    fields: {
                        NUM: '15'
                    }
                }
            },
            {
                type: 'field_dropdown',
                name: 'UNIT',
                options: [
                    ['%', '%'],
                    ['cm', 'cm'],
                    ['pollici', 'inches']
                ]
            },
            {
                type: 'field_image',
                src: 'icons/SensorUltra.svg',
                width: 24,
                height: 24
            }
        ],
        inputsInline: true,
        colour: '#3fccf1',
        tooltip: 'flippersensors_isDistance',
        output: 'Boolean',
        extensions: ['shadow_input']
    },
    {
        type: 'flippersensors_isPressed',
        message0: '%3 %1 è %2 ?',
        args0: [
            {
                type: 'input_value',
                check: 'String',
                name: 'PORT',
                shadow: {
                    type: 'flippersensors_force-sensor-selector',
                    fields: { 'field_flippersensors_force-sensor-selector': 'A' }
                }
            },
            {
                type: 'field_dropdown',
                name: 'OPTION',
                options: [
                    ['premuto', 'pressed'],
                    ['premuto con forza', 'hard-pressed'],
                    ['rilasciato', 'released']
                ]
            },
            {
                type: 'field_image',
                src: 'icons/SensorPressure.svg',
                width: 24,
                height: 24
            }
        ],
        inputsInline: true,
        colour: '#3fccf1',
        tooltip: 'flippersensors_isPressed',
        output: 'Boolean',
        extensions: ['shadow_input']
    },
    {
        type: 'flippersensors_isReflectivity',
        message0: '%4 %1 riflesso del %2  %3 %% ?',
        args0: [
            {
                type: 'input_value',
                check: 'String',
                name: 'PORT',
                shadow: {
                    type: 'flippersensors_color-sensor-selector',
                    fields: { 'field_flippersensors_color-sensor-selector': 'A' }
                }
            },
            {
                type: 'field_dropdown',
                name: 'COMPARATOR',
                options: [
                    ['<', '<'],
                    ['=', '='],
                    ['>', '>']
                ]
            },
            {
                type: 'input_value',
                name: 'VALUE',
                value: 36,
                check: ['String', 'Number'],
                shadow: {
                    type: 'math_number',
                    fields: {
                        NUM: '50'
                    }
                }
            },
            {
                type: 'field_image',
                src: 'icons/SensorLight.svg',
                width: 24,
                height: 24
            }
        ],
        inputsInline: true,
        colour: '#3fccf1',
        tooltip: 'flippersensors_isReflectivity',
        output: 'Boolean',
        extensions: ['shadow_input']
    },
    {
        type: 'flippersensors_isTilted',
        message0: '%2 è inclinato %1 ?',
        args0: [
            {
                type: 'input_value',
                check: 'String',
                name: 'VALUE',
                shadow: {
                    type: 'flippersensors_custom-tilted',
                    fields: {
                        'field_flippersensors_custom-tilted': '1'
                    }
                }
            },
            {
                type: 'field_image',
                src: 'icons/SensorHub.svg',
                width: 24,
                height: 24
            }
        ],
        inputsInline: true,
        colour: '#3fccf1',
        tooltip: 'flippersensors_isTilted',
        output: 'Boolean',
        extensions: ['shadow_input']
    },
    {
        type: 'flippersensors_ismotion',
        message0: '%2 è %1 ?',
        args0: [
            {
                type: 'field_dropdown',
                name: 'MOTION',
                options: [
                    ['scosso', 'shake'],
                    ['toccato', 'tapped'],
                    ['in caduta', 'falling']
                ]
            },
            {
                type: 'field_image',
                src: 'icons/SensorHub.svg',
                width: 24,
                height: 24
            }
        ],
        inputsInline: true,
        colour: '#3fccf1',
        tooltip: 'flippersensors_ismotion',
        output: 'Boolean',
        extensions: ['shadow_input']
    },
    {
        type: 'flippersensors_isorientation',
        message0: '%2 %1 è su?',
        args0: [
            {
                type: 'field_dropdown',
                name: 'ORIENTATION',
                options: [
                    ['parte anteriore', 'front'],
                    ['parte posteriore', 'back'],
                    ['parte superiore', 'top'],
                    ['parte inferiore', 'bottom'],
                    ['lato sinistro', 'left side'],
                    ['lato destro', 'right side']
                ]
            },
            {
                type: 'field_image',
                src: 'icons/SensorHub.svg',
                width: 24,
                height: 24
            }
        ],
        inputsInline: true,
        colour: '#3fccf1',
        tooltip: 'flippersensors_isorientation',
        output: 'Boolean',
        extensions: ['shadow_input']
    },
    {
        type: 'flippersensors_orientationAxis',
        message0: '%2 angolo di %1',
        args0: [
            {
                type: 'field_dropdown',
                name: 'AXIS',
                options: [
                    ['inclinazione', 'pitch'],
                    ['rotazione', 'roll'],
                    ['imbardata', 'yaw']
                ]
            },
            {
                type: 'field_image',
                src: 'icons/SensorHub.svg',
                width: 24,
                height: 24
            }
        ],
        inputsInline: true,
        colour: '#3fccf1',
        tooltip: 'flippersensors_orientationAxis',
        output: 'Number',
        extensions: ['shadow_input']
    },
    {
        type: 'flippersensors_reflectivity',
        message0: '%2 %1 luce riflessa',
        args0: [
            {
                type: 'input_value',
                check: 'String',
                name: 'PORT',
                shadow: {
                    type: 'flippersensors_color-sensor-selector',
                    fields: { 'field_flippersensors_color-sensor-selector': 'A' }
                }
            },
            {
                type: 'field_image',
                src: 'icons/SensorLight.svg',
                width: 24,
                height: 24
            }
        ],
        inputsInline: true,
        colour: '#3fccf1',
        tooltip: 'flippersensors_reflectivity',
        output: 'Number',
        extensions: ['shadow_input']
    },
    {
        type: 'flippersensors_resetTimer',
        message0: 'reimposta timer',
        args0: [],
        colour: '#3fccf1',
        tooltip: 'flippersensors_resetTimer',
        previousStatement: null,
        nextStatement: null,
        extensions: ['shadow_input']
    },
    {
        type: 'flippersensors_resetYaw',
        message0: '%1 imposta angolo di imbardata su 0',
        args0: [
            {
                type: 'field_image',
                src: 'icons/SensorHub.svg',
                width: 24,
                height: 24
            }
        ],
        inputsInline: true,
        colour: '#3fccf1',
        tooltip: 'flippersensors_resetYaw',
        previousStatement: null,
        nextStatement: null,
        extensions: ['shadow_input']
    },
    {
        type: 'flippersensors_timer',
        message0: 'timer',
        args0: [],
        colour: '#3fccf1',
        tooltip: 'flippersensors_timer',
        output: 'Number',
        extensions: ['shadow_input']
    },
    {
        type: 'flippersound_beep',
        message0: '%2 avvia riproduzione segnale acustico %1',
        args0: [
            {
                type: 'input_value',
                check: ['String', 'Number'],
                name: 'NOTE',
                shadow: {
                    type: 'flippersound_custom-piano',
                    fields: {
                        'field_flippersound_custom-piano': '60'
                    }
                }
            },
            {
                type: 'field_image',
                src: 'icons/Light.svg',
                width: 24,
                height: 24
            }
        ],
        inputsInline: true,
        colour: '#c061f1',
        tooltip: 'flippersound_beep',
        previousStatement: null,
        nextStatement: null,
        extensions: ['shadow_input']
    },
    {
        type: 'flippersound_beepForTime',
        message0: '%3 riproduci segnale acustico %1 per %2 secondi',
        args0: [
            {
                type: 'input_value',
                name: 'NOTE',
                check: ['String', 'Number'],
                value: 22,
                shadow: {
                    type: 'flippersound_custom-piano',
                    fields: {
                        'field_flippersound_custom-piano': '60'
                    }
                }
            },
            {
                type: 'input_value',
                name: 'DURATION',
                value: 10,
                check: ['String', 'Number'],
                shadow: {
                    type: 'math_number',
                    fields: {
                        NUM: '0.2'
                    }
                }
            },
            {
                type: 'field_image',
                src: 'icons/Light.svg',
                width: 24,
                height: 24
            }
        ],
        inputsInline: true,
        colour: '#c061f1',
        tooltip: 'flippersound_beepForTime',
        previousStatement: null,
        nextStatement: null,
        extensions: ['shadow_input']
    },
    {
        type: 'flippersound_playSound',
        message0: 'avvia suono %1',
        args0: [
            {
                type: 'input_value',
                check: 'String',
                name: 'SOUND',
                shadow: {
                    type: 'flippersound_sound-selector',
                    fields: {
                        'field_flippersound_sound-selector':
                            '{"name":"Cat Meow 1","location":"device"}'
                    }
                }
            }
        ],
        inputsInline: true,
        colour: '#c061f1',
        tooltip: 'flippersound_playSound',
        previousStatement: null,
        nextStatement: null,
        extensions: ['shadow_input']
    },
    {
        type: 'flippersound_playSoundUntilDone',
        message0: 'riproduci suono %1 fino al completamento dell\'operazione',
        args0: [
            {
                type: 'input_value',
                check: 'String',
                name: 'SOUND',
                shadow: {
                    type: 'flippersound_sound-selector',
                    fields: {
                        'field_flippersound_sound-selector':
                            '{"name":"Cat Meow 1","location":"device"}'
                    }
                }
            }
        ],
        inputsInline: true,
        colour: '#c061f1',
        tooltip: 'flippersound_playSoundUntilDone',
        previousStatement: null,
        nextStatement: null,
        extensions: ['shadow_input']
    },
    {
        type: 'flippersound_stopSound',
        message0: 'arresta tutti i suoni',
        args0: [],
        colour: '#c061f1',
        tooltip: 'flippersound_stopSound',
        previousStatement: null,
        nextStatement: null,
        extensions: ['shadow_input']
    },
    {
        type: 'operator_add',
        message0: '%1 + %2',
        args0: [
            {
                type: 'input_value',
                name: 'NUM1'
            },
            {
                type: 'input_value',
                name: 'NUM2'
            }
        ],
        inputsInline: true,
        output: 'Number',
        colour: '#00b94d',
        extensions: ['shadow_input']
    },
    {
        type: 'operator_and',
        message0: '%1 e %2',
        args0: [
            {
                type: 'input_value',
                name: 'OPERAND1',
                check: 'Boolean'
            },
            {
                type: 'input_value',
                name: 'OPERAND2',
                check: 'Boolean'
            }
        ],
        inputsInline: true,
        output: 'Boolean',
        colour: '#00b94d',
        extensions: ['shadow_input']
    },
    {
        type: 'operator_contains',
        message0: '%1 contiene %2?',
        args0: [
            {
                type: 'input_value',
                name: 'STRING1',
                check: 'String',
                shadow: {
                    type: 'text',
                    fields: {
                        TEXT: 'mela'
                    }
                }
            },
            {
                type: 'input_value',
                name: 'STRING2',
                check: 'String',
                shadow: {
                    type: 'text',
                    fields: {
                        TEXT: 'a'
                    }
                }
            }
        ],
        inputsInline: true,
        output: 'Boolean',
        colour: '#00b94d',
        extensions: ['shadow_input']
    },
    {
        type: 'operator_divide',
        message0: '%1 / %2',
        args0: [
            {
                type: 'input_value',
                name: 'NUM1'
            },
            {
                type: 'input_value',
                name: 'NUM2'
            }
        ],
        inputsInline: true,
        output: 'Number',
        colour: '#00b94d',
        extensions: ['shadow_input']
    },
    {
        type: 'operator_equals',
        message0: '%1 = %2',
        args0: [
            {
                type: 'input_value',
                name: 'OPERAND1'
            },
            {
                type: 'input_value',
                name: 'OPERAND2'
            }
        ],
        inputsInline: true,
        output: 'Boolean',
        colour: '#00b94d',
        extensions: ['shadow_input']
    },
    {
        type: 'operator_gt',
        message0: '%1 > %2',
        args0: [
            {
                type: 'input_value',
                name: 'OPERAND1'
            },
            {
                type: 'input_value',
                name: 'OPERAND2'
            }
        ],
        inputsInline: true,
        output: 'Boolean',
        colour: '#00b94d',
        extensions: ['shadow_input']
    },
    {
        type: 'operator_join',
        message0: 'unisci %1 %2',
        args0: [
            {
                type: 'input_value',
                name: 'STRING1',
                check: 'String',
                shadow: {
                    type: 'text',
                    fields: {
                        TEXT: 'mela'
                    }
                }
            },
            {
                type: 'input_value',
                name: 'STRING2',
                shadow: {
                    type: 'text',
                    fields: {
                        TEXT: 'banana'
                    }
                }
            }
        ],
        inputsInline: true,
        output: 'String',
        colour: '#00b94d',
        extensions: ['shadow_input']
    },
    {
        type: 'operator_length',
        message0: 'lunghezza di %1',
        args0: [
            {
                type: 'input_value',
                name: 'STRING',
                check: 'String',
                shadow: {
                    type: 'text',
                    fields: {
                        TEXT: 'mela'
                    }
                }
            }
        ],
        inputsInline: true,
        output: 'Number',
        colour: '#00b94d',
        extensions: ['shadow_input']
    },
    {
        type: 'operator_letter_of',
        message0: 'lettera %1 di %2',
        args0: [
            {
                type: 'input_value',
                name: 'LETTER',
                shadow: {
                    type: 'math_whole_number',
                    fields: {
                        NUM: '1'
                    }
                }
            },
            {
                type: 'input_value',
                name: 'STRING',
                check: 'String',
                shadow: {
                    type: 'text',
                    fields: {
                        TEXT: 'mela'
                    }
                }
            }
        ],
        inputsInline: true,
        output: 'String',
        colour: '#00b94d',
        extensions: ['shadow_input']
    },
    {
        type: 'operator_lt',
        message0: '%1 < %2',
        args0: [
            {
                type: 'input_value',
                name: 'OPERAND1'
            },
            {
                type: 'input_value',
                name: 'OPERAND2'
            }
        ],
        inputsInline: true,
        output: 'Boolean',
        colour: '#00b94d',
        extensions: ['shadow_input']
    },
    {
        type: 'operator_mathop',
        message0: '%1 di %2',
        args0: [
            {
                type: 'field_dropdown',
                name: 'OPERATOR',
                options: [
                    ['valore assoluto', 'abs'],
                    ['intero inferiore', 'floor'],
                    ['intero superiore', 'ceiling'],
                    ['radice quadrata', 'sqrt'],
                    ['sin', 'sin'],
                    ['cos', 'cos'],
                    ['tan', 'tan'],
                    ['asin', 'asin'],
                    ['acos', 'acos'],
                    ['atan', 'atan'],
                    ['ln', 'ln'],
                    ['log', 'log'],
                    ['e ^', 'e ^'],
                    ['10 ^', '10 ^']
                ]
            },
            {
                type: 'input_value',
                name: 'NUM'
            }
        ],
        inputsInline: true,
        output: 'Number',
        colour: '#00b94d',
        extensions: ['shadow_input']
    },
    {
        type: 'operator_mod',
        message0: '%1 mod %2',
        args0: [
            {
                type: 'input_value',
                name: 'NUM1'
            },
            {
                type: 'input_value',
                name: 'NUM2'
            }
        ],
        inputsInline: true,
        output: 'Number',
        colour: '#00b94d',
        extensions: ['shadow_input']
    },
    {
        type: 'operator_multiply',
        message0: '%1 * %2',
        args0: [
            {
                type: 'input_value',
                name: 'NUM1'
            },
            {
                type: 'input_value',
                name: 'NUM2'
            }
        ],
        inputsInline: true,
        output: 'Number',
        colour: '#00b94d',
        extensions: ['shadow_input']
    },
    {
        type: 'operator_not',
        message0: 'non %1',
        args0: [
            {
                type: 'input_value',
                name: 'OPERAND',
                check: 'Boolean'
            }
        ],
        inputsInline: true,
        output: 'Boolean',
        colour: '#00b94d',
        extensions: ['shadow_input']
    },
    {
        type: 'operator_or',
        message0: '%1 o %2',
        args0: [
            {
                type: 'input_value',
                name: 'OPERAND1',
                check: 'Boolean'
            },
            {
                type: 'input_value',
                name: 'OPERAND2',
                check: 'Boolean'
            }
        ],
        inputsInline: true,
        output: 'Boolean',
        colour: '#00b94d',
        extensions: ['shadow_input']
    },
    {
        type: 'operator_random',
        message0: 'scegli a caso da %1 a %2',
        args0: [
            {
                type: 'input_value',
                name: 'FROM'
            },
            {
                type: 'input_value',
                name: 'TO'
            }
        ],
        inputsInline: true,
        output: 'Number',
        colour: '#00b94d',
        extensions: ['shadow_input']
    },
    {
        type: 'operator_round',
        message0: 'arrotonda %1',
        args0: [
            {
                type: 'input_value',
                name: 'NUM'
            }
        ],
        inputsInline: true,
        output: 'Number',
        colour: '#00b94d',
        extensions: ['shadow_input']
    },
    {
        type: 'operator_subtract',
        message0: '%1 - %2',
        args0: [
            {
                type: 'input_value',
                name: 'NUM1'
            },
            {
                type: 'input_value',
                name: 'NUM2'
            }
        ],
        inputsInline: true,
        output: 'Number',
        colour: '#00b94d',
        extensions: ['shadow_input']
    },
    {
        type: 'sound_changeeffectby',
        message0: 'cambia effetto %1 di %2',
        args0: [
            {
                type: 'field_dropdown',
                name: 'EFFECT',
                options: [
                    ['intonazione', 'PITCH'],
                    ['bilanciamento sinistra/destra', 'PAN']
                ]
            },
            {
                type: 'input_value',
                name: 'VALUE',
                check: ['String', 'Number']
            }
        ],
        inputsInline: true,
        previousStatement: null,
        nextStatement: null,
        colour: '#c061f1',
        extensions: ['shadow_input']
    },
    {
        type: 'sound_changevolumeby',
        message0: 'cambia volume di %1',
        args0: [
            {
                type: 'input_value',
                name: 'VOLUME',
                check: ['String', 'Number']
            }
        ],
        inputsInline: true,
        previousStatement: null,
        nextStatement: null,
        colour: '#c061f1',
        extensions: ['shadow_input']
    },
    {
        type: 'sound_cleareffects',
        message0: 'cancella effetti sonori',
        previousStatement: null,
        nextStatement: null,
        colour: '#c061f1',
        extensions: ['shadow_input']
    },
    {
        type: 'sound_seteffectto',
        message0: 'imposta effetto %1 su %2',
        args0: [
            {
                type: 'field_dropdown',
                name: 'EFFECT',
                options: [
                    ['intonazione', 'PITCH'],
                    ['bilanciamento sinistra/destra', 'PAN']
                ]
            },
            {
                type: 'input_value',
                name: 'VALUE',
                check: ['String', 'Number']
            }
        ],
        inputsInline: true,
        previousStatement: null,
        nextStatement: null,
        colour: '#c061f1',
        extensions: ['shadow_input']
    },
    {
        type: 'sound_setvolumeto',
        message0: 'imposta volume sul %1%',
        args0: [
            {
                type: 'input_value',
                name: 'VOLUME',
                check: ['String', 'Number']
            }
        ],
        inputsInline: true,
        previousStatement: null,
        nextStatement: null,
        colour: '#c061f1',
        extensions: ['shadow_input']
    },
    {
        type: 'sound_volume',
        message0: 'volume',
        checkboxInFlyout: true,
        output: 'Number',
        colour: '#c061f1',
        extensions: ['shadow_input']
    }
];
