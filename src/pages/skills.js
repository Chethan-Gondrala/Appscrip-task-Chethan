import Head from "next/head";
import Header from "../components/Header";
import Footer from "../components/Footer";
import styles from "../styles/Home.module.css";

export default function Skills() {
  const skills = [
    {
      name: "Product Curation",
      description: "Handpicked items selected with care",
    },
    {
      name: "Quality Assurance",
      description: "Premium quality guaranteed on all products",
    },
    {
      name: "Customer Support",
      description: "24/7 support for your shopping needs",
    },
    { name: "Fast Shipping", description: "Quick delivery to your doorstep" },
    { name: "Secure Payment", description: "Safe and secure payment options" },
    { name: "Easy Returns", description: "Hassle-free returns and exchanges" },
  ];

  return (
    <>
      <Head>
        <title>Our Skills | Chethan Shopy</title>
        <meta
          name="description"
          content="Learn about our expertise and services"
        />
      </Head>

      <div className={styles.container}>
        <Header />

        <main className={styles.main}>
          <div className={styles.topBar}>
            <h1 className={styles.mainHeading}>OUR SKILLS & EXPERTISE</h1>
            <p className={styles.subHeading}>
              What makes us different - our commitment to excellence
            </p>
          </div>

          <section className={styles.skillsGrid}>
            {skills.map((skill, index) => (
              <div key={index} className={styles.skillCard}>
                <h2>{skill.name}</h2>
                <p>{skill.description}</p>
              </div>
            ))}
          </section>
        </main>

        <Footer />
      </div>
    </>
  );
}
