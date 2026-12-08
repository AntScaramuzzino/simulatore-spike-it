<script lang="ts">
    import { boundaryStore } from '$lib/spike/scene';
    import { createEventDispatcher, onDestroy, onMount } from 'svelte';
    import { WebGL, type MapTexture } from '$lib/ldraw/gl';
    import { brickColour, type Quad } from '$lib/ldraw/components';
    import { type SceneStore, type SceneObject } from '$lib/spike/scene';
    import * as m4 from '$lib/ldraw/m4';

    export let id: string;
    export let scene: SceneStore;
    export let enabled = true;
    export let select: string | undefined = undefined;
    export let camera: 'top' | 'left' | 'right' | 'front' | 'back' | 'adaptive';
    export let robotFocus = false;
    export let tilt = true;
    export let rotate = false;
    export let unresolved: string[] = [];
    export let dimMap = false;
    // Vista libera e spostamento del robot con mouse o dita
    export let interactive = false;

    const dispatch = createEventDispatcher();
    let zoom = 1.0;
    let yawOffset = 0.0;
    let pitchOffset = 0.0;
    let panX = 0.0;
    let panZ = 0.0;
    let basePitch = 0.0;
    let viewMatrix: m4.Matrix4 | null = null;
    let lastMap: Blob | undefined = undefined;
    let canvasElement: HTMLCanvasElement | null = null;
    type DragMode = 'none' | 'orbit' | 'pan' | 'robot' | 'pinch';
    let dragMode: DragMode = 'none';
    let lastX = 0;
    let lastY = 0;
    let grabOffset = { x: 0, z: 0 };
    let panAnchor: { x: number; z: number } | null = null;
    let pinchDistance = 0;
    const pointers = new Map<number, { x: number; y: number }>();

    export function resetView() {
        zoom = 1.0;
        yawOffset = 0.0;
        pitchOffset = 0.0;
        panX = 0.0;
        panZ = 0.0;
    }

    function presetChanged(..._args: unknown[]) {
        yawOffset = 0.0;
        pitchOffset = 0.0;
        panX = 0.0;
        panZ = 0.0;
    }

    function groundPoint(clientX: number, clientY: number): { x: number; z: number } | null {
        if (!gl || !viewMatrix || !canvasElement) {
            return null;
        }
        const rect = canvasElement.getBoundingClientRect();
        if (rect.width <= 0 || rect.height <= 0) {
            return null;
        }
        const nx = ((clientX - rect.left) / rect.width) * 2.0 - 1.0;
        const ny = 1.0 - ((clientY - rect.top) / rect.height) * 2.0;
        const inverse = m4.inverse(m4.multiply(gl.projectionMatrix, viewMatrix));
        const near = m4.transformVector(inverse, [nx, ny, -1.0, 1.0]);
        const far = m4.transformVector(inverse, [nx, ny, 1.0, 1.0]);
        if (Math.abs(near[3]) < 1e-9 || Math.abs(far[3]) < 1e-9) {
            return null;
        }
        const a = [near[0] / near[3], near[1] / near[3], near[2] / near[3]];
        const b = [far[0] / far[3], far[1] / far[3], far[2] / far[3]];
        const dy = a[1] - b[1];
        if (Math.abs(dy) < 1e-9) {
            return null;
        }
        const t = a[1] / dy;
        if (!isFinite(t) || t < 0.0 || t > 1.0) {
            return null;
        }
        return { x: a[0] + (b[0] - a[0]) * t, z: a[2] + (b[2] - a[2]) * t };
    }

    function robotRadius(): number {
        const compiled = scene.robot?.compiled;
        if (!compiled) {
            return 150.0;
        }
        const dx = compiled.bbox.max.x - compiled.bbox.min.x;
        const dz = compiled.bbox.max.z - compiled.bbox.min.z;
        return Math.max(80.0, 0.6 * Math.sqrt(dx * dx + dz * dz));
    }

    function notifyRobot(final: boolean) {
        const robot = scene.robot;
        if (!robot || !robot.position) {
            return;
        }
        dispatch(final ? 'robotdrop' : 'robotmove', {
            x: robot.position.x,
            z: robot.position.z,
            rotation: robot.rotation ?? 0.0
        });
    }

    function pointerDown(event: PointerEvent) {
        if (!interactive || !canvasElement) {
            return;
        }
        canvasElement.setPointerCapture(event.pointerId);
        pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
        lastX = event.clientX;
        lastY = event.clientY;
        if (pointers.size == 2) {
            if (dragMode == 'robot') {
                notifyRobot(true);
            }
            const p = Array.from(pointers.values());
            pinchDistance = Math.hypot(p[0].x - p[1].x, p[0].y - p[1].y);
            dragMode = 'pinch';
            return;
        }
        const ground = groundPoint(event.clientX, event.clientY);
        const robot = scene.robot;
        if (event.button == 0 && !event.shiftKey && ground && robot && robot.position) {
            const dx = ground.x - robot.position.x;
            const dz = ground.z - robot.position.z;
            if (Math.sqrt(dx * dx + dz * dz) <= robotRadius()) {
                dragMode = 'robot';
                grabOffset = { x: -dx, z: -dz };
                return;
            }
        }
        if (event.button == 2 || event.button == 1 || event.shiftKey) {
            dragMode = 'pan';
            panAnchor = ground;
        } else {
            dragMode = 'orbit';
        }
    }

    function pointerMove(event: PointerEvent) {
        if (!interactive || dragMode == 'none' || !pointers.has(event.pointerId)) {
            return;
        }
        pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
        if (dragMode == 'pinch') {
            if (pointers.size >= 2) {
                const p = Array.from(pointers.values());
                const d = Math.hypot(p[0].x - p[1].x, p[0].y - p[1].y);
                if (pinchDistance > 0 && d > 0) {
                    zoom = Math.min(6.0, Math.max(0.05, (zoom * pinchDistance) / d));
                }
                pinchDistance = d;
            }
            return;
        }
        const dx = event.clientX - lastX;
        const dy = event.clientY - lastY;
        lastX = event.clientX;
        lastY = event.clientY;
        if (dragMode == 'orbit') {
            yawOffset += dx * 0.4;
            let pitch = basePitch + pitchOffset + dy * 0.3;
            pitch = Math.min(90.0, Math.max(5.0, pitch));
            pitchOffset = pitch - basePitch;
        } else if (dragMode == 'pan') {
            const ground = groundPoint(event.clientX, event.clientY);
            if (ground && panAnchor) {
                panX += panAnchor.x - ground.x;
                panZ += panAnchor.z - ground.z;
            }
        } else if (dragMode == 'robot') {
            const ground = groundPoint(event.clientX, event.clientY);
            const robot = scene.robot;
            if (ground && robot && robot.position) {
                robot.position.x = ground.x + grabOffset.x;
                robot.position.z = ground.z + grabOffset.z;
                notifyRobot(false);
            }
        }
    }

    function pointerUp(event: PointerEvent) {
        if (!interactive) {
            return;
        }
        pointers.delete(event.pointerId);
        if (dragMode == 'robot') {
            notifyRobot(true);
        }
        if (pointers.size == 0) {
            dragMode = 'none';
        } else if (dragMode == 'pinch') {
            dragMode = 'none';
            pointers.clear();
        }
        panAnchor = null;
    }

    function wheel(event: WheelEvent) {
        if (!interactive) {
            return;
        }
        event.preventDefault();
        if (dragMode == 'robot' && scene.robot) {
            // Mentre si trascina il robot, la rotellina lo gira
            const step = event.deltaY > 0 ? 5.0 : -5.0;
            scene.robot.rotation = (((scene.robot.rotation ?? 0.0) + step) % 360.0 + 360.0) % 360.0;
            notifyRobot(false);
            return;
        }
        zoom = Math.min(6.0, Math.max(0.05, zoom * Math.exp(event.deltaY * 0.0012)));
    }

    function contextMenu(event: MouseEvent) {
        if (interactive) {
            event.preventDefault();
        }
    }

    function doubleClick() {
        if (interactive) {
            resetView();
        }
    }

    let canRender = false;
    let gl: WebGL | undefined;
    let droppedFrames = 0;
    let lastFrame: number = 0;
    let angle = 0;
    let mapTexture: MapTexture | null = null;
    let brown = brickColour('86');
    let red = brickColour('4');

    function doRender(timestamp: number) {
        const frameTime = timestamp - lastFrame;
        // Aim for 30 fps
        const frames = Math.round(frameTime / 33);
        if (frames > 1 && lastFrame > 0) {
            droppedFrames++;
            // TODO: Drop the model detail
        }
        lastFrame = timestamp;
        renderScene();
        if (canRender && enabled) {
            requestAnimationFrame(doRender);
        } else {
            lastFrame = 0;
        }
    }

    function queueRender() {
        if (!canRender) {
            return;
        }
        requestAnimationFrame(doRender);
    }

    function renderScene() {
        if (!gl) {
            return;
        }

        let leftBarrierHit = false;
        let rightBarrierHit = false;
        let bottomBarrierHit = false;
        let topBarrierHit = false;
        gl.resizeToFit();
        gl.setModelIdentity();
        gl.clearColour(0.07, 0.09, 0.15);
        gl.clear();
        if (robotFocus) {
            gl.translate(0, 0, -3 * zoom);
        } else {
            gl.translate(0, 0, -30 * zoom);
        }
        // Make unit meters
        gl.scale(0.01);

        basePitch = 0.0;
        if (tilt) {
            if (robotFocus) {
                basePitch = 30.0;
            } else {
                basePitch = 45.0;
            }
        }
        if (camera == 'top') {
            basePitch += 90.0;
        }
        if (tilt || pitchOffset != 0.0) {
            gl.rotate(basePitch - (camera == 'top' ? 90.0 : 0.0) + pitchOffset, 1.0, 0.0, 0.0);
        }
        if (camera == 'adaptive') {
            if (gl.getCanvasAspect() >= 1.0) {
                gl.rotate(0, 0.0, 1.0, 0.0);
            } else {
                gl.rotate(90, 0.0, 1.0, 0.0);
            }
        } else if (camera == 'top') {
            gl.rotate(90, 1.0, 0.0, 0.0);
        } else if (camera == 'left') {
            gl.rotate(90, 0.0, 1.0, 0.0);
        } else if (camera == 'right') {
            gl.rotate(-90, 0.0, 1.0, 0.0);
        } else if (camera == 'front') {
            gl.rotate(0, 0.0, 1.0, 0.0);
        } else if (camera == 'back') {
            gl.rotate(180, 0.0, 1.0, 0.0);
        }
        if (rotate) {
            gl.rotate(angle, 0.0, 1.0, 0.0);
        }
        if (yawOffset != 0.0) {
            gl.rotate(yawOffset, 0.0, 1.0, 0.0);
        }
        if (panX != 0.0 || panZ != 0.0) {
            gl.translate(-panX, 0.0, -panZ);
        }
        if (scene.robot && scene.robot.compiled && mapTexture) {
            const w = mapTexture.width / 2;
            const h = mapTexture.height / 2;
            const obj = scene.robot;
            const bbox = scene.robot.compiled.bbox;
            let sphereIntersect = false;
            const cx = 0.5 * (bbox.min.x + bbox.max.x);
            const cy = 0.5 * (bbox.min.y + bbox.max.y);
            const cz = 0.5 * (bbox.min.z + bbox.max.z);
            let matrix = m4.identity();
            if (obj.position) {
                matrix = m4.translate(matrix, obj.position.x, obj.position.y, obj.position.z);
            }
            if (obj.rotation) {
                //matrix = m4.axisRotate(matrix, [0.0, 1.0, 0.0], obj.rotation);
            }

            // Check bounding sphere first
            const c = m4.transformVector(matrix, [cx, cy, cz, 1.0]);
            if ((c[0] + w) * (c[0] + w) < bbox.radius) {
                sphereIntersect = true;
                // check bbox, left
            } else if ((c[0] - w) * (c[0] - w) < bbox.radius) {
                sphereIntersect = true;
                // check bbox, right
            } else if ((c[2] + h) * (c[2] + h) < bbox.radius) {
                sphereIntersect = true;
                // check bbox, bottom
            } else if ((c[2] - h) * (c[2] - h) < bbox.radius) {
                sphereIntersect = true;
                // check bbox, top
            }

            if (sphereIntersect) {
                // Do a quick check on min and max
                const p1 = [bbox.min.x, bbox.min.y, bbox.min.z, 1.0];
                const p2 = [bbox.max.x, bbox.min.y, bbox.min.z, 1.0];
                const p3 = [bbox.min.x, bbox.min.y, bbox.max.z, 1.0];
                const p4 = [bbox.max.x, bbox.min.y, bbox.max.z, 1.0];
                for (const p of [p1, p2, p3, p4]) {
                    const pt = m4.transformVector(matrix, p);
                    if (pt[0] < -w) {
                        leftBarrierHit = true;
                    }
                    if (pt[0] > w) {
                        rightBarrierHit = true;
                    }
                    if (pt[2] < -h) {
                        bottomBarrierHit = true;
                    }
                    if (pt[2] > h) {
                        topBarrierHit = true;
                    }
                }
            }
        }
        if (robotFocus) {
            if (scene.robot) {
                const obj = scene.robot;
                if (obj.rotation) {
                    gl.rotate(-obj.rotation, 0.0, 1.0, 0.0);
                }
                if (obj.position) {
                    gl.translate(-obj.position.x, -obj.position.y, -obj.position.z);
                }
            }
        }
        viewMatrix = m4.copy(gl.modelMatrix);
        if (mapTexture) {
            const w = mapTexture.width / 2;
            const h = mapTexture.height / 2;
            if (dimMap) {
                gl.setBrightness(0.9);
            } else {
                if (select === '#map' || select === '#all') {
                    gl.setBrightness(1.0);
                } else {
                    gl.setBrightness(0.3);
                }
            }
            gl.pushMatrix();
            gl.drawTexturedQuad(mapTexture);
            gl.popMatrix();
            if (bottomBarrierHit || topBarrierHit || leftBarrierHit || rightBarrierHit) {
                gl.setBrightness(1.0);
            }
            if ($boundaryStore.draw || $boundaryStore.collisions) {
                const quads: Quad[] = [];
                const size = 50.0 * $boundaryStore.scale;
                if (bottomBarrierHit || $boundaryStore.draw) {
                    quads.push({
                        colour: bottomBarrierHit ? red : brown,
                        p1: { x: -w, y: 0.0, z: -h },
                        p2: { x: -w, y: size, z: -h },
                        p3: { x: w, y: size, z: -h },
                        p4: { x: w, y: 0.0, z: -h }
                    });
                }
                if (topBarrierHit || $boundaryStore.draw) {
                    quads.push({
                        colour: topBarrierHit ? red : brown,
                        p1: { x: -w, y: 0.0, z: h },
                        p2: { x: -w, y: size, z: h },
                        p3: { x: w, y: size, z: h },
                        p4: { x: w, y: 0.0, z: h }
                    });
                }
                if (rightBarrierHit || $boundaryStore.draw) {
                    quads.push({
                        colour: rightBarrierHit ? red : brown,
                        p1: { x: w, y: 0.0, z: -h },
                        p2: { x: w, y: size, z: -h },
                        p3: { x: w, y: size, z: h },
                        p4: { x: w, y: 0.0, z: h }
                    });
                }
                if (leftBarrierHit || $boundaryStore.draw) {
                    quads.push({
                        colour: leftBarrierHit ? red : brown,
                        p1: { x: -w, y: 0.0, z: -h },
                        p2: { x: -w, y: size, z: -h },
                        p3: { x: -w, y: size, z: h },
                        p4: { x: -w, y: 0.0, z: h }
                    });
                }
                gl.drawQuads(quads);
            }
            gl.setBrightness(1.0);
        }
        gl.translate(0, 0, 0);
        for (const obj of scene.objects) {
            if (select === obj.name || select === '#all') {
                gl.setBrightness(1.0);
            } else {
                gl.setBrightness(0.3);
            }
            gl.pushMatrix();
            if (obj.position) {
                gl.translate(obj.position.x, obj.position.y, obj.position.z);
            }
            if (obj.rotation) {
                gl.rotate(obj.rotation, 0.0, 1.0, 0.0);
            }
            if (obj.compiled) {
                gl.drawCompiled(obj.compiled);
            } else {
                gl.drawBox(100, 100, 100);
            }
            gl.popMatrix();
            gl.setBrightness(1.0);
        }

        if (scene.robot) {
            const obj = scene.robot;
            if (select === '#robot' || select === '#all') {
                gl.setBrightness(1.0);
            } else {
                gl.setBrightness(0.3);
            }
            gl.pushMatrix();
            if (obj.position) {
                gl.translate(obj.position.x, obj.position.y, obj.position.z);
            }
            if (obj.rotation) {
                gl.rotate(obj.rotation, 0.0, 1.0, 0.0);
            }
            if (obj.compiled) {
                gl.drawCompiled(obj.compiled);
            } else {
                gl.drawBox(100, 100, 100);
            }
            gl.popMatrix();
            gl.setBrightness(1.0);
        }

        gl.flush();
        if (rotate) {
            angle = angle + 5 * 0.1;
            if (angle > 360) {
                angle = angle - 360;
            }
        } else {
            angle = 0;
        }
    }

    function checkEnabled(enabled: boolean) {
        if (enabled) {
            queueRender();
        }
    }

    async function loadMapTexture(map: Blob | undefined) {
        if (!gl) {
            mapTexture = null;
            return;
        }
        if (map === lastMap && mapTexture) {
            // Stessa immagine: non serve ricaricarla
            mapTexture.width = scene.mapWidth;
            mapTexture.height = scene.mapHeight;
            return;
        }
        lastMap = map;
        if (mapTexture) {
            gl.deleteTexture(mapTexture.texture);
        }
        if (!map) {
            mapTexture = null;
            return;
        }
        mapTexture = await gl.loadTexture(map);
        // We could get the size from the texture.
        // But better not, since it isn't real units.
        // mapWidth = mapTexture.width;
        // mapHeight = mapTexture.height;
        if (mapTexture) {
            mapTexture.width = scene.mapWidth;
            mapTexture.height = scene.mapHeight;
        }
    }

    function loadRobot(robot: SceneObject, forceCompile: boolean, unresolved: string[]) {
        if (!gl) {
            return;
        }
        if (unresolved.length > 0) {
            return;
        }
        const obj = robot;
        if (obj.bricks) {
            if (!obj.compiled || forceCompile) {
                obj.compiled = gl.compileModel(obj.bricks, { rescale: false });
            }
        }
        if (!obj.position && obj.compiled) {
            obj.position = { x: 0.0, y: -obj.compiled.bbox.min.y, z: 0.0 };
        } else if (obj.compiled && obj.position) {
            obj.position = { x: obj.position.x, y: -obj.compiled.bbox.min.y, z: obj.position.z };
        } else if (obj.compiled) {
            obj.position = { x: 0.0, y: -obj.compiled.bbox.min.y, z: 0.0 };
        }
    }

    function loadSceneItems(objects: SceneObject[], forceCompile: boolean, unresolved: string[]) {
        if (!gl) {
            return;
        }
        if (unresolved.length > 0) {
            return;
        }
        for (const obj of objects) {
            if (obj.bricks) {
                if (!obj.compiled || forceCompile) {
                    obj.compiled = gl.compileModel(obj.bricks, { rescale: false });
                }
            }
            if (!obj.position && obj.compiled) {
                obj.position = { x: 0.0, y: -obj.compiled.bbox.min.y, z: 0.0 };
            }
        }
    }

    onMount(() => {
        const canvas = document.getElementById(id);
        canvasElement = canvas as HTMLCanvasElement | null;
        if (canvas) {
            canvas.addEventListener('wheel', wheel, { passive: false });
            gl = WebGL.create(canvas as HTMLCanvasElement);
            if (gl) {
                loadSceneItems(scene.objects, false, unresolved);
                loadRobot(scene.robot, false, unresolved);
                loadMapTexture(scene.map);
            }
            canRender = true;
            queueRender();
        } else {
            console.log('No WebGL available');
        }
    });

    onDestroy(() => {
        canRender = false;
        if (mapTexture && gl) {
            gl.deleteTexture(mapTexture.texture);
            mapTexture = null;
        }
    });

    function setMapSize(scene: SceneStore) {
        if (mapTexture) {
            mapTexture.width = scene.mapWidth;
            mapTexture.height = scene.mapHeight;
        }
    }

    $: presetChanged(camera, tilt, robotFocus);
    $: checkEnabled(enabled);
    $: loadMapTexture(scene.map);
    $: setMapSize(scene);
    $: loadSceneItems(scene.objects, false, unresolved);
    $: loadRobot(scene.robot, false, unresolved);
</script>

<canvas
    {id}
    class={$$props.class}
    style={interactive ? 'touch-action: none; cursor: grab;' : ''}
    on:pointerdown={pointerDown}
    on:pointermove={pointerMove}
    on:pointerup={pointerUp}
    on:pointercancel={pointerUp}
    on:contextmenu={contextMenu}
    on:dblclick={doubleClick}
></canvas>
