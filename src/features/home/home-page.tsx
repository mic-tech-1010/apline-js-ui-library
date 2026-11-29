import { Html } from "@elysia/html";
import { Layout } from "../../layout/layout";
import {
    Carousel,
    CarouselContent,
    CarouselPrevious,
    CarouselNext,
    CarouselIndicator,
    CarouselPlayPause,
} from "../../components/ui/carousel";
import { ProductCarouselSkeleton } from "./product-carousel-skeleton";
import {
    Button,
    ButtonSpinner,
} from "../../components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "../../components/ui/dropdown-menu";

export function HomePage() {
    return (
        <Layout
            title="Home Page"
            description="This is the home page of our application."
        >
            <Carousel
                autoplay
                interval={4000}
                pauseOnHover
                class="mx-auto max-w-3xl"
            >
                <div class="relative min-h-[420px]">

                    {/* Carousel content */}
                    <CarouselContent
                        class="min-h-[420px] overflow-hidden rounded-xl"
                        attrs={{
                            "hx-get": "/partials/product-carousel",
                            "hx-trigger": "load",
                            "hx-target": "this",
                            "hx-swap": "innerHTML",
                            "hx-indicator": "#product-carousel-loading",
                        }}
                    />

                    {/* Loading indicator */}
                    <div
                        id="product-carousel-loading"
                        class="htmx-indicator pointer-events-none absolute inset-0 z-10"
                        role="status"
                        aria-live="polite"
                    >
                        <ProductCarouselSkeleton />

                        <span class="sr-only">
                            Loading products...
                        </span>
                    </div>
                </div>


                <div class="mt-5 flex items-center justify-between">
                    <CarouselPrevious />

                    <div class="flex items-center gap-2">
                        {/* Indicators can also be returned by the backend */}
                    </div>

                    <CarouselNext />
                    <CarouselPlayPause />
                </div>
            </Carousel>

            <Button loading>
                <ButtonSpinner />
                Saving...
            </Button>

            <DropdownMenu>
                <DropdownMenuTrigger
                    class="rounded-full border-0 bg-primary text-on-primary"
                >
                    My Account
                </DropdownMenuTrigger>

                <DropdownMenuContent
                    align="end"
                    side="bottom"
                    sideOffset={12}
                    class="min-w-56 rounded-xl shadow-xl"
                >
                    <DropdownMenuLabel>
                        My Account
                    </DropdownMenuLabel>

                    <DropdownMenuSeparator />

                    <DropdownMenuItem href="/profile">
                        Profile
                    </DropdownMenuItem>

                    <DropdownMenuItem href="/settings">
                        Settings
                    </DropdownMenuItem>
                    

                </DropdownMenuContent>

            </DropdownMenu>

        </Layout>
    );
}