import type { Metadata } from "next";
import "./globals.css";
import Nav from "@/components/Nav";

export const metadata: Metadata = {
  title: "STALKER NETWORK",
  description: "Социально-тактическая сеть для SCOUT",
  manifest: "/manifest.json",
  themeColor: "#0a0f0a",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "STALKER NETWORK",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru">
      <body className="bg-background text-foreground">
        <div className="flex min-h-screen">
          <aside className="hidden md:block w-64 border-r border-graphite bg-panel p-4">
            <div className="mb-8">
              <h1 className="text-accent font-mono text-xl tracking-widest">STALKER</h1>
              <p className="text-xs text-gray-400">NETWORK</p>
            </div>
            <Nav orientation="vertical" />
          </aside>
          <main className="flex-1 pb-16 md:pb-0">
            {children}
          </main>
        </div>
        <div className="md:hidden fixed bottom-0 left-0 right-0 bg-panel border-t border-graphite">
          <Nav orientation="horizontal" />
        </div>
      </body>
    </html>
  );
}
