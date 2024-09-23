import React from 'react';
import Image, {StaticImageData} from "next/image";

export default function ProfileCart({img, name, position, bio, social}: {
    img: string | StaticImageData;
    name: string;
    position: string;
    bio: string;
    social?: string
}) {
    return (
        <div className={"p-5 flex flex-col items-center gap-5"}>
            <Image src={img} alt={"name"} width={300} height={300} style={{
                width:"500px",
                height:"300px",
                objectFit:"cover",
                borderRadius:"15px"
            }}/>
            <strong className={"text-2xl"}>{name}</strong>
            <p className={"font-semibold text-lg"}>{position}</p>
            <p className="text-gray-500">{bio}</p>
        </div>
    );
}