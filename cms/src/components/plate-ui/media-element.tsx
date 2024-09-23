import { PlateElement, setElements, type PlateElementProps, type Value } from "@udecode/plate-common";
import { ImageUploader } from "../attachments/image-uploader";
import { type TMediaElement } from "@/@types/plate-types";
import { type TGetAttachmentResponse } from "@/services/api/attachment-api";
import { cn } from "@/lib/utils";

const accept_file = {
    "video/*": [],
    "audio/*": []
}
export function MediaElement({
    className,
    children,
    ...props
}: PlateElementProps<Value, TMediaElement>) {
    const { element, editor } = props;
    const contentMedia = element.media

    function updateBlockData(media: TGetAttachmentResponse[]) {
        setElements(editor, { media });
    }

    return (
        <PlateElement className={cn("py-2.5", className)} {...props}>
            <figure className="group relative m-0" contentEditable={false}>
                <ImageUploader
                    uploaderId={`media-content-${element.id as string}`}
                    onUploadedImageIds={updateBlockData}
                    currentImages={contentMedia}
                    accept={accept_file}
                    multiple={false}
                />

            </figure>
            {children}
        </PlateElement>
    )
}