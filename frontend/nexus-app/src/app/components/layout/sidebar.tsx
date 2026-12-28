"use client"

import Link from "next/link";
import {
    LayoutDashboard,
    ListTodo,
    FolderKanban,
    Target,
    Repeat,
    Wallet,
    NotebookPen,
    GraduationCap,
    Settings,
    PanelLeftClose,
    PanelLeftOpen,
    CalendarDays,
} from "lucide-react";
import Acetone from "@/app/components/picture/acetone-20261216-234148-246.png";
import Image from "next/image";
import { usePathname } from "next/navigation";

type SidebarProps = {
    isOpen: boolean;
    onClose: () => void;
    isCollapsed: boolean;
    onToggleCollapse: () => void;
}

export default function Sidebar({isOpen, onClose, isCollapsed, onToggleCollapse}: SidebarProps) {
    const pathname = usePathname();

    return (
        <aside className={`fixed top-0 left-0 h-screen z-50 bg-[#080E1B] shrink-0 flex flex-col border-r border-slate-800 text-slate-100 transition-all duration-300 w-64
            ${isCollapsed ? "md:w-18 md:px-2" : "md:w-64 md:px-4"}
            px-4 py-6
            ${isOpen ? "translate-x-0" : "-translate-x-full"}
            md:translate-x-0`}>
            <div className={`flex gap-2 ${isCollapsed ? "md:flex-col md:items-center" : "flex-row items-center"}`}>
                <div className={`flex items-center gap-2 ${isCollapsed ? "md:order-2 md:justify-center" : "md:order-1"}`}>

                    <Image src={Acetone} alt="logo" className={`h-auto ${isCollapsed ? "w-15 md:w-12" : "w-15"}`}/>

                    <div className={`flex flex-col gap-0.5 justify-center ${isCollapsed ? "md:hidden" : ""}`}>
                        <p>NEXUS</p>
                        <p className="text-[12px] text-[#94A3B8]">PERSONAL WORKSPACE</p>
                    </div>
                </div>

                <button
                    type="button"
                    onClick={onToggleCollapse}
                    className={`hidden md:flex items-center justify-center rounded-lg p-2 text-slate-400 hover:bg-slate-800 hover:text-white transition-colors
                        ${isCollapsed ? "md:order-1" : "md:order-2 md:ml-auto"}`}
                    aria-label={isCollapsed ? "Развернуть меню" : "Свернуть меню"}
                >
                    {isCollapsed
                        ? <PanelLeftOpen size={20} />
                        : <PanelLeftClose size={20} />
                    }
                </button>
            </div>

            <p className="border-b border-slate-700 mt-2"></p>

            <nav className="mt-4 flex flex-col gap-3">
                <p className={`text-[#94A3B8] text-[13px] ${isCollapsed ? "md:hidden" : ""}`}>WORKSPACE</p>

                <Link href="/" className={`flex items-center gap-2 rounded-lg px-3 py-1 transition-colors duration-200
                     ${pathname === "/"
                        ? "bg-blue-500/10 text-blue-400"
                        : "text-slate-400 hover:bg-slate-800/70 hover:text-slate-100"}`}
                 >
                    <LayoutDashboard />
                    <span className={`text-xl ${isCollapsed ? "md:hidden" : ""}`}>Dashboard</span>
                </Link>

                <Link href="/tasks" className={`flex items-center gap-2 rounded-lg px-3 py-1 transition-colors duration-200
                    ${pathname === "/tasks"
                        ? "bg-blue-500/10 text-blue-400"
                        : "text-slate-400 hover:bg-slate-800/70 hover:text-slate-100"}`}
                >
                    <ListTodo />
                    <span className={`text-xl ${isCollapsed ? "md:hidden" : ""}`}>Tasks</span>
                </Link>

                <Link href="/calendar" className={`flex items-center gap-2 rounded-lg px-3 py-1 transition-colors duration-200
                    ${pathname === "/calendar"
                    ? "bg-blue-500/10 text-blue-400"
                    : "text-slate-400 hover:bg-slate-800/70 hover:text-slate-100"}`}
                >
                    <CalendarDays />
                    <span className={`text-xl ${isCollapsed ? "md:hidden" : ""}`}>Calendar</span>
                </Link>

                <Link href="/projects" className={`flex items-center gap-2 rounded-lg px-3 py-1 transition-colors duration-200
                    ${pathname === "/projects"
                        ? "bg-blue-500/10 text-blue-400"
                        : "text-slate-400 hover:bg-slate-800/70 hover:text-slate-100"}`}
                >
                    <FolderKanban />
                    <span className={`text-xl ${isCollapsed ? "md:hidden" : ""}`}>Projects</span>
                </Link>

                <Link href="/goals" className={`flex items-center gap-2 rounded-lg px-3 py-1 transition-colors duration-200
                    ${pathname === "/goals"
                ? "bg-blue-500/10 text-blue-400"
                : "text-slate-400 hover:bg-slate-800/70 hover:text-slate-100"}`}
                >
                <Target />
                <span className={`text-xl ${isCollapsed ? "md:hidden" : ""}`}>Goals</span>
                 </Link>

                <Link href="/habits" className={`flex items-center gap-2 rounded-lg px-3 py-1 transition-colors duration-200
                    ${pathname === "/habits"
                    ? "bg-blue-500/10 text-blue-400"
                    : "text-slate-400 hover:bg-slate-800/70 hover:text-slate-100"}`}
                >
                    <Repeat />
                    <span className={`text-xl ${isCollapsed ? "md:hidden" : ""}`}>Habits</span>
                </Link>

                <Link href="/finance" className={`flex items-center gap-2 rounded-lg px-3 py-1 transition-colors duration-200
                    ${pathname === "/finance"
                        ? "bg-blue-500/10 text-blue-400"
                        : "text-slate-400 hover:bg-slate-800/70 hover:text-slate-100"}`}
                >
                    <Wallet />
                    <span className={`text-xl ${isCollapsed ? "md:hidden" : ""}`}>Finance</span>
                </Link>

                <Link href="/journal" className={`flex items-center gap-2 rounded-lg px-3 py-1 transition-colors duration-200
                    ${pathname === "/journal"
                        ? "bg-blue-500/10 text-blue-400"
                        : "text-slate-400 hover:bg-slate-800/70 hover:text-slate-100"}`}
                >
                    <NotebookPen />
                    <span className={`text-xl ${isCollapsed ? "md:hidden" : ""}`}>Journal</span>
                </Link>

                <Link href="/learning" className={`flex items-center gap-2 rounded-lg px-3 py-1 transition-colors duration-200
                    ${pathname === "/learning"
                        ? "bg-blue-500/10 text-blue-400"
                        : "text-slate-400 hover:bg-slate-800/70 hover:text-slate-100"}`}
                >
                    <GraduationCap />
                    <span className={`text-xl ${isCollapsed ? "md:hidden" : ""}`}>Learning</span>
                </Link>

                <p className="border-b border-slate-700"></p>

                <p className={`text-[#94A3B8] text-[13px] ${isCollapsed ? "md:hidden" :""}`}>SYSTEM</p>

                <Link href="/settings" className={`flex items-center gap-2 rounded-lg px-3 py-1 transition-colors duration-200
                    ${pathname === "/settings"
                        ? "bg-blue-500/10 text-blue-400"
                        : "text-slate-400 hover:bg-slate-800/70 hover:text-slate-100"}`}>
                    <Settings />
                    <span className={`text-xl ${isCollapsed ? "md:hidden" : ""}`}>Settings</span>
                </Link>
            </nav>
        </aside>
    );
}
