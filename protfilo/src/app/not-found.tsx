import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[75vh] max-w-2xl flex-col items-start justify-center px-4 sm:px-6">
      <p className="font-mono text-sm text-emerald-700 dark:text-emerald-400">
        404
      </p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
        Page not found
      </h1>
      <p className="mt-3 text-sm text-muted-foreground">
        The route you requested does not exist or has been moved.
      </p>
      <Link
        href="/"
        className={cn(
          buttonVariants({ variant: "outline", size: "sm" }),
          "mt-6 gap-2"
        )}
      >
        <ArrowLeft className="size-3.5" aria-hidden="true" />
        <span>Back to portfolio</span>
      </Link>
    </main>
  );
}
