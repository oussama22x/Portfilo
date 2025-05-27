import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react"
import {cn} from '@/lib/utils';
export const ThemToggle = () =>{
    const [isDarkMode, setisDarkMOde] = useState(false);

    useEffect(() => {
        const storedThem = localStorage.getItem("them");
        if(storedThem === "dark"){
            setisDarkMOde(true);
            document.documentElement.classList.add("dark")
        }
        else{
            setisDarkMOde(false);
            document.documentElement.classList.remove("dark")
        }

    }, [])

    const ToggleThem = () =>{
        if(isDarkMode){
            document.documentElement.classList.remove("dark")
            localStorage.setItem("them", "light");
            setisDarkMOde(false);
        } else{
            document.documentElement.classList.add("dark")
            localStorage.setItem("them", "dark");
            setisDarkMOde(true);
        }
    }
    return <button onClick={ToggleThem } className={cn("fixed -max-sm:hidden top-5 right-5 z-50 p-2 rounded-full transition-colors duration-300", 
        "focus:outline-hidden"
    )}>
        {isDarkMode ? <Sun className="h-6 w-6 text-yellow-300"/> 
        : 
        <Moon className="h-6 w-6 text-blue-900"/> }
    </button>
}