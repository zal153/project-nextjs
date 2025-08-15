import { Inter, JetBrains_Mono, Poppins } from 'next/font/google';
import './globals.css';

// Konfigurasi Font
const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  weight: ['300', '400', '500', '600', '700'],
});

const poppins = Poppins({
  subsets: ['latin'],
  variable: '--font-poppins',
  weight: ['300', '400', '500', '600', '700'],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  weight: ['400', '500', '600'],
});

// Metadata
export const metadata = {
  title: 'Portfolio | Nama Anda',
  description: 'Full Stack Developer Portfolio using Next.js and Tailwind CSS v4.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="id" className="scroll-smooth">
      <head>
        <link
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css"
          rel="stylesheet"
        />
      </head>
      <body className={`${inter.variable} ${poppins.variable} ${jetbrainsMono.variable} overflow-x-hidden custom-cursor font-sans`}>
        {children}
      </body>
    </html>
  );
}