import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-zinc-950 text-white pt-24 md:pt-40 overflow-hidden relative">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-start mb-24 md:mb-40 gap-12">
          {/* CTA Section */}
          <div className="max-w-3xl">
            <h2 className="text-5xl md:text-8xl font-bold font-heading tracking-tight mb-8 leading-[0.9]">
              Let's make something <br />
              <span className="text-zinc-500">unforgettable.</span>
            </h2>
            <div className="flex flex-col md:flex-row gap-8 md:items-center">
              <Link
                href="mailto:contact@chirag.dev"
                className="inline-flex items-center gap-3 text-2xl md:text-3xl font-medium border-b border-zinc-700 pb-2 hover:border-white hover:text-zinc-300 transition-all w-fit"
              >
                contact@chirag.dev <ArrowUpRight size={28} />
              </Link>
            </div>
          </div>

          {/* Links */}
          <div className="flex gap-12 md:gap-24 text-lg">
            <div className="flex flex-col gap-4">
              <h3 className="text-zinc-500 font-medium mb-2">Socials</h3>
              <Link href="#" className="hover:text-zinc-400 transition-colors">
                LinkedIn
              </Link>
              <Link href="#" className="hover:text-zinc-400 transition-colors">
                Twitter
              </Link>
              <Link href="#" className="hover:text-zinc-400 transition-colors">
                Instagram
              </Link>
              <Link href="#" className="hover:text-zinc-400 transition-colors">
                GitHub
              </Link>
            </div>
            <div className="flex flex-col gap-4">
              <h3 className="text-zinc-500 font-medium mb-2">Sitemap</h3>
              <Link href="/" className="hover:text-zinc-400 transition-colors">
                Home
              </Link>
              <Link
                href="/projects"
                className="hover:text-zinc-400 transition-colors"
              >
                Work
              </Link>
              <Link
                href="/blog"
                className="hover:text-zinc-400 transition-colors"
              >
                Blog
              </Link>
              <Link
                href="#about"
                className="hover:text-zinc-400 transition-colors"
              >
                About
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 pt-8 pb-10 border-t border-zinc-900 text-zinc-500 text-sm">
          <p>© {currentYear} Chirag Singh. All rights reserved.</p>
          <div className="flex gap-8">
            <Link href="#" className="hover:text-zinc-300 transition-colors">
              Privacy Policy
            </Link>
            <Link href="#" className="hover:text-zinc-300 transition-colors">
              Terms
            </Link>
          </div>
        </div>
      </div>

      {/* Massive Background Text */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden pointer-events-none select-none leading-none">
        <h1 className="text-[18vw] font-bold font-heading text-zinc-900/50 text-center whitespace-nowrap translate-y-[15%]">
          CHIRAG.DEV
        </h1>
      </div>
    </footer>
  );
}
