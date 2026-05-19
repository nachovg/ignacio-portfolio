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
        <header>
            <nav>
                <a href="#home">Ignacio Villalobos</a>
                <ul>
                    {
                        navItems.map((item) =>(
                            <li key={item.href}><a href={item.href}>{item.label}</a></li>
                        ))
                    }
                </ul>
            </nav>
        </header>
    )
}