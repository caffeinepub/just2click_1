import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { WorkerProfile } from '../backend';

export function useGetCallerWorkerProfile() {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<WorkerProfile | null>({
    queryKey: ['workerProfile'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.getCallerWorkerProfile();
    },
    enabled: !!actor && !actorFetching,
    retry: false,
  });
}

export function useSaveWorkerProfile() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (profile: WorkerProfile) => {
      if (!actor) throw new Error('Actor not available');
      return actor.saveCallerWorkerProfile(profile);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['workerProfile'] });
      queryClient.invalidateQueries({ queryKey: ['currentUserProfile'] });
    },
  });
}
