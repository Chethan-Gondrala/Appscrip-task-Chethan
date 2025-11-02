import Head from "next/head";
import { useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import styles from "../styles/Home.module.css";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you for contacting us! We will get back to you soon.");
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <>
      <Head>
        <title>Contact Us | Chethan Shopy</title>
        <meta
          name="description"
          content="Get in touch with Chethan Shopy - We'd love to hear from you"
        />
      </Head>

      <div className={styles.container}>
        <Header />

        <main className={styles.main}>
          <div className={styles.topBar}>
            <h1 className={styles.mainHeading}>CONTACT US</h1>
            <p className={styles.subHeading}>
              We'd love to hear from you. Get in touch with us today!
            </p>
          </div>

          <section className={styles.contactSection}>
            <div className={styles.contactInfo}>
              <div className={styles.infoCard}>
                <h3>📍 Address</h3>
                <p>
                  3-36,madhapur,Hyderabad
                  <br />
                  City, India Country 12345
                </p>
              </div>

              <div className={styles.infoCard}>
                <h3>📞 Phone</h3>
                <p>+91 837480300</p>
              </div>

              <div className={styles.infoCard}>
                <h3>📧 Email</h3>
                <p>support@chethanshopy.com</p>
              </div>

              <div className={styles.infoCard}>
                <h3>🕐 Hours</h3>
                <p>
                  Mon - Fri: 9:00 AM - 6:00 PM
                  <br />
                  Sat - Sun: 10:00 AM - 4:00 PM
                </p>
              </div>
            </div>

            <form className={styles.contactForm} onSubmit={handleSubmit}>
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                required
              />
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleChange}
                required
              />
              <input
                type="text"
                name="subject"
                placeholder="Subject"
                value={formData.subject}
                onChange={handleChange}
                required
              />
              <textarea
                name="message"
                placeholder="Your Message"
                rows="6"
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>
              <button type="submit">SEND MESSAGE</button>
            </form>
          </section>
        </main>

        <Footer />
      </div>
    </>
  );
}
