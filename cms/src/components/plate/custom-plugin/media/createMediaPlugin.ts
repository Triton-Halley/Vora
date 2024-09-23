
import { createPluginFactory } from "@udecode/plate-common";
export const ELEMENT_MEDIA = "media";

export const createMediaPlugin = createPluginFactory({
    key: ELEMENT_MEDIA,
    isElement: true,
    isVoid: true,
});
