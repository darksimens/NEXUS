"use client"

import { CalendarDays} from "lucide-react";
import { useEffect, useState } from "react";

export default function Greeting() {
    const [date, setDate] = useState<Date | null>(null);
    const [greeting, setGreeting] = useState("Good morning");

    useEffect(() => {
        const currentHour = new Date().getHours();

        if (currentHour >= 5 && currentHour < 12) {
            setGreeting("Good morning");
        } else if (currentHour >= 12 && currentHour < 18) {
            setGreeting("Good afternoon");
        } else if (currentHour >= 18 && currentHour < 22) {
            setGreeting("Good evening");
        } else {
            setGreeting("Good night");
        }

        setDate(new Date());
    }, []);

    const formattedDate = date
        ? new Intl.DateTimeFormat("en-US", {
            month: "long",
            day: "numeric",
            year: "numeric",
        }).format(date)
        : "";

    const formattedDay = date
        ? Intl.DateTimeFormat("en-US", {
            weekday: "long",
        }).format(date)
        : ";"

    return (
        <div className="flex flex-col gap-1 pl-4 animate-fade-up">
            <h1 className="text-[#F1F5F9] text-3xl md:text-4xl">{greeting}, Darksimens</h1>

            <div className="flex flex-col gap-1">
                <p className="text-[#94A3B8] text-2xl">Let's make today productive</p>

                <div className="flex flex-row gap-2">
                    <CalendarDays  color="#94A3B8" size="20"/>
                    <p className="text-[#94A3B8]">{formattedDate}</p>
                    <p className="text-[#94A3B8] text-xl flex items-center">·</p>
                    <p className="text-[#94A3B8]">{formattedDay}</p>
                </div>
            </div>
        </div>
    )
}