import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@fontsource-variable/geist";
import "./globals.css";
import { Header } from "@/components/Header";
import { AnalyticsConsent } from "@/components/AnalyticsConsent";
import { canonicalOrigin,indexing,pageMetadata } from "@/lib/seo";
import { profile } from "@/lib/profile";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  description: "Pranav Singh — software engineer building scalable applications, with experience in full-stack development, cloud systems and machine learning.",
  ...pageMetadata("Pranav Singh — Software Engineer","Full-stack engineering, intelligent systems and selected project case studies.","/"),
  ...(canonicalOrigin()?{metadataBase:new URL(canonicalOrigin()!)}:{}),
  robots: {index:indexing(), follow:indexing()},
  icons: {icon:"/assets/favicon.png"},
  title: { default: "Pranav Singh — Software Engineer", template: "%s | Pranav Singh" },
};
export default function RootLayout({children}:{children:ReactNode}) {
  return <html lang="en" data-theme="dark" suppressHydrationWarning>
    <body>
      <a className="skip" href="#main">Skip to content</a>
      <Header/>
      {children}
      <Footer/>
      <AnalyticsConsent/>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({"@context":"https://schema.org","@type":"Person",name:profile.name,jobTitle:"Software Engineer",sameAs:[profile.github,profile.linkedin],...(canonicalOrigin()?{url:canonicalOrigin()}: {})}).replace(/</g,"\\u003c")}}/>
    </body>
  </html>;
}
