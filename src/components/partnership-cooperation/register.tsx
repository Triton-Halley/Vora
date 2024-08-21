"use client"
import React, { useCallback, useReducer } from 'react'
import Progress from './progress'
import z from "zod"
import { useForm } from "react-hook-form"
import { zodResolver } from '@hookform/resolvers/zod'
import CooperationType from './form-component/cooperation-type'
export type TStep = {
  uniqueId: string;
  id: string;
  name: string;
  status: 'complete' | 'current' | 'upcoming'
}

enum EActionType {
  // PARTNERSHIP,
  // EMPLOYMENT,
  COOPERATION_TYPE,
  IDENTITY_PROFILE,
  EDUCATION_PROFILE,
  REQUESTED_STOCK,
  JOB_RECORDS,
  JOB_INFORMATION,
  REFERER_PERSON,
  PERSONAL_PROFILE,
  VISUAL_PROFILE,
  REQUESTED_POSITION,
  COURSES,
  SKILLS,
  INTRODUCE_RELATIONS
}

type TReducerAction = {
  type: EActionType;
  payload: unknown
}

export type TRegister = {
  state: {
    steps: TStep[];
    current_step: TStep
  };
  data: {
    type: "partnership" | "employment"
  }
}

const partnershipSteps = [
  { uniqueId: "1", id: '01', name: 'نوع همکاری', status: 'current' },
  { uniqueId: "2", id: '02', name: 'مشخصات هویتی', status: 'upcoming' },
  { uniqueId: "3", id: '03', name: 'مشخصات تحصیلی', status: 'upcoming' },
  { uniqueId: "4", id: '04', name: 'سهام درخواستی', status: 'current' },
  { uniqueId: "5", id: '05', name: 'سوابق کاری', status: 'upcoming' },
  { uniqueId: "6", id: '06', name: 'اطلاعات کاری', status: 'upcoming' },
  { uniqueId: "7", id: '07', name: 'معرف', status: 'upcoming' },
]
const employmentSteps = [
  { uniqueId: "8", id: '01', name: 'نوع همکاری', status: 'current' },
  { uniqueId: "9", id: '02', name: 'مشخصات هویتی', status: 'upcoming' },
  { uniqueId: "10", id: '03', name: 'مشخصات فردی', status: 'upcoming' },
  { uniqueId: "11", id: '04', name: 'مشخصات ظاهری', status: 'upcoming' },
  { uniqueId: "12", id: '05', name: 'مشخصات تحصیلی', status: 'upcoming' },
  { uniqueId: "13", id: '06', name: 'شعل درخواستی', status: 'upcoming' },
  { uniqueId: "14", id: '07', name: 'دوره های آموزشی', status: 'upcoming' },
  { uniqueId: "15", id: '08', name: 'مهارت ها', status: 'upcoming' },
  { uniqueId: "16", id: '09', name: 'سوابق کاری', status: 'upcoming' },
  { uniqueId: "17", id: '10', name: 'اطلاعات کاری', status: 'upcoming' },
  { uniqueId: "18", id: '11', name: 'معرف', status: 'upcoming' },
  { uniqueId: "19", id: '12', name: 'معرفی آشنایان', status: 'upcoming' },
]



function reducerFunc(state: TRegister, action: TReducerAction) {
  switch (action.type) {
    case EActionType.COOPERATION_TYPE:
      return {
        ...state, state: {
          steps: action.payload === "PARTNERSHIP" ? partnershipSteps.map(step => step.id === "01" ?
            { ...step, status: "complete" } : step) : employmentSteps.map(step => step.id === "01" ?
              { ...step, status: "complete" } : step),
          current_step: {
            id: "02",
            name: "مشخصات هویتی",
            status: "current"
          }
        }
      } as TRegister
    case EActionType.IDENTITY_PROFILE:
    case EActionType.EDUCATION_PROFILE:
    case EActionType.REQUESTED_STOCK:
    case EActionType.JOB_RECORDS:
    case EActionType.JOB_INFORMATION:
    case EActionType.REFERER_PERSON:
    case EActionType.PERSONAL_PROFILE:
    case EActionType.VISUAL_PROFILE:
    case EActionType.REQUESTED_POSITION:
    case EActionType.COURSES:
    case EActionType.SKILLS:
    case EActionType.INTRODUCE_RELATIONS:
    default:
      return { ...state }
  }
}


const form_schema = z.object({
  type: z.enum(["partnership", "employment"])
})

export type form_type = z.infer<typeof form_schema>;

export default function Register() {

  const [state, dispatch] = useReducer(reducerFunc, {
    state: {
      steps: employmentSteps
    },
    data: {
      type: "partnership"
    }
  } as TRegister)

  const form = useForm<form_type>({
    resolver: zodResolver(form_schema)
  })


  const get_form = useCallback(() => {
    switch (state.state.current_step.uniqueId) {
      case "1":
        return <CooperationType form={form} onSubmit={(data: form_type) => { dispatch() }} />;
      case "2":
        return;
      case "3":
        return;
      case "4":
        return;
      case "5":
        return;
      case "6":
        return;
      case "7":
        return;
      case "8":
        return;
      case "9":
        return;
      case "10":
        return;
      case "11":
        return;
      case "12":
        return;
      case "13":
        return;
      case "14":
        return;
      case "15":
        return;
      case "16":
        return;
      case "17":
        return;
      case "18":
        return;
      case "19":
        return;
      default:
        throw new Error("wrong unique Id");
    }
  }, [state.state.current_step.uniqueId])


  return (
    <div className='w-full flex justify-center my-10'>
      <div className='w-11/12'>
        <Progress steps={state.state.steps} />
        <div className=''>

        </div>
      </div>

    </div>
  )
}
