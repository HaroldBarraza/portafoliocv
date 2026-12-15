import About from "@/components/About"
import Contact from "@/components/Contact"
import Hero from "@/components/Hero"
import Projects from "@/components/projects"
import Skill from "@/components/skills"


export default function Home(){
  return(
    <main>
      <Hero/>
      <About/>
      <Skill/>
      <Projects/>
      <Contact/>
    </main>
  )
}