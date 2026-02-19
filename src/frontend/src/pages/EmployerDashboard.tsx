import { useEffect, useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useGetCallerEmployerProfile } from '../hooks/useEmployerProfile';
import { useGetAllJobs } from '../hooks/useJobs';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Loader2, Plus, Briefcase } from 'lucide-react';
import JobPostingForm from '../components/JobPostingForm';
import JobCard from '../components/JobCard';

export default function EmployerDashboard() {
  const { identity } = useInternetIdentity();
  const { data: employerProfile, isLoading: profileLoading } = useGetCallerEmployerProfile();
  const { data: allJobs = [], isLoading: jobsLoading } = useGetAllJobs();
  const navigate = useNavigate();
  const [dialogOpen, setDialogOpen] = useState(false);

  const isAuthenticated = !!identity;
  const myJobs = allJobs.filter((job) => job.employer.toString() === identity?.getPrincipal().toString());

  useEffect(() => {
    if (!isAuthenticated) {
      navigate({ to: '/login' });
    } else if (!profileLoading && !employerProfile) {
      navigate({ to: '/employer/register' });
    }
  }, [isAuthenticated, employerProfile, profileLoading, navigate]);

  if (!isAuthenticated || profileLoading) {
    return (
      <div className="container-custom py-16 flex items-center justify-center min-h-[60vh]">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="container-custom py-8">
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="font-display text-3xl font-bold mb-2">Employer Dashboard</h1>
            <p className="text-muted-foreground">
              Welcome back, {employerProfile?.companyName || 'Employer'}
            </p>
          </div>
          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger asChild>
              <Button size="lg">
                <Plus className="mr-2 h-4 w-4" />
                Post New Job
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Post a New Job</DialogTitle>
                <DialogDescription>Fill in the details to create a new job posting</DialogDescription>
              </DialogHeader>
              <JobPostingForm onSuccess={() => setDialogOpen(false)} />
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <div className="mb-8">
        <Card>
          <CardHeader>
            <CardTitle>Company Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <div>
              <span className="font-semibold">Company:</span> {employerProfile?.companyName}
            </div>
            {employerProfile?.contactPerson && (
              <div>
                <span className="font-semibold">Contact:</span> {employerProfile.contactPerson}
              </div>
            )}
            <div>
              <span className="font-semibold">Email:</span> {employerProfile?.email}
            </div>
            {employerProfile?.phoneNumber && (
              <div>
                <span className="font-semibold">Phone:</span> {employerProfile.phoneNumber}
              </div>
            )}
            <div>
              <span className="font-semibold">Location:</span>{' '}
              {employerProfile?.address.city}, {employerProfile?.address.state && `${employerProfile.address.state}, `}
              {employerProfile?.address.country}
            </div>
          </CardContent>
        </Card>
      </div>

      <div>
        <h2 className="font-display text-2xl font-bold mb-4">Your Job Postings</h2>
        {jobsLoading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : myJobs.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <Briefcase className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
              <h3 className="font-semibold text-lg mb-2">No jobs posted yet</h3>
              <p className="text-muted-foreground mb-4">Start by posting your first job opening</p>
              <Button onClick={() => setDialogOpen(true)}>
                <Plus className="mr-2 h-4 w-4" />
                Post Your First Job
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {myJobs.map((job) => (
              <JobCard key={job.id.toString()} job={job} showActions={false} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
