import Head from "next/head";
import Header from "../components/Header";
import Footer from "../components/Footer";
import styles from "../styles/Home.module.css";

export default function Stories() {
  const stories = [
    {
      title: "Customer Success Story #1",
      content:
        "How our products changed the way customers shop online with quality and trust.",
      author: "John Doe",
      date: "Nov 2025",
    },
    {
      title: "Behind the Scenes",
      content:
        "Discover the journey of how we select and curate products for our store.",
      author: "Sarah Smith",
      date: "Oct 2025",
    },
    {
      title: "Sustainability Commitment",
      content:
        "Learn about our efforts in promoting eco-friendly shopping practices.",
      author: "Mike Johnson",
      date: "Sep 2025",
    },
  ];

  return (
    <>
      <Head>
        <title>Stories | Chethan Shopy</title>
        <meta
          name="description"
          content="Read inspiring stories from our community"
        />
      </Head>

      <div className={styles.container}>
        <Header />

        <main className={styles.main}>
          <div className={styles.topBar}>
            <h1 className={styles.mainHeading}>OUR STORIES</h1>
            <p className={styles.subHeading}>
              Inspiring tales from our customers and team
            </p>
          </div>

          <section className={styles.storiesGrid}>
            {stories.map((story, index) => (
              <article key={index} className={styles.storyCard}>
                <h2>{story.title}</h2>
                <p>{story.content}</p>
                <div className={styles.storyMeta}>
                  <small>
                    By {story.author} • {story.date}
                  </small>
                </div>
              </article>
            ))}
          </section>
        </main>

        <Footer />
      </div>
    </>
  );
}
