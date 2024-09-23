import { TGetAttachmentResponse } from "@/services/api/attachment-api";
import { PlateEditor, TElement, type Value } from "@udecode/plate-common";

export type MyEditor = PlateEditor<Value> & { isDragging?: boolean };

export interface TImageElement extends TElement {
    images: TGetAttachmentResponse[]
}

export interface TActionLinkELement extends TElement {
    title: string;
    description: string;
    url: string;
    image: TGetAttachmentResponse[];
    direction: "rtl" | "ltr";
    backgroundcolor: "";
    arrowiconcolor: ""
}

export interface TMediaElement extends TElement {
    media: TGetAttachmentResponse[]
}