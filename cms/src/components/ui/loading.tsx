import * as React from "react";

import { cn } from "@/lib/utils";
import { Icons, iconVariants, type IconVariants } from "@/components/icons";

export type LoadingProps = React.HTMLAttributes<SVGSVGElement> & {
    size?: IconVariants["size"];
};

const Loading = React.forwardRef<SVGSVGElement, LoadingProps>(
    ({ className, size = "sm", ...props }, ref) => (
        <Icons.loading
            className={cn(iconVariants({ size }), "animate-spin", className)}
            ref={ref}
            {...props}
        />
    ),
);
Loading.displayName = "Loading";

export { Loading };
