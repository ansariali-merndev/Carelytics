import { Sidebar } from "@/components/layout/Sidebar";
import { ReactNode } from "react";

export default function AppLayout ({children}: {children: ReactNode}) {
    return (
      <section className="flex gap-2">
        <div className="hidden md:inline-block border-r mr-5  w-64 h-80">
          <div className="fixed">
            <Sidebar />
          </div>
        </div>
        <div className="flex-1">{children}</div>
      </section>
    );
}