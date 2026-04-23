import { useState, useEffect } from 'react';
import { Toaster } from 'sonner';
import Loader from './components/Loader';
import ScrollToTop from './components/ScrollToTop';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <Loader isLoading={isLoading} />
      <ScrollToTop />

      {/* Background Gradient & Glows (Azul/Violeta) */}
      <div className="fixed inset-0 z-[-1] bg-[#020617]">
        <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] bg-blue-600 opacity-20 rounded-full blur-[120px] mix-blend-screen pointer-events-none" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-brand-600 opacity-20 rounded-full blur-[120px] mix-blend-screen pointer-events-none" />
        <div className="absolute top-[40%] left-[20%] w-[40%] h-[40%] bg-brand-500 opacity-15 rounded-full blur-[120px] pointer-events-none" />
      </div>

      <Header />
      
      <main className="flex flex-col w-full">
        <Hero isLoading={isLoading} />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
      
      <Footer />
      
      <Toaster 
        theme="dark" 
        position="bottom-right" 
        toastOptions={{
          style: {
            background: 'rgba(30, 41, 59, 0.8)',
            backdropFilter: 'blur(16px)',
            border: '1px solid rgba(255,255,255,0.1)',
            color: '#f8fafc'
          }
        }}
      />
    </>
  )
}

export default App;
