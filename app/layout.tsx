import "./globals.css";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <title>Tizibane - Find Love in Zambia | Dating App by Godwin Emmanuel Junior Munthali</title>
        <meta name="description" content="Tizibane is Zambia's dating app by CEO & Founder Godwin Emmanuel Junior Munthali. Find real matches in Lusaka, Chipata, Kitwe and all Zambia." />
        <meta name="keywords" content="Tizibane, Tizibane Dating, Tizibane CEO, Godwin Emmanuel Junior Munthali, Dating in Zambia, Find love Zambia" />
        <meta name="author" content="Godwin Emmanuel Junior Munthali" />
        <meta property="og:title" content="Tizibane - Find Love in Zambia" />
        <meta property="og:description" content="Founded by Godwin Emmanuel Junior Munthali. Find your 5 matches in Zambia." />
        <meta property="og:type" content="website" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          "name": "Tizibane",
          "founder": { "@type": "Person", "name": "Godwin Emmanuel Junior Munthali", "jobTitle": "CEO & Founder" },
          "ceo": { "@type": "Person", "name": "Godwin Emmanuel Junior Munthali" }
        })}} />
      </head>
      <body>{children}</body>
    </html>
  );
}
