import './globals.css';
import Navigation from './components/Navigation';

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gradient-to-br from-orange-50 to-blue-50 min-h-screen font-sans">
        <Navigation />
        <main className="container mx-auto px-4 py-8">{children}</main>
      </body>
    </html>
  );
}