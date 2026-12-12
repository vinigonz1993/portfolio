import About from "./sections/About";
import Experience from "./sections/Experience";
import Navbar from "./components/Navbar";
import Skills from "./sections/Skills";
import Projects from "./sections/Projects";
import Hero from "./sections/Hero";
import Contact from "./sections/Contact";
import Education from "./sections/Education";
import Footer from "./components/Footer";

function App() {

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Experience />
        <Education />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;