'use client'
import React, { useEffect, useState } from 'react'
import { EmblaOptionsType } from 'embla-carousel'
import { DotButton, useDotButton } from '@/components/ui/EmblaCarouselDotButton'
import {
    PrevButton,
    NextButton,
    usePrevNextButtons
} from '@/components/ui/EmblaCarouselArrowButtons'
import useEmblaCarousel from 'embla-carousel-react'
import Image from 'next/image'
import { useAutoplay } from '../ui/EmblaCarouselAutoplay'
import Autoplay from 'embla-carousel-autoplay'
const galleryData = [
    {
        id: 1,
        images: [
            {
                src: "https://fra.cloud.appwrite.io/v1/storage/buckets/68c3c71f000f80d7319c/files/68c526fc000e487fc4a3/view?project=68c3c7060010bba8a01b&mode=admin",
                alt: "TEDx speaker presenting on main stage",
            },
            {
                src: "https://fra.cloud.appwrite.io/v1/storage/buckets/68c3c71f000f80d7319c/files/68c52700000db88da5ba/view?project=68c3c7060010bba8a01b&mode=admin",
                alt: "Engaged audience listening to TEDx talk",
            },
            {
                src: "https://fra.cloud.appwrite.io/v1/storage/buckets/68c3c71f000f80d7319c/files/68c5270400067516f069/view?project=68c3c7060010bba8a01b&mode=admin",
                alt: "TEDx speakers group photo 2023",
            },
            {
                src: "https://fra.cloud.appwrite.io/v1/storage/buckets/68c3c71f000f80d7319c/files/68c527090024a7d1d3e3/view?project=68c3c7060010bba8a01b&mode=admin",
                alt: "Innovation presentation at TEDx",
            },
        ],
    },
    {
        id: 2,
        images: [
            {
                src: "https://fra.cloud.appwrite.io/v1/storage/buckets/68c3c71f000f80d7319c/files/68c5271000213fced78c/view?project=68c3c7060010bba8a01b&mode=admin",
                alt: "Interactive workshop session",
            },
            {
                src: "https://fra.cloud.appwrite.io/v1/storage/buckets/68c3c71f000f80d7319c/files/68c5271500018275475f/view?project=68c3c7060010bba8a01b&mode=admin",
                alt: "Networking event with attendees",
            },
            {
                src: "https://fra.cloud.appwrite.io/v1/storage/buckets/68c3c71f000f80d7319c/files/68c5271a000b048ffed8/view?project=68c3c7060010bba8a01b&mode=admin",
                alt: "Panel discussion with experts",
            },
            {
                src: "https://fra.cloud.appwrite.io/v1/storage/buckets/68c3c71f000f80d7319c/files/68c5271e00358cb82b50/view?project=68c3c7060010bba8a01b&mode=admin",
                alt: "Award ceremony moment",
            },
        ],
    },
    {
        id: 3,
        images: [
            {
                src: "https://fra.cloud.appwrite.io/v1/storage/buckets/68c3c71f000f80d7319c/files/68c52722001f5a22cb10/view?project=68c3c7060010bba8a01b&mode=admin",
                alt: "Young speakers sharing ideas",
            },
            {
                src: "https://fra.cloud.appwrite.io/v1/storage/buckets/68c3c71f000f80d7319c/files/68c527260027286e983f/view?project=68c3c7060010bba8a01b&mode=admin",
                alt: "Technology demonstration",
            },
            {
                src: "https://fra.cloud.appwrite.io/v1/storage/buckets/68c3c71f000f80d7319c/files/68c5272d0002f5a26cce/view?project=68c3c7060010bba8a01b&mode=admin",
                alt: "Community impact presentation",
            },
            {
                src: "https://fra.cloud.appwrite.io/v1/storage/buckets/68c3c71f000f80d7319c/files/68c52731001d14e3fdfa/view?project=68c3c7060010bba8a01b&mode=admin",
                alt: "Closing ceremony celebration",
            },
        ],
    },
    {
        id: 4,
        images: [
            {
                src: "https://fra.cloud.appwrite.io/v1/storage/buckets/68c3c71f000f80d7319c/files/68c5273b003988ee1aae/view?project=68c3c7060010bba8a01b&mode=admin",
                alt: "Behind the scenes preparation",
            },
            {
                src: "https://fra.cloud.appwrite.io/v1/storage/buckets/68c3c71f000f80d7319c/files/68c5274c0019d6d3b709/view?project=68c3c7060010bba8a01b&mode=admin",
                alt: "Dedicated volunteer team",
            },
            {
                src: "https://fra.cloud.appwrite.io/v1/storage/buckets/68c3c71f000f80d7319c/files/68c527590004966eb411/view?project=68c3c7060010bba8a01b&mode=admin",
                alt: "Event setup process",
            },
            {
                src: "https://fra.cloud.appwrite.io/v1/storage/buckets/68c3c71f000f80d7319c/files/68c52722001f5a22cb10/view?project=68c3c7060010bba8a01b&mode=admin",
                alt: "Team celebration after event",
            },
        ],
    },
]
type PropType = {
    slides?: number[]
    options?: EmblaOptionsType
}

const GalleryEmblaCarousel: React.FC<PropType> = (props) => {
    const { slides, options } = props
    const [emblaRef, emblaApi] = useEmblaCarousel(options,
        [
            Autoplay({ playOnInit: true, delay: 5000 })
        ]
    )

    const { selectedIndex, scrollSnaps, onDotButtonClick } =
        useDotButton(emblaApi)
    const [translations, setTranslations] = useState({});
    const { autoplayIsPlaying, toggleAutoplay, onAutoplayButtonClick } =
        useAutoplay(emblaApi)
    useEffect(() => {
        if (typeof window !== "undefined" && window.innerWidth >= 768) {
            setTranslations({
                2: "translateX(90px)",
                3: "translateX(120px)",
            });
        }
    }, []);
    const {
        prevBtnDisabled,
        nextBtnDisabled,
        onPrevButtonClick,
        onNextButtonClick
    } = usePrevNextButtons(emblaApi)

    useEffect(() => {
        toggleAutoplay()
    }, [])
    return (
        <section className="embla cursor-grab relative lg:px-12 px-5">
            <div className='w-full h-[500px] bg-[#FD232E]/80 absolute hidden lg:block top-[20%] left-0'>
                <Image src={'/images/golden_veins.png'} alt='golden_veins' fill />
            </div>
            <div className="embla__viewport " ref={emblaRef}>
                <div className="embla__container flex items-start justify-start">
                    {galleryData.map((currentGallery, index) => (
                        <div className="embla__slide " key={currentGallery.id}>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-2 gap-y-10 lg:max-w-[84%]">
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
                                            className="lg:w-full h-full object-cover object-[0%_20%]  transition-transform duration-300 hover:scale-110"
                                        />
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            <div className="embla__dots flex justify-center items-center">
                {scrollSnaps.map((_, index) => (
                    <DotButton
                        key={index}
                        onClick={() => onDotButtonClick(index)}
                        className={'embla__dot '.concat(
                            index === selectedIndex ? ' embla__dot--selected' : ''
                        )}
                    />
                ))}
            </div>

        </section>
    )
}

export default GalleryEmblaCarousel
