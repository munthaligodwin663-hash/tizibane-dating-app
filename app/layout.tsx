import "./globals.css";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <title>Tizibane Love - Dating in Zambia</title>
        <meta name="description" content="Find real love in Zambia. Meet singles near you in Lusaka and across Zambia." />
        <meta name="google-site-verification" content="cli8ewWijCla5om6qcS6wGbhSLnmnVjjqtiJXv9EybI" />
      </head>
      <body>{children}</body>
    </html>
  );
}
