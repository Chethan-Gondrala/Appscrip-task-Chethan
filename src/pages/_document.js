import { Html, Head, Main, NextScript } from "next/document";

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <meta
          name="description"
          content="Browse our curated collection of premium products with advanced filters and search functionality."
        />
        <meta
          name="keywords"
          content="products, shopping, e-commerce, online store"
        />
        <link rel="icon" href="/favicon.ico" />

        {/* Schema.org markup for SEO */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebPage",
              name: "Product Listing Page",
              description: "Explore our collection of products",
            }),
          }}
        />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
