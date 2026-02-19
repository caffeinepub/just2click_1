import { Link, useNavigate } from '@tanstack/react-router';
import { Menu, Briefcase, Users, LogIn, X } from 'lucide-react';
import { SiInstagram, SiLinkedin } from 'react-icons/si';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useGetCallerUserProfile } from '../hooks/useUserProfile';
import { useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';

export default function Layout({ children }: { children: React.ReactNode }) {
  const { identity, clear, login, isLoggingIn } = useInternetIdentity();
  const { data: userProfile } = useGetCallerUserProfile();
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isAuthenticated = !!identity;
  const hasEmployerProfile = !!userProfile?.employerProfile;
  const hasWorkerProfile = !!userProfile?.workerProfile;

  const handleLogout = async () => {
    await clear();
    queryClient.clear();
    navigate({ to: '/' });
  };

  const handleLogin = async () => {
    try {
      await login();
    } catch (error: any) {
      console.error('Login error:', error);
      if (error.message === 'User is already authenticated') {
        await clear();
        setTimeout(() => login(), 300);
      }
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container-custom flex h-16 items-center justify-between">
          <div className="flex items-center gap-8">
            <Link to="/" className="flex items-center gap-2">
              <img src="/assets/generated/logo.dim_200x200.png" alt="Just2Click" className="h-10 w-10" />
              <span className="font-display text-xl font-bold text-primary">Just2Click</span>
            </Link>

            <nav className="hidden md:flex items-center gap-6">
              <Link
                to="/"
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                Home
              </Link>
              {isAuthenticated && hasEmployerProfile && (
                <Link
                  to="/employer/dashboard"
                  className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                >
                  Employer Dashboard
                </Link>
              )}
              {isAuthenticated && hasWorkerProfile && (
                <Link
                  to="/worker/dashboard"
                  className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                >
                  Find Jobs
                </Link>
              )}
            </nav>
          </div>

          <div className="flex items-center gap-4">
            {!isAuthenticated ? (
              <>
                <Button
                  onClick={handleLogin}
                  disabled={isLoggingIn}
                  variant="ghost"
                  className="hidden md:inline-flex"
                >
                  <LogIn className="mr-2 h-4 w-4" />
                  {isLoggingIn ? 'Logging in...' : 'Login'}
                </Button>
                <Button asChild className="hidden md:inline-flex">
                  <Link to="/login">Get Started</Link>
                </Button>
              </>
            ) : (
              <Button onClick={handleLogout} variant="outline" className="hidden md:inline-flex">
                Logout
              </Button>
            )}

            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild className="md:hidden">
                <Button variant="ghost" size="icon">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px]">
                <div className="flex flex-col gap-4 mt-8">
                  <Link
                    to="/"
                    className="text-sm font-medium py-2"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Home
                  </Link>
                  {isAuthenticated && hasEmployerProfile && (
                    <Link
                      to="/employer/dashboard"
                      className="text-sm font-medium py-2"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      Employer Dashboard
                    </Link>
                  )}
                  {isAuthenticated && hasWorkerProfile && (
                    <Link
                      to="/worker/dashboard"
                      className="text-sm font-medium py-2"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      Find Jobs
                    </Link>
                  )}
                  <div className="border-t pt-4 mt-4">
                    {!isAuthenticated ? (
                      <>
                        <Button onClick={handleLogin} disabled={isLoggingIn} variant="ghost" className="w-full mb-2">
                          <LogIn className="mr-2 h-4 w-4" />
                          {isLoggingIn ? 'Logging in...' : 'Login'}
                        </Button>
                        <Button asChild className="w-full">
                          <Link to="/login" onClick={() => setMobileMenuOpen(false)}>
                            Get Started
                          </Link>
                        </Button>
                      </>
                    ) : (
                      <Button onClick={handleLogout} variant="outline" className="w-full">
                        Logout
                      </Button>
                    )}
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      <main className="flex-1">{children}</main>

      <footer className="border-t bg-muted/30">
        <div className="container-custom py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <img src="/assets/generated/logo.dim_200x200.png" alt="Just2Click" className="h-8 w-8" />
                <span className="font-display text-lg font-bold text-primary">Just2Click</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Connecting skilled workers with employers for a better tomorrow.
              </p>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Quick Links</h3>
              <div className="flex flex-col gap-2">
                <Link to="/" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Home
                </Link>
                <Link to="/login" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Get Started
                </Link>
              </div>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Contact</h3>
              <div className="space-y-2 text-sm text-muted-foreground">
                <p>Created by: Jaswanth A.R</p>
                <div className="flex items-center gap-2">
                  <SiInstagram className="h-4 w-4" />
                  <span>@jerry.y_x</span>
                </div>
                <div className="flex items-center gap-2">
                  <SiLinkedin className="h-4 w-4" />
                  <span>@JASWANTH A.R</span>
                </div>
                <p>RCET Kanyakumari</p>
                <p>+91 9360 5555 88</p>
                <p>+91 9360 5555 99</p>
              </div>
            </div>
          </div>

          <div className="border-t mt-8 pt-8 text-center text-sm text-muted-foreground">
            <p>
              © {new Date().getFullYear()} Just2Click. Built with love using{' '}
              <a
                href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
                  typeof window !== 'undefined' ? window.location.hostname : 'just2click'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
