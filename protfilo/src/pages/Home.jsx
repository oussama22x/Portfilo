
import { ThemToggle } from "../compenent/ThemToggel"
import { StartBackground } from "../compenent/StarBackground"
import { NavBar } from "../compenent/NavBar"
import { HeroSection } from "../compenent/HeroSection"
import { AboutSection } from "../compenent/AboutSection"
import {SkillsSection} from "../compenent/SkillsSection"
import { ProjectSection } from "../compenent/projectSection"
import {ContactSection} from "../compenent/Contact"
import { Footer } from "../compenent/Footer"
export const Home = () => {
return (
    <div className="min-h-screen  bg-background text-forground overflow-x-hidden ">
    <ThemToggle/> 

    <StartBackground/>

    <NavBar/>

    <main>
        <HeroSection/>
        <AboutSection/>
        <SkillsSection/>
        <ProjectSection/>
        <ContactSection/>
        <Footer/>
    </main>

    </div>
)
}