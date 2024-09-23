"use client";

import { createI18nClient } from "next-international/client"
import { localeFiles } from "@/config/application";

export const { useI18n, useScopedI18n, I18nProviderClient } =
    createI18nClient(localeFiles);