import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function AnimatedBG() {
    const vantaRef = useRef(null);
    const vantaEffect = useRef(null);

    useEffect(() => {
        let isMounted = true;

        const loadVanta = async () => {
            const BIRDS = (await import("vanta/dist/vanta.birds.min.js")).default;

            const timeoutId = setTimeout(() => {
                if (isMounted && vantaRef.current && !vantaEffect.current) {
                    try {
                        vantaEffect.current = BIRDS({
                            el: vantaRef.current,
                            THREE,
                            mouseControls: true,
                            touchControls: true,
                            gyroControls: true,
                            minHeight: 200.0,
                            minWidth: 200.0,
                            scale: 1.0,
                            scaleMobile: 1.2,
                            backgroundColor: 0x0d0d0d,
                            color1: 0x00ffff,
                            color2: 0xff00ff,
                            wingSpan: 25.0,
                            speedLimit: 2,
                            separation: 80.0,
                        });

                        // Optional: animate color1 and color2 for a dynamic effect
                        let colorPhase = 0;
                        function animateColors() {
                            if (!vantaEffect.current) return;
                            colorPhase += 0.01;
                            const color1 = new THREE.Color().setHSL((Math.sin(colorPhase) + 1) / 2, 1, 0.5);
                            const color2 = new THREE.Color().setHSL((Math.cos(colorPhase) + 1) / 2, 1, 0.5);
                            vantaEffect.current.setOptions({
                                color1: color1.getHex(),
                                color2: color2.getHex(),
                            });
                            requestAnimationFrame(animateColors);
                        }
                        animateColors();

                    } catch (err) {
                        console.error("Vanta initialization failed:", err);
                    }
                }
            }, 500);

            return () => clearTimeout(timeoutId);
        };

        loadVanta();

        return () => {
            isMounted = false;
            if (vantaEffect.current) vantaEffect.current.destroy();
        };
    }, []);

    return (
        <div
            ref={vantaRef}
            className="fixed top-0 left-0 w-full h-full"
            style={{ zIndex: 0, backgroundColor: "#0d0d0d" }}
        />
    );
}
