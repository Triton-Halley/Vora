import React from "react";
import { useForm, UseFormReturn } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

export interface ICooperationTypeProps {
  onSubmit: (data: TFormCooperationType) => void;
}




export const form_schema = z.object({
  type: z.enum(["partnership", "employment"]),
})

export type TFormCooperationType = z.infer<typeof form_schema>;

export default function CooperationType({
  onSubmit,
}: ICooperationTypeProps) {

  const form = useForm<TFormCooperationType>({
    resolver: zodResolver(form_schema)
  })

  return (
    <form onSubmit={form.handleSubmit(onSubmit)}>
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
      <div className="w-full flex justify-center mt-5">
        <button
          type="submit"
          className="rounded-md bg-indigo-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
        >
          بعدی
        </button>
      </div>
    </form>
  );
}
