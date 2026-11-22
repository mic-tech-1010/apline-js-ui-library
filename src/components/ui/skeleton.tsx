import { Html } from "@elysia/html";
import { cn, type NativeProps } from "../utils";

export type SkeletonProps = NativeProps<"div">;

export function Skeleton({
    class: className,
    ...props
}: SkeletonProps) {
    return (
        <div
            aria-hidden="true"
            class={cn(
                "animate-pulse rounded-radius",
                "bg-black/30 dark:bg-gray-dark/30",
                className,
            )}
            {...props}
        />
    );
}