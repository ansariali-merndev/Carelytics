"use client";

import { Navbar } from "@/lib/appUtils"
import Link from "next/link"
import { usePathname } from "next/navigation";

export const Sidebar = () => {

    const pathname = usePathname();

    return (
        <aside className="my-12">
            <nav className="flex flex-col gap-4">
                {
                    Navbar.map((item, idx) => (
                        <Link 
                            key={`${item.label}-${idx}`} 
                            href={item.href}
                            className={`flex gap-2 items-center justify-start px-3 md:px-6 border border-blue-500 py-2 rounded-full cursor-pointer mx-8 
                            transition-colors duration-150
                            ${pathname === item.href ? "bg-blue-500 text-zinc-100" : "bg-gray-100 text-neutral-700"}
                            `}
                            >
                                <item.icon />
                                <span className="hidden md:inline-block">{item.label}</span>
                        </Link>
                    ))
                }
            </nav>
        </aside>
    )
}