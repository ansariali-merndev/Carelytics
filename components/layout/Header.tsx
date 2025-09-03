"use client";

import { BsMoonStarsFill } from "react-icons/bs";
import { MdOutlineLightMode } from "react-icons/md";
import { Button } from "../ui/button";
import { useUser } from "@/context/UserContext";
import { ContextTypes } from "@/types/UserContextTypes";
import Link from "next/link";
import { SignedIn, SignedOut, SignInButton, UserButton } from "@clerk/nextjs";
import { MobileNav } from "./MobileNav";

export const Header = () => {

  const {isDark, handleToggle}: ContextTypes = useUser();

  return (
    <header className="bg-[#2563eb] z-40 text-white h-[12vh] flex justify-between items-center fixed w-full top-0 px-4 md:px-8">
      <Link href={"/"} className="text-2xl tracking-wider font-bold text-gray-300">Carelytics</Link>
      <div className="flex items-center gap-6">

          <Button 
          onClick={handleToggle}
          variant={"ghost"}
          className="bg-white/20 text-white border border-white/30 backdrop-blur-sm hover:bg-white/30 cursor-pointer">{
          isDark ? <MdOutlineLightMode /> :
          <BsMoonStarsFill />}</Button>


          <MobileNav />

          <SignedOut>
            <SignInButton mode="modal">
              <Button  
                variant={"ghost"}
                className="bg-white/20 text-white border border-white/30 backdrop-blur-sm hover:bg-white/30 cursor-pointer">Sign In</Button>
            </SignInButton>
          </SignedOut>
          <SignedIn>
              <UserButton />
          </SignedIn>
      </div>
    </header>
  );
};
