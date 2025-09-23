import Link from "next/link";
import "./globals.css";

export const metadata = {
  title: "Auth App",
  description: "Next.js Authentication with MongoDB + Cloudinary",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="flex flex-col min-h-screen bg-gray-50 text-gray-800">
        {/* Navbar */}
        <header className="bg-indigo-600 text-white shadow-md">
          <div className="container mx-auto flex justify-between items-center p-4">
            <h1 className="font-bold text-lg">Auth App</h1>
            <nav className="space-x-4">
              <Link href="/" className="hover:underline">
                Home
              </Link>
              <a href="/login" className="hover:underline">
                Login
              </a>
              <a href="/register" className="hover:underline">
                Register
              </a>
            </nav>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-grow container mx-auto p-6 flex items-center justify-center">
          {children}
        </main>

        {/* Footer */}
        <footer className="bg-gray-100 text-gray-600 text-center py-4 border-t">
          <p>© {new Date().getFullYear()} Auth App</p>
        </footer>
      </body>
    </html>
  );
}
