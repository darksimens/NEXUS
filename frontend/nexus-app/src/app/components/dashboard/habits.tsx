"use client"

import {ArrowRight, Repeat, Guitar, Languages, BookOpen, Circle, CheckCircle2, Dumbbell} from "lucide-react";
import {Button} from "@/app/components/ui/button";
import { useState } from "react";

export default function Habits() {
    const [habits, setHabits] = useState([
        { id: 1, title: "Read 20 pages", completed: false, icon: BookOpen },
        { id: 2, title: "Practice guitar", completed: true, icon: Guitar },
        { id: 3, title: "Study English", completed: false, icon: Languages },
        { id: 4, title: "Study AppSec", completed: true, icon: BookOpen },
        { id: 6, title: "Go jogging", completed: false, icon: Dumbbell }
    ])

    const completedHabits = habits.filter((habit) => habit.completed).length;
    const progress = (completedHabits / habits.length) * 100;

    return (
        <div className="flex flex-col gap-3 p-4 rounded-xl border border-[#24344B] bg-[#111C2E] animate-fade-up">
            <div className="flex flex-row items-center justify-between">
                <div className="flex flex-row gap-2">
                    <Repeat color="#3B82F6"/>
                    <h1 className="text-[#F1F5F9] text-xl">Habits</h1>
                </div>

                <Button variant="ghost" className="flex items-center flex-row gap-2 ">
                    <p className="text-[#3B82F6] text-[16px]">View all</p>
                    <ArrowRight size={16} color="#3B82F6"/>
                </Button>
            </div>

            <p className="border-b border-slate-700"></p>

            <div className="flex flex-col gap-3">
                {habits.map((habit) => {
                    const Icon = habit.icon;

                    return (
                        <div key={habit.id} className="flex items-center justify-between gap-3">
                            <div className="flex items-center gap-3">
                                <Icon size={22} color="#60A5FA" />
                                <p className="text-[#F1F5F9] text-xl">{habit.title}</p>
                            </div>

                            <Button
                                onClick={() => {
                                    setHabits((prev) =>
                                        prev.map((item) =>
                                            item.id === habit.id
                                                ? { ...item, completed: !item.completed }
                                                : item
                                        )
                                    );
                                }}
                                className="shrink-0"
                            >
                                {habit.completed ? (
                                    <CheckCircle2 size={22} color="#34D399" />
                                ) : (
                                    <Circle size={22} color="#64748B" />
                                )}
                            </Button>
                        </div>
                    )
                })}
            </div>

            <p className="border-b border-slate-700"></p>

            <div className="flex gap-2 flex-col">
                <div className="flex flex-row items-center justify-between">
                    <p className="text-[#94A3B8]">Completed</p>
                    <p className="text-[#F1F5F9]">2/5 habits</p>
                </div>

                <div className="w-full h-1.5 bg-[#24344B] rounded-full overflow-hidden">
                    <div className="h-full w-[40%] bg-[#3B82F6] rounded-full"></div>
                </div>
            </div>
        </div>
    )
}