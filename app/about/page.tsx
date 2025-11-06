'use client'
import Header from '@/components/common/Header'
import Image from 'next/image'
import React, { useEffect, useRef, useState } from 'react'
import SplitType from 'split-type'
import { gsap } from "gsap";

import { ScrollTrigger } from "gsap/ScrollTrigger";
// ScrollSmoother requires ScrollTrigger
import { ScrollSmoother } from "gsap/ScrollSmoother";
import Footer from '@/components/common/Footer'
import Lenis from 'lenis'
import Link from 'next/link'


gsap.registerPlugin(ScrollTrigger)
gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

function page() {
  const textRef = useRef<HTMLParagraphElement>(null)
  const aboutTextRef = useRef<HTMLParagraphElement>(null)

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smooth: true,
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

    // animations
    const el = textRef.current
    const el2 = aboutTextRef.current
    if (!el || !el2) return

    const split = new SplitType(el, { types: "words" })
    const split2 = new SplitType(el2, { types: "words" })
    const linkEl = el2.querySelectorAll('.link-word') as HTMLElement | null;

    let linkSplit: SplitType | null = null


    if (linkEl) {
      linkSplit = new SplitType(linkEl, { types: 'chars' })
    }
    gsap.fromTo(
      split.words,
      { color: "rgba(255,255,255,0.4)" },
      {
        color: "rgba(255,255,255,1)",
        duration: 0.6,
        stagger: 0.04,
        ease: "power1.out",
        scrollTrigger: {
          trigger: el,
          start: "top 50%",
          end: "top 0%",
          scrub: 0.5,
        },
      }
    )

    gsap.fromTo(
      split2.words,
      { color: "rgba(255,255,255,0.4)" },
      {
        color: "rgba(255,255,255,1)",
        duration: 0.6,
        stagger: 0.04,
        ease: "power1.out",
        scrollTrigger: {
          trigger: el2,
          start: "top 50%",
          end: "40% 25%",
          scrub: 0.5,
        },
      }
    )
    console.log(linkSplit)
    if (linkSplit) {
      gsap.fromTo(
        linkSplit.chars,
        { textDecoration:"underline" },
        {
          textDecoration:"underline",
          duration: 0.6,
          stagger: 0.04,
          ease: "power1.out",
          scrollTrigger: {
            trigger: el2,
            start: "top 50%",
            end: "40% 25%",
            scrub: 0.5,
          },
        }
      )
    }
    // 🧹 Cleanup on unmount
    return () => {
      split.revert()
      split2.revert()

      // Kill ScrollTriggers
      ScrollTrigger.getAll().forEach(trigger => trigger.kill())

      // Kill Lenis loop + events
      lenis.destroy()

      // Reset scrollerProxy
      ScrollTrigger.scrollerProxy(document.body, null as any)
    }
  }, [])

  return (
    <div className="min-h-screen bg-[#000000] text-white">
      {/* Header */}
      <Header />

      <div className="about_section--one flex flex-col-reverse lg:flex-row items-center justify-end px-4 lg:px-20 mt-10 lg:mt-1 gap-8 relative">
        <div className="content static lg:absolute left-0 lg:left-12 z-10 w-full lg:w-auto">
          <h2 className="text-3xl sm:text-4xl lg:text-6xl font-satoshi font-black uppercase max-w-full lg:max-w-[75%] leading-snug lg:leading-[120%]">
            About <span className="text-[#FD232E]">TED<span className=" text-lg lg:text-4xl font-black align-top">x</span>,</span> x = independently organized event
          </h2>
          <p className="reveal-type font-satoshi font-normal max-w-full lg:max-w-[60%] text-base sm:text-lg lg:text-xl mt-6 lg:mt-10 text-white/60 leading-relaxed lg:leading-9" ref={textRef}>
            In the spirit of discovering and spreading ideas, TEDx is a program of local, self-organized events that bring people together to share a TED-like experience. At a TEDx event, TED Talks video and live speakers combine to spark deep discussion and connection. These local, self-organized events are branded TEDx, where x = independently organized TED event. The TED Conference provides general guidance for the TEDx program, but individual TEDx events are self-organized. (Subject to certain rules and regulations.)
          </p>
        </div>
        <div className="relative w-full max-w-[96%] sm:max-w-sm md:max-w-md lg:max-w-none lg:w-auto lg:translate-y-5 flex-shrink-0">
          <div className="overlay w-full h-full absolute top-0 left-0 bg-black/60 rounded-lg"></div>
          <Image
            alt="About Tedx"
            src={'/images/IMG_8675.JPG'}
            width={450}
            height={600}
            className="h-auto rounded-lg object-cover scale-x-[-1]"
            priority
          />
        </div>
      </div>

      <div className="content relative left-0 z-10 w-full px-4 lg:pl-12 mt-12 lg:mt-0 max-w-full lg:max-w-[95%] py-10">
        <h2 className="text-3xl sm:text-4xl lg:text-6xl font-satoshi font-black uppercase max-w-full lg:max-w-[75%] leading-snug lg:leading-[120%]">
          About TED
        </h2>
        <p className="font-satoshi font-normal text-base sm:text-lg lg:text-xl mt-6 lg:mt-10 text-white/60 leading-relaxed lg:leading-9" ref={aboutTextRef}>
          TED is a nonprofit, nonpartisan organization dedicated to discovering, debating and spreading ideas that spark conversation, deepen understanding and drive meaningful change. Our organization is devoted to curiosity, reason, wonder and the pursuit of knowledge — without an agenda. We welcome people from every discipline and culture who seek a deeper understanding of the world and connection with others, and we invite everyone to engage with ideas and activate them in your community.
          <br /><br />
          TED began in 1984 as a conference where Technology, Entertainment and Design converged, but today it spans a multitude of worldwide communities and initiatives exploring everything from science and business to education, arts and global issues. In addition to the TED Talks curated from our annual conferences and published on TED.com, we produce <Link href={'https://audiocollective.ted.com/'} className='underline text-white' data-split="false" target='_blank'><span className='link-word'>original_podcasts</span></Link>,  <Link href={'https://www.ted.com/series'} className='underline text-white' data-split="false" target='_blank'><span className='link-word'>short<span className='text-transparent'>_</span>video_series</span></Link> ,<Link href={'https://ed.ted.com/'} className='underline text-white' data-split="false" target='_blank'><span className='link-word'>animated educational lessons (TED-Ed)</span></Link>  and TV programs that are translated into more than 100 languages and distributed via partnerships around the world. Each year, thousands of independently run <Link href={'https://www.ted.com/about/programs-initiatives/tedx-program'} className='underline text-white' data-split="false" target='_blank'><span className='link-word'>TEDxevents</span></Link>  bring people together to share ideas and bridge divides in communities on every continent. Through the <Link href={'https://www.audaciousproject.org/'} className='underline text-white' data-split="false" target='_blank'><span className='link-word'> AudaciousProject</span></Link> , TED has helped catalyze more than $3 billion in funding for projects that seek to make the world more beautiful, sustainable and just. In 2020, TED launched  <Link href={'https://countdown.ted.com/'} className='underline text-white' data-split="false" target='_blank'><span className='link-word'>Countdown</span></Link>, an initiative to accelerate solutions to the climate crisis and mobilize a movement for a net-zero future, and in 2023 TED launched <Link href={'https://www.ted.com/about/programs-initiatives/teddemocracy'} className='underline text-white' data-split="false" target='_blank'><span className='link-word'>TED Democracy</span></Link> to spark a new kind of conversation focused on realistic pathways towards a more vibrant and equitable future. View a full list of <Link href={'https://www.ted.com/about/programs-initiatives'} className='underline text-white' data-split="false" target='_blank'><span className='link-word'>TED’s_many_programs_and_initiatives</span></Link>.
          <br /><br />
          Follow TED on <Link href={'https://www.facebook.com/TED'} className='underline text-white' data-split="false" target='_blank'><span className='link-word'>Facebook</span></Link>,  <Link href={'https://www.instagram.com/ted'} className='underline text-white' data-split="false" target='_blank'><span className='link-word'>Instagram</span></Link>, <Link href={'https://www.linkedin.com/company/ted-conferences/'} className='underline text-white' data-split="false" target='_blank'><span className='link-word'>LinkedIn</span></Link>, <Link href={'https://www.tiktok.com/@tedtoks?lang=en'} className='underline text-white' data-split="false" target='_blank'><span className='link-word'>TikTok</span></Link>, and <Link href={'https://x.com/TEDTalks'} className='underline text-white' data-split="false" target='_blank'><span className='link-word'>X</span></Link>, 
      
        </p>
      </div>

      <Footer />
    </div>
  )
}

export default page