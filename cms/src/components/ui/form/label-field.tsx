"use client"
import { cn } from "@/lib/utils";

import { FormLabel } from "../form";
import { Icons, iconVariants } from "../../icons";
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from "../tooltip";

type TooltipLabelProps = {
    children?: React.ReactNode;
    disabled?: boolean;
    tooltip?: string;
    label: string;
};

export function TooltipLabel({
    label,
    tooltip,
    children,
    disabled,
}: TooltipLabelProps) {
    return (
        <FormLabel
            className={cn("flex items-center gap-2", {
                "cursor-not-allowed opacity-50": disabled,
            })}
        >
            {label}
            {tooltip && (
                <TooltipProvider>
                    <Tooltip>
                        <TooltipTrigger>
                            <Icons.help
                                className={iconVariants({
                                    size: "sm",
                                })}
                            />
                        </TooltipTrigger>
                        <TooltipContent>
                            <p>{tooltip}</p>
                        </TooltipContent>
                    </Tooltip>
                </TooltipProvider>
            )}
            {children}
        </FormLabel>
    );
}
