"use client"

import Image from "next/image"

import { Button } from "@/components/ui/button"

import Speaker from "@/components/common/Speaker"
import Link from "next/link"

import Header from "@/components/common/Header"
import Footer from "@/components/common/Footer"
import GalleryEmblaCarousel from "@/components/common/GalleryEmblaCarousel"

import SplitType from "split-type"
import gsap from "gsap"
import ScrollTrigger from "gsap/ScrollTrigger"
import Lenis from 'lenis'
import { useEffect, useRef } from "react"
import Theme from "@/components/common/Theme"
import Hero from "@/components/common/Hero"

gsap.registerPlugin(ScrollTrigger)


export default function Component() {
  const textRef = useRef<HTMLParagraphElement>(null)
  // For CTA animation
  const ctaRef = useRef<HTMLDivElement>(null);


  useEffect(() => {
    // Smooth scrolling with Lenis
    // Target paragraph
    const el = textRef.current
    if (!el) return

    const split = new SplitType(el, { types: "chars" })
    if (ctaRef.current) {
      gsap.set(ctaRef.current, {
        opacity: 0,
        y: 40,
        pointerEvents: 'none',
      });
    }
    const tl = gsap.timeline({ delay: 3.8 });
    if (ctaRef.current) {
      tl.to(ctaRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power3.out',
        pointerEvents: 'auto',
      }, "+=0.2");
    }

    gsap.set(split.chars, { opacity: 0, y: 120 })
    gsap.to(split.chars, {
      opacity: 1,
      y: 0,
      ease: "power3.out",
      duration: 0.6,
      stagger: 0.03,
      scrollTrigger: {
        trigger: el,
        start: "top 80%",
        end: "top 30%",
        scrub: false,
        toggleActions: "play play play play",
      },
    })

    return () => {
      split.revert()
      ScrollTrigger.getAll().forEach(trigger => trigger.kill())
    }
  }, [])



  return (
    <div className="min-h-screen bg-[#000000] text-white">
      <div className="relative min-h-screen">

        {/* Header */}
        <Header />

        {/* Landing */}
        <Hero />
      </div>



      <div className='absolute bottom-2 w-full left-0 px-10 sm:px-10 bg-red'>
        <div className="w-full flex lg:flex-row flex-col items-center text-white text-xl lg:text-2xl">
          {/* Left - Date */}
          <span className="whitespace-nowrap">11 Sep, 2025</span>

          {/* Line between left and middle */}
          <div className="flex-1 border-t border-gray-500 mx-2 lg:w-0 w-[85%] lg:my-0 my-3"></div>

          {/* Middle - Location */}
          <span className="whitespace-nowrap">DPU Auditorium, Pune</span>

          {/* Line between middle and right */}
          <div className="flex-1 border-t border-gray-500 mx-2 lg:w-0 w-[85%] lg:my-0 my-3"></div>

          {/* Right - Time */}
          <span className="whitespace-nowrap">9:00 AM</span>
        </div>
      </div>
      <div
        ref={ctaRef}
        className="flex flex-col items-center transition-opacity duration-700 mt-24 lg:mt-32 lg:min-h-[560px] min-h-[360px] justify-center"
        style={{ opacity: 0, pointerEvents: 'none' }}
      >
        <span className="text-lg md:text-4xl font-bold text-white/80 mb-2 text-center">
          Be a part of something extraordinary
        </span>
        <span className="text-lg md:text-lg text-white/60 mb-6 text-center lg:max-w-[70%] max-w-[95%] my-10">
          Join us for an inspiring evening of ideas, innovation, and connection at TEDx. Experience thought-provoking talks, meet passionate people, and help shape the future.
        </span>
        <Link
          href="/ticket"
          className="inline-block px-8 py-3 rounded-full bg-red-600 hover:bg-gray-600/70 text-white font-bold text-lg shadow-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-red-400 focus:ring-offset-2"
        >
          Get Tickets
        </Link>
      </div>

      {/* About Theme */}
      <section className="mt-10">
        <Theme />
      </section>
      {/* Speakers Sections */}
      {/* Gallery of Memories Section */}
      <section className="py-16">
        <div className="flex items-center justify-between mb-8 lg:px-12 px-6">
          <h2 className="text-6xl lg:text-7xl font-bold">
            <span className="text-white">Gallery of </span>
            <span className="text-[#FD232E]">Memories</span>
          </h2>


        </div>

        <div className="mb-12 lg:px-12 px-6">
          <p className="text-[#8a8a8a] text-lg mb-2">Where Moments Become Milestones</p>
          <p className="text-[#8a8a8a] text-lg leading-relaxed max-w-4xl">
          At TEDxDYPDPU, every frame captures more than an event it captures energy, passion, and the spirit of ideas worth spreading. Our gallery is a reflection of inspiring talks, vibrant performances, and the unforgettable bonds that make the TEDx experience truly timeless.
          </p>
        </div>

        {/* Gallery Grid with Transition */}
        {/* <div className="mb-12 transition-all duration-700 ease-in-out" key={currentGallery.id}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-2 gap-y-10 lg:max-w-[85%]">
            {currentGallery.images.map((image, index) => (
              <div
                key={index}
                className="aspect-video rounded-lg scale-95 overflow-hidden transition-all duration-500  cursor-pointer"
                style={{
                  animationDelay: `${index * 100}ms`,
                  animation: "fadeInUp 0.6s ease-out forwards",
                  ...(translations[index] ? { transform: translations[index] } : {}),
                }}
              >
                <Image
                  src={image.src || "/placeholder.svg"}
                  alt={image.alt}
                  width={500}
                  height={300}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                />
              </div>
            ))}
          </div>
        </div> */}
        <GalleryEmblaCarousel />
        {/* Enhanced Pagination Dots */}
        {/* <div className="flex justify-center items-center gap-6">
          <div className="flex gap-3">
            {galleryData.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  setCurrentGallerySlide(index)
                  setIsGalleryAutoPlaying(false)
                  setTimeout(() => setIsGalleryAutoPlaying(true), 12000)
                }}
                className={`rounded-full transition-all duration-300 ${index === currentGallerySlide ? "w-8 h-3 bg-[#FD232E]" : "w-3 h-3 bg-[#8a8a8a] hover:bg-white"
                  }`}
              />
            ))}
          </div>

            
        </div> */}
      </section>
      <Speaker />


      {/* Section Breaker */}
      <div className="w-full lg:min-h-[500px] h-[400px] relative">
        <div className='overlay w-full h-full bg-black/60 absolute top-0 left-0 z-10 backdrop-blur-sm'></div>
        <Image src="/images/section-breaker.webp" alt="Section Breaker" fill className="object-cover" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white text-center z-20 flex items-center flex-col gap-4">
          <Image src="/images/quote.svg" alt="Quote" width={50} height={50} />
          <h2 className="font-bold">
            <span className="text-white font-satoshi italic text-center lg:text-3xl text-xl">“Your number‑one mission as a speaker is to take something that matters deeply to you and to rebuild it inside the minds of your listeners. We’ll call that something an idea.”</span>
          </h2>
        </div>
      </div>

      {/* Previous Talks Section */}
      <section className="px-6 lg:px-12 py-16">
        <div className="flex items-center justify-between mb-8 overflow-hidden">
          <h2 className="text-2xl lg:text-5xl lg:max-w-[790px] max-w-[400px] font-satoshi font-black uppercase lg:leading-[110%]" ref={textRef}>
            <span className="overflow-hidden">The Journey So Far, In Talks </span> <span>and Moments</span>
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-20 md:gap-16 md:mt-16 h-full ">
          {/* Previous Talks */}
          <div className="talk-card h-full flex flex-col">
            {/* Fixed height video wrapper */}
            <div className="w-full rounded-lg overflow-hidden relative min-h-[300px]">
              <iframe
                className="w-full h-full"
                src="https://www.youtube.com/embed/dyncjVZVTrc?si=MQU0JgavW38-3lLc"
                title="YouTube video player"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              ></iframe>
            </div>

            <div className="talk-card-content mt-3 md:mt-5">
              <li className="list-none hover:underline underline-offset-4 py-3 w-fit">
                <Link href={'https://www.youtube.com/embed/dyncjVZVTrc?si=MQU0JgavW38-3lLc'} target="_blank" className="text-2xl font-satoshi font-medium">
                  IPS Vishwas Nangare Patil - Forge Your Path with Grit and Courage
                </Link>
              </li>
            </div>
          </div>

          {/* Previous Talks */}
          <div className="talk-card h-full flex-col lg:flex hidden">
            {/* Fixed height video wrapper */}
            <div className="w-full rounded-lg overflow-hidden relative min-h-[300px]">
              <iframe
                className="w-full h-full"
                src="https://www.youtube.com/embed/98S09V9oDAM?si=JeotszA2k2LQgPJf"
                title="YouTube video player"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              ></iframe>
            </div>

            <div className="talk-card-content mt-3 md:mt-5">
              <li className="list-none hover:underline underline-offset-4 py-3 w-fit">
                <Link href={'https://www.youtube.com/watch?v=98S09V9oDAM'} target="_blank" className="text-2xl font-satoshi font-medium">
                Bharat Chandak - Striking the Right Chord
                </Link>
              </li>
            </div>
          </div>
          {/* Previous Talks */}
          <div className="talk-card h-full flex-col lg:flex hidden">
            {/* Fixed height video wrapper */}
            <div className="w-full rounded-lg overflow-hidden relative min-h-[300px]">
              <iframe
                className="w-full h-full"
                src="https://www.youtube.com/embed/vtqO0t0ZUf8?si=PV-mexfn3EyOBtIZ"
                title="YouTube video player"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              ></iframe>
            </div>

            <div className="talk-card-content mt-3 md:mt-5">
              <li className="list-none hover:underline underline-offset-4 py-3 w-fit">
                <Link href={'https://www.youtube.com/embed/vtqO0t0ZUf8?si=PV-mexfn3EyOBtIZ'} target="_blank" className="text-2xl font-satoshi font-medium">
                  Sandip Adani - The Counterintuitive Ten Commandments
                </Link>
              </li>
            </div>
          </div>

        </div>
        <div className="flex lg:justify-end justify-center items-center mt-16">
          <Link href={'/pastevents'}>
            <Button className="bg-[#FD232E] text-white px-10 py-5 rounded-full font-satoshi font-medium">
              View More
            </Button>
          </Link>
        </div>
      </section>

      {/* About tedx */}
      <div className="seperator w-full h-[1px] bg-white/10"></div>
      <div className="px-6 lg:px-12 py-16">
        <h2 className="text-3xl lg:text-5xl max-w-[790px] font-satoshi font-black uppercase flex items-bottom">
          What is <span className="text-[#FD232E]">
            <Image src={'/images/tedx-logo.svg'} alt="tedx" width={60} height={300} className="mx-2 max-w-[300px] lg:w-[130px] w-[95px]" />
          </span>  ?
        </h2>
        <p className="text-md text-[#8a8a8a] font-medium my-10">
          In the spirit of discovering and spreading ideas, TED has created a program called TEDx. TEDx is a program of local, self-organized events that bring people together to share a TED-like experience. Our event is called TEDxDYPDPU, where x = independently organized TED event. At our TEDxDYPDPU event, TED Talks video and live speakers will combine to spark deep discussion and connection in a small group. The TED Conference provides general guidance for the TEDx program, but individual TEDx events, including ours, are self-organized.
        </p>
        <Link href={'/about'} className="text-white/40 hover:text-white underline font-satoshi font-medium text-lg transition-all">Read More</Link>
      </div>

      {/* Footer */}
      <Footer />
    </div>

  )
}
