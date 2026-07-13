import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import MainHeader from "../components/main-header-folder/main-header";
import MainHeaderBackground from "../components/main-header-folder/main-header-background";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Tasty Meals",
  description: "Welcome to tasty meals",
};

export default function RootLayout({ children }) {
  console.log('layout page')
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <MainHeaderBackground />
        <MainHeader />
        {children}
      </body>
    </html>
  );
}
