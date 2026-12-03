import { type ParticipationReminderRepository } from '../../infrastructure/repositories/participation-reminder-repository.ts';
import type { UserToRemind } from '../read-models/UserToRemind.ts';

const findParticipantsToRemind = async function ({
  participationReminderRepository,
}: {
  participationReminderRepository: ParticipationReminderRepository;
}): Promise<UserToRemind[]> {
  const campaignParticipantsToRemind = await participationReminderRepository.findCampaignParticipantsToRemind(
    new Date(),
  );
  const combinedCourseParticipantsToRemind =
    await participationReminderRepository.findCombinedCourseParticipantsToRemind(new Date());

  const usersToRemind = new Map(
    campaignParticipantsToRemind.concat(combinedCourseParticipantsToRemind).map((user) => [user.id, user]),
  );

  return [...usersToRemind.values()];
};

export { findParticipantsToRemind };
