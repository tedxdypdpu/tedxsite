import Footer from '@/components/common/Footer'
import Header from '@/components/common/Header'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

function page() {
    return (
        <div>
            <Header />

            <section className='lg:px-12 px-7 mb-10'>
                <header className='mt-10'>
                    <h2 className='uppercase lg:text-5xl text-3xl text-white font-bold font-satoshi  '>Past Spotlight Events
                    </h2>
                    <p className=' mt-3 font-satoshi text-white/40 lg:text-xl text-md'>Where Ideas Keep Growing—All Year Long</p>
                </header>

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

                        <div className="talk-card-content mt-3 md:mt-5 text-white">
                            <li className="list-none hover:underline underline-offset-4 py-3 w-fit">
                                <Link href={'https://www.youtube.com/embed/dyncjVZVTrc?si=MQU0JgavW38-3lLc'} target="_blank" className="text-2xl font-satoshi font-medium">
                                    IPS Vishwas Nangare Patil - Forge Your Path with Grit and Courage
                                </Link>
                            </li>
                            <p className='text-white/40'>
                            This talk by IPS Vishwas Nangre Patil details his journey from a small village to becoming a successful officer. It emphasizes the importance of hard work, perseverance, and courage in overcoming challenges to achieve your goals.
                            </p>
                        </div>
                    </div>

                    {/* Previous Talks */}
                    <div className="talk-card h-full flex flex-col">
                        {/* Fixed height video wrapper */}
                        <div className="w-full rounded-lg overflow-hidden relative min-h-[300px]">
                            <iframe
                                className="w-full h-full"
                                src="https://www.youtube.com/embed/98S09V9oDAM?si=tEEi4WqRKK6f95iD"
                                title="YouTube video player"
                                frameBorder="0"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                referrerPolicy="strict-origin-when-cross-origin"
                                allowFullScreen
                            ></iframe>
                        </div>

                        <div className="talk-card-content mt-3 md:mt-5 text-white">
                            <li className="list-none hover:underline underline-offset-4 py-3 w-fit">
                                <Link href={'https://www.youtube.com/watch?v=98S09V9oDAM'} target="_blank" className="text-2xl font-satoshi font-medium">
                                Bharat Chandak - Striking the Right Chord
                                </Link>
                            </li>
                            <p className='text-white/40'>
Bharat Chandak shares his journey of discovering his passion for music during the pandemic and building a social media presence. The talk highlights the importance of creating your own identity while taking inspiration from others.
                            </p>
                        </div>
                    </div>
                    {/* Previous Talks */}
                    <div className="talk-card h-full flex flex-col">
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

                        <div className="talk-card-content mt-3 md:mt-5 text-white">
                        <li className="list-none hover:underline underline-offset-4 py-3 w-fit">
                            <Link href={'https://www.youtube.com/watch?v=vtqO0t0ZUf8'} target="_blank" className="text-2xl font-satoshi font-medium">
                            Sandip Adani - The Counterintuitive Ten Commandments
                            </Link>
                        </li>
                        <p className='text-white/40'>
                        In this talk, Sandip Adani presents ten unconventional principles for success in a rapidly changing world. The core message is about adapting to change, challenging the status quo, and embracing a growth mindset.</p>
                </div>
                    </div>
                <div className="talk-card h-full flex flex-col">
                        {/* Fixed height video wrapper */}
                        <div className="w-full rounded-lg overflow-hidden relative min-h-[300px]">
                            <iframe
                                className="w-full h-full"
                                src="https://www.youtube.com/embed/PnlmFDpKFQk?si=Esw8NP1e1Ut6yW1C"
                                title="YouTube video player"
                                frameBorder="0"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                referrerPolicy="strict-origin-when-cross-origin"
                                allowFullScreen
                            ></iframe>
                        </div>

                        <div className="talk-card-content mt-3 md:mt-5 text-white">
                            <li className="list-none hover:underline underline-offset-4 py-3 w-fit">
                                <Link href={'https://www.youtube.com/watch?v=PnlmFDpKFQk'} target="_blank" className="text-2xl font-satoshi font-medium">
                                Abhishek Kar -
“Money Matters - A new Script for Financial Success”
                                </Link>
                            </li>
                            <p className='text-white/40'>Financial educator Abhishek Kar provides practical advice on personal finance, covering topics like budgeting, credit cards, and investing. He encourages viewers to prioritize their financial well-being and to avoid spending money to maintain a social image.
                            </p>
                        </div>
                    </div>
                
        </div> 
 
            </section>
            
            <Footer />
        </div> 
    )
} 
 
export default page