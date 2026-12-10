
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-muted text-muted-foreground py-8 border-t border-border mt-auto">
      <div className="container mx-auto px-4 text-center">
        <p className="font-headline text-lg text-primary mb-4">
          Trade. Upgrade. Elevate.
        </p>
        <nav className="flex justify-center gap-4 md:gap-6 mb-4">
            <Link href="/" className="text-sm hover:text-primary transition-colors">Home</Link>
            <Link href="/about" className="text-sm hover:text-primary transition-colors">About</Link>
            <Link href="/faq" className="text-sm hover:text-primary transition-colors">FAQ</Link>
            <Link href="/marketplace" className="text-sm hover:text-primary transition-colors">Marketplace</Link>
        </nav>
        <p className="text-sm">
          &copy; {new Date().getFullYear()} Marlow Collection. All rights reserved.
        </p>
        <p className="text-xs mt-2">
          A premier platform for sneaker enthusiasts.
        </p>
      </div>
    </footer>
  );
}
