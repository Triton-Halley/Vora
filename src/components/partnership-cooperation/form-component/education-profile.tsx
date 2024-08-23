import { zodResolver } from '@hookform/resolvers/zod';
import React from 'react'
import { useForm } from 'react-hook-form';
import { z } from 'zod';

export interface IEducationProfileProps {
    onSubmit: (data: TFormEducationProfile) => void
}

export const form_schema = z.object({
    type: z.enum(["partnership", "employment"]),
})

export type TFormEducationProfile = z.infer<typeof form_schema>;

export default function EducationProfile({ onSubmit }: IEducationProfileProps) {

    const { handleSubmit, register, formState: { errors } } = useForm<TFormEducationProfile>({
        resolver: zodResolver(form_schema)
    })

    return (
        <form onSubmit={handleSubmit(onSubmit)}>

        </form>
    )
}
