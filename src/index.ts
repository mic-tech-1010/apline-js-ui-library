import { Elysia, t } from "elysia";
import { html, Html } from '@elysia/html'
import { pages } from "./routes/web";
import { staticPlugin } from "@elysia/static";
import { productRoutes } from "./routes/partials/products";

const app = new Elysia()
        .use(html())
        .use(staticPlugin({
                assets: "./public",
        }))
        .use(productRoutes)
        .use(pages)
        .listen({
                port: 3000,
        });

console.log(
        `🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`
);