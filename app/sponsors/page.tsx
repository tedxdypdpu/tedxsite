import Image from "next/image";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import Link from "next/link";

export default function Sponsors() {
    const sponsors = [
        {
            name: "Sponsor 1",
            img: "/images/sponsors/perfume.png",
            desc: "Empowering innovation through support.",
            link: "https://www.augurperfumes.com/",
        },
        {
            name: "Sponsor 2",
            img: "/images/sponsors/beyond-stays.jpeg",
            desc: "Driving change with impactful ideas.",
            link: "/",
        },
        {
            name: "Sponsor 3",
            img: "/images/sponsors/just-engg.jpeg",
            desc: "Fueling creativity and collaboration.",
            link: "https://www.justengg.com/",
        },
        
        {
            name: "Sponsor 4",
            img: "/images/sponsors/WCE.jpg",
            desc: "Fueling creativity and collaboration.",
            link: "https://wisdomcareereducation.org",
        },
        {
            name: "Sponsor 5",
            img: "/images/sponsors/imperial.jpeg",
            desc: "Fueling creativity and collaboration.",
            link: "",
        },
        {
            name: "Sponsor 6",
            img: "/images/sponsors/lokmat.png",
            desc: "Fueling creativity and collaboration.",
            link: "",
        },
        {
            name: "Sponsor 7",
            img: "/images/sponsors/shera.png",
            desc: "Fueling creativity and collaboration.",
            link: "",
        },
        {
            name: "Sponsor 8",
            img: "/images/sponsors/akshay.jpeg",
            desc: "Fueling creativity and collaboration.",
            link: "",
        },
    ];

    return (
        <>
            <Header />
            <section className="min-h-screen bg-black text-white px-6 lg:px-16 py-20">
                <div className="max-w-6xl mx-auto text-center">
                    <h1 className="text-5xl font-bold tracking-tight text-red-600">
                        <span className="text-white">Our</span> <span className="text-red-600">Sponsors</span>
                    </h1>
                    <p className="mt-4 text-lg text-gray-300 max-w-3xl mx-auto">
                        TEDxDYPDPU is made possible by the generous contributions of our
                        sponsors. Their commitment helps us spread ideas worth sharing.
                    </p>
                </div>


                <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12 max-w-6xl mx-auto">
                    {sponsors.map((sponsor, idx) => (
                        <div
                            key={idx}
                            className=" rounded-2xl p-6 flex flex-col items-center shadow-lg transition"
                        >
                            <Link href={sponsor.link} target="_blank">  
                                <Image
                                    src={sponsor.img}
                                    alt={sponsor.name}
                                    width={360}
                                    height={60}
                                    className="rounded-xl object-cover"
                                />
                            </Link>
                            
                        </div>
                    ))}
                </div>


                
            </section>
            <Footer />
        </>
    );
}
