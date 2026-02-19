import { useEffect } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useGetCallerWorkerProfile } from '../hooks/useWorkerProfile';
import WorkerRegistrationForm from '../components/WorkerRegistrationForm';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2, Users } from 'lucide-react';

export default function WorkerRegistration() {
  const { identity } = useInternetIdentity();
  const { data: workerProfile, isLoading } = useGetCallerWorkerProfile();
  const navigate = useNavigate();

  const isAuthenticated = !!identity;

  useEffect(() => {
    if (!isAuthenticated) {
      navigate({ to: '/login' });
    } else if (workerProfile) {
      navigate({ to: '/worker/dashboard' });
    }
  }, [isAuthenticated, workerProfile, navigate]);

  if (!isAuthenticated || isLoading) {
    return (
      <div className="container-custom py-16 flex items-center justify-center min-h-[60vh]">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="container-custom py-16">
      <div className="max-w-2xl mx-auto">
        <Card>
          <CardHeader className="text-center">
            <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-4">
              <Users className="h-8 w-8 text-accent" />
            </div>
            <CardTitle className="text-3xl font-display">Worker Registration</CardTitle>
            <CardDescription>Complete your profile to start finding jobs</CardDescription>
          </CardHeader>
          <CardContent>
            <WorkerRegistrationForm />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
