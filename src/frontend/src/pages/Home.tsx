import { Link } from '@tanstack/react-router';
import { Briefcase, Users, Search, TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useGetAllJobs } from '../hooks/useJobs';
import JobCard from '../components/JobCard';

export default function Home() {
  const { data: jobs = [], isLoading } = useGetAllJobs();
  const featuredJobs = jobs.slice(0, 3);

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary/10 via-background to-accent/10 py-20 md:py-32">
        <div className="absolute inset-0 overflow-hidden">
          <img
            src="/assets/generated/hero-banner.dim_1200x400.png"
            alt="Hero"
            className="w-full h-full object-cover opacity-20"
          />
        </div>
        <div className="container-custom relative z-10">
          <div className="max-w-3xl">
            <h1 className="font-display text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Find Your Next <span className="text-primary">Opportunity</span> or{' '}
              <span className="text-accent">Perfect Hire</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8">
              Just2Click connects local employers with skilled workers. Post jobs, find talent, and grow your business
              in just a few clicks.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild size="lg" className="text-lg">
                <Link to="/worker/register">
                  <Search className="mr-2 h-5 w-5" />
                  Find Jobs
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="text-lg">
                <Link to="/employer/register">
                  <Briefcase className="mr-2 h-5 w-5" />
                  Post a Job
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">Why Choose Just2Click?</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We make it simple to connect employers with workers in your local area
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="border-2 hover:border-primary/50 transition-colors">
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <Briefcase className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>For Employers</CardTitle>
                <CardDescription>Post jobs and find qualified candidates quickly</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Post unlimited job listings</li>
                  <li>• Reach local talent instantly</li>
                  <li>• Manage applications easily</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-accent/50 transition-colors">
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                  <Users className="h-6 w-6 text-accent" />
                </div>
                <CardTitle>For Workers</CardTitle>
                <CardDescription>Discover opportunities that match your skills</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Browse local job openings</li>
                  <li>• Filter by skills and location</li>
                  <li>• Apply with one click</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-secondary/50 transition-colors">
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-secondary/10 flex items-center justify-center mb-4">
                  <TrendingUp className="h-6 w-6 text-secondary" />
                </div>
                <CardTitle>Local Focus</CardTitle>
                <CardDescription>Connect with opportunities in your area</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Location-based matching</li>
                  <li>• Support local businesses</li>
                  <li>• Build community connections</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Featured Jobs Section */}
      {featuredJobs.length > 0 && (
        <section className="py-16 md:py-24">
          <div className="container-custom">
            <div className="text-center mb-12">
              <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">Featured Opportunities</h2>
              <p className="text-lg text-muted-foreground">Check out these latest job postings</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {featuredJobs.map((job) => (
                <JobCard key={job.id.toString()} job={job} showActions={false} />
              ))}
            </div>

            <div className="text-center">
              <Button asChild size="lg" variant="outline">
                <Link to="/worker/dashboard">View All Jobs</Link>
              </Button>
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-primary/10 to-accent/10">
        <div className="container-custom text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join thousands of employers and workers connecting on Just2Click
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg">
              <Link to="/employer/register">I'm Hiring</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link to="/worker/register">I'm Looking for Work</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
