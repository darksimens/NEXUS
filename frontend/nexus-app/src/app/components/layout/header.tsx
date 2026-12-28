"use client"

import { Search, Plus, Bell, UserRound, ChevronRight, Menu } from "lucide-react";
import { Button } from "@/app/components/ui/button";
import { usePathname } from "next/navigation";

type HeaderProps = {
    onMenuClick: () => void;
}

export default function Header({ onMenuClick }: HeaderProps) {
    const pathname = usePathname();

    const pageNames: Record<string, string> = {
        "/": "Dashboard",
        "/tasks": "Tasks",
        "/projects": "Projects",
        "/goals": "Goals",
        "/knowledge": "Knowledge",
        "/finance": "Finance",
        "/journal": "Journal",
        "/learning": "Learning",
        "/settings": "Settings",
    }

    const pageTitle = pageNames[pathname] ?? "NEXUS";

    return (
        <header className="flex flex-col text-slate-100">
            <nav className="flex items-center justify-between p-3">
                <Button onClick={onMenuClick} className="md:hidden">
                    <Menu className="size-5 md:size-6" />
                </Button>

                <div className="items-center gap-2 text-sm md:text-base hidden md:flex md:items-center md:pl-1">
                    <p className="text-[#94A3B8] md:text-lg">Workspace</p>
                    <ChevronRight size={16} />
                    <p className="text-[#F1F5F9] md:text-lg">{pageTitle}</p>
                </div>

                <div className="flex items-center gap-2">
                    <Button>
                        <Search className="size-5 md:size-6" />
                    </Button>

                    <Button>
                        <Plus className="size-5 md:size-6" />
                    </Button>

                    <Button>
                        <Bell className="size-5 md:size-6" />
                    </Button>

                    <Button>
                        <UserRound className="size-5 md:size-6" />
                    </Button>
                </div>
            </nav>
        </header>
    )
}