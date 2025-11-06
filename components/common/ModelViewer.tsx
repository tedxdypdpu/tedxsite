// ModelViewer.tsx
import { Canvas, useFrame, useLoader, useThree } from "@react-three/fiber";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { useRef, useEffect, useState } from "react";
import * as THREE from "three";
import { OrbitControls, ScrollControls, SoftShadows, useAnimations, useGLTF, useScroll } from "@react-three/drei";
import { EffectComposer, TiltShift2 } from "@react-three/postprocessing"
import { usePathname } from "next/navigation";


// when scroll/mouse changes

function RotatingModel() {
    const groupRef = useRef<THREE.Group>(null);

    const scroll = useScroll()

    const pathname = usePathname()
    // Load GLB/GLTF file
    const { scene, animations } = useLoader(GLTFLoader, "/models/kintsugi_hd_compressed.glb");
    const { ref, actions } = useAnimations(animations, groupRef)
    useEffect(() => {

        console.log(scroll.offset)
    },[scroll])
    useEffect(() => {
        if (scroll?.el) {
            scroll.el.scrollTo(0, 0);
            scroll.offset = 0; // reset normalized scroll position
        }
    }, [pathname, scroll]);
    useEffect(() => {
        if (!actions) return
        Object.values(actions)
            .filter((action): action is THREE.AnimationAction => action !== undefined)
            .forEach(action => {
                console.log("Animation Play", action.reset().play().paused)
                action.reset().play().paused = true
            })
    }, [actions])


    useFrame(() => {
        Object.values(actions)
            .filter((action): action is THREE.AnimationAction => action !== undefined)
            .forEach(action => {
                // console.log("Scroll Offset", scroll.offset)  
                action.time = action.getClip().duration * scroll.offset
            })
    })

    // Boost emissive glow of cracks
    useEffect(() => {
        scene.traverse((obj: any) => {
            if (obj.isMesh && obj.material) {
                obj.material.emissiveIntensity = 3; // stronger cracks glow
                obj.material.roughness = 0.8; // keep rock surface matte
                obj.material.metalness = 0.1; // avoid too shiny
            }
        });
    }, [scene])

    useEffect(() => {
        return () => {
            scene.traverse((obj: any) => {
                if (obj.isMesh) {
                    obj.geometry.dispose()
                    if (Array.isArray(obj.material)) {
                        obj.material.forEach((m: any) => m.dispose())
                    } else {
                        obj.material.dispose()
                    }
                }
            })
        }
    }, [scene])

    useEffect(() => {
        if (!actions) return;
        Object.values(actions)
            .filter((a): a is THREE.AnimationAction => a !== undefined)
            .forEach(action => {
                action.reset().paused = true;
                action.time = 0; // 👈 resets to start
            });
    }, [actions]);

    const mouse = useRef({ x: 0, y: 0 });

    useEffect(() => {
        const handleMouseMove = (event: MouseEvent) => {
            mouse.current.x = (event.clientX / window.innerWidth) * 2 - 1;
            mouse.current.y = (event.clientY / window.innerHeight) * 2 - 1;
        };
        window.addEventListener("mousemove", handleMouseMove);
        return () => window.removeEventListener("mousemove", handleMouseMove);
    }, []);

    useFrame(() => {
        if (groupRef.current) {
            groupRef.current.rotation.y = mouse.current.x * Math.PI * 0.6;
            groupRef.current.rotation.x = (40 + mouse.current.y * Math.PI * 0.1);
        }
    });


    return (
        <group ref={groupRef} position={[0, 1.7, 0]}>
            <primitive object={scene} castShadow={false} />
        </group>
    );
}

useGLTF.preload("/models/kintsugi_hd_compressed.glb")

export default function ModelViewer() {
    const [cameraPos, setCameraPos] = useState<[number, number, number]>([0, 10, 9])
    const pathname = usePathname()


    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth < 768) {
                // mobile/tablet → zoom out
                setCameraPos([0, 12, 11]);
            } else {
                // desktop
                setCameraPos([0, 10, 9]);
            }
        };

        handleResize(); // run on mount
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    return (
        <div style={{ height: "120vh", width: "100vw" }} className="absolute top-0 left-0">
            <Canvas
                camera={{ position: cameraPos, fov: 25 }}
                shadows
                key={pathname}
                gl={{
                    antialias: true,
                    alpha: false,
                    powerPreference: "high-performance",
                    toneMapping: THREE.ACESFilmicToneMapping,
                }}
                onCreated={({ gl }) => {
                    gl.setClearColor(new THREE.Color("#000")); // deep navy background like reference
                }}
            >
                {/* Global soft ambient so rock is not too dark */}
                <ambientLight intensity={0.0} />

                {/* Key Light (strong, warm front) */}
                <spotLight
                    position={[6, 10, 10]}
                    angle={0.5}
                    penumbra={0.5}
                    intensity={14}
                    color={"#A6810B"}
                    castShadow
                />

                {/* Fill Light (cooler tone, side fill) */}
                <pointLight
                    position={[-6, 3, -4]}
                    intensity={12.5}
                    color={"#A6810B"}
                />

                {/* <fog attach="fog" args={["#f0f0f0", 0, 70]} /> */}
                <directionalLight intensity={0.3} position={[-5, 5, 5]} castShadow shadow-mapSize={512} shadow-bias={-0.0001} />



                <EffectComposer multisampling={0}>
                    <TiltShift2 blur={0.4} />
                </EffectComposer>

                {/* Rim/Back Light for silhouette */}
                <directionalLight
                    position={[0, 6, -10]}
                    intensity={1}
                    color={"A6810B"}
                />

                {/* Extra soft fill from below (to reveal cracks) */}
                <pointLight
                    position={[0, -3, 0]}
                    intensity={1.2}
                    color={"#ff9bd3"}
                />

                {/* Model */}
                <ScrollControls key={pathname} pages={3} damping={0.2} maxSpeed={200}>
                    <RotatingModel />
                </ScrollControls>

            </Canvas>
        </div>
    );
}
