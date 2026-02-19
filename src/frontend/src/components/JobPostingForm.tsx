import { useForm } from 'react-hook-form';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';
import { useCreateJob } from '../hooks/useJobs';
import { Loader2, X } from 'lucide-react';
import { useState } from 'react';
import type { JobDetails } from '../backend';

type FormData = {
  title: string;
  description: string;
  country: string;
  city: string;
  district: string;
  state: string;
  minSalary: string;
  maxSalary: string;
};

type JobPostingFormProps = {
  onSuccess?: () => void;
};

export default function JobPostingForm({ onSuccess }: JobPostingFormProps) {
  const { register, handleSubmit, formState: { errors }, reset } = useForm<FormData>();
  const createJob = useCreateJob();
  const [skills, setSkills] = useState<string[]>([]);
  const [skillInput, setSkillInput] = useState('');

  const addSkill = () => {
    const trimmedSkill = skillInput.trim();
    if (trimmedSkill && !skills.includes(trimmedSkill)) {
      setSkills([...skills, trimmedSkill]);
      setSkillInput('');
    }
  };

  const removeSkill = (skillToRemove: string) => {
    setSkills(skills.filter((skill) => skill !== skillToRemove));
  };

  const onSubmit = async (data: FormData) => {
    if (skills.length === 0) {
      toast.error('Please add at least one required skill');
      return;
    }

    try {
      const jobDetails: JobDetails = {
        title: data.title,
        description: data.description,
        requiredSkills: skills,
        location: {
          country: data.country,
          city: data.city,
          district: data.district,
          state: data.state || undefined,
        },
        salaryRange:
          data.minSalary && data.maxSalary
            ? [BigInt(data.minSalary), BigInt(data.maxSalary)]
            : undefined,
      };

      await createJob.mutateAsync(jobDetails);
      toast.success('Job posted successfully!');
      reset();
      setSkills([]);
      onSuccess?.();
    } catch (error) {
      toast.error('Failed to post job. Please try again.');
      console.error('Job posting error:', error);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="title">Job Title *</Label>
        <Input
          id="title"
          {...register('title', { required: 'Job title is required' })}
          placeholder="e.g., Plumber, Electrician, Carpenter"
        />
        {errors.title && <p className="text-sm text-destructive">{errors.title.message}</p>}
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">Job Description *</Label>
        <Textarea
          id="description"
          {...register('description', { required: 'Job description is required' })}
          placeholder="Describe the job responsibilities, requirements, and any other relevant details..."
          rows={5}
        />
        {errors.description && (
          <p className="text-sm text-destructive">{errors.description.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="skills">Required Skills *</Label>
        <div className="flex gap-2">
          <Input
            id="skills"
            value={skillInput}
            onChange={(e) => setSkillInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                addSkill();
              }
            }}
            placeholder="e.g., Plumbing, Carpentry, Electrical"
          />
          <Button type="button" onClick={addSkill} variant="outline">
            Add
          </Button>
        </div>
        {skills.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-2">
            {skills.map((skill) => (
              <Badge key={skill} variant="secondary" className="pl-3 pr-1">
                {skill}
                <button
                  type="button"
                  onClick={() => removeSkill(skill)}
                  className="ml-2 hover:bg-secondary-foreground/20 rounded-full p-0.5"
                >
                  <X className="h-3 w-3" />
                </button>
              </Badge>
            ))}
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="country">Country *</Label>
          <Input
            id="country"
            {...register('country', { required: 'Country is required' })}
            placeholder="United States"
          />
          {errors.country && <p className="text-sm text-destructive">{errors.country.message}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="city">City *</Label>
          <Input
            id="city"
            {...register('city', { required: 'City is required' })}
            placeholder="New York"
          />
          {errors.city && <p className="text-sm text-destructive">{errors.city.message}</p>}
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="district">District *</Label>
        <Input
          id="district"
          {...register('district', { required: 'District is required' })}
          placeholder="Manhattan"
        />
        {errors.district && <p className="text-sm text-destructive">{errors.district.message}</p>}
      </div>

      <div className="space-y-2">
        <Label htmlFor="state">State/Province</Label>
        <Input id="state" {...register('state')} placeholder="NY" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="minSalary">Minimum Salary (Optional)</Label>
          <Input
            id="minSalary"
            type="number"
            {...register('minSalary')}
            placeholder="30000"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="maxSalary">Maximum Salary (Optional)</Label>
          <Input
            id="maxSalary"
            type="number"
            {...register('maxSalary')}
            placeholder="50000"
          />
        </div>
      </div>

      <Button type="submit" className="w-full" size="lg" disabled={createJob.isPending}>
        {createJob.isPending ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Posting Job...
          </>
        ) : (
          'Post Job'
        )}
      </Button>
    </form>
  );
}
