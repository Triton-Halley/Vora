import React from 'react';

export default function StatisticsItem({ tag, title, description }: { tag: string; title: string; description: string }) {
    return (
        <div className={"flex w-3/12 flex-col justify-start gap-14 max-md:w-full max-md:justify-center max-md:items-center max-md:gap-5 max-md:text-center"}>
            <div className={"bg-primary text-white w-fit px-4 rounded-full"}>{tag}</div>
            <strong className={"text-4xl"}>{title}</strong>
            <p>{description}</p>
        </div>
    );
}
