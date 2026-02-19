import { useEffect } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useGetCallerEmployerProfile } from '../hooks/useEmployerProfile';
import EmployerRegistrationForm from '../components/EmployerRegistrationForm';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2, Briefcase } from 'lucide-react';

export default function EmployerRegistration() {
  const { identity } = useInternetIdentity();
  const { data: employerProfile, isLoading } = useGetCallerEmployerProfile();
  const navigate = useNavigate();

  const isAuthenticated = !!identity;

  useEffect(() => {
    if (!isAuthenticated) {
      navigate({ to: '/login' });
    } else if (employerProfile) {
      navigate({ to: '/employer/dashboard' });
    }
  }, [isAuthenticated, employerProfile, navigate]);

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
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <Briefcase className="h-8 w-8 text-primary" />
            </div>
            <CardTitle className="text-3xl font-display">Employer Registration</CardTitle>
            <CardDescription>Complete your profile to start posting jobs</CardDescription>
          </CardHeader>
          <CardContent>
            <EmployerRegistrationForm />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
