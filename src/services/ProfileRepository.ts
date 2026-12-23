import { profile } from '@/data/profile';
import type { Profile } from '@/domain/types';

export interface ProfileRepository {
  getProfile(): Profile;
}

export const staticProfileRepository: ProfileRepository = {
  getProfile: () => profile,
};
