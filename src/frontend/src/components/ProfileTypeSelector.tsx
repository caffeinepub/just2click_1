import { useNavigate } from '@tanstack/react-router';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Briefcase, Users } from 'lucide-react';

export default function ProfileTypeSelector() {
  const navigate = useNavigate();

  return (
    <div className="container-custom py-16">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="font-display text-4xl font-bold mb-4">Choose Your Role</h1>
          <p className="text-lg text-muted-foreground">
            Are you looking to hire workers or find job opportunities?
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Card className="border-2 hover:border-primary transition-colors cursor-pointer">
            <CardHeader className="text-center">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <Briefcase className="h-8 w-8 text-primary" />
              </div>
              <CardTitle className="text-2xl">I'm an Employer</CardTitle>
              <CardDescription>Post jobs and find qualified workers</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-muted-foreground mb-6">
                <li>• Post unlimited job listings</li>
                <li>• Manage applications</li>
                <li>• Connect with local talent</li>
              </ul>
              <Button
                onClick={() => navigate({ to: '/employer/register' })}
                className="w-full"
                size="lg"
              >
                Register as Employer
              </Button>
            </CardContent>
          </Card>

          <Card className="border-2 hover:border-accent transition-colors cursor-pointer">
            <CardHeader className="text-center">
              <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-accent" />
              </div>
              <CardTitle className="text-2xl">I'm a Worker</CardTitle>
              <CardDescription>Find jobs that match your skills</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-muted-foreground mb-6">
                <li>• Browse local job openings</li>
                <li>• Filter by skills and location</li>
                <li>• Apply with one click</li>
              </ul>
              <Button
                onClick={() => navigate({ to: '/worker/register' })}
                className="w-full"
                size="lg"
                variant="outline"
              >
                Register as Worker
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
