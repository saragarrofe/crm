"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Share2, UserPlus } from "lucide-react";
import { cn } from "cn";
import { Button } from "@/components/ui/button";

const navLinks = [
  { label: "Dashboard", href: "/" },
  { label: "Contacts", href: "/contacts" },
  { label: "Sales", href: "/sales" },
  { label: "Support", href: "/support" },
];

export default function Nav() {
  const pathname = usePathname();

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="border-b border-border bg-card">
      <nav className="mx-auto flex h-16 max-w-7xl items-center gap-6 px-8">
        <Link href="/" className="flex items-center gap-2">
          <span className="flex size-9 items-center justify-center rounded-md bg-primary text-primary-foreground">
            <Share2 className="size-5" />
          </span>
          <span className="font-heading text-lg font-semibold">Nexo CRM</span>
        </Link>

        <ul className="flex items-center gap-1">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={cn(
                  "rounded-full px-3 py-1.5 text-sm font-medium text-muted-foreground transition-colors duration-120 ease-out hover:text-foreground",
                  isActive(link.href) && "bg-muted text-foreground",
                )}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="ml-auto flex items-center gap-3">
          <Button render={<Link href="/contacts/new" />} size="lg">
            <UserPlus />
            New contact
          </Button>

          <span className="flex size-9 items-center justify-center rounded-full border border-border bg-muted text-xs font-medium">
            SG
          </span>
        </div>
      </nav>
    </header>
  );
}
