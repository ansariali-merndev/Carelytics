"use client";

import { BsMoonStarsFill } from "react-icons/bs";
import { MdOutlineLightMode } from "react-icons/md";
import { Button } from "../ui/button";
import { useUser } from "@/context/UserContext";
import { ContextTypes } from "@/types/UserContextTypes";

export const Header = () => {

  const {isDark, handleToggle}: ContextTypes = useUser();

  return (
    <header className="bg-[#2563eb] text-white h-[12vh] flex justify-between items-center fixed w-full top-0 px-4 md:px-8">
      <div>Carelytics Header</div>
      <div className="flex items-center gap-6">
        <Button 
          onClick={handleToggle}
          variant={"ghost"}
          className="bg-white/20 text-white border border-white/30 backdrop-blur-sm hover:bg-white/30 cursor-pointer">{
          isDark ? <MdOutlineLightMode /> :
          <BsMoonStarsFill />}</Button>

        <Button variant={"ghost"} className="bg-white/20 text-white border border-white/30 backdrop-blur-sm hover:bg-white/30 cursor-pointer">Sign In</Button>
      </div>
    </header>
  );
};
