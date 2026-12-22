import type { Metadata, Viewport } from "next"
import "@fontsource/poppins/latin-400.css"
import "@fontsource/poppins/latin-500.css"
import "@fontsource/poppins/latin-600.css"
import "@fontsource/poppins/latin-700.css"
import "@fontsource/poppins/devanagari-400.css"
import "@fontsource/poppins/devanagari-500.css"
import "@fontsource/poppins/devanagari-600.css"
import "@fontsource/poppins/devanagari-700.css"
import "./globals.css"
import { Footer } from "@/components/footer"
import { Header } from "@/components/header"
import { LanguageProvider } from "@/components/language"

const title = "KP Khanal | Member of Parliament, Kailali-2"
const description = "KP Khanal is a central member of the Rastriya Swatantra Party (RSP) and Member of Parliament for Kailali Constituency No. 2."
const image = { url: "/images/hero-parliament.jpg", alt: "KP Khanal, Member of Parliament from Kailali-2" }
export const metadata: Metadata = {
  metadataBase: new URL("https://kpkhanal.com"),
  title, description,
  openGraph: { title, description, type: "website", images: [image] },
  twitter: { card: "summary_large_image", title, description, images: [image] },
}
export const viewport: Viewport = { themeColor: "#0a2037" }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="ne"><body><LanguageProvider><Header /><main>{children}</main><Footer /></LanguageProvider></body></html>
}
