'use client'

import React from 'react'

import { EmblaOptionsType } from 'embla-carousel'
import EmblaCarousel from '../ui/EmblaCarousel'


const OPTIONS: EmblaOptionsType = {}
const SLIDE_COUNT = 5
const SLIDES = Array.from(Array(SLIDE_COUNT).keys())

function Speaker() {
  return (
    <section className="px-6 lg:px-12 py-16">
      <h1 className="text-white text-6xl lg:text-7xl font-bold mb-16 tracking-tight">
        Our <span className='text-[#FD232E]'>Speaker</span>
      </h1>
      <EmblaCarousel slides={SLIDES} options={OPTIONS} />

    </section>
  ) 
}

export default Speaker