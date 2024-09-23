"use client";
import { CommentsProvider } from "@udecode/plate-comments";
import { DndProvider } from "react-dnd";
import { Plate, type PlateEditor, type Value } from "@udecode/plate-common";
import { plugins } from "./plate-plugins";
import { HTML5Backend } from "react-dnd-html5-backend";
import { FixedToolbar } from "../plate-ui/fixed-toolbar";
import { FixedToolbarButtons } from "../plate-ui/fixed-toolbar-buttons";
import { Editor } from '@/components/plate-ui/editor';
import { FloatingToolbar } from "../plate-ui/floating-toolbar";
import { FloatingToolbarButtons } from "../plate-ui/floating-toolbar-buttons";
import { CommentsPopover } from "../plate-ui/comments-popover";
import { cn } from "@/lib/utils";
import { MutableRefObject } from "react";
import { MyEditor } from "@/@types/plate-types";

type PlateEditorProps = {
    editorRef: MutableRefObject<MyEditor | null> | null;
    defaultValue?: Value
}

const initialValue = [
    {
        id: '1',
        type: 'p',
        children: [{ text: 'Hello, World!' }],
    },
];

export function PlateEditor({
    editorRef,
    defaultValue
}: PlateEditorProps) {

    return (
        <DndProvider backend={HTML5Backend}>
            <CommentsProvider users={{}} myUserId="1">
                <div className={cn("[&_.slate-start-area-left]:!w-[64px] [&_.slate-start-area-right]:!w-[64px] [&_.slate-start-area-top]:!h-4")}>
                    <Plate editorRef={editorRef} plugins={plugins} initialValue={defaultValue || initialValue}>
                        <FixedToolbar>
                            <FixedToolbarButtons />
                        </FixedToolbar>
                        <Editor />
                        <FloatingToolbar>
                            <FloatingToolbarButtons />
                        </FloatingToolbar>
                        <CommentsPopover />
                    </Plate>
                </div>
            </CommentsProvider>
        </DndProvider>
    );
}