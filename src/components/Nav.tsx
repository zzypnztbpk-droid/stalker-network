"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "MAP", icon: "🗺️" },
  { href: "/feed", label: "FEED", icon: "📋" },
  { href: "/squads", label: "SQUADS", icon: "👥" },
  { href: "/comms", label: "COMMS", icon: "📡" },
  { href: "/base", label: "BASE", icon: "🏠" },
  { href: "/profile", label: "PROFILE", icon: "👤" },
  { href: "/sos", label: "SOS", icon: "🚨" },
];

export default function Nav({ orientation = "vertical" }: { orientation?: "vertical" | "horizontal" }) {
  const pathname = usePathname();

  if (orientation === "horizontal") {
    return (
      <nav className="flex justify-around py-2 text-xs">
        {links.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            className={`flex flex-col items-center px-1 ${pathname === l.href ? "text-accent" : "text-gray-400"}`}
          >
            <span>{l.icon}</span>
            <span className="mt-1">{l.label}</span>
          </Link>
        ))}
      </nav>
    );
  }

  return (
    <nav className="space-y-2">
      {links.map((l) => (
        <Link
          key={l.href}
          href={l.href}
          className={`block px-3 py-2 font-mono text-sm tracking-wide ${
            pathname === l.href
              ? "bg-graphite text-accent border-l-2 border-accent"
              : "text-gray-300 hover:bg-graphite"
          }`}
        >
          {l.label}
        </Link>
      ))}
    </nav>
  );
}
