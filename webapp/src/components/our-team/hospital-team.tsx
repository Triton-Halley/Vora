"use client"
import Image from 'next/image'
import React, { useState } from 'react'
import person from "@/assets/person1.jpg"
import { XMarkIcon } from '@heroicons/react/24/outline'
import { TPageableResponse } from '@/@types/type'
import { TGetProfileResponse } from '@/services/api/ourteam-api'

export interface IHospitalTeamProps {
    data: TPageableResponse<TGetProfileResponse>
}


export default function HospitalTeam(props: IHospitalTeamProps) {
    const [teamList, setTeamList] = useState<TGetProfileResponse[]>(props.data.data)
    const [selectedRole, setSelectedRole] = useState<{ name: string } | undefined>(undefined)
    return (
        <div className="bg-white py-24 md:py-32 lg:py-40">
            <div className="mx-auto grid max-w-7xl grid-cols-1 gap-x-8 gap-y-20 px-6 lg:px-8 xl:grid-cols-3">
                <div className="mx-auto max-w-2xl lg:mx-0">
                    <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">تیم ما</h2>
                    <p className="mt-6 text-lg leading-8 text-gray-600">
                        لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است
                    </p>
                    <div className='my-5'>
                        <h3 className='font-semibold text-lg flex items-center'>
                            سمت ها
                            {selectedRole && <span className='mr-4 flex items-center'><span className='text-white bg-primary/45 p-1 rounded-lg'> {selectedRole.name}</span><span className='cursor-pointer' onClick={() => setSelectedRole(undefined)}><XMarkIcon className='w-6 h-6' /></span></span>}
                        </h3>
                        <div className='flex flex-wrap items-center gap-5 mt-2'>
                            {teamList.map((role, i) => <span key={`${role.role}-${i}`}
                                // style={{ backgroundColor: role.color }}
                                onClick={() => setSelectedRole((prev) => {
                                    if (prev?.name === role.role) {
                                        return undefined
                                    } else return { name: role.role }
                                })}
                                className={`p-1 text-white bg-primary/70 rounded-lg cursor-pointer hover:scale-105 duration-200 transition-transform`}
                            >{role.role}</span>)}
                        </div>
                    </div>
                </div>
                <ul
                    role="list"
                    className="mx-auto grid max-w-2xl grid-cols-1 gap-x-6 gap-y-20 sm:grid-cols-2 lg:mx-0 lg:max-w-none lg:gap-x-8 xl:col-span-2 xl:grid-cols-3"
                >
                    {teamList.filter((p) => selectedRole ? p.role === selectedRole.name : p).map((person) => (
                        <li key={person.name}>
                            <Image className="aspect-[3/2] w-full rounded-2xl object-cover" src={person.attachment.url} alt="" width={500} height={500} />
                            <h3 className="mt-6 text-lg font-semibold leading-8 text-gray-900">{person.name}</h3>
                            <p className="text-base leading-7 text-gray-600">{person.role}</p>
                            <p className="mt-4 text-base leading-7 text-gray-600">{person.description}</p>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    )
}
