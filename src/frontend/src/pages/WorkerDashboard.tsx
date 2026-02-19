import { useEffect, useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useGetCallerWorkerProfile } from '../hooks/useWorkerProfile';
import { useGetAllJobs } from '../hooks/useJobs';
import { Card, CardContent } from '@/components/ui/card';
import { Loader2, Search } from 'lucide-react';
import JobCard from '../components/JobCard';
import JobSearchFilters from '../components/JobSearchFilters';
import JobDetailsDialog from '../components/JobDetailsDialog';
import type { Job } from '../backend';

export default function WorkerDashboard() {
  const { identity } = useInternetIdentity();
  const { data: workerProfile, isLoading: profileLoading } = useGetCallerWorkerProfile();
  const { data: allJobs = [], isLoading: jobsLoading } = useGetAllJobs();
  const navigate = useNavigate();
  const [searchKeyword, setSearchKeyword] = useState('');
  const [selectedCity, setSelectedCity] = useState('');
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);

  const isAuthenticated = !!identity;

  useEffect(() => {
    if (!isAuthenticated) {
      navigate({ to: '/login' });
    } else if (!profileLoading && !workerProfile) {
      navigate({ to: '/worker/register' });
    }
  }, [isAuthenticated, workerProfile, profileLoading, navigate]);

  const filteredJobs = allJobs.filter((job) => {
    // Safely handle keyword search with null checks
    const matchesKeyword =
      !searchKeyword ||
      (job.details?.title && job.details.title.toLowerCase().includes(searchKeyword.toLowerCase())) ||
      (job.details?.description && job.details.description.toLowerCase().includes(searchKeyword.toLowerCase()));

    // Safely handle city filter with null checks
    const matchesCity = !selectedCity || (job.details?.location?.city && job.details.location.city === selectedCity);

    // Safely handle skills filter with null checks
    const matchesSkills =
      selectedSkills.length === 0 ||
      (job.details?.requiredSkills && 
        Array.isArray(job.details.requiredSkills) &&
        selectedSkills.some((skill) => job.details.requiredSkills.includes(skill)));

    return matchesKeyword && matchesCity && matchesSkills;
  });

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
        <h1 className="font-display text-3xl font-bold mb-2">Find Jobs</h1>
        <p className="text-muted-foreground">
          Welcome back, {workerProfile?.fullName || 'Worker'}! Browse available opportunities
        </p>
      </div>

      <div className="mb-8">
        <Card>
          <CardContent className="pt-6">
            <JobSearchFilters
              jobs={allJobs}
              searchKeyword={searchKeyword}
              onSearchChange={setSearchKeyword}
              selectedCity={selectedCity}
              onCityChange={setSelectedCity}
              selectedSkills={selectedSkills}
              onSkillsChange={setSelectedSkills}
            />
          </CardContent>
        </Card>
      </div>

      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display text-2xl font-bold">
            Available Jobs ({filteredJobs.length})
          </h2>
        </div>

        {jobsLoading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : filteredJobs.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <Search className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
              <h3 className="font-semibold text-lg mb-2">No jobs found</h3>
              <p className="text-muted-foreground">
                Try adjusting your filters or check back later for new opportunities
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredJobs.map((job) => (
              <JobCard
                key={job.id.toString()}
                job={job}
                showActions={true}
                onViewDetails={() => setSelectedJob(job)}
              />
            ))}
          </div>
        )}
      </div>

      {selectedJob && (
        <JobDetailsDialog
          job={selectedJob}
          open={!!selectedJob}
          onOpenChange={(open) => !open && setSelectedJob(null)}
        />
      )}
    </div>
  );
}
