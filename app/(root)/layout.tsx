import { Sidebar } from "@/components/layout/Sidebar";
import { ReactNode } from "react";

export default function AppLayout ({children}: {children: ReactNode}) {
    return (
        <section className="flex gap-2">
            <div className="w-64 hidden md:inline-block">
                <div className="fixed">
                    <Sidebar />
                </div>
            </div>
            <div>{children}</div>
        </section>
    );
}