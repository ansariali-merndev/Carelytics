import { LuMenu } from "react-icons/lu";
import { Button } from "../ui/button";
import { useState } from "react";
import { Sidebar } from "./Sidebar";

export const MobileNav = () => {

    const [open, setOpen] = useState(false)

    return (
        <div className="md:hidden">
            <Button onClick={() => setOpen(true)} className="bg-white/20 text-white border border-white/30 backdrop-blur-sm hover:bg-white/30 cursor-pointer">
                <LuMenu />
            </Button>
            <div onClick={() => setOpen(false)} className={`fixed inset-0 bg-black/30 transition-transform duration-300 z-10 ${
                    open ? "opacity-30 visible" : "opacity-0 invisible"
                }`}>
            </div>
            <div onClick={() => setOpen(false)} className={`absolute top-0 left-0 h-screen bg-sky-300 flex justify-center items-center px-6 transition-transform duration-300 ease-in-out z-50 ${open ? "translate-x-0" : "-translate-x-full"}`}>
                <Sidebar />
            </div>
        </div>
    )
}