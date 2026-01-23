import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Cabins from "./components/Cabins";
import Services from "./components/Services";
import Location from "./components/Location";
import Contact from "./components/Contact";
import WhatsappButton from "./components/WhatsappButton";
import WhyChooseUs from "./components/WhyChooseUs";
import WhatToDoHere from "./components/WhatToDoHere";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";

function App() {
  return (
    <div>
      <Navbar />
      <Hero />
      <WhyChooseUs />
      <WhatToDoHere />
      <Cabins />
      <Services />
      <Location />
      <Contact />
      <FAQ />
      <Footer />
      <WhatsappButton />
    </div>
  );
}

export default App;
