import "./App.css";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Card from "./components/Card";
import ContactForm from "./components/ContactForm";

function App() {
  return (
    <>
      <Navbar />

      <Hero />

      <div className="cards">
        <Card
          title="AI Design"
          text="Generate modern website layouts in seconds."
        />

        <Card
          title="React Components"
          text="Create reusable components with AI."
        />

        <Card
          title="CSS Styling"
          text="Get beautiful responsive styling instantly."
        />
      </div>

      <ContactForm />
    </>
  );
}

export default App;