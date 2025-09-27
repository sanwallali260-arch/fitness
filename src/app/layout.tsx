import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "Fitness Tracker",
  description: "Track workouts and monitor progress",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-100 text-gray-900">
        <header className="bg-green-600 text-white p-4 flex justify-between">
          <h1 className="font-bold text-xl">🏋️ Fitness Tracker</h1>
          <nav className="space-x-4">
            <Link href="/" className="hover:underline">Home</Link>
            <Link href="/workouts" className="hover:underline">Workouts</Link>
            <Link href="/progress" className="hover:underline">Progress</Link>
          </nav>
        </header>
        <main className="p-6">{children}</main>
      </body>
    </html>
  );
}
