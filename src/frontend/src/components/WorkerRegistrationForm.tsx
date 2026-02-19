import { useForm } from 'react-hook-form';
import { useNavigate } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';
import { useSaveWorkerProfile } from '../hooks/useWorkerProfile';
import { Loader2, X } from 'lucide-react';
import { useState } from 'react';
import type { WorkerProfile } from '../backend';

type FormData = {
  fullName: string;
  email: string;
  phoneNumber: string;
  country: string;
  city: string;
  district: string;
  state: string;
  locationAvailable: string;
};

export default function WorkerRegistrationForm() {
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>();
  const saveProfile = useSaveWorkerProfile();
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
      toast.error('Please add at least one skill');
      return;
    }

    try {
      const profile: WorkerProfile = {
        fullName: data.fullName,
        email: data.email || undefined,
        phoneNumber: data.phoneNumber || undefined,
        skills,
        location: {
          country: data.country,
          city: data.city,
          district: data.district,
          state: data.state || undefined,
        },
        locationAvailable: data.locationAvailable || undefined,
      };

      await saveProfile.mutateAsync(profile);
      toast.success('Profile created successfully!');
      navigate({ to: '/worker/dashboard' });
    } catch (error) {
      toast.error('Failed to create profile. Please try again.');
      console.error('Profile creation error:', error);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="fullName">Full Name *</Label>
        <Input
          id="fullName"
          {...register('fullName', { required: 'Full name is required' })}
          placeholder="John Doe"
        />
        {errors.fullName && <p className="text-sm text-destructive">{errors.fullName.message}</p>}
      </div>

      <div className="space-y-2">
        <Label htmlFor="email">Email</Label>
        <Input
          id="email"
          type="email"
          {...register('email', {
            pattern: {
              value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
              message: 'Invalid email address',
            },
          })}
          placeholder="john@example.com"
        />
        {errors.email && <p className="text-sm text-destructive">{errors.email.message}</p>}
      </div>

      <div className="space-y-2">
        <Label htmlFor="phoneNumber">Phone Number</Label>
        <Input
          id="phoneNumber"
          type="tel"
          {...register('phoneNumber', {
            pattern: {
              value: /^[+]?[(]?[0-9]{1,4}[)]?[-\s.]?[(]?[0-9]{1,4}[)]?[-\s.]?[0-9]{1,9}$/,
              message: 'Invalid phone number',
            },
          })}
          placeholder="+1 234 567 8900"
        />
        {errors.phoneNumber && (
          <p className="text-sm text-destructive">{errors.phoneNumber.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="skills">Skills *</Label>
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
          placeholder="Brooklyn"
        />
        {errors.district && <p className="text-sm text-destructive">{errors.district.message}</p>}
      </div>

      <div className="space-y-2">
        <Label htmlFor="state">State/Province</Label>
        <Input id="state" {...register('state')} placeholder="NY" />
      </div>

      <div className="space-y-2">
        <Label htmlFor="locationAvailable">Location Available</Label>
        <Input
          id="locationAvailable"
          {...register('locationAvailable')}
          placeholder="Describe your location availability (e.g., Remote, On-site, Hybrid)"
        />
        <p className="text-sm text-muted-foreground">
          Optional: Describe where you are available for work
        </p>
      </div>

      <Button type="submit" className="w-full" size="lg" disabled={saveProfile.isPending}>
        {saveProfile.isPending ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Creating Profile...
          </>
        ) : (
          'Complete Registration'
        )}
      </Button>
    </form>
  );
}
