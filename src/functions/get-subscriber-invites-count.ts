import { redis } from '../redis/client'

interface GetSubscriberInvitesCountParams {
  subscriberId: string
}

export async function getSubscriberInvitesCount({
  subscriberId,
}: GetSubscriberInvitesCountParams) {
  const accessCount = await redis.zscore('referral:ranking', subscriberId)

  return { count: accessCount ? Number(accessCount) : 0 }
}
