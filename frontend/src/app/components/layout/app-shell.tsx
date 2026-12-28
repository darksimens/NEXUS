"use client"

import Sidebar from "@/app/components/layout/sidebar";
import Header from "@/app/components/layout/header";
import { useState } from "react";

export default function AppShell({ children }: { children: React.ReactNode }) {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [sidebarCollapsed, setSidebarCollapsed] = useState(true);

    return (
        <div className="flex flex-row bg-[#0B1120]">
            <Sidebar
                isOpen={sidebarOpen}
                onClose={() => setSidebarOpen(false)}
                isCollapsed={sidebarCollapsed}
                onToggleCollapse={() => setSidebarCollapsed(prev => !prev)}
            />

            {sidebarOpen && (
                <button
                    type="button"
                    aria-label="Закрыть меню"
                    onClick={() => setSidebarOpen(false)}
                    className="fixed inset-0 z-40 bg-black/50 md:hidden"
                />
            )}

            <div className={`flex flex-1 min-w-0 flex-col transition-all duration-300 ${
                sidebarCollapsed ? "md:ml-18" : "md:ml-64"
            }`}>
                <Header onMenuClick={() => setSidebarOpen(true)} />

                <main>{children}</main>
            </div>
        </div>
    )
}