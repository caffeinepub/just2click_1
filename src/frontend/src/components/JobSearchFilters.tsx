import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Search, X } from 'lucide-react';
import type { Job } from '../backend';

type JobSearchFiltersProps = {
  jobs: Job[];
  searchKeyword: string;
  onSearchChange: (value: string) => void;
  selectedCity: string;
  onCityChange: (value: string) => void;
  selectedSkills: string[];
  onSkillsChange: (skills: string[]) => void;
};

export default function JobSearchFilters({
  jobs,
  searchKeyword,
  onSearchChange,
  selectedCity,
  onCityChange,
  selectedSkills,
  onSkillsChange,
}: JobSearchFiltersProps) {
  // Safely extract cities with null checks
  const cities = Array.from(
    new Set(
      jobs
        .filter((job) => job.details?.location?.city)
        .map((job) => job.details.location.city)
    )
  ).sort();

  // Safely extract skills with null checks
  const allSkills = Array.from(
    new Set(
      jobs
        .filter((job) => job.details?.requiredSkills && Array.isArray(job.details.requiredSkills))
        .flatMap((job) => job.details.requiredSkills)
    )
  ).sort();

  const toggleSkill = (skill: string) => {
    if (selectedSkills.includes(skill)) {
      onSkillsChange(selectedSkills.filter((s) => s !== skill));
    } else {
      onSkillsChange([...selectedSkills, skill]);
    }
  };

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="search">Search Jobs</Label>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            id="search"
            value={searchKeyword}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search by job title or description..."
            className="pl-10"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="city">Filter by City</Label>
          <Select value={selectedCity} onValueChange={onCityChange}>
            <SelectTrigger id="city">
              <SelectValue placeholder="All cities" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="">All cities</SelectItem>
              {cities.map((city) => (
                <SelectItem key={city} value={city}>
                  {city}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label>Filter by Skills</Label>
          <div className="flex flex-wrap gap-2 min-h-[40px] p-2 border rounded-md">
            {allSkills.length === 0 ? (
              <span className="text-sm text-muted-foreground">No skills available</span>
            ) : (
              allSkills.slice(0, 10).map((skill) => (
                <Badge
                  key={skill}
                  variant={selectedSkills.includes(skill) ? 'default' : 'outline'}
                  className="cursor-pointer"
                  onClick={() => toggleSkill(skill)}
                >
                  {skill}
                  {selectedSkills.includes(skill) && <X className="ml-1 h-3 w-3" />}
                </Badge>
              ))
            )}
          </div>
        </div>
      </div>

      {(searchKeyword || selectedCity || selectedSkills.length > 0) && (
        <div className="flex items-center gap-2 text-sm">
          <span className="text-muted-foreground">Active filters:</span>
          {searchKeyword && (
            <Badge variant="secondary">
              Search: {searchKeyword}
              <button onClick={() => onSearchChange('')} className="ml-1">
                <X className="h-3 w-3" />
              </button>
            </Badge>
          )}
          {selectedCity && (
            <Badge variant="secondary">
              City: {selectedCity}
              <button onClick={() => onCityChange('')} className="ml-1">
                <X className="h-3 w-3" />
              </button>
            </Badge>
          )}
          {selectedSkills.length > 0 && (
            <Badge variant="secondary">
              {selectedSkills.length} skill{selectedSkills.length > 1 ? 's' : ''}
              <button onClick={() => onSkillsChange([])} className="ml-1">
                <X className="h-3 w-3" />
              </button>
            </Badge>
          )}
        </div>
      )}
    </div>
  );
}
