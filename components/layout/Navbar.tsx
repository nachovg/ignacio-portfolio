import { it } from "node:test";

const navItems = [
  { label: "About", href: "#about" },
  { label: "Stack", href: "#tech-stack" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Articles", href: "#articles" },
  { label: "Contact", href: "#contact" },
];

export function NavBar(){
    return(
        <header className="fixed left-0 top-0 z-50 w-full bg-white/80 px-12 py-6">
            <nav className="flex w-full items-center justify-between">
                <a href="#home" className="transition-all duration-400 hover:text-[#e8e8e8] hover:text-shadow-lg/20 hover:text-2xl text-[#3f3f40] text-xl ease-in-out font-bold p-4 ">IGNACIO VILLALOBOS</a>
                <ul className="flex items-center gap-10">
                    {
                        navItems.map((item) =>(
                            <li className="transition-colors duration-700 ease-in-out hover:bg-sky-700 p-4 rounded-xl" key={item.href}><a href={item.href}>{item.label}</a></li>
                        ))
                    }
                </ul>
            </nav>
        </header>
    )
}