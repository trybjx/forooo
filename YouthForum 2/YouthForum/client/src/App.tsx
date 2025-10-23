import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import HomePage from "@/pages/HomePage";
import BoardPage from "@/pages/BoardPage";
import ThreadPage from "@/pages/ThreadPage";
import NotFound from "@/pages/not-found";
import ThemeToggle from "@/components/ThemeToggle";
import { Link } from "wouter";

function Router() {
  return (
    <Switch>
      <Route path="/" component={HomePage} />
      <Route path="/board/:code" component={BoardPage} />
      <Route path="/board/:boardCode/thread/:threadId" component={ThreadPage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <div className="min-h-screen bg-background">
          <header className="sticky top-0 z-50 border-b-2 border-b-primary/20 bg-background/95 backdrop-blur shadow-sm">
            <div className="container mx-auto px-4 h-14 flex items-center justify-between">
              <Link href="/">
                <h1 className="text-xl font-bold cursor-pointer hover-elevate px-3 py-1.5 rounded-md bg-primary/5" data-testid="link-home">
                  <span className="text-primary font-mono">/foro/</span>
                </h1>
              </Link>
              <ThemeToggle />
            </div>
          </header>
          
          <main className="container mx-auto px-4 py-6">
            <Router />
          </main>
        </div>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
