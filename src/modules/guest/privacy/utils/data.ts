export interface PrivacyAccordionItemData {
  id: string;
  icon: string;
  titleKey: string;
  bodyKey: string;
}

export const PRIVACY_ACCORDION_ITEMS: PrivacyAccordionItemData[] = [
  {
    id: "collected-data",
    icon: "📋",
    titleKey: "items.collectedData.title",
    bodyKey: "items.collectedData.body",
  },
  {
    id: "data-usage",
    icon: "⚙️",
    titleKey: "items.dataUsage.title",
    bodyKey: "items.dataUsage.body",
  },
  {
    id: "data-sharing",
    icon: "🤝",
    titleKey: "items.dataSharing.title",
    bodyKey: "items.dataSharing.body",
  },
  {
    id: "data-security",
    icon: "🔒",
    titleKey: "items.dataSecurity.title",
    bodyKey: "items.dataSecurity.body",
  },
  {
    id: "your-rights",
    icon: "⚖️",
    titleKey: "items.yourRights.title",
    bodyKey: "items.yourRights.body",
  },
  {
    id: "cookies",
    icon: "🍪",
    titleKey: "items.cookies.title",
    bodyKey: "items.cookies.body",
  },
  {
    id: "data-retention",
    icon: "📅",
    titleKey: "items.dataRetention.title",
    bodyKey: "items.dataRetention.body",
  },
];