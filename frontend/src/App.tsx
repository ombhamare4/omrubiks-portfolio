import Layout from './components/Layout';
import Masthead from './components/Masthead';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';

function App() {
  return (
    <Layout>
      <Masthead />

      {/* Main Content Grid - Newspaper Columns */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 text-left">

        {/* Left Column (Main Story) */}
        <div className="lg:col-span-8">
          <Hero />
          <About />
          <Experience />
          <Projects />
        </div>

        {/* Right Column (Sidebar/Classifieds) */}
        <div className="lg:col-span-4 space-y-8">
          <Skills />
          <Contact />
        </div>

      </div>
    </Layout>
  )
}

export default App
