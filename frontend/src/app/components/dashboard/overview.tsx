import { ChartNoAxesCombined, ListTodo, FolderKanban, Repeat, Target, ArrowUpRight } from "lucide-react";
import {Button} from "@/app/components/ui/button";

export default function Overview() {
    return (
        <section className="animate-fade-up p-4">
            <div className="flex justify-center items-center md:gap-2">
                <ChartNoAxesCombined size={22} color="#F1F5F9"/>
                <h2 className="text-[#F1F5F9] text-lg">Overview</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-4">
                {/*1 card*/}
                <div className="flex flex-col gap-3 p-4 rounded-xl border border-[#24344B] bg-[#111C2E]">
                    <div className="flex justify-between items-center">
                        <div className="flex flex-row gap-2">
                            <ListTodo color="#60A5FA"/>
                            <h1 className="text-[#F1F5F9] text-xl">Tasks</h1>
                        </div>

                        <Button variant="ghost" size="icon" className="text-[#94A3B8]">
                            <ArrowUpRight size={18}  className="hover:text-[#F1F5F9]"/>
                        </Button>
                    </div>

                    <div>
                        <h1 className="text-[#F1F5F9] text-2xl">12</h1>

                        <p className="text-[#94A3B8]">8 completed</p>

                        <div className="w-full h-1.5 bg-[#24344B] rounded-full overflow-hidden">
                            <div className="h-full w-[66.7%] bg-[#60A5FA] rounded-full"></div>
                        </div>
                    </div>
                </div>

                {/*2 card*/}
                    <div className="flex flex-col gap-3 p-4 rounded-xl border border-[#24344B] bg-[#111C2E]">
                        <div className="flex justify-between items-center flex-row">
                            <div className="flex flex-row gap-2">
                                <FolderKanban color="#A78BFA"/>
                                <h1 className="text-[#F1F5F9] text-xl">Projects</h1>
                            </div>

                            <Button variant="ghost" size="icon" className="text-[#94A3B8]">
                                <ArrowUpRight size={18}  className="hover:text-[#F1F5F9]"/>
                            </Button>
                        </div>

                        <div>
                            <h1 className="text-[#F1F5F9] text-2xl">4</h1>

                            <p className="text-[#94A3B8]">2 active</p>

                            <div className="flex gap-1">
                                <div className="h-1.5 flex-1 bg-[#A78BFA] rounded-full"></div>
                                <div className="h-1.5 flex-1 bg-[#A78BFA] rounded-full"></div>
                                <div className="h-1.5 flex-1 bg-[#24344B] rounded-full"></div>
                                <div className="h-1.5 flex-1 bg-[#24344B] rounded-full"></div>
                            </div>
                        </div>
                    </div>

                {/*3 card*/}
                <div className="flex flex-col gap-3 p-4 rounded-xl border border-[#24344B] bg-[#111C2E]">
                    <div className="flex justify-between items-center flex-row">
                        <div className="flex flex-row gap-2">
                            <Target color="#34D399"/>
                            <h1 className="text-[#F1F5F9] text-xl">Goals</h1>
                        </div>

                        <Button variant="ghost" size="icon" className="text-[#94A3B8]">
                            <ArrowUpRight size={18}  className="hover:text-[#F1F5F9]"/>
                        </Button>
                    </div>

                    <div>
                        <h1 className="text-[#F1F5F9] text-2xl">6</h1>

                        <p className="text-[#94A3B8]">3 in progress</p>

                        <div className="w-full h-1.5 bg-[#24344B] rounded-full overflow-hidden">
                            <div className="h-full w-[50%] bg-[#34D399] rounded-full"></div>
                        </div>
                    </div>
                </div>

                {/*4 card*/}
                <div className="flex flex-col gap-3 p-4 rounded-xl border border-[#24344B] bg-[#111C2E]">
                    <div className="flex justify-between items-center flex-row">
                        <div className="flex flex-row gap-2">
                            <Repeat color="#FBBF24"/>
                            <h1 className="text-[#F1F5F9] text-xl">Habits</h1>
                        </div>

                        <Button variant="ghost" size="icon" className="text-[#94A3B8]">
                            <ArrowUpRight size={18}  className="hover:text-[#F1F5F9]"/>
                        </Button>
                    </div>

                    <div>
                        <h1 className="text-[#F1F5F9] text-2xl">75%</h1>

                        <p className="text-[#94A3B8]">Weekly progress</p>

                        <div className="w-full h-1.5 bg-[#24344B] rounded-full overflow-hidden">
                            <div className="h-full w-[75%] bg-[#FBBF24] rounded-full"></div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}