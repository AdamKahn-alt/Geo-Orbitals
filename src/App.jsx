import Navbar from "./components/layout/navbar/Navbar";
import Footer from "./components/layout/Footer";
import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
// import Projects from "./components/sections/Projects";
import Support from "./components/sections/Support";
import Services from "./components/sections/Services";
import Contact from "./components/sections/Contact";

function App() {
  return (
    <>
      <header className="w-full h-auto m-0">
        <Navbar />
      </header>

      <main className="bg-slate-50">
        <Hero />
        <About />
        {/* <Projects /> */}
        <Support />
        <Services />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
