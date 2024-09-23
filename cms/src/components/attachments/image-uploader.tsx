"use client"
import { image_uploader_config } from "@/config/application";
import { cn } from "@/lib/utils";
import { useCallback, useEffect, useState } from "react";
import { Accept, useDropzone } from "react-dropzone";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { Icons, iconVariants } from "../icons";
import Image from "next/image";
import { Loading } from "../ui/loading";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { Button } from "../ui/button";
import { useAutoAnimate } from "@formkit/auto-animate/react";
import { useMoveAttachmentToTrashMutation, useUpdateAttachmentAttributeMutation, useUploadAttachmentMutation } from "@/hooks/api-hooks/useAttachments";
import { toast } from "sonner";
import { TGetAttachmentResponse, TImageAttribute } from "@/services/api/attachment-api";
import { useScopedI18n } from "@/lib/i18n/client";
import { Switch } from "../ui/switch";
export interface IImageUploader {
    uploaderId: string;
    onUploadedImageIds?: (image: TGetAttachmentResponse[] | any) => void;
    multiple?: boolean;
    currentImages?: TGetAttachmentResponse[];
    accept: Accept;
    file_size?: number
}



export function ImageUploader({
    uploaderId,
    multiple,
    onUploadedImageIds,
    currentImages,
    accept,
    // file_size = 10
}: IImageUploader) {
    const scopeT = useScopedI18n("dashboard");
    const [selectedImages, setSelectedImages] = useState<
        Array<File & { preview: string; uploaded?: boolean }>
    >([]);
    const [parent] = useAutoAnimate();
    const { mutateAsync: uploadAsset, isPending } = useUploadAttachmentMutation();
    const { mutateAsync: moveAssetToTrash, isPending: isMoveToTrashPending } = useMoveAttachmentToTrashMutation()
    const { mutateAsync: updateAssetAttribute, isPending: isUpdateAssetAttributePending } = useUpdateAttachmentAttributeMutation()
    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        accept: {
            ...accept,
            // "image/*": [],
            // "video/*": [],
            // "audio/*": []
        },
        noClick: true,
        multiple: multiple,
        minSize: 0,
        // maxSize: 10_485_760,
        onDrop: (acceptedFiles) => {
            console.log("accepted files : ", acceptedFiles)
            const newImages = [
                ...acceptedFiles.map((file) => Object.assign(file, {
                    preview: URL.createObjectURL(file)
                }),
                ),
            ];
            setSelectedImages(newImages);
            acceptedFiles.map(async (file) => {
                await uploadAsset({
                    attachment: {
                        file: file
                    }
                }, {
                    onSuccess(data) {
                        setSelectedImages([]);
                        toast.success(scopeT("messages.asset_successfully_uploaded"))
                        if (onUploadedImageIds) {
                            onUploadedImageIds([data]);
                        }
                    },
                    onError(error) {
                        toast.error(error.message);
                    },
                })


            })
        }
    })


    useEffect(() => {
        // Make sure to revoke the data uris to avoid memory leaks, will run on unmount
        return () =>
            selectedImages.forEach((image) =>
                URL.revokeObjectURL(image.preview),
            );
        // eslint-disable-next-line
    }, []);


    const handleDeleteImage = useCallback(async (image_id: number) => {
        await moveAssetToTrash({ attachment_id: image_id }, {
            onError(error) {
                toast.error(error.message);
            },
            onSuccess() {
                toast.success(scopeT("messages.asset_successfully_deleted"))
                if (onUploadedImageIds && currentImages) {
                    onUploadedImageIds(currentImages.filter((img) => img.id !== image_id))
                }
            },
        });


    }, [currentImages, onUploadedImageIds])


    const handleUpdateImageAttribute = useCallback(async (image_id: number, image_attribute: TImageAttribute) => {
        await updateAssetAttribute({ attachment_id: image_id, attachment_attribute: image_attribute }, {
            onError(error) {
                toast.error(error.message)

            },
            onSuccess() {
                toast.success(scopeT("messages.asset_attribute_updated_successfully"))
            },
        })
    }, [])

    return (
        <div
            className={
                cn("h-full  rounded-lg border-2 border-dashed border-neutral-200 bg-neutral-100 p-3 transition-colors", {
                    "!border-red-500": isDragActive
                })
            }
            {...getRootProps()}
        >
            <div className="flex flex-wrap gap-4" ref={parent}>
                {currentImages?.map((img, i) => (
                    <AssetsPreview
                        file={img}
                        imageDeletionPending={isMoveToTrashPending}
                        onDeleteImage={handleDeleteImage}
                        onUpdateImage={handleUpdateImageAttribute}
                        imageUpdatePending={isUpdateAssetAttributePending}
                    />
                ))}
                {selectedImages.map((img, idx) => (
                    <div className="w-full md:w-56" key={idx}>
                        <div className="relative aspect-video h-full w-full overflow-hidden rounded-lg">
                            <Image
                                onLoad={() => URL.revokeObjectURL(img.preview)}
                                className={`rounded-lg object-cover ${isPending && "blur-[3px]"}`}
                                alt="Uploaded image"
                                src={img.preview}
                                fill
                            />
                            {isPending && <div className="absolute start-[50%] top-[50%] -translate-x-[50%] -translate-y-[50%] text-white">
                                <Loading size="xl" />
                            </div>}

                        </div>
                    </div>
                ))}
                {(currentImages && currentImages.length > 0) || selectedImages.length > 0 && multiple && (<label
                    htmlFor={uploaderId}
                    className="flex w-full cursor-pointer flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed py-10 text-center md:w-56"
                >
                    <Input id={uploaderId}
                        {...getInputProps()}
                    />
                    <Icons.plusCircle
                        className={iconVariants({
                            size: "lg",
                            color: "gray",
                        })}
                    />
                    <div className="text-em-body-sm text-text-white lg:text-em-body-xs">
                        <strong>Choose</strong> or Drag and Drop
                    </div>
                </label>)}
                {!(currentImages && currentImages.length !== 0) && (<label
                    htmlFor={uploaderId}
                    className="flex w-full cursor-pointer flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed py-10 text-center md:w-56"
                >
                    <Input id={uploaderId}
                        {...getInputProps()}
                    />
                    <Icons.plusCircle
                        className={iconVariants({
                            size: "lg",
                            color: "gray",
                        })}
                    />
                    <div className="text-em-body-sm text-text-white lg:text-em-body-xs">
                        <strong>Choose</strong> or Drag and Drop
                    </div>
                </label>)}
            </div>

        </div>
    )

}

