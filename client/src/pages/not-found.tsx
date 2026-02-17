import { Card, CardContent } from "@/components/ui/card";
import { AlertCircle } from "lucide-react";
import { Link } from "wouter";

export default function NotFound() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-background">
      <Card className="w-full max-w-md mx-4 ultra-glass border-white/10">
        <CardContent className="pt-6">
          <div className="flex mb-4 gap-2">
            <AlertCircle className="h-8 w-8 text-primary" />
            <h1 className="text-2xl font-bold text-foreground">404 Page Not Found</h1>
          </div>

          <p className="mt-4 text-sm text-muted-foreground">
            The neural pathway you requested does not exist. Return to the core.
          </p>
          <Link href="/">
            <a className="mt-6 inline-block text-primary hover:text-primary/80 font-bold uppercase tracking-wider text-sm">
              ← Back to Core
            </a>
          </Link>
        </CardContent>
      </Card>
    </div>
  );
}
