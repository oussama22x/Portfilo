import { href } from "react-router-dom"
import {cn} from "@/lib/utils"
import { useEffect, useState } from "react"
import { Menu, X } from "lucide-react"

const navItem = [
    {name: "Home", href: ""},
    {name: "About", href: "#about"},
    {name: "Skills", href: "#Skills"},
    {name: "projects", href: "#projects"},
    {name: "contact", href: "#contact"}
]

export const NavBar = () => {
    const[isScrolled, setIsscrolled] = useState(false)
    const[isMenuOpen, setisMenuopen] = useState(false);

    const handleMenuclick = () =>{
        setisMenuopen(!isMenuOpen);
    }

    useEffect(() => {
        const handelscrolle = () =>{
            setIsscrolled(window.screenY > 10)
        }

        window.addEventListener("scroll", handelscrolle);
        return () => window.removeEventListener("scroll", handelscrolle);
    }, [])

    return <nav className={cn("fixed w-full z-40 transition-all duration-500 ease-out",
        isScrolled ? "py-4 bg-white/10 backdrop-blur-xl shadow-lg border-b border-white/20" : "py-6 bg-transparent"
     )}>
         <div className="container mx-auto px-6 flex items-center justify-between">
            <a className="text-2xl font-extrabold text-primary flex items-center group" href="#here">
                <span className="relative z-10">
                    <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-500 bg-clip-text text-transparent hover:from-purple-600 hover:to-blue-600 transition-all duration-300">
                        Oussama El boukhari
                    </span> 
                    <span className="ml-2 text-foreground/70 font-medium">Portfolio</span>
                </span>
                <div className="absolute -inset-2 bg-gradient-to-r from-blue-600/20 to-purple-600/20 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-sm"></div>
            </a>
            
            <div className="hidden md:flex items-center space-x-1">
                {navItem.map((item, key) =>
                    <a key={key} href={item.href} 
                       className="relative px-4 py-2 text-foreground/80 hover:text-primary transition-all duration-300 rounded-lg group">
                        <span className="relative z-10 font-medium">{item.name}</span>
                        <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-300 scale-95 group-hover:scale-100"></div>
                        <div className="absolute bottom-0 left-1/2 w-0 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-300 group-hover:w-full group-hover:left-0"></div>
                    </a>
                )}
            </div>
                
            <button onClick={handleMenuclick} className={cn(
                "md:hidden p-3 text-foreground z-50 rounded-xl transition-all duration-300",
                "hover:bg-white/10 backdrop-blur-sm border border-white/20",
                isMenuOpen && "bg-white/20 border-white/30"
            )}
                aria-label={isMenuOpen ? "Close Menu" : "Open Menu"}
            >
                <div className="relative w-6 h-6">
                    <Menu className={cn("absolute inset-0 transition-all duration-300", 
                        isMenuOpen ? "opacity-0 rotate-180 scale-50" : "opacity-100 rotate-0 scale-100"
                    )} size={24}/>
                    <X className={cn("absolute inset-0 transition-all duration-300",
                        isMenuOpen ? "opacity-100 rotate-0 scale-100" : "opacity-0 -rotate-180 scale-50"
                    )} size={24}/>
                </div>
            </button>
            
            <div className={cn(
                "fixed inset-0 z-40 flex flex-col items-center justify-center md:hidden",
                "transition-all duration-500 ease-in-out",
                "bg-gradient-to-br from-slate-950/95 via-slate-900/98 to-slate-950/95 backdrop-blur-2xl",
                isMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
            )}>
                <div className="absolute inset-0 bg-gradient-to-br from-blue-600/5 via-purple-600/10 to-cyan-600/5"></div>
                <div className="relative z-10 flex flex-col space-y-8 text-center">
                    {navItem.map((item, key) =>
                        <a key={key} href={item.href} 
                           className={cn(
                               "text-2xl font-semibold text-foreground/90 hover:text-white transition-all duration-300",
                               "px-8 py-4 rounded-xl relative group",
                               "transform transition-transform duration-300",
                               isMenuOpen ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
                           )}
                           style={{ transitionDelay: `${key * 100}ms` }}
                           onClick={() => setisMenuopen(false)}
                        >
                            <span className="relative z-10">{item.name}</span>
                            <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-purple-600/20 rounded-xl opacity-0 group-hover:opacity-100 transition-all duration-300 scale-95 group-hover:scale-100"></div>
                            <div className="absolute inset-0 bg-white/5 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        </a>
                    )}
                </div>
                
                <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
            </div>
         </div>
    </nav>
}