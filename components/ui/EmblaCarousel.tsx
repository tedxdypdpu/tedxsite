import React from 'react'
import { EmblaOptionsType } from 'embla-carousel'

import {
    PrevButton,
    NextButton,
    usePrevNextButtons
} from './EmblaCarouselArrowButtons'

import useEmblaCarousel from 'embla-carousel-react'
import Image from 'next/image'
const speakers = [
    {
      id: 1,
      name: "Dr. Tatyarao Lahane",
      image: "/images/speakers/doctor.webp",
      description:
        "From a small village in Maharashtra to becoming one of the world’s most respected eye surgeons, Dr. Tatyarao Lahane’s journey is a testament to resilience and service. With over 1.6 lakh cataract surgeries, thousands of free eye camps, and transformative leadership as Dean of JJ Hospital, Mumbai, he has revolutionized public healthcare. A Padma Shri awardee and inspiration for the movie Dr. Tatya Lahane: Angar, he is a healer who has brought light to millions, making this TEDx talk a story beyond medicine.",
    },
    {
      id: 2,
      name: "Major General Yashpal Singh Mor",
      image: "/images/speakers/general.webp",
      description:
        "Major General Yashpal Singh Mor, Sena Medal awardee and former Chief of Staff of a Corps, Indian Army — from leading counter-terrorism operations in Punjab and Kashmir to commanding troops in the high altitudes of Ladakh. A scholar-soldier, he holds multiple advanced degrees including a PhD in Nuclear Strategy, and is an alumnus of prestigious institutions in India, Bangladesh, and the US.",
    },
    {
      id: 3,
      name: "Adv. Dr. Chinmay Bhosale",
      image: "/images/speakers/chinmay.webp",
      description:
        "Advocate Dr. Chinmay Bhosale, Partner at SRB OJAS and practicing lawyer at the Bombay High Court, is a gold medalist and one of India’s youngest Ph.D. holders in law. Specializing in criminal and commercial litigation, he has worked on high-profile cases like the 2G spectrum trial, the Adarsh scam, and major white-collar crimes. Beyond practice, he mentors, writes, and contributes to society, shaping future legal minds with integrity.",
    },
    {
      id: 4,
      name: "Harshit Patel",
      image: "/images/speakers/harshit.webp",
      description:
        "Harshit Patel, known as the Wizard Trader, is a young stock market entrepreneur and mentor. He has trained students across India, built innovative trading apps, and founded his own brand Wizard Trader. With his expertise and guidance, he inspires youth to gain financial knowledge and succeed in trading.",
    },
    {
      id: 5,
      name: "Nishant Tiwari",
      image: "/images/speakers/nishant.webp",
      description:
        "At 21, he works at PayPal and is the founder of YeahYourNishant, a platform where he creates relatable tech and career content for students and professionals. A TEDx speaker and mentor, he is known for simplifying complex concepts into practical advice, inspiring and guiding young aspirants in their educational and professional journeys.",
    },
    {
      id: 6,
      name: "Ipsita Das",
      image: "/images/speakers/ipsita.webp",
      description:
        "Ipsita Das is a certified coach, educator, and TEDx speaker who empowers people to overcome overthinking, self-doubt, and fear. Known for her impactful talk “Why Action Beats Overthinking”, she shares practical tools to build confidence and take meaningful action. Through her coaching and public speaking, Ipsita inspires students and professionals to embrace mistakes, step out of comfort zones, and grow into their best selves.",
    },
  ]
type PropType = {
    slides: number[]
    options?: EmblaOptionsType
}

// Embla
const EmblaCarousel: React.FC<PropType> = (props) => {
    const { slides, options } = props
    const [emblaRef, emblaApi] = useEmblaCarousel(options)



    const {
        prevBtnDisabled,
        nextBtnDisabled,
        onPrevButtonClick,
        onNextButtonClick
    } = usePrevNextButtons(emblaApi)

    return (
        <section className="embla cursor-grab">
            <div className="embla__viewport" ref={emblaRef}>
                <div className="embla__container">
                    {speakers.map((currentSpeaker, index) => (
                        <div className="embla__slide ml-2 flex flex-col lg:flex-row items-center justify-center gap-12 lg:gap-16" key={index}>
                            {/* Speaker Image */}
                            <div className="flex-shrink-0">
                                <div className="lg:w-80 lg:h-80 w-[97%] lg:min-w-[450px] lg:min-h-[450px] rounded-lg overflow-hidden bg-[#8a8a8a] transition-all duration-500 ease-in-out">
                                    <Image
                                        src={currentSpeaker.image || "/placeholder.svg"}
                                        alt={currentSpeaker.name}
                                        width={600}
                                        height={400}
                                        className="w-full h-full object-cover transition-opacity duration-500"
                                        key={currentSpeaker.id}
                                    />
                                </div>
                            </div>

                            {/* Speaker Content */}
                            <div className="flex-1 lg:max-w-2xl max-w-[95%]">
                                <h2 className="text-white text-3xl lg:text-6xl font-bold mb-8 transition-all duration-500 ease-in-out font-satoshi">
                                    {currentSpeaker.name}
                                </h2>
                                <p className="text-[#8a8a8a] text-md lg:text-2xl leading-relaxed mb-12 transition-all duration-500 ease-in-out font-satoshi font-normal">
                                    {currentSpeaker.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="embla__controls">
                <div className="embla__buttons">
                    <PrevButton onClick={onPrevButtonClick} disabled={prevBtnDisabled} />
                    <NextButton onClick={onNextButtonClick} disabled={nextBtnDisabled} />
                </div>
            </div>
        </section>
    )
}

export default EmblaCarousel
