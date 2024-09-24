import React from 'react'

export interface IPartnershipCooperationByIdPageProps {
    params: {
        id: string,
        searchParams: {}
    }
}

export default function PartnershipCooperationByIdPage(props: IPartnershipCooperationByIdPageProps) {
    const id = props.params.id
    return (
        <div>
            {id}
        </div>
    )
}
