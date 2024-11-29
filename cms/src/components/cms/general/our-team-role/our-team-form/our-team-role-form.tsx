"use client"
import { dashboardPagesURL } from '@/config/application'
import { useCreateRoleMutation, useUpdateRoleMutation } from '@/hooks/api-hooks/useOurTeamRole'
import { useScopedI18n } from '@/lib/i18n/client'
import { TGetRoleResponse } from '@/services/api/ourteamrole-api'
import { zodResolver } from '@hookform/resolvers/zod'
import { usePathname, useRouter } from 'next/navigation'
import React, { useCallback, useMemo } from 'react'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'
import { z } from 'zod'
import {
  Form, FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
export interface IOurTeamRoleFormProps {
  data?: TGetRoleResponse
}

const formSchema = z.object({
  name: z.string().min(1)
})
export type FormValues = z.infer<typeof formSchema>;
export default function OurTeamRoleForm(props?: IOurTeamRoleFormProps) {
  const scopeT = useScopedI18n("dashboard");
  const isEditing = usePathname().includes("edit");
  const router = useRouter();
  const { mutateAsync: update_role } = useUpdateRoleMutation();
  const { mutateAsync: create_role } = useCreateRoleMutation()
  const defaultValues: FormValues = useMemo(() => ({ ...props?.data || {} as FormValues }), [props?.data])
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues
  })

  const onSubmit = useCallback((data: FormValues) => {
    if (isEditing && props?.data) {
      update_role({
        id: props.data.id, data: {
          name: data.name
        }
      }, {
        onError(error) {
          toast.error(error.message)
        },
        onSuccess() {
          toast.success(scopeT("messages.update.role.successfully"))
          router.push(dashboardPagesURL.ourteamRole);
        },
      })
    } else {
      create_role({ data: { name: data.name } }, {
        onError(error) {
          toast.error(error.message)
        },
        onSuccess() {
          toast.success(scopeT("messages.role.created.successfully"))
          router.push(dashboardPagesURL.ourteamRole);
        },
      })
    }
  }, [])

  return (
    <div>
      
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className='w-full flex flex-col gap-2'>
          <div className='flex flex-col items-center gap-3'>
            <FormField control={form.control} name='name' render={({ field }) => (
              <FormItem className='w-full'>
                <FormLabel>{scopeT("ourteamRole.form.labels.name")}</FormLabel>
                <FormControl>
                  <Input
                    placeholder={scopeT("ourteamRole.form.labels.name")}
                    className="resize-none"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}>
            </FormField>
          </div>
          <div className='mt-2'>
            <Button variant={"default"} className='bg-[#15161b] text-white' type='submit'>{scopeT("general.submit")}</Button>
          </div>
        </form>
      </Form>
    </div>
  )
}
