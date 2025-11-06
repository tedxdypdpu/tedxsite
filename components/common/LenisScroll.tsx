// components/LenisScroll.tsx or in layout.tsx

"use client"
import { useEffect } from "react"
import Lenis from "lenis"
import {gsap} from 'gsap'

import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)
export default function LenisScroll() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 0.4,
      easing: (t) => t, // linear for smooth easing
      smooth: true,
      direction: "vertical",
      gestureDirection: "vertical",
      smoothTouch: false,
    })

    function raf(time: number) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }

    requestAnimationFrame(raf)

    // ScrollTrigger + Lenis sync
    ScrollTrigger.scrollerProxy(document.body, {
      scrollTop(value) {
        return value !== undefined ? lenis.scrollTo(value) : window.scrollY
      },
      getBoundingClientRect() {
        return {
          top: 0,
          left: 0,
          width: window.innerWidth,
          height: window.innerHeight,
        }
      },
      pinType: document.body.style.transform ? "transform" : "fixed",
    })

    lenis.on("scroll", ScrollTrigger.update)
    ScrollTrigger.defaults({ scroller: document.body })
    ScrollTrigger.refresh()
    return () => {
      lenis.destroy()
    }
  }, [])

  return null
}
