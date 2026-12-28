export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  type: string;
  channel: string;
  isRead: boolean;
  readAtUtc: string | null;
  createdAtUtc: string;
  expiresAtUtc: string;
}

export interface NotificationDetail extends NotificationItem {
  propertyInquiryId: string | null;
  deliveryStatus: string;
}

export interface NotificationsResponse {
  items: NotificationItem[];
  page: number;
  pageSize: number;
  totalCount: number;
  totalPages: number;
}

export type UnreadNotificationsCountResponse = number | { unreadCount: number } | { count: number };
