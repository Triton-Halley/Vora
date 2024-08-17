"use client"
import React, { useReducer } from 'react'
import Progress from './progress'

export type TStep = {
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
  { id: '01', name: 'نوع همکاری', status: 'current' },
  { id: '02', name: 'مشخصات هویتی', status: 'upcoming' },
  { id: '03', name: 'مشخصات تحصیلی', status: 'upcoming' },
  { id: '04', name: 'سهام درخواستی', status: 'current' },
  { id: '05', name: 'سوابق کاری', status: 'upcoming' },
  { id: '06', name: 'اطلاعات کاری', status: 'upcoming' },
  { id: '07', name: 'معرف', status: 'upcoming' },
]
const employmentSteps = [
  { id: '01', name: 'نوع همکاری', status: 'current' },
  { id: '02', name: 'مشخصات هویتی', status: 'upcoming' },
  { id: '03', name: 'مشخصات فردی', status: 'upcoming' },
  { id: '04', name: 'مشخصات ظاهری', status: 'upcoming' },
  { id: '05', name: 'مشخصات تحصیلی', status: 'upcoming' },
  { id: '06', name: 'شعل درخواستی', status: 'upcoming' },
  { id: '07', name: 'دوره های آموزشی', status: 'upcoming' },
  { id: '08', name: 'مهارت ها', status: 'upcoming' },
  { id: '09', name: 'سوابق کاری', status: 'upcoming' },
  { id: '10', name: 'اطلاعات کاری', status: 'upcoming' },
  { id: '11', name: 'معرف', status: 'upcoming' },
  { id: '12', name: 'معرفی آشنایان', status: 'upcoming' },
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

export default function Register() {

  const [state, dispatch] = useReducer(reducerFunc, {
    state: {
      steps: employmentSteps
    },
    data: {
      type: "partnership"
    }

  } as TRegister)

  return (
    <div className='w-full flex justify-center my-5'>
      <div className='w-10/12'>
        <Progress steps={state.state.steps} />
      </div>

    </div>
  )
}
