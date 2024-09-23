
import { createPluginFactory } from "@udecode/plate-common";
export const ELEMENT_IMAGE = "img";

export const createImagePlugin = createPluginFactory({
    key: ELEMENT_IMAGE,
    isElement: true,
    isVoid: true,
});
