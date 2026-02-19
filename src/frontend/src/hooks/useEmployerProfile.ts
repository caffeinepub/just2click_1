import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { EmployerProfile } from '../backend';

export function useGetCallerEmployerProfile() {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<EmployerProfile | null>({
    queryKey: ['employerProfile'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.getCallerEmployerProfile();
    },
    enabled: !!actor && !actorFetching,
    retry: false,
  });
}

export function useSaveEmployerProfile() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (profile: EmployerProfile) => {
      if (!actor) throw new Error('Actor not available');
      return actor.saveCallerEmployerProfile(profile);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['employerProfile'] });
      queryClient.invalidateQueries({ queryKey: ['currentUserProfile'] });
    },
  });
}
