import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Focus from './components/Focus.jsx';
import Connect from './components/Connect.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  return (
    <div className="app-shell">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Focus />
        <Connect />
      </main>
      <Footer />
    </div>
  );
}
