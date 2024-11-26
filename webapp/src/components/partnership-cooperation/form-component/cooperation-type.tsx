import React, { useMemo } from "react";
import { useForm, UseFormReturn } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { IRegisterData } from "../register";

export interface ICooperationTypeProps {
  onSubmit: (data: ICooperationType) => void;
  defaultValue: IRegisterData;
}




export const form_schema = z.object({
  type: z.enum(["شراکت", "استخدام", "پرویلیج یا پزشک مهمان", "سایر"]),
})

export type TFormCooperationType = z.infer<typeof form_schema>;
export interface ICooperationType extends IRegisterData {
  type: "شراکت" | "استخدام" | "پرویلیج یا پزشک مهمان" | "سایر"
}
export default function CooperationType({
  onSubmit,
  defaultValue
}: ICooperationTypeProps) {

  const defaultValue_form: TFormCooperationType = useMemo(() => ({ type: defaultValue.type }), [defaultValue])
  const form = useForm<TFormCooperationType>({
    resolver: zodResolver(form_schema),
    defaultValues: defaultValue_form
  })

  return (
    <form onSubmit={form.handleSubmit((data) => onSubmit(data as ICooperationType))}>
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
          className="block outline-none w-full rounded-md border-0 py-1.5 px-1.5 text-gray-900 shadow-sm ring-1
          ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:max-w-xs sm:text-sm sm:leading-6"
        >
          <option value={"شراکت"}>خرید سهام</option>
          <option value={"استخدام"}>استخدام</option>
          <option value={"پرویلیج یا پزشک مهمان"}>پرویلیج یا پزشک مهمان</option>
          <option value={"سایر"}>سایر</option>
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
