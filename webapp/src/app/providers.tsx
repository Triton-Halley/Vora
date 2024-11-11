"use client"
import React, { ReactNode } from 'react'
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { staleTime } from '@/config/application';
import { Toaster } from 'sonner'
interface IProvidersProps {

    children: ReactNode
}

export default function Providers(props: IProvidersProps) {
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
                {props.children}
                <Toaster richColors position="top-right" />
                <ReactQueryDevtools
                    initialIsOpen={false}
                    buttonPosition="bottom-left"
                />
            </QueryClientProvider>
        </>
    )
}
