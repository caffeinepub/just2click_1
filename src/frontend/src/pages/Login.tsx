import { useEffect } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useGetCallerUserProfile } from '../hooks/useUserProfile';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Briefcase, Users, Loader2 } from 'lucide-react';
import ProfileTypeSelector from '../components/ProfileTypeSelector';

export default function Login() {
  const { identity, login, isLoggingIn } = useInternetIdentity();
  const { data: userProfile, isLoading: profileLoading, isFetched } = useGetCallerUserProfile();
  const navigate = useNavigate();

  const isAuthenticated = !!identity;

  useEffect(() => {
    if (isAuthenticated && isFetched && userProfile) {
      if (userProfile.employerProfile) {
        navigate({ to: '/employer/dashboard' });
      } else if (userProfile.workerProfile) {
        navigate({ to: '/worker/dashboard' });
      }
    }
  }, [isAuthenticated, userProfile, isFetched, navigate]);

  const handleLogin = async () => {
    try {
      await login();
    } catch (error: any) {
      console.error('Login error:', error);
    }
  };

  const showProfileSetup = isAuthenticated && !profileLoading && isFetched && userProfile === null;

  if (isAuthenticated && profileLoading) {
    return (
      <div className="container-custom py-16 flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4 text-primary" />
          <p className="text-muted-foreground">Loading your profile...</p>
        </div>
      </div>
    );
  }

  if (showProfileSetup) {
    return <ProfileTypeSelector />;
  }

  return (
    <div className="container-custom py-16">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="font-display text-4xl font-bold mb-4">Welcome to Just2Click</h1>
          <p className="text-lg text-muted-foreground">
            Login to access your account or get started by choosing your role
          </p>
        </div>

        {!isAuthenticated ? (
          <Card className="max-w-md mx-auto">
            <CardHeader className="text-center">
              <CardTitle>Login to Continue</CardTitle>
              <CardDescription>Use Internet Identity to securely access your account</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Button onClick={handleLogin} disabled={isLoggingIn} className="w-full" size="lg">
                {isLoggingIn ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Logging in...
                  </>
                ) : (
                  'Login with Internet Identity'
                )}
              </Button>
              <p className="text-xs text-center text-muted-foreground">
                New to Just2Click? Login and choose your role to get started
              </p>
            </CardContent>
          </Card>
        ) : null}
      </div>
    </div>
  );
}
