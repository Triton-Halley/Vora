"use client";

import React, { ReactNode } from 'react'
import { env } from "@/env.mjs";
import { I18nProviderClient } from "@/lib/i18n/client";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { staleTime } from '@/config/application';
import { TooltipProvider } from '@radix-ui/react-tooltip';
interface TProviders {

    children: ReactNode
}


export default function Providers({ children }: TProviders) {

    const [queryClient] = React.useState(
        () =>
            new QueryClient({
                defaultOptions: {
                    queries: {
                        staleTime: staleTime,
                        retry: 0
                    },
                },
            }),
    );

    return (
        <>
                <QueryClientProvider client={queryClient}>
                    <I18nProviderClient locale={env.NEXT_PUBLIC_SITE_LANGUAGE}>
                        <TooltipProvider>
                            {children}
                        </TooltipProvider>
                    </I18nProviderClient>
                    <ReactQueryDevtools
                        initialIsOpen={false}
                        buttonPosition="bottom-left"
                    />
                </QueryClientProvider>
        </>
    )
}
