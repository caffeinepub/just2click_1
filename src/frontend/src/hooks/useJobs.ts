import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { Job, JobDetails } from '../backend';

export function useGetAllJobs() {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<Job[]>({
    queryKey: ['jobs'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllJobs();
    },
    enabled: !!actor && !actorFetching,
  });
}

export function useFilterJobsByCity(city: string) {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<Job[]>({
    queryKey: ['jobs', 'city', city],
    queryFn: async () => {
      if (!actor) return [];
      return actor.filterJobsByCity(city);
    },
    enabled: !!actor && !actorFetching && !!city,
  });
}

export function useFilterJobsBySkill(skill: string) {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<Job[]>({
    queryKey: ['jobs', 'skill', skill],
    queryFn: async () => {
      if (!actor) return [];
      return actor.filterJobsBySkill(skill);
    },
    enabled: !!actor && !actorFetching && !!skill,
  });
}

export function useCreateJob() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (details: JobDetails) => {
      if (!actor) throw new Error('Actor not available');
      return actor.createJob(details);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['jobs'] });
    },
  });
}
