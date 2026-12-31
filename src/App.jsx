import NavBar from './components/NavBar/NavBar';
import Hero from './components/Hero/Hero';
import Proyectos from './components/Proyectos/Proyectos';
import Servicios from './components/Servicios/Servicios';
import SobreMi from './components/SobreMi/SobreMi';
import Contacto from './components/Contacto/Contacto';
import Footer from './components/Footer/Footer';
import './App.css'

function App() {
  return (
    <>
      <NavBar />
      <main>
        <Hero />
        <Proyectos />
        <Servicios />
        <SobreMi />
        <Contacto />
      </main>
      <Footer />
    </>
  );
}

export default App
