import { useForm } from 'react-hook-form';
import { useNavigate } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';
import { useSaveEmployerProfile } from '../hooks/useEmployerProfile';
import { Loader2 } from 'lucide-react';
import type { EmployerProfile } from '../backend';

type FormData = {
  companyName: string;
  contactPerson: string;
  email: string;
  phoneNumber: string;
  country: string;
  city: string;
  district: string;
  state: string;
  locationAvailable: string;
};

export default function EmployerRegistrationForm() {
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>();
  const saveProfile = useSaveEmployerProfile();

  const onSubmit = async (data: FormData) => {
    try {
      const profile: EmployerProfile = {
        companyName: data.companyName,
        contactPerson: data.contactPerson || undefined,
        email: data.email || undefined,
        phoneNumber: data.phoneNumber || undefined,
        address: {
          country: data.country,
          city: data.city,
          district: data.district,
          state: data.state || undefined,
        },
        locationAvailable: data.locationAvailable || undefined,
      };

      await saveProfile.mutateAsync(profile);
      toast.success('Profile created successfully!');
      navigate({ to: '/employer/dashboard' });
    } catch (error) {
      toast.error('Failed to create profile. Please try again.');
      console.error('Profile creation error:', error);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="companyName">Company Name *</Label>
        <Input
          id="companyName"
          {...register('companyName', { required: 'Company name is required' })}
          placeholder="Enter your company name"
        />
        {errors.companyName && (
          <p className="text-sm text-destructive">{errors.companyName.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="contactPerson">Contact Person</Label>
        <Input
          id="contactPerson"
          {...register('contactPerson')}
          placeholder="Your name"
        />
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
          placeholder="company@example.com"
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
