import Link from "next/link";
import { Home, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <div className="text-8xl font-bold gradient-text mb-4 font-[family-name:var(--font-jakarta)]">
          404
        </div>
        <h1 className="text-h2 text-text-primary mb-3">Page Not Found</h1>
        <p className="text-text-secondary mb-8">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
          Let&apos;s get you back on track.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-accent-primary text-bg-primary font-medium hover:bg-accent-primary/90 transition-all"
          >
            <Home size={16} />
            Back to Home
          </Link>
          <Link
            href="/members"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full glass glass-hover text-text-primary font-medium"
          >
            <ArrowLeft size={16} />
            View Members
          </Link>
        </div>
      </div>
    </div>
  );
}
