import { it } from "node:test";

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
    return(
        <header className="fixed left-0 top-0 z-50 h-20 w-full bg-white/80 px-12 backdrop-blur-md">
            <nav className="flex h-full w-full items-center justify-between">
                <a href="#home" className={`${smoothTransition} hover:text-emerald-600 hover:text-shadow-lg hover:text-2xl text-slate-900 text-xl font-bold p-4`}>IGNACIO VILLALOBOS</a>
                <ul className="flex h-full flex-1 items-center justify-end">
                    {
                        navItems.map((item) =>(
                            <li  key={item.href} className="h-full"><a href={item.href} className={`${smoothTransition} flex h-full items-center px-5 font-bold hover:text-sm text-slate-900 hover:text-emerald-600`}>{item.label}</a></li>
                        ))
                    }
                </ul>
            </nav>
        </header>
    )
}