import React from 'react';
import Image, {StaticImageData} from "next/image";

function Avatar({img, name}: { img: string | StaticImageData; name?: string }) {
    return (
        <div
            className={"rounded-full relative z-10 border-[#ddd] border-2 border-solid shadow-[0 1px 3px rgba(0, 0, 0, 0.12), 0 1px 2px rgba(0, 0, 0, 0.24)] -ml-10"}>
            <Image src={img} alt={name || ""} width={500} height={500} style={{
                width: "100px",
                height: "100px",
                borderRadius: "100%",
                objectFit:"cover"
            }}/>
        </div>
    );
}

export default Avatar;