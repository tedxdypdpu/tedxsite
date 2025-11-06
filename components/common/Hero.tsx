import React, { useRef, useLayoutEffect, useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import gsap from 'gsap'
import MySketch from './MySketch';
import FullScreenSketch from './MySketch';
import ModelViewer from './ModelViewer';

const NAV_LINKS = [
    { href: '/about', label: 'ABOUT' },
    { href: '/', label: 'GET TICKETS' },
    { href: '/', label: 'CONTACT' },
    { href: '/', label: 'SPONSORS' },
];

function Hero() {
    const tedxRef = useRef<HTMLDivElement>(null);
    const navRef = useRef<HTMLElement>(null);
    const taglineRef = useRef<HTMLDivElement>(null);
    const dividerRef = useRef<HTMLDivElement | null>(null);
    const navLinksRef = useRef<Array<HTMLLIElement | null>>([]);
    const kintsugiImgRef = useRef<HTMLImageElement | null>(null);
    const venueRef = useRef<HTMLDivElement>(null);
    const dateRef = useRef<HTMLDivElement>(null);
    const [showSketch, setShowSketch] = useState(true);
    const [isMobile, setIsMobile] = useState(false);



    // Detect mobile on mount and on resize
    useEffect(() => {
        const checkMobile = () => {
            setIsMobile(window.innerWidth < 640); // Tailwind's sm: 640px
        };
        checkMobile();
        window.addEventListener('resize', checkMobile);
        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    // Robustly disable scroll while showSketch is true
    useEffect(() => {
        if (showSketch) {
            // Save original styles
            const originalOverflow = document.body.style.overflow;
            const originalPosition = document.body.style.position;
            const originalWidth = document.body.style.width;
            const originalHeight = document.body.style.height;
            const originalTop = document.body.style.top;
            const originalScrollY = window.scrollY;

            // Prevent scroll (forcibly)
            document.body.style.overflow = 'hidden';
            document.body.style.position = 'fixed';
            document.body.style.width = '100vw';
            document.body.style.height = '100vh';
            document.body.style.top = `-${originalScrollY}px`;

            // Also prevent scroll on html element (for some browsers)
            const html = document.documentElement;
            const originalHtmlOverflow = html.style.overflow;
            html.style.overflow = 'hidden';

            return () => {
                document.body.style.overflow = originalOverflow;
                document.body.style.position = originalPosition;
                document.body.style.width = originalWidth;
                document.body.style.height = originalHeight;
                document.body.style.top = originalTop;
                window.scrollTo(0, originalScrollY);
                html.style.overflow = originalHtmlOverflow;
            };
        }
    }, [showSketch]);

    useEffect(() => {
        const timer = setTimeout(() => {
            setShowSketch(false);
        }, 4000); // ⏱️ 3 seconds

        return () => clearTimeout(timer);
    }, []);

    useLayoutEffect(() => {
        // Prevent scroll jump on mount by setting scrollTop to 0
        window.scrollTo(0, 0);

        // Set initial positions for TEDx logo, Kintsugi image, Venue, and Date
        if (tedxRef.current) {
            // Adjust initial top and x for mobile so logo is not too low
            if (isMobile) {
                gsap.set(tedxRef.current, {
                    position: 'absolute',
                    left: '50%',
                    top: '70%', // was '85%', now higher for mobile
                    x: '-50%', // was -55%, now -50% for better centering
                    zIndex: 50,
                    scale: 1.3,
                    opacity: 0,
                });
            } else {
                gsap.set(tedxRef.current, {
                    position: 'absolute',
                    left: '50%',
                    top: '85%',
                    x: '-55%',
                    zIndex: 50,
                    scale: 2.3,
                    opacity: 0,
                });
            }
        }
        if (kintsugiImgRef.current) {
            gsap.set(kintsugiImgRef.current, {
                opacity: 0,
                y: 60,
            });
        }
        if (venueRef.current) {
            gsap.set(venueRef.current, {
                opacity: 0,
                x: 80, // from right
            });
        }
        if (dateRef.current) {
            gsap.set(dateRef.current, {
                opacity: 0,
                x: -80, // from left
            });
        }


        // Timeline for sequential animation, DELAYED by 1800ms
        const tl = gsap.timeline({ delay: 0 });

        // 1. Reveal TEDx logo from bottom to top (fade in + move up)
        if (tedxRef.current) {
            tl.to(tedxRef.current, {
                opacity: 1,
                y: -120,
                duration: 0.8,
                ease: 'power3.out',
            });
        }

        // 2. Move TEDx logo to top left and scale down
        if (tedxRef.current) {
            tl.to(tedxRef.current, {
                left: '2rem',
                top: '1.7rem',
                x: '0%',
                y: '0%',
                scale: 1,
                duration: 1.2,
                ease: 'power3.inOut',
                onStart: () => {
                    // Start nav links animation as soon as logo starts moving to top left
                    if (navLinksRef.current && navLinksRef.current.length > 0) {
                        gsap.fromTo(
                            navLinksRef.current,
                            { opacity: 0, y: 40 },
                            {
                                opacity: 1,
                                y: 0,
                                duration: 0.7,
                                stagger: 0.12,
                                ease: 'power3.out',
                                delay: 0 // no extra delay, timeline already delayed
                            }
                        );
                    }
                }
            });
        }

        // 3. Reveal Kintsugi image from bottom to top (fade in + move up) with a bit more delay
        if (kintsugiImgRef.current) {
            tl.to(kintsugiImgRef.current, {
                opacity: 1,
                y: 0,
                duration: 1.1,
                ease: 'power3.out',
            }, "+=0.25"); // delay after logo starts moving to top left
        }
        if (taglineRef.current) {
            tl.fromTo(
                taglineRef.current,
                { opacity: 0, y: 40 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 1,
                    ease: "power3.out",
                },
                "-=0.5" // start slightly after image finishes
            );
        }
        // 4. Reveal Venue (from right) and Date (from left) text
        if (venueRef.current) {
            tl.to(venueRef.current, {
                opacity: 1,
                x: 0,
                duration: 0.8,
                ease: 'power3.out',
            }, "-=0.5"); // overlap with kintsugi
            tl.fromTo(
                dividerRef,
                { opacity: 0 },
                {
                    opacity: 1,
                    duration: 0.8,
                    ease: 'power3.out',
                },
                "<" // start at same time as venue
            );
        }
        if (dateRef.current) {
            tl.to(dateRef.current, {
                opacity: 1,
                x: 0,
                duration: 0.8,
                ease: 'power3.out',
            }, "<"); // start at same time as venue
        }


        // Cleanup on unmount
        return () => {
            tl.kill();
        };
    }, [isMobile]);

    // Nav links data for mapping
    const navLinks = [
        { href: '/about', label: 'ABOUT' },
        { href: '/', label: 'GET TICKETS' },
        { href: '/', label: 'CONTACT' },
        { href: '/', label: 'SPONSORS' },
    ];

    const [mobileOpen, setMobileOpen] = useState(false);
    const mobileNavRef = useRef<HTMLDivElement>(null);

    // Prevent background scroll when mobile nav is open
    useEffect(() => {
        if (mobileOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
        return () => {
            document.body.style.overflow = '';
        };
    }, [mobileOpen]);

    // Close mobile nav on route change (optional, for Next.js)
    useEffect(() => {
        const handleRouteChange = () => setMobileOpen(false);
        window.addEventListener('hashchange', handleRouteChange);
        window.addEventListener('popstate', handleRouteChange);
        return () => {
            window.removeEventListener('hashchange', handleRouteChange);
            window.removeEventListener('popstate', handleRouteChange);
        };
    }, []);

    // Close on click outside
    useEffect(() => {
        if (!mobileOpen) return;
        function handleClick(e: MouseEvent) {
            if (
                mobileNavRef.current &&
                !mobileNavRef.current.contains(e.target as Node)
            ) {
                setMobileOpen(false);
            }
        }
        document.addEventListener('mousedown', handleClick);
        return () => document.removeEventListener('mousedown', handleClick);
    }, [mobileOpen]);
    useEffect(() => {
        if (!showSketch && window.location.hash) {
            const el = document.querySelector(window.location.hash);
            if (el) {
                setTimeout(() => {
                    el.scrollIntoView({ behavior: "smooth" });
                }, 100);
            }
        }
    }, [showSketch]);
    // Responsive TEDx logo size
    const logoSize = isMobile ? 250 : 300;

    return (
        <div className=''>
            {/* TEDx logo animates from center to top left */}
            {/* {showSketch && <FullScreenSketch />} */}

            {/* {!showSketch && <ModelViewer />} */}

            <div className='pointer-events-none min-h-screen flex lg:px-0 px-3 flex-col -translate-y-20 lg:-translate-y-7 justify-center items-center absolute top-16 lg:top-0 left-[50%] -translate-x-[50%] lg:bg-black/40 w-full lg:h-[120%] bg-black/40'>
                <div className='relative flex items-center min-h-screen'>
                    <div className="flex flex-col items-center">
                        <Image
                            src="/images/kintsugi_hero.webp"
                            alt="Hero"
                            width={500}
                            height={500}
                            ref={kintsugiImgRef}
                            loading="eager"
                            priority
                            placeholder="empty"
                            // Responsive sizing: small on mobile, large on laptop
                            className="w-[330px] pointer-events-none h-auto sm:w-[320px] md:w-[400px] lg:w-[600px] xl:w-[1200px] max-w-[90vw] saturate-150 contrast-150"
                            style={{ maxWidth: 1600 }}
                        />

                        <div
                            ref={taglineRef}
                            className="lg:mt-6 mt-3 text-center text-2xl sm:text-2xl lg:text-5xl font-semibold tracking-wide 
             bg-gradient-to-r from-yellow-400 via-yellow-300 to-yellow-600 
             bg-clip-text text-transparent drop-shadow-[0_0_6px_rgba(255,215,0,0.6)]"
                        >
                            Scars Become Stories
                        </div>
                    </div>


                </div>


            </div>

        </div>
    )
}

export default Hero