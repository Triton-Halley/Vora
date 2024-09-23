
import { createPluginFactory } from "@udecode/plate-common";
export const ELEMENT_ACTIONLINK = "actionlink";

export const createActionLinkPlugin = createPluginFactory({
    key: ELEMENT_ACTIONLINK,
    isElement: true,
    isVoid: true,
});
