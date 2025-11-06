'use client'
import React, { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)
import { Cinzel, DM_Sans } from 'next/font/google'
import Image from 'next/image'

export const cinzel = Cinzel({
    subsets: ['latin'],
    weight: ['400', '700', '900'],
    variable: '--font-cinzel',
    display: 'swap',
})

export const dmSans = DM_Sans({
    subsets: ['latin'],
    weight: ['400', '500', '700'],
    variable: '--font-dm-sans',
    display: 'swap',
})

function Theme() {
    const infoText = useRef<HTMLParagraphElement>(null)
    const secondText = useRef<HTMLParagraphElement>(null)
    const pinSection = useRef<HTMLDivElement>(null)
    const textSlide1 = useRef<HTMLDivElement>(null)
    const textSlide2 = useRef<HTMLDivElement>(null)


    // Gsap Use Effect
    useEffect(() => {
        const wrapper1 = document.querySelector('.wrapper1') as HTMLDivElement
        wrapper1.style.maxHeight = `${secondText.current?.offsetHeight}px`
        const wrapper2 = document.querySelector('.wrapper2') as HTMLDivElement
        wrapper2.style.maxHeight = `${secondText.current?.offsetHeight}px`
        const textHeight = secondText.current?.offsetHeight as number
        gsap.to(textSlide1.current, {
            y: -textHeight,
            scrollTrigger: {
                trigger: pinSection.current,
                start: 'top 0%',
                end: "+=900",
                markers: false,
                scrub: true,
                toggleActions: 'play none none none',
            },
        })
        gsap.to(textSlide2.current, {
            y: -textHeight,
            scrollTrigger: {
                trigger: pinSection.current,
                start: 'top 0%',
                end: "+=900",
                markers: false,
                scrub: true,
                toggleActions: 'play none none none',
            },
        })
        gsap.to(secondText.current, {
            y: 0,
            opacity: 1,
            duration: 1.2,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: pinSection.current,
                start: 'top 0%',
                markers: false,
                toggleActions: 'play none none none',
            },
        })
        gsap.to(pinSection.current, {
            scrollTrigger: {
                trigger: pinSection.current,
                start: "top top",
                end: "+=900",
                pin: true,
                scrub: false,
                markers: false,
            },
        })

        // Only run this animation on desktop (not mobile)
        if (typeof window !== "undefined" && window.innerWidth >= 1024) {
            gsap.to(infoText.current, {
                y: 96 * 2,
                scrollTrigger: {
                    trigger: infoText.current,
                    start: "top top",
                    end: "+=900",
                    pin: false,
                    scrub: true,
                    markers: false,
                },
            })
        }
        return () => {
            ScrollTrigger.getAll().forEach(trigger => trigger.kill())
        }
    }, [])

    return (
        <div className='min-h-screen flex justify-center items-center lg:px-16' ref={pinSection}>
            <Image src={'/images/golden_crack.svg'} alt='Golden Crack' width={700} height={400} className='absolute top-0  lg:top-20 left-0' />
            <div className='flex lg:items-start items-center justify-start gap-10 lg:flex-row flex-col'>
                <div className={`${cinzel.className}`}>
                    <div className={`relative overflow-hidden wrapper1`}>
                        <div ref={textSlide1}>
                            <h2 className="lg:text-8xl lg:text-start text-center text-4xl font-bold leading-none">RESILIENCE</h2>
                            <h2 className="lg:text-8xl lg:text-start text-center text-4xl font-bold leading-none " ref={secondText}>
                                TRANSFORMATION
                            </h2>
                        </div>
                    </div>
                    <h2 className='lg:text-8xl lg:text-start text-center text-4xl font-bold indent-32'>STORIES</h2>
                    <div className={`relative overflow-hidden wrapper2`}>
                        <div ref={textSlide2}>
                            <h2 className="lg:text-8xl lg:text-start text-center text-4xl font-bold leading-none">CONNECTION</h2>
                            <h2 className="lg:text-8xl lg:text-start text-center text-4xl font-bold leading-none " ref={secondText}>
                                INSPIRATION
                            </h2>
                        </div>
                    </div>
                </div>

                <div>
                    <p className={`max-w-96 indent-32 text-lg lg:px-0 px-3 font-normal ${dmSans.className}`} ref={infoText}>Kintsugi teaches us that brokenness isn’t the end — it’s a beginning. This year’s theme embraces flaws, repairs, and the strength found in rebuilding.</p>
                </div>
            </div>
        </div>
    )
}

export default Theme