import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@fontsource-variable/geist";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: { default: "Pranav Singh — Software Engineer", template: "%s | Pranav Singh" },
  description: "Pranav Singh — software engineer building scalable applications, with experience in full-stack development, cloud systems and machine learning.",
  robots: {index:false, follow:false},
  icons: {icon:"/assets/favicon.png"},
  openGraph:{type:"website",title:"Pranav Singh — Software Engineer",description:"Full-stack engineering, intelligent systems and selected project case studies."}
};
export default function RootLayout({children}:{children:ReactNode}) {
  return <html lang="en" data-theme="dark" suppressHydrationWarning>
    <body>
      <a className="skip" href="#main">Skip to content</a>
      <Header/>
      {children}
      <Footer/>
    </body>
  </html>;
}
