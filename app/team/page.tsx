import Footer from '@/components/common/Footer'
import Header from '@/components/common/Header'
import Image from 'next/image'
import React from 'react'

const hierarchy = {
    head: [
        { name: "Dr. Dheeraj Agrawal", role: "Organizer", img: "/images/team/dheeraj-agraval.webp" },
    ],
    row1: [
        { name: "Yashraj Kolhe", role: "Co-Organizer", img: "/images/team/8.webp" },
        { name: "Mrs Payal Bhargava", role: "Faculty Co-ordinator", img: "/images/team/10.webp" },
        { name: "Unnati Patil", role: "Co-organizer", img: "/images/team/2.webp" }
    ],
    row2: [
        { name: "Atharva Tijare", role: "Treasurer", img: "/images/team/4.webp" },
        { name: "Rachana Kamble", role: "Event Director", img: "/images/team/3.webp" },

    ],
    row3: [
        { name: "Swaraj Pangul", role: "Head of Operations", img: "/images/team/1.webp" },
        { name: "Riya Awhad", role: "Executive Director", img: "/images/team/6.webp" },
    ],
    bottom: [
        { name: "Tushar Shirke", role: "Advisory Team", img: "/images/team/9.webp" },
        { name: "Gargee Rajput", role: "Advisory Team", img: "/images/team/5.webp" },
        { name: "Durgesh Deore", role: "Advisory Team", img: "/images/team/7.webp" },
    ]
}

function Card({ member }: { member: { name: string, role: string, img: string } }) {
    return (
        <div className="bg-zinc-900 border-2 border-black rounded-2xl overflow-hidden 
                    shadow-[8px_8px_0_0_#dc2626] lg:w-72 w-full ">
            <Image
                width={300}
                height={300}
                src={member.img}
                alt={member.name}
                className="w-full object-[0%_0%] h-72 object-cover transition-transform duration-500"
            />
            <div className="p-6 text-center">
                <h4 className="font-semibold text-2xl">{member.name}</h4>
                <p className="text-gray-400 text-lg">{member.role}</p>
            </div>
        </div>
    )
}

function Team() {
    return (
        <div className="min-h-screen bg-black text-white">
            <Header />

            <div className="w-full mx-auto px-6 py-16">
                <h2 className="text-5xl font-bold text-center mb-16">
                    Meet the <span className="text-red-600">Team</span>
                </h2>

                {/* Top Head */}
                <div className="flex justify-center mb-16">
                    {hierarchy.head.map((m, i) => (
                        <div key={i} className="bg-zinc-900 border-2 border-black rounded-2xl overflow-hidden 
             shadow-[8px_8px_0_0_#dc2626] lg:w-96 w-full">
                            <Image
                                width={300}
                                height={300}
                                src={m.img}
                                alt={m.name}
                                className="w-full object-[0%_0%] h-72 object-cover transition-transform duration-500"
                            />
                            <div className="p-6 text-center">
                                <h4 className="font-semibold text-2xl">{m.name}</h4>
                                <p className="text-gray-400 text-lg mt-1">{m.role}</p>
                                <p className="text-gray-400 text-lg">Pro-Vice Chancellor,DYPDPU</p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Row 1 */}
                <div className="grid lg:grid-cols-5 grid-cols-1 place-items-center justify-center lg:gap-96 gap-12 mb-12">
                    <div></div>
                    {hierarchy.row1.map((m, i) => <Card key={i} member={m} />)}
                    <div></div>
                </div>

                {/* Row 2 */}
                <div className="grid lg:grid-cols-4 grid-cols-1 place-items-center gap-12 mb-12 ">
                    <div></div>
                    {hierarchy.row2.map((m, i) => <Card key={i} member={m} />)}
                    <div></div>
                </div>
                {/* Row 3 */}
                <div className="grid lg:grid-cols-4 grid-cols-1 place-items-center gap-12 mb-12 ">
                    <div></div>
                    {hierarchy.row3.map((m, i) => <Card key={i} member={m} />)}
                    <div></div>
                </div>



                {/* Bottom row */}
                <div className="grid lg:grid-cols-5 grid-cols-1 place-items-center justify-center lg:gap-96 gap-12 mb-12">
                    <div></div>
                    {hierarchy.bottom.map((m, i) => <Card key={i} member={m} />)}
                    <div></div>
                </div>
            </div>
            <Footer />
        </div>
    )
}

export default Team
