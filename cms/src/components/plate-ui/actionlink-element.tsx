"use client"
import { type TActionLinkELement } from "@/@types/plate-types";
import { cn } from "@/lib/utils";
import { PlateElement, PlateElementProps, setElements, type Value } from "@udecode/plate-common";
import Link from "next/link";
import { Input } from "./input";
import { ImageUploader } from "../attachments/image-uploader";
import { TGetAttachmentResponse } from "@/services/api/attachment-api";
import { RightArrowIcon } from "@/config/assets/icons/svg";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { useEffect } from "react";
import { Label } from "../ui/label";


const accept_file = {
    "image/*": []
}

export function ActionLinkElement({
    className,
    children,
    ...props
}: PlateElementProps<Value, TActionLinkELement>) {
    const { element, editor } = props;
    const direction = element.direction || "ltr"
    const bg = element.backgroundcolor || "#ffffff"
    function updateBlockData(image: TGetAttachmentResponse[]) {
        setElements(editor, { image });
    }
    useEffect(() => {
        // init
        setElements(editor, { direction: "ltr", backgroundcolor: "#ffffff", url: "#", title: "", description: "", image: undefined, arrowiconcolor: "#000" })
    }, [])
    console.log("actionlink element : ", element,)
    return (
        <PlateElement className={cn("w-full border rounded p-1 border-slate-300", className)} {...props} contentEditable={false}>
            <figure className="w-full h-40 flex overflow-hidden" dir={direction}>
                <div className="w-full flex items-center">
                    <div className="w-60 ">
                        <ImageUploader
                            uploaderId={`action-link-${element.id as string}`}
                            onUploadedImageIds={updateBlockData}
                            currentImages={element.image}
                            multiple={false}
                            accept={accept_file}
                        />
                    </div>
                    <div
                        className={cn("w-full h-full flex items-center justify-between px-2", `bg-[${element.backgroundcolor}]`)}
                        style={{

                            // backgroundColor: `${element.backgroundcolor}`
                        }}
                    >
                        <div className={cn("grid grid-cols-3 gap-2")}>
                            <div>
                                <Label htmlFor={`title-${element.id}`}>Title</Label>
                                <Input value={element.title} id={`title-${element.id}`} placeholder="Title" onChange={(value) => { setElements(editor, { title: value.target.value }) }} />
                            </div>
                            <div>
                                <Label htmlFor={`description-${element.id}`}>Description</Label>
                                <Input defaultValue={element.description} id={`description-${element.id}`} placeholder="Description" onChange={(value) => { setElements(editor, { description: value.target.value }) }} />
                            </div>
                            <div>
                                <Label htmlFor={`link-${element.id}`}>Link</Label>
                                <Input defaultValue={element.url} id={`link-${element.id}`} placeholder="Link" onChange={(value) => { setElements(editor, { url: value.target.value }) }} />
                            </div>
                            <div>
                                <Label htmlFor={`background-color-${element.id}`}>Background color</Label>
                                <Input type="color" id={`background-color-${element.id}`} value={bg} onChange={(value) => setElements(editor, { backgroundcolor: value.target.value })} />
                            </div>
                            <div>
                                <Label htmlFor={`ArrowIcon-color-${element.id}`}>Arrow icon color</Label>
                                <Input type="color" id={`ArrowIcon-color-${element.id}`} value={element.arrowiconcolor} onChange={(value) => setElements(editor, { arrowiconcolor: value.target.value })} />
                            </div>
                            <div>
                                <Label htmlFor={`direction-${element.id}`}>Direction</Label>
                                <Select onValueChange={(value) => setElements(editor, { direction: value })} defaultValue={direction}>
                                    <SelectTrigger id={`direction-${element.id}`}>
                                        <SelectValue placeholder="Action link Direction" />
                                    </SelectTrigger>
                                    <SelectContent className='bg-white !z-[60]'>
                                        <SelectItem value="ltr">Left to Right</SelectItem>
                                        <SelectItem value="rtl">Right to left</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>
                        <div>
                            {direction === "ltr" ? <RightArrowIcon className="w-24 h-24" style={{ fill: `${element.arrowiconcolor}` }} /> : <RightArrowIcon className="w-24 h-24 rotate-180" style={{ fill: `${element.arrowiconcolor}` }} />}
                        </div>
                    </div>
                </div>
            </figure>
            {children}
        </PlateElement>
    )
}