import "./globals.css";

export const metadata = {
  title: "Recipes Website",
  description: "My favorite recipes",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900 min-h-screen flex flex-col">
        <header className="p-4 text-white">
          <h1 className="text-2xl font-bold text-green-600">🍴 Recipe Book</h1>
        </header>
        <main className="p-6 flex-1">{children}</main>
        <footer className="p-24 text-center text-gray-600">
          © {new Date().getFullYear()} Recipe Website
        </footer>
      </body>
    </html>
  );
}
