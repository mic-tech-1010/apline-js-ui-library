import { Html } from "@elysia/html";
import { Footer } from "./footer";
import { NavBar } from "./nav-bar";

type LayoutProps = {
    title: string;
    description: string;
    children: any;
};

export function Layout({
    title,
    description,
    children
}: LayoutProps) {
    return (
        <html lang="en">

            <head>
                <meta charset="UTF-8" />
                <meta name="viewport" content="width=device-width, initial-scale=1.0" />
                <title>{title}</title>
                <meta name="description" content={description} />
                <link rel="stylesheet" href="/public/css/styles.css" />
                <script defer src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
                <script defer src="https://cdn.jsdelivr.net/npm/htmx.org@2.0.11/dist/htmx.min.js" integrity="sha384-2OatzQy1H+Zd/IIrjr1TcuDGqLXeHhbooAyJY1KdQMKnr4LZ22k31GBLdYKHmVjg" crossorigin="anonymous"></script>
                <script defer src="https://cdn.jsdelivr.net/npm/@alpinejs/focus@3.x.x/dist/cdn.min.js"></script>
                <script defer src="https://cdn.jsdelivr.net/npm/alpinejs@3.17.5/dist/cdn.min.js"></script>
            </head>

            <body>

                <NavBar />

                <main>
                    {children}
                </main>

                <Footer />

            </body>

        </html>
    )
}