export interface IImagePreviewProps {
    file: TGetAttachmentResponse
    onDeleteImage: (attachment_id: number) => Promise<void>
    imageDeletionPending: boolean;
    onUpdateImage: (image_id: number, image_attribute: TImageAttribute) => Promise<void>
    imageUpdatePending: boolean;
}



function AssetsPreview({
    file,
    onDeleteImage,
    imageDeletionPending,
    onUpdateImage,
    imageUpdatePending,
}: IImagePreviewProps) {
    const [isRemoveDialogOpen, setIsRemoveDialogOpen] = useState(false);
    const [isMenuDialogOpen, setIsMenuDialogOpen] = useState(false);
    const scopeT = useScopedI18n("dashboard");
    const [imageAttributes, setImageAttributes] = useState<TImageAttribute | undefined>(file.attribute)
    return <div
        // key={}
        className="w-full md:w-56" >
        <div className="relative aspect-video h-full w-full overflow-hidden rounded-lg">
            {file.type.includes("audio") ? (<>

                <audio controls>
                    <source src={file.url} />
                </audio>

            </>) : file.type.includes("video") ? (<>
                <video controls>
                    <source src={file.url} type={file.type} />
                </video>

            </>) : file.type.includes("image") ? (<>
                <Image
                    className="rounded-lg object-cover"
                    // blurDataURL=""
                    // placeholder=""
                    src={file.url}
                    alt={file?.attribute?.alt ?? ""}
                    fill
                />
                <div className="absolute end-2 top-2 flex items-center justify-end gap-1 z-[60]">
                    <Popover
                        open={isRemoveDialogOpen}
                        onOpenChange={setIsRemoveDialogOpen}
                    >
                        <PopoverTrigger asChild>
                            <button
                                type="button"
                                title="remove image"
                                className="cursor-pointer rounded-full bg-red-700/100 p-1 text-white"
                            >
                                <Icons.x
                                    className={iconVariants({
                                        size: "sm",
                                    })}
                                />
                            </button>
                        </PopoverTrigger>
                        <PopoverContent className="me-4 flex flex-col gap-4 p-3 bg-white">
                            <div className="font-semibold">
                                {scopeT("messages.are_you_sure_?")}
                            </div>
                            <div className="flex justify-end gap-2">
                                <Button
                                    variant="secondary"
                                    size="sm"
                                    onClick={() => setIsRemoveDialogOpen(false)}
                                >
                                    {scopeT("general.popover.cancel")}
                                </Button>
                                <Button
                                    variant="destructive"
                                    size="sm"
                                    className="bg-red-500"
                                    onClick={async () => {
                                        await onDeleteImage(file.id)
                                        setIsRemoveDialogOpen(false);
                                    }}
                                    loading={imageDeletionPending}
                                >
                                    {scopeT("general.popover.delete")}
                                </Button>
                            </div>
                        </PopoverContent>
                    </Popover>
                    <Popover
                        open={isMenuDialogOpen}
                        onOpenChange={setIsMenuDialogOpen}
                    >
                        <PopoverTrigger className="cursor-pointer rounded-full bg-neutral-700/70 p-1 text-gray-shade-0">
                            <Icons.more
                                className={iconVariants({
                                    size: "sm",
                                })}
                            />
                        </PopoverTrigger>
                        <PopoverContent className="me-4 flex flex-col gap-4 p-3 z-[60] bg-white">
                            <div className="flex items-center justify-between">
                                <div className="font-semibold">
                                    Edit Attributes
                                </div>
                                <Icons.x
                                    className={iconVariants({
                                        size: "md",
                                        className:
                                            "cursor-pointer rounded-full p-1 transition-colors hover:bg-neutral-200",
                                    })}
                                    onClick={() => setIsMenuDialogOpen(false)}
                                />
                            </div>
                            <div className="flex flex-col gap-2">
                                <div className="flex flex-col gap-2">
                                    <Label title={scopeT("messages.alt_attribute_image_edit_description")}>Alt</Label>
                                    <Input
                                        placeholder="Enter Alt"
                                        value={imageAttributes?.alt}
                                        onChange={(e) =>
                                            setImageAttributes((prev) => ({
                                                ...prev,
                                                alt: e.target.value,
                                            }))
                                        }
                                    />
                                </div>
                                <div className="flex items-center justify-between rounded-lg border p-2 shadow-sm">
                                    <Label title={scopeT("messages.no_index_attribute_image_edit_description")}>NoIndex</Label>
                                    <Switch
                                        checked={imageAttributes?.noIndex}
                                        onCheckedChange={(value) => {
                                            setImageAttributes((prev) => ({
                                                ...prev,
                                                noIndex: value,
                                            }))
                                        }
                                        }


                                    />
                                </div>
                            </div>
                            <Button
                                variant={"default"}
                                size="sm"
                                onClick={async () => {
                                    await onUpdateImage(
                                        file.id,
                                        imageAttributes ?? {}
                                    )
                                    setIsMenuDialogOpen(false)
                                }
                                }
                                loading={imageUpdatePending}
                            >
                                Save
                            </Button>
                        </PopoverContent>
                    </Popover>
                </div>
            </>) : (<>the file with type {file.type} not supported</>)}


        </div>
    </div >
}

// export interface IAudioPreviewProps {
//     audio
// }

// function AudioPreviewer({

// }: IAudioPreviewProps) {

// }