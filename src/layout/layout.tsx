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
                <script>
                    {`
            (() => {
                const storedTheme = localStorage.getItem("theme");

                const prefersDark = window.matchMedia(
                    "(prefers-color-scheme: dark)"
                ).matches;

                const theme = storedTheme || (prefersDark ? "dark" : "light");

                document.documentElement.classList.toggle(
                    "dark",
                    theme === "dark"
                );
            })();
        `}
                </script>
                <link rel="stylesheet" href="/public/css/styles.css" />
                <script defer src="/public/js/index.js"></script>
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
