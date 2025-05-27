import { Moon } from "lucide-react";
import { useEffect } from "react"
import {cn} from '@/lib/utils';

export const ThemToggle = () =>{
    useEffect(() => {
        // Always set dark mode on mount
        document.documentElement.classList.add("dark")
        localStorage.setItem("them", "dark");
    }, [])

    return <button className={cn("fixed -max-sm:hidden top-5 right-5 z-50 p-2 rounded-full transition-colors duration-300", 
        "focus:outline-hidden"
    )}>
    </button>
}