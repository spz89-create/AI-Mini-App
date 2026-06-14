import "./ContactForm.css";

function ContactForm() {
  return (
    <form className="form">
      <h2>Contact Us</h2>

      <input type="text" placeholder="Your Name" />

      <input type="email" placeholder="Email" />

      <textarea placeholder="Your Message"></textarea>

      <button>Send</button>
    </form>
  );
}

export default ContactForm;