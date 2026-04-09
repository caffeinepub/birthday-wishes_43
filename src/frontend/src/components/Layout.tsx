import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import { Link } from "@tanstack/react-router";
import { Cake, LogIn, LogOut, PartyPopper } from "lucide-react";

interface LayoutProps {
  children: React.ReactNode;
  showNav?: boolean;
}

export function Layout({ children, showNav = true }: LayoutProps) {
  const { isAuthenticated, login, logout } = useAuth();

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {showNav && (
        <header className="bg-card border-b border-border shadow-sm sticky top-0 z-50">
          <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center transition-smooth group-hover:scale-110">
                <Cake className="w-4 h-4 text-primary-foreground" />
              </div>
              <span className="font-display text-xl font-bold text-foreground tracking-tight">
                Birthday
              </span>
            </Link>

            <nav className="flex items-center gap-3">
              {isAuthenticated ? (
                <>
                  <Link
                    to="/"
                    className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors duration-200"
                    activeProps={{ className: "text-primary font-semibold" }}
                  >
                    My Birthdays
                  </Link>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => logout()}
                    data-ocid="nav-logout"
                    className="gap-2"
                  >
                    <LogOut className="w-4 h-4" />
                    Sign out
                  </Button>
                </>
              ) : (
                <Button
                  size="sm"
                  onClick={() => login()}
                  data-ocid="nav-login"
                  className="gap-2 bg-primary text-primary-foreground hover:bg-primary/90"
                >
                  <LogIn className="w-4 h-4" />
                  Sign in
                </Button>
              )}
            </nav>
          </div>
        </header>
      )}

      <main className="flex-1">{children}</main>

      <footer className="bg-muted/40 border-t border-border py-6">
        <div className="max-w-5xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <PartyPopper className="w-4 h-4 text-primary" />
            <span>Celebrate every birthday with joy</span>
          </div>
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()}. Built with love using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2 hover:text-primary transition-colors duration-200"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
