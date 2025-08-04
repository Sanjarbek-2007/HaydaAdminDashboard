import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider } from "@/hooks/use-auth";
import NotFound from "@/pages/not-found";
import Login from "@/pages/login";
import Cars from "@/pages/cars";
import Users from "@/pages/users";
import Reports from "@/pages/reports";
import Profile from "@/pages/profile";
import "@/lib/i18n";

function Router() {
  return (
    <Switch>
      <Route path="/" component={() => { window.location.href = "/dashboard/cars"; return null; }} />
      <Route path="/login" component={Login} />
      <Route path="/dashboard/cars" component={Cars} />
      <Route path="/dashboard/users" component={Users} />
      <Route path="/dashboard/reports" component={Reports} />
      <Route path="/dashboard/profile" component={Profile} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;
