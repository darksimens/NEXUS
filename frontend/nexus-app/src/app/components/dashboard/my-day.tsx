"use client"

import {CalendarDays, ArrowRight, CheckCircle2, Circle} from "lucide-react";
import {Button} from "@/app/components/ui/button";
import { useState } from "react";

export default function MyDay() {
    const [completed, setCompleted] = useState<boolean>(false);

    const [tasks, setTasks] = useState([
        { id: 1, title: "Finish NEXUS page", completed: false, priority: "High" },
        { id: 2, title: "Study Pentest", completed: false, priority: "Medium" },
        { id: 3, title: "Read WebSec article", completed: false, priority: "Low" },
    ]);

    const completedTasks = tasks.filter((task) => task.completed).length;

    const progress = tasks.length > 0
        ? (completedTasks / tasks.length) * 100
        : 0;

    return (
        <section className="flex flex-col gap-3 rounded-xl border border-[#24344B] bg-[#111C2E] animate-fade-up p-4">
            <div className="flex flex-row items-center justify-between">
                <div className="flex flex-row gap-2">
                    <CalendarDays color="#3B82F6"/>
                    <h1 className="text-[#F1F5F9] text-xl">My Day</h1>
                </div>

                <Button variant="ghost" className="flex items-center flex-row gap-2 ">
                    <p className="text-[#3B82F6] text-[16px]">View all</p>
                    <ArrowRight size={16} color="#3B82F6"/>
                </Button>
            </div>

            <p className="border-b border-slate-700"></p>

            {tasks.map((task) => (
                <div key={task.id} className="flex flex-row items-center justify-between gap-3">

                    <div className="flex flex-col">
                        <p className={task.completed
                            ? "line-through text-[#64748B]"
                            : "text-[#F1F5F9] text-xl"
                        }>
                            {task.title}
                        </p>

                        <p className={
                               task.priority === "High" ? "text-red-500" :
                                   task.priority === "Medium" ? "text-orange-500" :
                                       "text-green-500"
                           }>
                            {task.priority}
                        </p>
                    </div>

                    {task.completed ? (
                        <CheckCircle2 size={22} color="#34D399" />
                    ) : (
                        <Circle size={22} color="#64748B" />
                    )}

                </div>
            ))}

            <p className="border-b border-slate-700"></p>

            <div className="flex flex-col gap-2">
                <div className="flex flex-row items-center justify-between">
                    <p className="text-[#94A3B8]">Completed</p>
                    <p className="text-[#F1F5F9]">{completedTasks} / {tasks.length} tasks</p>
                </div>

                <div className="w-full h-1.5 bg-[#24344B] rounded-full overflow-hidden">
                    <div style={{ width: `${progress}%` }} className={`h-full bg-[#3B82F6] rounded-full`}></div>
                </div>
            </div>
        </section>
    )
}