/**
 * Initial WILSAGI database contract.
 * Keep this file aligned with the reviewed SQL migration when one is approved.
 */

export type GiveawayStatus =
  | "draft"
  | "upcoming"
  | "active"
  | "completed"
  | "cancelled";

export interface WilsagiUser {
  id: string;
  name: string;
  phone: string;
  created_at: string;
}

export interface WilsagiGiveaway {
  id: string;
  title: string;
  description: string | null;
  image_url: string | null;
  status: GiveawayStatus;
  start_at: string | null;
  end_at: string | null;
  created_at: string;
}

export interface WilsagiPrize {
  id: string;
  giveaway_id: string;
  name: string;
  image_url: string | null;
  quantity: number;
}

export interface WilsagiParticipant {
  id: string;
  giveaway_id: string;
  user_id: string;
  created_at: string;
}

export interface WilsagiWinner {
  id: string;
  giveaway_id: string;
  prize_id: string;
  user_id: string;
  created_at: string;
}
