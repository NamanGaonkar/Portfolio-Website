'use client';

export default function Footer() {
  return (
    <footer className="border-t border-border py-8 px-4 sm:px-6">
      <div className="site-container flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-fg-subtle">
        <p>© {new Date().getFullYear()} Naman Gaonkar. All rights reserved.</p>
        <p className="font-mono">Goa, India · Engineered with Next.js</p>
      </div>
    </footer>
  );
}
