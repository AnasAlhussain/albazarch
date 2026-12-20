export type SocialId =
  | "snapchat"
  | "tiktok"
  | "instagram"
  | "email"
  | "whatsapp";
export type SocialLink = {
  id: SocialId;
  name: string;
  href: string;
  actionText: string;
};
export const profile: {
  slug: string;
  name: string;
  nameEn: string;
  description: string;
  avatarUrl: string;
  socials: SocialLink[];
} = {
  slug: "alaaalhussain",
  name: "الاء الحسين",
  nameEn: "Alaa Alhussain",
  description: "حساباتي وطرق التواصل معي",
avatarUrl: "/images/alaa-alhussain-profile.png",
  socials: [
    {
      id: "snapchat",
      name: "Snapchat",
      href: "https://snapchat.com/t/p6tZ6vdh",
      actionText: "زيارة الحساب",
    },
    {
      id: "tiktok",
      name: "TikTok",
      href: "https://www.tiktok.com/@alaa_alhussain1",
      actionText: "زيارة الحساب",
    },
    {
      id: "instagram",
      name: "Instagram",
      href: "https://www.instagram.com/alaa_alhussain01?jplx=ZnhuNDBrZGhtY3Q3&utm_source=qr",
      actionText: "زيارة الحساب",
    },
    {
      id: "email",
      name: "Gmail",
      href: "mailto:alhussainalaa85@gmail.com",
      actionText: "إرسال بريد",
    },
    {
      id: "whatsapp",
      name: "WhatsApp",
      href: "https://wa.me/966568881984",
      actionText: "مراسلة واتساب",
    },
  ],
};
