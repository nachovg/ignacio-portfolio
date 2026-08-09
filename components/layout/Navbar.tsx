"use client";
import { useState } from "react";

const navItems = [
  { label: "About", href: "#about" },
  { label: "Stack", href: "#tech-stack" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Articles", href: "#articles" },
  { label: "Contact", href: "#contact" },
];

const smoothTransition = "transition-all duration-400 ease-in-out";

export function NavBar(){
    const [isOpen, setIsOpen] = useState(false);
    return(
        <div>
        <header className="fixed left-0 top-0 z-11 h-20 w-full bg-white/80 px-12 backdrop-blur-md">
            <nav className="flex h-full w-full items-center justify-between">
                <a href="#home" className={`${smoothTransition} hover:text-emerald-600 hover:text-shadow-lg hover:text-2xl text-slate-900 text-xl font-bold p-4 absolute left-0 top-0 z-10`} onClick={()=>{setIsOpen(false)}}>IGNACIO VILLALOBOS</a>
                <ul className="flex h-full flex-1 items-center justify-end hidden md:flex">
                    {
                        navItems.map((item) =>(
                            <li  key={item.href} className="h-full"><a href={item.href} className={`${smoothTransition} flex h-full items-center px-5 font-bold hover:text-sm text-slate-900 hover:text-emerald-600`}>{item.label}</a></li>
                        ))
                    }
                </ul>
                
                 <div className="flex items-center bg-slate-50 md:hidden">
                    {isOpen ? (
                        <>
                        <svg className="h-6 w-6 absolute right-5 top-6 z-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" onClick={() => setIsOpen(false)}>
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                        <ul className="h-screen absolute bg-slate-50 left-0 top-0 flex flex-col justify-center">
                            {
                                navItems.map((item) =>(
                                    <li  key={item.href} className="w-screen bg-slate-50 flex justify-center" onClick={() => setIsOpen(false)}><a href={item.href} className={`${smoothTransition} flex h-full items-center px-5 py-2 font-bold hover:text-sm text-slate-900 hover:text-emerald-600`}>{item.label}</a></li>
                                ))
                            }
                        </ul>
                        </>
                    ) : (
                        <>
                        <svg className="h-6 w-6 absolute right-5 top-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" onClick={() => setIsOpen(true)}>
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                        </svg>
                    
                        </>
                    )}
                 </div>
            </nav>
        </header>
        </div>
    )
}