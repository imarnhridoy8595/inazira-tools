import './globals.css';
import Header from '../components/Header';
import Footer from '../components/Footer';
export const metadata={
  metadataBase:new URL('https://tools.inazira.com'),
  title:{default:'INAZIRA Tools — Free Online Tools',template:'%s | INAZIRA Tools'},
  description:'Free online tools for images, audio, video, PDFs, documents, calculators, AI and SEO — INAZIRA Tools.',
  alternates:{canonical:'./'}
};
export default function RootLayout({children}){return <html lang="en"><body><Header/><main>{children}</main><Footer/></body></html>}
