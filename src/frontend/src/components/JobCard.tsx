import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { MapPin, DollarSign, Briefcase } from 'lucide-react';
import type { Job } from '../backend';

type JobCardProps = {
  job: Job;
  showActions?: boolean;
  onViewDetails?: () => void;
};

export default function JobCard({ job, showActions = false, onViewDetails }: JobCardProps) {
  const formatSalary = (range?: [bigint, bigint]) => {
    if (!range) return 'Salary not specified';
    return `$${range[0].toLocaleString()} - $${range[1].toLocaleString()}`;
  };

  return (
    <Card className="hover:shadow-medium transition-shadow">
      <CardHeader>
        <div className="flex items-start justify-between mb-2">
          <div className="flex-1">
            <CardTitle className="text-xl mb-1">{job.details.title}</CardTitle>
            <CardDescription className="flex items-center gap-1">
              <MapPin className="h-3 w-3" />
              {job.details.location.city}, {job.details.location.state && `${job.details.location.state}, `}
              {job.details.location.country}
            </CardDescription>
          </div>
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <DollarSign className="h-4 w-4" />
          {formatSalary(job.details.salaryRange)}
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{job.details.description}</p>
        <div className="flex flex-wrap gap-2 mb-4">
          {job.details.requiredSkills.slice(0, 3).map((skill) => (
            <Badge key={skill} variant="secondary">
              {skill}
            </Badge>
          ))}
          {job.details.requiredSkills.length > 3 && (
            <Badge variant="outline">+{job.details.requiredSkills.length - 3} more</Badge>
          )}
        </div>
        {showActions && onViewDetails && (
          <Button onClick={onViewDetails} className="w-full" variant="outline">
            View Details
          </Button>
        )}
      </CardContent>
    </Card>
  );
}
