import "./Contact.css";

const Contact = () => {
  return (
    <div className="contactPage">
      <div className="contactHeader">
        <h2>Get in Touch</h2>
        <p>We'd love to hear from you. Whether you have a question or just want to say hi, feel free to drop a message below.</p>
      </div>

      <div className="contactContent">
        <form className="contactForm">
          <input type="text" placeholder="Your Name" required />
          <input type="email" placeholder="Your Email" required />
          <textarea rows="6" placeholder="Your Message" required></textarea>
          <button type="submit">Send Message</button>
        </form>

        <div className="contactInfo">
          <h3>Contact Info</h3>
          <p><strong>Email:</strong> contact@buystuff13.com</p>
          <p><strong>Phone:</strong> +995 555 123 456</p>
          <p><strong>Location:</strong> Tbilisi, Georgia</p>
        </div>
      </div>
    </div>
  );
};

export default Contact;