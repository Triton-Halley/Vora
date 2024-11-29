"use client"
import React, { useCallback, useMemo, useState } from 'react'
import { useForm, SubmitHandler } from "react-hook-form"
import { z } from "zod";
import {
    Form, FormControl,
    FormDescription,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Button } from '@/components/ui/button';
import { useScopedI18n } from '@/lib/i18n/client';
import { Textarea } from '@/components/ui/textarea';
import { TFaqResponse } from '@/services/api/faq-api';
import { usePathname, useRouter } from 'next/navigation';
import { useCreateFaqMutation, useUpdateFaqMutation } from '@/hooks/api-hooks/useFaqs';
import { toast } from 'sonner';
import { TGetOurTeamResponse } from '@/services/api/ourteam-api';
import { Input } from '@/components/ui/input';
import { TGetAttachmentResponse } from '@/services/api/attachment-api';
import { useDeleteAttachmentMutation, useUploadAttachmentMutation } from '@/hooks/api-hooks/useAttachments';
import { useCreateProfileMutation, useUpdateProfileMutation } from '@/hooks/api-hooks/useOurTeam';
import Image from 'next/image';
import { useGetRolesQuery } from '@/hooks/api-hooks/useOurTeamRole';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const formSchema = z.object({
    name: z.string().min(1),
    role: z.string().min(1),
    description: z.string().optional(),
    avatar: z.instanceof(Object).optional()
})

export type FormValues = z.infer<typeof formSchema>;
export interface IOurTeamFormProps {
    data?: TGetOurTeamResponse
}

export default function OurTeamForm(props?: IOurTeamFormProps) {
    const scopeT = useScopedI18n("dashboard");
    const [avatar, setAvatar] = useState<TGetAttachmentResponse | undefined>(props?.data?.attachment || undefined)
    const { mutateAsync: upload_attachment } = useUploadAttachmentMutation();
    const { mutateAsync: delete_attachment } = useDeleteAttachmentMutation();
    const { mutateAsync: create_profile } = useCreateProfileMutation();
    const { mutateAsync: update_profile } = useUpdateProfileMutation()
    const { data: roles, status: fetching_roles_status } = useGetRolesQuery()

    const isEditing = usePathname().includes("edit");
    const router = useRouter();

    const defaultValues: FormValues = useMemo(() => (props?.data ? { ...props?.data, role: props?.data?.role.id || "" } : {} as FormValues), [props?.data])

    const form = useForm<FormValues>({
        resolver: zodResolver(formSchema),
        defaultValues
    })

    function onSubmit(values: FormValues) {
        if (isEditing && props?.data) {
            update_profile({
                id: props.data.id,
                profile: {
                    name: values.name,
                    role_id: values.role,
                    description: values.description,
                    attachment_id: avatar?.id
                }
            }, {
                onError(error) {
                    toast.error(error.message)
                },
                onSuccess() {
                    toast.success(scopeT("messages.profile_successfully_updated"))
                    window.location.href = "/dashboard/general-settings/our-team/"
                    // router.push("/dashboard/general-settings/our-team/");
                },
            })
        } else {
            create_profile({
                name: values.name,
                role_id: values.role,
                description: values.description,
                attachment_id: avatar?.id
            }, {
                onError(error) {
                    toast.error(error.message)
                },
                onSuccess() {
                    toast.success(scopeT("messages.profile_successfully_created"))
                    window.location.href = "/dashboard/general-settings/our-team/"
                    // router.push("/dashboard/general-settings/our-team/");
                },
            })
        }
    }

    const onUploadAvatar = useCallback((attach: File) => {
        if (avatar) {
            delete_attachment({ attachment_id: avatar.id }, {
                onError(error) {
                    toast.error(error.message)
                },
                onSuccess() {
                    upload_attachment({ attachment: { file: attach } }, {
                        onError(error) {
                            toast.error(error.message)
                        },
                        onSuccess(data) {
                            toast.success(scopeT("messages.asset_successfully_uploaded"))
                            setAvatar(data)
                        },
                    })
                },
            })
        } else {
            upload_attachment({ attachment: { file: attach } }, {
                onError(error) {
                    toast.error(error.message)
                },
                onSuccess(data) {
                    toast.success(scopeT("messages.asset_successfully_uploaded"))
                    setAvatar(data)
                },
            })
        }
    }, [avatar])

    return (
        <div>
            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className='w-full flex flex-col gap-2'>
                    <div className='flex flex-col items-center gap-3'>
                        <FormField control={form.control} name='name' render={({ field }) => (
                            <FormItem className='w-full'>
                                <FormLabel>{scopeT("ourteam.form.labels.name")}</FormLabel>
                                <FormControl>
                                    <Input
                                        placeholder={scopeT("ourteam.form.labels.name")}
                                        className="resize-none"
                                        {...field}
                                    />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}>
                        </FormField>
                        <FormField control={form.control} name='role' disabled={fetching_roles_status === "error" || fetching_roles_status === "pending"} render={({ field }) => (
                            <FormItem className='w-full'>
                                <FormLabel>{scopeT("ourteam.form.labels.role")}</FormLabel>
                                <FormControl>
                                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                                        <SelectTrigger >
                                            <SelectValue placeholder={scopeT("ourteam.form.labels.role")} />
                                        </SelectTrigger>
                                        <SelectContent className='bg-white'>
                                            {fetching_roles_status === "success" && roles.data.map((role, index) => (<SelectItem key={role.id} value={role.id}>{role.name}</SelectItem>))}

                                        </SelectContent>
                                    </Select>
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}>
                        </FormField>
                        <FormField control={form.control} name='description' render={({ field }) => (
                            <FormItem className='w-full'>
                                <FormLabel>{scopeT("ourteam.form.labels.description")}</FormLabel>
                                <FormControl>
                                    <Textarea
                                        placeholder={scopeT("ourteam.form.labels.description")}
                                        className="resize-none"
                                        {...field}
                                    />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}>
                        </FormField>
                        <FormField name='' render={({ field }) => (
                            <FormItem className='w-full'>
                                <FormLabel>{scopeT("ourteam.form.labels.avatar")}</FormLabel>
                                <FormControl>
                                    <Input
                                        placeholder={scopeT("ourteam.form.labels.avatar")}
                                        className="resize-none"
                                        type='file'
                                        multiple={false}
                                        onChange={(e) => {
                                            if (e.target.files?.length && e.target.files?.length > 0) {
                                                onUploadAvatar(e.target.files[0]);
                                            }
                                        }}

                                    />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}>
                        </FormField>
                        <div className='w-full'>
                            {avatar && <Image src={avatar?.url} alt='avatar' width={200} height={200} />}
                        </div>
                    </div>
                    <div className='mt-2'>
                        <Button variant={"default"} className='bg-[#15161b] text-white' type='submit'>{scopeT("general.submit")}</Button>
                    </div>
                </form>
            </Form>

        </div>
    )
}
