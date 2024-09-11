"use client";
import React, { useCallback, useReducer } from "react";
import Progress from "./progress";
import z from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import CooperationType, { ICooperationType, TFormCooperationType } from "./form-component/cooperation-type";
import IdentityProfile, { IIdentityProfile, TFormIdentityProfile } from "./form-component/identity-profile";
import EducationProfile, { IFormEducationProfile, TFormEducationProfile } from "./form-component/education-profile";
import RequestedStock, { TRequestedStock } from "./form-component/requested-stock";
import JobRecord, { TFormJobRecord } from "./form-component/job_record";
import JobInformation, { TJobInformationForm } from "./form-component/job_information";
import RefererPerson, { TFormRefererPerson } from "./form-component/referer-person";
import PersonalInformation, { TFormPersonalInformation } from "./form-component/personal-information";
import AppearanceProfile, { TFormAppearanceProfile } from "./form-component/appearance-profile";
import RequestedJob, { TFormRequestedJob } from "./form-component/requested_job";
export type TStep = {
  uniqueId: number;
  id: string;
  name: string;
  status: "complete" | "current" | "upcoming";
};

export interface IRegisterData {
  type: "partnership" | "employment";
  firstName: string;
  lastName: string;
  fatherName: string;
  nationalId: string;
  birthdayDate: number;
  birthLocation: string;
  gender: "men" | "women";
  religion: "Islam" | "Zoroastrian" | "Klimi" | "Assyrian" | "christian" | "Jew" | "others";
  nationality: "iranian" | "foreign";
  avatar: FileList;
  education: IFormEducationProfile[]
  requested_stock: TRequestedStock;
  job_record: TFormJobRecord[] | undefined
  job_information: TJobInformationForm | undefined
  referer_persons: TFormRefererPerson[] | undefined
  personal_information: TFormPersonalInformation,
  appearance_profile: TFormAppearanceProfile
  request_position: TFormRequestedJob[]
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
  APPEARANCE_PROFILE,
  REQUESTED_POSITION,
  COURSES,
  SKILLS,
  INTRODUCE_RELATIONS,
}

type TReducerAction = {
  type: EActionType;
  payload: IRegisterData | unknown;
};

export type TRegister = {
  state: {
    steps: TStep[];
    current_step: TStep;
  };
  data: IRegisterData;
};

const partnershipSteps: TStep[] = [
  { uniqueId: 1, id: "01", name: "نوع همکاری", status: "current" },
  { uniqueId: 2, id: "02", name: "مشخصات هویتی", status: "upcoming" },
  { uniqueId: 3, id: "03", name: "مشخصات تحصیلی", status: "upcoming" },
  { uniqueId: 4, id: "04", name: "سهام درخواستی", status: "upcoming" },
  { uniqueId: 5, id: "05", name: "سوابق کاری", status: "upcoming" },
  { uniqueId: 6, id: "06", name: "اطلاعات کاری", status: "upcoming" },
  { uniqueId: 7, id: "07", name: "معرف", status: "upcoming" },
];
const employmentSteps: TStep[] = [
  { uniqueId: 8, id: "01", name: "نوع همکاری", status: "current" },
  { uniqueId: 9, id: "02", name: "مشخصات هویتی", status: "upcoming" },
  { uniqueId: 10, id: "03", name: "مشخصات فردی", status: "upcoming" },
  { uniqueId: 11, id: "04", name: "مشخصات ظاهری", status: "upcoming" },
  { uniqueId: 12, id: "05", name: "مشخصات تحصیلی", status: "upcoming" },
  { uniqueId: 13, id: "06", name: "شعل درخواستی", status: "upcoming" },
  { uniqueId: 14, id: "07", name: "دوره های آموزشی", status: "upcoming" },
  { uniqueId: 15, id: "08", name: "مهارتها", status: "upcoming" },
  { uniqueId: 16, id: "09", name: "سوابق کاری", status: "upcoming" },
  { uniqueId: 17, id: "10", name: "اطلاعات کاری", status: "upcoming" },
  { uniqueId: 18, id: "11", name: "معرف", status: "upcoming" },
  { uniqueId: 19, id: "12", name: "معرفی آشنایان", status: "upcoming" },
];

