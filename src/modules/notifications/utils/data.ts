// import type { NotificationItem } from "../../types/types";

import { NotificationItem } from "../types/types";

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: "n1",
    title: "عقار جديد يناسب بحثك",
    description: "شقة 3 غرف في مدينة نصر — 1,850,000 جنيه. تطابق معايير بحثك.",
    timeLabel: "منذ 10 دقائق",
    isUnread: true,
    category: "property_match",
  },
  {
    id: "n2",
    title: "انخفاض سعر عقار محفوظ",
    description:
      "شقة 3 غرف في مدينة فيلا التجمع الخامس انخفض سعرها من 4,200,000 إلى 3,950,000 جنيه.نصر -تطابق معايير بحثك",
    timeLabel: "منذ ساعة",
    isUnread: true,
    category: "price_drop",
  },
  {
    id: "n3",
    title: "تأكيد موعد معاينة",
    description:
      "تم تأكيد معاينة شقة المهندسين يوم الأحد 24 أغسطس الساعة 3:00 م.",
    timeLabel: "منذ 5 ساعات",
    isUnread: true,
    category: "viewing_confirmed",
  },
  {
    id: "n4",
    title: "عقارات جديدة في منطقتك",
    description: "تم إضافة 5 عقارات في حي الرحاب حسب تفضيلاتك.",
    timeLabel: "أمس 9.30 PM",
    isUnread: true,
    category: "new_area_listings",
  },
  {
    id: "n5",
    title: "عقارات قيد المراجعة",
    description:
      'إعلان "شقة للبيع في مصر الجديدة" قيد المراجعة. سيظهر خلال 24 ساعة.',
    timeLabel: "يوم أحد 3.40 PM",
    isUnread: true,
    category: "under_review",
  },
  {
    id: "n6",
    title: "اكتمل التحقق من حسابك",
    description: "تم مراجعة وثائقك والتحقق من هويتك بنجاح. حسابك الآن موثّق.",
    timeLabel: "يوم أحد 6.40 PM",
    isUnread: true,
    category: "account_verified",
  },
];
