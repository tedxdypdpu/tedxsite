"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollSmoother } from "gsap/ScrollSmoother";

gsap.registerPlugin(ScrollSmoother);

export default function SmoothScroll() {
    useEffect(() => {
        // Ensure this only runs on client
        if (typeof window !== "undefined") {
            ScrollSmoother.create({
                smooth: 1.5, // duration of the smooth scroll
                effects: false, // looks for data-speed & data-lag
            });

            gsap.set("#bg-video", { position: "fixed" });
        }
    }, []);
    return null
}
