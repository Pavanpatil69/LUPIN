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
                            scaleMobile: 1.0,
                            backgroundColor: 0x1a1a1a,
                            color1: 0xff0000,
                            color2: 0xffff00,
                            wingSpan: 20.0,
                            speedLimit: 4.0,
                            separation: 50.0,
                        });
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
            style={{ zIndex: 0, backgroundColor: "#1a1a1a" }}
        />
    );
}
