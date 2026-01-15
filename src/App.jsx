import { Navbar } from "./components/layout/navbar";
import { Footer } from "./components/layout/footer";
import { About } from "./components/sections/about";
import { Hero } from "./components/sections/hero";
import { Projects } from "./components/sections/projects";
import { Team } from "./components/sections/team";
import { Testimonials } from "./components/sections/testimonials";

function App() {
  return (
    <div className="min-h-screen overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects />
        <Team />
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
}

export default App;
