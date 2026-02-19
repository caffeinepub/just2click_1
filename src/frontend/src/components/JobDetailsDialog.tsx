import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { MapPin, DollarSign, Briefcase, Mail, Phone, Building } from 'lucide-react';
import { toast } from 'sonner';
import type { Job } from '../backend';
import { useGetCallerEmployerProfile } from '../hooks/useEmployerProfile';

type JobDetailsDialogProps = {
  job: Job;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export default function JobDetailsDialog({ job, open, onOpenChange }: JobDetailsDialogProps) {
  const { data: employerProfile } = useGetCallerEmployerProfile();

  const formatSalary = (range?: [bigint, bigint]) => {
    if (!range) return 'Salary not specified';
    return `$${range[0].toLocaleString()} - $${range[1].toLocaleString()}`;
  };

  const handleApply = () => {
    toast.success('Application submitted! The employer will contact you soon.');
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl">{job.details.title}</DialogTitle>
          <DialogDescription className="flex items-center gap-1 text-base">
            <MapPin className="h-4 w-4" />
            {job.details.location.city}, {job.details.location.state && `${job.details.location.state}, `}
            {job.details.location.country}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          <div className="flex items-center gap-2 text-lg font-semibold">
            <DollarSign className="h-5 w-5 text-primary" />
            {formatSalary(job.details.salaryRange)}
          </div>

          <Separator />

          <div>
            <h3 className="font-semibold text-lg mb-2 flex items-center gap-2">
              <Briefcase className="h-5 w-5 text-primary" />
              Job Description
            </h3>
            <p className="text-muted-foreground whitespace-pre-wrap">{job.details.description}</p>
          </div>

          <Separator />

          <div>
            <h3 className="font-semibold text-lg mb-3">Required Skills</h3>
            <div className="flex flex-wrap gap-2">
              {job.details.requiredSkills.map((skill) => (
                <Badge key={skill} variant="secondary" className="text-sm">
                  {skill}
                </Badge>
              ))}
            </div>
          </div>

          <Separator />

          <div>
            <h3 className="font-semibold text-lg mb-3">Location Details</h3>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-muted-foreground" />
                <span>
                  {job.details.location.city}
                  {job.details.location.state && `, ${job.details.location.state}`}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Building className="h-4 w-4 text-muted-foreground" />
                <span>{job.details.location.country}</span>
              </div>
            </div>
          </div>

          <Separator />

          <div className="bg-muted/50 p-4 rounded-lg">
            <p className="text-sm text-muted-foreground mb-4">
              Interested in this position? Click the button below to apply. The employer will review your profile and
              contact you directly.
            </p>
            <Button onClick={handleApply} size="lg" className="w-full">
              Apply for This Job
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
