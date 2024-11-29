import { env } from "@/env.mjs";

export const dashboardLogoSize = 42; // 1x - 14px  |  2x - 28px  | 3x - 42px  |‌ 4x - 56px   |‌ 5x - 70px
export const staleTime = 5 * 60 * 1000; // 5 min - Stale time for react query caching (in milliseconds)
export const localeFiles = {
    en: () => import("@/config/locales/en"),
    fa: () => import("@/config/locales/fa")
}

export const API_DOMAIN = env.NEXT_PUBLIC_API_DOMAIN;
export const API_FOLDER = env.NEXT_PUBLIC_API_FOLDER;
export const Application_Layout_Direction = env.NEXT_PUBLIC_LAYOUT_DIRECTION
export const dashboardPagesURL = {
    home: "/dashboard",
    articles: "/dashboard/articles",
    users: "/dashboard/users",
    categories: "/dashboard/categories",
    assets: "/dashboard/assets",
    settings: "/dashboard/settings",
    faq: "/dashboard/general-settings/faq",
    contactUs: "/dashboard/general-settings/contact-us",
    partnership: "/dashboard/general-settings/partnership-cooperation-requests",
    ourteam: "/dashboard/general-settings/our-team",
    ourteamRole: "/dashboard/general-settings/our-team-role",
    comments: "/dashboard/comments",
    stocks: "/dashboard/general-settings/stocks",
    feedback: "/dashboard/general-settings/feedback"
}

export const image_uploader_config = {
    max_size: 10_485_760, // 10MB,
    multiple_file_drop: true,


}

export const apiNamespace = {
    staff: "staff",
    public_interface: "interface",

}
