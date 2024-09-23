import React from 'react';

import { cn } from '@udecode/cn';
import { PlateElement, PlateElementProps, setElements, Value } from '@udecode/plate-common';

import { Caption, CaptionTextarea } from './caption';
import { ImageUploader } from '../attachments/image-uploader';
import { TGetAttachmentResponse } from '@/services/api/attachment-api';
import { TImageElement } from '@/@types/plate-types';


const accept_file = {
  "image/*": []
}

export function ImageElement({
  className,
  children,
  ...props
}: PlateElementProps<Value, TImageElement>) {
  const { element, editor } = props;

  const contentImages = element?.images
  function updateBlockData(images: TGetAttachmentResponse[]) {
    setElements(editor, { images });
  }

  return (
    <PlateElement className={cn("py-2.5", className)} {...props}>
      <figure className="group relative m-0" contentEditable={false}>
        <ImageUploader
          uploaderId={`article-content-${element.id as string}`}
          onUploadedImageIds={updateBlockData}
          currentImages={contentImages}
          accept={accept_file}
        />
        <Caption align="center">
          <CaptionTextarea placeholder="Write a caption..." />
        </Caption>
      </figure>
      {children}
    </PlateElement>
  );
}

