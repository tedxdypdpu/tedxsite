import { useState, useEffect } from 'react';

export default function SpeakerComingSoon({ targetDate }: { targetDate: Date }) {
    const [timeLeft, setTimeLeft] = useState({
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0,
    });
    const [offset, setOffset] = useState(0);

    // 1. Fetch server time once
    useEffect(() => {
      const fetchServerTime = async () => {
        const res = await fetch("/api/time");
        const data = await res.json();
        setOffset(data.now - Date.now()); // difference between server and client
      };
      fetchServerTime();
    }, []);
 

    useEffect(() => {
        if (!offset) return; // wait until we know offset

        const interval = setInterval(() => {
            const now = new Date();
            const difference = targetDate.getTime() - now.getTime();

            if (difference <= 0) {
                clearInterval(interval);
                setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
                return;
            }

            const days = Math.floor(difference / (1000 * 60 * 60 * 24));
            const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
            const minutes = Math.floor((difference / 1000 / 60) % 60);
            const seconds = Math.floor((difference / 1000) % 60);

            setTimeLeft({ days, hours, minutes, seconds });
        }, 1000);

        return () => clearInterval(interval);
    }, [offset,targetDate]);

    return (
        <section className="px-6 lg:px-12 py-16 flex flex-col items-center text-cente min-h-screen text-center justify-center">
            <h1 className="text-white text-5xl lg:text-8xl font-bold mb-8 tracking-tight">
                Our <span className="text-[#FD232E]">Speaker</span>
            </h1>

            <p className="text-white/60 text-lg lg:text-xl max-w-2xl mb-12">
                Exciting things are coming! Our speaker will be revealed soon. Stay tuned for an inspiring announcement.
            </p>

            {/* Countdown Timer */}
            <div className="flex gap-5 lg:gap-10 text-white text-4xl md:text-4xl font-semibold ">
                <div className="flex flex-col items-center justify-center">
                    <span className='bg-red-600 text-white p-2 rounded-md lg:p-4'>{timeLeft.days >= 10 ? timeLeft.days : `0${timeLeft.days}`}</span>
                    <span className="text-white/50 text-lg lg:text-xl lg:mt-2">Days</span>
                </div>
                <div className="flex flex-col items-center justify-center">
                    <span className='bg-red-600 p-2 rounded-md lg:p-4'>{timeLeft.hours >= 10 ? timeLeft.hours : `0${timeLeft.hours}`}</span>
                    <span className="text-white/50 text-lg lg:text-xl lg:mt-2">Hours</span>
                </div>
                <div className="flex flex-col items-center justify-center">
                    <span className='bg-white text-black p-2 rounded-md lg:p-4'>{timeLeft.minutes >= 10 ? timeLeft.minutes : `0${timeLeft.minutes}`}</span>
                    <span className="text-white/50 text-lg lg:text-xl lg:mt-2">Minutes</span>
                </div>
                <div className="flex flex-col items-center justify-center">
                    <span className='bg-red-600 text-white p-2 rounded-md lg:p-4'>{timeLeft.seconds >= 10 ? timeLeft.seconds : `0${timeLeft.seconds}`}</span>
                    <span className="text-white/50 text-lg lg:text-xl lg:mt-2">Seconds</span>
                </div>
            </div>
        </section>
    );
}
