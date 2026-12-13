import "./fonts.css";
import "./globals.css";
import { site } from "@/lib/site";
import MobileCallBar from "@/components/MobileCallBar";

export const metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name}: Junk Removal, Dumpster Rental & Light Demolition`,
    template: `%s · ${site.name}`,
  },
  description: "Junk removal, 16-foot dumpster trailer rental and light demolition in North Georgia and the northern Atlanta suburbs.",
  applicationName: site.name,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preload" href="/fonts/anton-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/hanken-grotesk-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      </head>
      <body className="min-h-screen pb-20 lg:pb-0">
        {children}
        <MobileCallBar />
      </body>
    </html>
  );
}