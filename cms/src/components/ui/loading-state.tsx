import * as React from "react";

import { cn } from "@/lib/utils";

import { Loading } from "./loading";

const LoadingState = React.forwardRef<
    React.ElementRef<"div">,
    React.ComponentPropsWithoutRef<"div">
>(({ className, ...props }, ref) => (
    <div
        className={cn("flex items-center justify-center p-4", className)}
        ref={ref}
        {...props}
    >
        <Loading size="lg" />
    </div>
));
LoadingState.displayName = "LoadingState";

export { LoadingState };
