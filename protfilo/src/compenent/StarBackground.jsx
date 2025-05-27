import { useEffect, useState } from "react"
export const StartBackground = () => {
    const [stars, setStars] = useState([]);
    const [metros, setmetros] = useState([]);


    useEffect(() => {
        generateStars();
        generateMetros();

        const handelResize = () =>{
            generateStars();
        };

        window.addEventListener('resize', handelResize);
        return () => window.removeEventListener("resize", handelResize);
    }, [])

    const generateStars = () =>{
        const numberOfStarts = Math.floor(window.innerHeight, window.innerHeight / 10000);
        const NewStars = [];

        for(let i = 0; i < numberOfStarts; i++){
            NewStars.push({
                id: i,
                size: Math.random() * 3 + 1,
                x: Math.random() * 100,
                y: Math.random() * 100,
                opacity: Math.random() * 0.5 + 0.5,
                animationDuration: Math.random() * 4 + 2, 
            })
        }
        setStars(NewStars);
    } 

    const generateMetros = () =>{
        const numberOfMetros = 4;
        const Newmetros = [];

        for(let i = 0; i < numberOfMetros; i++){
            Newmetros.push({
                id: i,
                size: Math.random() * 2 + 1,
                x: Math.random() * 100,
                y: Math.random() * 20,
                delay: Math.random() * 15,
                animationDuration: Math.random() * 3 + 3, 
            })
        }
        setmetros(Newmetros);
    } 
    return <div className="fixed  inset-0 overflow-hidden pointer-events-none z-0">
        {stars.map((star) => (
            <div key={star.id} className="star animate-pulse-subtle" style={{
                width: star.size + "px",
                height: star.size + "px",
                left: star.x + "%",
                top: star.y + "%",
                opacity: star.opacity,
                animationDuration: star.animationDuration,
            }}/>
        ))}
           {metros.map((metro) => (
            <div key={metro.id} className="meteor animate-meteor" style={{
                width: metro.size * 50 + "px",
                height: metro.size * 2 + "px",
                left: metro.x + "%",
                top: metro.y + "%",
                animationDelay: metro.delay,
                animationDuration: metro.animationDuration + "s",
            }}/>
        ))}
    </div>
};