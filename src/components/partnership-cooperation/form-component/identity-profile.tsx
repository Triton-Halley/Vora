import React from 'react'
import { UseFormReturn } from 'react-hook-form'
import { form_type } from '../register'


export interface IIdentityProfileProps {
    form: UseFormReturn<form_type>
    onSubmit: (data: form_type) => void
}

export default function IdentityProfile({ form, onSubmit }: IIdentityProfileProps) {
    return (
        <form onSubmit={form.handleSubmit(onSubmit)}>
            <div className="sm:col-span-4">
                <label htmlFor="username" className="block text-sm font-medium leading-6 text-gray-900">
                    Username
                </label>
                <div className="mt-2">
                    <div className="flex rounded-md shadow-sm ring-1 ring-inset ring-gray-300 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-600 sm:max-w-md">
                        <span className="flex select-none items-center pl-3 text-gray-500 sm:text-sm">workcation.com/</span>
                        <input
                            type="text"
                            name="username"
                            id="username"
                            autoComplete="username"
                            className="block flex-1 border-0 bg-transparent py-1.5 pl-1 text-gray-900 placeholder:text-gray-400 focus:ring-0 sm:text-sm sm:leading-6"
                            placeholder="janesmith"
                        />
                    </div>
                </div>
            </div>
            <div className="sm:col-span-4">
                <label htmlFor="username" className="block text-sm font-medium leading-6 text-gray-900">
                    Username
                </label>
                <div className="mt-2">
                    <div className="flex rounded-md shadow-sm ring-1 ring-inset ring-gray-300 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-600 sm:max-w-md">
                        <span className="flex select-none items-center pl-3 text-gray-500 sm:text-sm">workcation.com/</span>
                        <input
                            type="text"
                            name="username"
                            id="username"
                            autoComplete="username"
                            className="block flex-1 border-0 bg-transparent py-1.5 pl-1 text-gray-900 placeholder:text-gray-400 focus:ring-0 sm:text-sm sm:leading-6"
                            placeholder="janesmith"
                        />
                    </div>
                </div>
            </div>
            <div className="sm:col-span-4">
                <label htmlFor="username" className="block text-sm font-medium leading-6 text-gray-900">
                    Username
                </label>
                <div className="mt-2">
                    <div className="flex rounded-md shadow-sm ring-1 ring-inset ring-gray-300 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-600 sm:max-w-md">
                        <span className="flex select-none items-center pl-3 text-gray-500 sm:text-sm">workcation.com/</span>
                        <input
                            type="text"
                            name="username"
                            id="username"
                            autoComplete="username"
                            className="block flex-1 border-0 bg-transparent py-1.5 pl-1 text-gray-900 placeholder:text-gray-400 focus:ring-0 sm:text-sm sm:leading-6"
                            placeholder="janesmith"
                        />
                    </div>
                </div>
            </div>
            <div className="sm:col-span-4">
                <label htmlFor="username" className="block text-sm font-medium leading-6 text-gray-900">
                    Username
                </label>
                <div className="mt-2">
                    <div className="flex rounded-md shadow-sm ring-1 ring-inset ring-gray-300 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-600 sm:max-w-md">
                        <span className="flex select-none items-center pl-3 text-gray-500 sm:text-sm">workcation.com/</span>
                        <input
                            type="date"
                            name="username"
                            id="username"
                            autoComplete="username"
                            className="block flex-1 border-0 bg-transparent py-1.5 pl-1 text-gray-900 placeholder:text-gray-400 focus:ring-0 sm:text-sm sm:leading-6"
                            placeholder="janesmith"
                        />
                    </div>
                </div>
            </div>
            <div className="sm:col-span-4">
                <label htmlFor="username" className="block text-sm font-medium leading-6 text-gray-900">
                    Username
                </label>
                <div className="mt-2">
                    <div className="flex rounded-md shadow-sm ring-1 ring-inset ring-gray-300 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-600 sm:max-w-md">
                        <span className="flex select-none items-center pl-3 text-gray-500 sm:text-sm">workcation.com/</span>
                        <input
                            type="text"
                            name="username"
                            id="username"
                            autoComplete="username"
                            className="block flex-1 border-0 bg-transparent py-1.5 pl-1 text-gray-900 placeholder:text-gray-400 focus:ring-0 sm:text-sm sm:leading-6"
                            placeholder="janesmith"
                        />
                    </div>
                </div>
            </div>
            <label
                htmlFor="cooperation-type"
                className="block text-sm font-medium leading-6 text-gray-900"
            >
                نوع همکاری
            </label>
            <div className="mt-2">
                <select
                    {...form.register("type")}
                    id="cooperation-type"
                    className="block w-full rounded-md border-0 py-1.5 px-1.5 text-gray-900 shadow-sm ring-1
          ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:max-w-xs sm:text-sm sm:leading-6"
                >
                    <option value={"partnership"}>خرید سهام</option>
                    <option value={"employment"}>استخدام</option>
                </select>
                {form.formState.errors.type && (
                    <span className="text-red-500">
                        {form.formState.errors.type.message}
                    </span>
                )}
            </div>
            <label
                htmlFor="cooperation-type"
                className="block text-sm font-medium leading-6 text-gray-900"
            >
                نوع همکاری
            </label>
            <div className="mt-2">
                <select
                    {...form.register("type")}
                    id="cooperation-type"
                    className="block w-full rounded-md border-0 py-1.5 px-1.5 text-gray-900 shadow-sm ring-1
          ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:max-w-xs sm:text-sm sm:leading-6"
                >
                    <option value={"partnership"}>خرید سهام</option>
                    <option value={"employment"}>استخدام</option>
                </select>
                {form.formState.errors.type && (
                    <span className="text-red-500">
                        {form.formState.errors.type.message}
                    </span>
                )}
            </div>
            <label
                htmlFor="cooperation-type"
                className="block text-sm font-medium leading-6 text-gray-900"
            >
                نوع همکاری
            </label>
            <div className="mt-2">
                <select
                    {...form.register("type")}
                    id="cooperation-type"
                    className="block w-full rounded-md border-0 py-1.5 px-1.5 text-gray-900 shadow-sm ring-1
          ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:max-w-xs sm:text-sm sm:leading-6"
                >
                    <option value={"partnership"}>خرید سهام</option>
                    <option value={"employment"}>استخدام</option>
                </select>
                {form.formState.errors.type && (
                    <span className="text-red-500">
                        {form.formState.errors.type.message}
                    </span>
                )}
            </div>
        </form>
    )
}
