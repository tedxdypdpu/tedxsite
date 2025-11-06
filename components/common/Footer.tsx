import { Instagram, Youtube, Mail, MoveUpRight, ArrowUpRight, MapPin, Linkedin, LinkedinIcon } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

function Footer() {
  return (
    <footer className="lg:px-0 px-3 relative" id="contact">
      <div className="seperator w-full h-[1px] bg-white/10"></div>

      <div className="flex justify-between md:flex-row flex-col items-start lg:px-10 px-3 py-5 gap-10">
        {/* Logo & Info */}
        <div className='flex flex-col gap-3'>
          <div className="">
            <div className="flex items-center">
              <Image src="/images/tedx-reg.svg" alt="TEDx DYPCOE" width={300} height={300} />
            </div>
            <p className="text-white/60 mt-3">
              This independent TEDx event is operated under license from TED.
            </p>
          </div>

        </div>
        {/* Social Links */}
        <div className=' flex flex-col items-end gap-10'>
          <div className="flex flex-col md:flex-row gap-16">
            <div>
              <h2 className="font-satoshi font-bold text-lg text-white">Social</h2>
              <div className="flex items-center gap-6 mt-2">
                <Link href="https://www.instagram.com/tedxdypdpu/" target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-white text-lg">
                  <Instagram />
                </Link>
                <Link href="https://m.youtube.com/@tedxdypdpu2025" target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-white text-lg">
                  <Youtube />
                </Link>
                <Link href="https://www.linkedin.com/company/tedxdypdpu/about/" target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-white text-lg">
                  <Linkedin />
                </Link>
                
              </div>

              <div className='mt-6'>
                <h2 className='flex items-center gap-2 font-satoshi font-bold text-lg text-white '>Location <MapPin className='w-5'/></h2>
                <Link target='_blank' href="https://maps.app.goo.gl/5QEGtWKW1Q2qmCYH7" className="text-white/60 hover:text-white flex items-center gap-1 mt-2">View Location <ArrowUpRight className='w-5' /></Link>
              </div>



            </div>

            {/* Explore Links */}
            <div>
              <h2 className="font-satoshi font-bold text-lg text-white">Explore</h2>
              <div className="flex flex-col gap-2 mt-1">
                <Link href="/about" className="text-white/60 hover:text-white">About</Link>
                <Link href="/team" className="text-white/60 hover:text-white">Team</Link>
                <Link href="/ticket" className="text-white/60 hover:text-white">Get Tickets</Link>
                <Link href="/sponsors" className="text-white/60 hover:text-white">Sponsors</Link>
              </div>
            </div>

            {/* Contact / Email */}
            <div>
              <h2 className="font-satoshi font-bold text-lg text-white">Contact</h2>
              <div className="flex items-center gap-2 mt-2">
                <Mail className="text-white/60" />
                <Link href="mailto:contact@tedxdypdpu.com" className="text-white/60 hover:text-white">
                  contact@tedxdypdpu.com
                </Link>
              </div>
              <h2 className="font-satoshi font-bold text-lg lg:mt-5 mt-10 text-white">Phone</h2>
              <div className="flex flex-col items-start gap-2 mt-2">
                <div className='flex flex-col gap-3'>
                  <Link href="tel:+91 93099 32812" className="text-white/60 hover:text-white">
                    Yashraj Kolhe - +91 93099 32812
                  </Link>
                  <Link href="tel:+91 81497 44900" className="text-white/60 hover:text-white">
                    Unnati Patil - +91 81497 44900
                  </Link>
                  <Link href="tel:+91 8055250951" className="text-white/60 hover:text-white">
                    Atharva Tijare - +91 8055250951
                  </Link>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

      <div className="copyright lg:px-10 px-3 pb-4">
        <p className="font-satoshi text-white/30 font-light">© 2025 TEDxDYPDPU. All rights reserved.</p>
      </div>
    </footer>
  )
}

export default Footer
