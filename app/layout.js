import "./globals.css";

import Navigation from "./Navigation";

export const metadata = {
  title: "DevStore",
  description: "Discover quality products at affordable prices.",

  openGraph: {
    title: "DevStore",
    description: "Discover quality products at affordable prices.",
    siteName: "DevStore",
    type: "website",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
       <Navigation/>

        {children}
      </body>
    </html>
  );
}