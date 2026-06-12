import type { Metadata } from "next";
import {Saira,Space_Grotesk} from "next/font/google";
import "./globals.css";
import Footer from "@/components/Footer";

const spaceGrotesk = Space_Grotesk({
  variable:"--font-space-grotesk-sans",
  subsets:['latin']
})

const saira = Saira({
  variable:"--font-saira-sans",
  subsets:['latin']
})


export const metadata: Metadata = {
  title: "Model XRS",
  description: "Best Headphones",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${saira.variable} h-full antialiased`}
    >
       <head>
        <link rel="icon" href="/logo.webp" />
      </head>
      <body className="min-h-full flex flex-col">
        {children}
      <Footer/>
      </body>
    </html>
  );
}
