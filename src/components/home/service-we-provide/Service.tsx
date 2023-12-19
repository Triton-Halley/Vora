import React from 'react';
import Image from "next/image";

export default function Service({title, img, description}: { title: string; img: string; description: string }) {
    return (
        <div>
            <div><Image src={img} alt={title}/></div>
            <div>

            </div>
            <div></div>
        </div>
    );
}

