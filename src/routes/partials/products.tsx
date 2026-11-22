import { Html } from "@elysia/html";
import { Elysia } from "elysia";
import { CarouselItem } from "../../components/ui/carousel";

const products = [
    {
        name: "Minimal Desk Lamp",
        description: "A modern lamp designed for your workspace.",
        image: "/images/lamp.jpg",
        price: "$49.00",
    },
    {
        name: "Wireless Headphones",
        description: "Premium sound with a comfortable fit.",
        image: "/images/headphones.jpg",
        price: "$89.00",
    },
    {
        name: "Mechanical Keyboard",
        description: "A satisfying typing experience.",
        image: "/images/keyboard.jpg",
        price: "$120.00",
    },
];

const delay = (ms: number) =>
    new Promise((resolve) => setTimeout(resolve, ms));

export const productRoutes = new Elysia()
    .get("/partials/product-carousel", async () => {
        // Simulate a slow database/API request
        await delay(10000);

        return (
            <>
                {products.map((product, index) => (
                    <CarouselItem index={index} class="p-6">
                        <div class="grid h-full grid-cols-1 gap-6 rounded-xl border p-6 sm:grid-cols-2">
                            <img
                                src={product.image}
                                alt={product.name}
                                class="h-64 w-full rounded-lg object-cover"
                            />

                            <div class="flex flex-col justify-center">
                                <h3 class="text-2xl font-semibold">
                                    {product.name}
                                </h3>

                                <p class="mt-3 text-muted-foreground">
                                    {product.description}
                                </p>

                                <p class="mt-5 text-xl font-bold">
                                    {product.price}
                                </p>

                                <button class="mt-5 rounded-lg bg-primary px-4 py-2 text-primary-foreground">
                                    View product
                                </button>
                            </div>
                        </div>
                    </CarouselItem>
                ))}
            </>
        );
    });