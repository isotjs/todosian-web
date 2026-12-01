import NavBar from "./components/NavBar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import HowItWorks from "./components/HowItWorks";
import Screenshots from "./components/Screenshots";
import Download from "./components/Download";
import Privacy from "./components/Privacy";
import Footer from "./components/Footer";

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to main content
      </a>
      <NavBar />
      <main id="main">
        <Hero />
        <Features />
        <HowItWorks />
        <Screenshots />
        <Download />
        <Privacy />
      </main>
      <Footer />
    </>
  );
}
