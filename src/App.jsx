import React from 'react';
import Hero from './components/Hero';
import Services from './components/Services';
import Community from './components/Community';
import Contact from './components/Contact';
import SharedFooter from './components/SharedFooter'
function App() {
  return (
    <div>
      {/* Hero doesn't need an ID since it's the very top */}
      <Hero />

      {/* Wrapped sections in divs with matching IDs */}
      <div id="services">
        <Services />
      </div>

      <div id="community">
        <Community />
      </div>

      <div id="contact">
        <Contact />
      </div>
      <SharedFooter /> 
    </div>
  );
}

export default App;