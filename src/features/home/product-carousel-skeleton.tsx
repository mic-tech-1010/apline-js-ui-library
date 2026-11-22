import { Html } from "@elysia/html";
import { Skeleton } from "../../components/ui/skeleton";

export function ProductCarouselSkeleton() {
    return (
        <div class="grid h-full w-full grid-cols-1 gap-6 rounded-xl border p-6 sm:grid-cols-2">

            {/* Product image */}
            <Skeleton class="h-64 w-full rounded-lg" />

            {/* Product information */}
            <div class="flex flex-col justify-center gap-4">

                {/* Product name */}
                <Skeleton class="h-7 w-3/4" />

                {/* Description */}
                <div class="space-y-2">
                    <Skeleton class="h-3.5 w-full" />
                    <Skeleton class="h-3.5 w-full" />
                    <Skeleton class="h-3.5 w-2/3" />
                </div>

                {/* Price */}
                <Skeleton class="mt-2 h-6 w-1/3" />

                {/* Button */}
                <Skeleton class="mt-3 h-10 w-32 rounded-lg" />

            </div>
        </div>
    );
}