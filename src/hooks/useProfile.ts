import type { Profile } from '@/domain/types';
import { staticProfileRepository } from '@/services/ProfileRepository';

export function useProfile(): Profile {
  return staticProfileRepository.getProfile();
}
