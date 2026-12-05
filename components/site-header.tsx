"use client";

import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { usePathname } from "next/navigation";

const links = [
  ["Home", "/"], ["About Us", "/about"], ["Services", "/services"], ["Blog", "/blog"],
];

export default function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();
  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-[#335f92] text-white shadow-md">
      <nav className="mx-auto flex min-h-[76px] max-w-7xl items-center justify-between gap-2 px-3 sm:gap-4 sm:px-6" aria-label="Main navigation">
        <Link href="/" className="flex min-w-0 shrink items-center gap-1.5 sm:gap-2" aria-label="SkillKwiz – Skill Assessment Solutions home">
          <Image src="/images/logo.png" alt="" width={56} height={48} priority className="h-9 w-10 shrink-0 object-contain sm:h-11 sm:w-14" />
          <span className="flex min-w-0 flex-col leading-tight">
            <span className="text-base font-bold tracking-tight sm:text-xl">SkillKwiz</span>
            <span className="text-[9px] font-medium tracking-tight sm:text-xs">– Skill Assessment Solutions</span>
          </span>
        </Link>
        <div className="hidden items-center gap-5 lg:flex">
          {links.map(([label, href]) => <Link key={href} href={href} className={`text-sm font-medium transition hover:text-yellow-300 ${pathname === href ? "text-yellow-300" : "text-white"}`}>{label}</Link>)}
          <a href="/services?signup=employee" className="rounded-full bg-[#f6c648] px-5 py-2 text-sm font-bold text-[#173b69] transition hover:bg-yellow-300">Sign Up</a>
        </div>
        <div className="flex shrink-0 items-center gap-1.5 lg:hidden sm:gap-3">
          <a href="/services?signup=employee" className="rounded-full bg-[#f6c648] px-3 py-2 text-xs font-bold text-[#173b69] sm:px-4 sm:text-sm">Sign Up</a>
          <button type="button" className="rounded p-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white" onClick={() => setIsMenuOpen(!isMenuOpen)} aria-label={isMenuOpen ? "Close menu" : "Open menu"} aria-expanded={isMenuOpen}>{isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}</button>
        </div>
      </nav>
      {isMenuOpen && <div className="absolute inset-x-0 top-full flex flex-col gap-1 bg-[#335f92] px-4 pb-4 shadow-lg lg:hidden">{links.map(([label, href]) => <Link key={href} href={href} onClick={() => setIsMenuOpen(false)} className={`rounded px-4 py-3 ${pathname === href ? "bg-white/10 text-yellow-300" : "text-white"}`}>{label}</Link>)}</div>}
    </header>
  );
}
