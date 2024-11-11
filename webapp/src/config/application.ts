import { env } from "@/env.mjs";

export const staleTime = 5 * 60 * 1000; // 5 min - Stale time for react query caching (in milliseconds)


export const API_DOMAIN = env.NEXT_PUBLIC_API_DOMAIN;
export const API_FOLDER = env.NEXT_PUBLIC_API_FOLDER;

export const image_uploader_config = {
    max_size: 10_485_760, // 10MB,
    multiple_file_drop: true,
}

export const apiNamespace = {
    staff: "staff",
    public_interface: "interface",
}
