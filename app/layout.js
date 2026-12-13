import { Anton, Hanken_Grotesk } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/site";
import { JsonLd, localBusinessSchema } from "@/lib/schema";
import MobileCallBar from "@/components/MobileCallBar";

const display = Anton({ subsets: ["latin"], variable: "--font-anton", display: "swap", weight: "400" });
const body = Hanken_Grotesk({ subsets: ["latin"], variable: "--font-hanken", display: "swap", weight: ["400", "500", "600", "700", "800"] });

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
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body className="min-h-screen pb-20 lg:pb-0">
        <JsonLd data={localBusinessSchema()} />
        {children}
        <MobileCallBar />
      </body>
    </html>
  );
}