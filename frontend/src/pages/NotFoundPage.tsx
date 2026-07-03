import { Link } from "react-router-dom";
import { Zap, ArrowLeft } from "lucide-react";

export function NotFoundPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[hsl(222,47%,5%)] px-6 text-center">
      {/* Logo */}
      <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-600/20 shadow-2xl shadow-indigo-900/40 ring-1 ring-indigo-500/20">
        <Zap className="h-8 w-8 text-indigo-400" />
      </div>

      {/* 404 */}
      <p className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-8xl font-black text-transparent">
        404
      </p>

      <h1 className="mt-4 text-2xl font-bold text-foreground">Page not found</h1>
      <p className="mt-2 max-w-sm text-sm text-muted-foreground">
        The page you're looking for doesn't exist or has been moved. Let's get you back on track.
      </p>

      <Link
        to="/"
        className="mt-8 inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white shadow-lg shadow-indigo-900/30 transition-all hover:bg-indigo-500 active:scale-95"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Dashboard
      </Link>
    </div>
  );
}