function reducerFunc(state: TRegister, action: TReducerAction): TRegister {
  var temp = 0;
  switch (action.type) {
    case EActionType.COOPERATION_TYPE:
      const cooperation_payload = action.payload as IRegisterData;
      return {
        ...state,
        state: {
          steps:
            cooperation_payload.type === "partnership"
              ? partnershipSteps.map((step) => {
                if (step.uniqueId === 1) {
                  return { ...step, status: "complete" }
                }
                if (step.uniqueId === 2) {
                  return { ...step, status: "current" }
                }
                return step;

              })
              : employmentSteps.map((step) => {
                if (step.uniqueId === 8) {
                  return { ...step, status: "complete" }
                }
                if (step.uniqueId === 9) {
                  return { ...step, status: "current" }
                }
                return step;
              }),
          current_step: {
            uniqueId: (cooperation_payload.type === "partnership" ? 2 : 9),
            id: "02",
            name: "مشخصات هویتی",
            status: "current",
          },
        },
        data: { ...state.data, ...cooperation_payload }
      } as TRegister;
    case EActionType.IDENTITY_PROFILE:
      const identity_payload = action.payload as IIdentityProfile
      return {
        ...state,
        state: {
          ...updateStepStateObj(state.state.current_step.uniqueId, state.state.steps)
        },

        data: { ...state.data, ...identity_payload }
      }
    case EActionType.EDUCATION_PROFILE:
      const education_payload = action.payload as IFormEducationProfile[]
      return {
        ...state,
        state: {
          ...updateStepStateObj(state.state.current_step.uniqueId, state.state.steps)
        },

        data: { ...state.data, education: education_payload }
      }
    case EActionType.REQUESTED_STOCK:
      const stock_payload = action.payload as TRequestedStock
      return {
        ...state,
        state: {
          ...updateStepStateObj(state.state.current_step.uniqueId, state.state.steps)
        },
        data: { ...state.data, requested_stock: stock_payload }
      };
    case EActionType.JOB_RECORDS:
      const job_record_payload = action.payload as TFormJobRecord[] | undefined
      return {
        ...state,
        state: { ...updateStepStateObj(state.state.current_step.uniqueId, state.state.steps) },
        data: { ...state.data, job_record: job_record_payload }
      };
    case EActionType.JOB_INFORMATION:
      const job_info_payload = action.payload as TJobInformationForm
      return {
        ...state,
        state: { ...updateStepStateObj(state.state.current_step.uniqueId, state.state.steps) },
        data: { ...state.data, job_information: job_info_payload }
      };
    case EActionType.REFERER_PERSON:
      const referer_person_payload = action.payload as TFormRefererPerson[] | undefined
      return {
        ...state,
        state: { ...updateStepStateObj(state.state.current_step.uniqueId, state.state.steps) },
        data: { ...state.data, referer_persons: referer_person_payload }
      };
    case EActionType.PERSONAL_PROFILE:
      const personal_information_payload = action.payload as TFormPersonalInformation
      return {
        ...state,
        state: { ...updateStepStateObj(state.state.current_step.uniqueId, state.state.steps) },
        data: { ...state.data, personal_information: personal_information_payload }
      };
    case EActionType.APPEARANCE_PROFILE:
      const appearance_profile_payload = action.payload as TFormAppearanceProfile
      return {
        ...state,
        state: { ...updateStepStateObj(state.state.current_step.uniqueId, state.state.steps) },
        data: { ...state.data, appearance_profile: appearance_profile_payload }
      };
    case EActionType.REQUESTED_POSITION:
      const request_position_payload = action.payload as TFormRequestedJob[]
      return {
        ...state,
        state: { ...updateStepStateObj(state.state.current_step.uniqueId, state.state.steps) },
        data: { ...state.data, request_position: request_position_payload }
      };
    case EActionType.COURSES:
      return { ...state };
    case EActionType.SKILLS:
      return { ...state };
    case EActionType.INTRODUCE_RELATIONS:
    default:
      return { ...state };
  }
}

const form_schema = z.object({

});

export type form_type = z.infer<typeof form_schema>;

function updateStepStateObj(uniqueId: number, steps: TStep[]): {
  steps: TStep[];
  current_step: TStep;
} {
  const nextUniqueId = uniqueId + 1;
  return {
    steps: steps.map((step) => {
      if (step.uniqueId === uniqueId) {
        return { ...step, status: "complete" }
      }
      if (step.uniqueId === nextUniqueId) {
        return { ...step, status: "current" }

      }
      return step
    }),
    current_step: {
      uniqueId: nextUniqueId,
      id: steps.find(step => step.uniqueId === nextUniqueId)!.id,
      name: steps.find(step => step.uniqueId === nextUniqueId)!.name,
      status: "current"
    }
  }
}

