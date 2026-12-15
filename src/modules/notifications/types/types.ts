export type NotificationCategory =
  | "property_match"
  | "price_drop"
  | "viewing_confirmed"
  | "new_area_listings"
  | "under_review"
  | "account_verified";

export interface NotificationItem {
  id: string;
  title: string;
  description: string;
  timeLabel: string;
  isUnread: boolean;
  category: NotificationCategory;
}
