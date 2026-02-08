import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "./component/Navbar";
import { CartProvider } from "./component/CartContext"; // Path apne folder ke mutabiq check karlein
import Footer from "./component/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Beauty Parcel",
  description: "Best beauty products in Pakistan",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        {/* FontAwesome icons ke liye link */}
        <link 
          rel="stylesheet" 
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css" 
        />
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        {/* CartProvider ko sabse oopar wrap karna zaroori hai */}
        <CartProvider>
          <Navbar />
          <main>
            {children}
          </main>
          <Footer/>
        </CartProvider>
      </body>
    </html>
  );
}