export default function Register() {
  const [state, dispatch] = useReducer(reducerFunc, {
    state: {
      steps: employmentSteps,
      current_step: {
        uniqueId: 1,
        id: "01",
        name: "نوع همکاری",
        status: "current",
      },
    },
    data: {
      type: "partnership",
    } as IRegisterData,
  } as TRegister);

  const form = useForm<form_type>({
    resolver: zodResolver(form_schema),
  });
  const get_form = useCallback(() => {
    switch (state.state.current_step.uniqueId) {
      // switch (13) {
      case 1:
        return (
          <CooperationType
            onSubmit={(data: ICooperationType) => {
              console.log("form data :", data);
              dispatch({ type: EActionType.COOPERATION_TYPE, payload: data });
            }}
          />
        );
      case 2:
        return <IdentityProfile onSubmit={(data: IIdentityProfile) => {
          dispatch({ type: EActionType.IDENTITY_PROFILE, payload: data });
          console.log("form data :", data);
        }} />;
      case 3:
        return <EducationProfile onSubmit={(data: IFormEducationProfile[]) => {
          dispatch({ type: EActionType.EDUCATION_PROFILE, payload: data });
          console.log("form data :", data);
        }} />;
      case 4:
        return <RequestedStock onSubmit={(data) => {
          dispatch({ type: EActionType.REQUESTED_STOCK, payload: data })
          console.log("form data REQUESTED_STOCK :", data);
        }} />;
      case 5:
        return <JobRecord onSubmit={(data) => {
          dispatch({ type: EActionType.JOB_RECORDS, payload: data })
          console.log("form data JOB_RECORDS :", data);
        }} />;
      case 6:
        return <JobInformation onSubmit={(data) => {
          dispatch({ type: EActionType.JOB_INFORMATION, payload: data })
          console.log("form data JOB_INFORMATION :", data);
        }} />;
      case 7:
        return <RefererPerson onSubmit={(data) => {
          dispatch({ type: EActionType.REFERER_PERSON, payload: data })
          console.log("form data REFERER_PERSON :", data);
        }} />;
      case 9:
        return <IdentityProfile onSubmit={(data: IIdentityProfile) => {
          dispatch({ type: EActionType.IDENTITY_PROFILE, payload: data });
          console.log("form data IDENTITY_PROFILE :", data);
        }} />;
      case 10:
        return <PersonalInformation onSubmit={(data) => {
          dispatch({ type: EActionType.PERSONAL_PROFILE, payload: data });
          console.log("form data PERSONAL_PROFILE :", data);
        }} />;
      case 11:
        return <AppearanceProfile onSubmit={(data) => {
          dispatch({ type: EActionType.APPEARANCE_PROFILE, payload: data });
          console.log("form data APPEARANCE_PROFILE :", data)
        }} />;
      case 12:
        return <EducationProfile onSubmit={(data) => {
          dispatch({ type: EActionType.EDUCATION_PROFILE, payload: data });
          console.log("form data EDUCATION_PROFILE :", data);
        }} />;
      case 13:
        return <RequestedJob onSubmit={(data) => {
          dispatch({ type: EActionType.REQUESTED_POSITION, payload: data });
          console.log("form data REQUESTED_POSITION :", data)
        }} />;
      case 14:
        return;
      case 15:
        return;
      case 16:
        return <JobRecord onSubmit={(data) => {
          dispatch({ type: EActionType.JOB_RECORDS, payload: data })
          console.log("form data JOB_RECORDS :", data);
        }} />;
      case 17:
        return <JobInformation onSubmit={(data) => {
          dispatch({ type: EActionType.JOB_INFORMATION, payload: data })
          console.log("form data JOB_INFORMATION :", data);
        }} />;
      case 18:
        return <RefererPerson onSubmit={(data) => {
          dispatch({ type: EActionType.REFERER_PERSON, payload: data })
          console.log("form data REFERER_PERSON :", data);
        }} />;
      case 19:
        return;
      default:
        throw new Error("wrong unique Id");
    }
  }, [state.state.current_step.uniqueId]);

  return (
    <div className="w-full flex justify-center my-10">
      <div className="w-11/12">
        <Progress steps={state.state.steps} />
        <div className="p-5">{get_form()}</div>
      </div>
    </div>
  );
}
