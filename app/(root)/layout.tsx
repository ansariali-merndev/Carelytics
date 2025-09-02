import { Sidebar } from "@/components/layout/Sidebar";
import { ReactNode } from "react";

export default function AppLayout ({children}: {children: ReactNode}) {
    return (
        <section className="flex gap-2">
            <div>
                <Sidebar />
            </div>
            <div>{children}</div>
        </section>
    );
}