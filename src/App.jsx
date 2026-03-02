import Header from './components/Header';
import Hero from './components/Hero';
import ShortenSection from './components/ShortenSection';
import Statistics from './components/Statistics';
import CTA from './components/CTA';
import Footer from './components/Footer';
import './App.css';

function App() {
  return (
    <div className="app">
      <a href="#shorten" className="skip-link">
        Skip to shorten link form
      </a>
      <Header />
      <main>
        <Hero />
        <ShortenSection />
        <Statistics />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}

export default App;
