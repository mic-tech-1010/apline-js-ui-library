import { Html } from "@elysia/html";
import { Button } from "../../components/ui/button";

export function PageContent() {
    return (
        <div class="mx-auto w-full max-w-5xl flex-1 px-6 py-12 sm:px-10 lg:px-12">

            {/* INTRO */}
            <section class="max-w-3xl">

                <div class="mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-muted/50 px-3 py-1 text-xs font-medium text-muted-foreground">
                    <span class="size-1.5 rounded-full bg-primary" />
                    UI Library Documentation
                </div>

                <h1 class="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
                    Build interfaces your way.
                </h1>

                <p class="mt-5 text-lg leading-8 text-muted-foreground">
                    A collection of composable UI components
                    designed for modern server-rendered
                    applications. Build interactive interfaces
                    with HTML, Tailwind CSS, Alpine.js, and HTMX.
                </p>

                <div class="mt-8 flex flex-wrap gap-3">
                    <Button>
                        <a href="/docs/installation">
                            Get Started
                        </a>
                    </Button>

                    <Button variant="secondary">
                        <a href="/docs/components/button">
                            Browse Components
                        </a>
                    </Button>
                </div>

            </section>

            {/* DIVIDER */}
            <div class="my-12 border-t border-border" />

            {/* FEATURES */}
            <section>
                <h2 class="text-2xl font-semibold tracking-tight">
                    Designed for composition
                </h2>

                <p class="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
                    Build your interfaces by combining small,
                    focused components instead of relying on
                    large configuration objects.
                </p>

                <div class="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

                    <article class="rounded-(--radius) border border-border bg-card p-5">
                        <div class="mb-4 flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                stroke-width="1.8"
                                class="size-5"
                            >
                                <path
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                    d="m8 9-3 3 3 3m8-6 3 3-3 3m-3-9-2 12"
                                />
                            </svg>
                        </div>

                        <h3 class="font-semibold">
                            Composable
                        </h3>

                        <p class="mt-2 text-sm leading-6 text-muted-foreground">
                            Compose interfaces from smaller
                            components with clear responsibilities.
                        </p>
                    </article>

                    <article class="rounded-(--radius) border border-border bg-card p-5">
                        <div class="mb-4 flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                stroke-width="1.8"
                                class="size-5"
                            >
                                <rect
                                    x="3"
                                    y="4"
                                    width="18"
                                    height="16"
                                    rx="2"
                                />
                                <path d="M3 9h18" />
                            </svg>
                        </div>

                        <h3 class="font-semibold">
                            HTML-first
                        </h3>

                        <p class="mt-2 text-sm leading-6 text-muted-foreground">
                            Work with server-rendered HTML rather
                            than introducing a separate frontend
                            application.
                        </p>
                    </article>

                    <article class="rounded-(--radius) border border-border bg-card p-5">
                        <div class="mb-4 flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                stroke-width="1.8"
                                class="size-5"
                            >
                                <path
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                    d="M12 3v18m9-9H3"
                                />
                                <circle cx="12" cy="12" r="9" />
                            </svg>
                        </div>

                        <h3 class="font-semibold">
                            Framework-friendly
                        </h3>

                        <p class="mt-2 text-sm leading-6 text-muted-foreground">
                            Start with Bun and Elysia, with a
                            component architecture designed to
                            remain adaptable.
                        </p>
                    </article>

                </div>
            </section>

            {/* QUICK START */}
            <section class="mt-14">
                <h2 class="text-2xl font-semibold tracking-tight">
                    Quick start
                </h2>

                <p class="mt-2 text-sm leading-6 text-muted-foreground">
                    Import the components you need and compose
                    them directly in your pages.
                </p>

                <div class="mt-6 overflow-hidden rounded-(--radius) border border-border bg-card">

                    <div class="flex items-center justify-between border-b border-border px-4 py-3">
                        <span class="text-sm font-medium">
                            example.tsx
                        </span>

                        <span class="text-xs text-muted-foreground">
                            TSX
                        </span>
                    </div>

                    <pre class="overflow-x-auto p-5 text-sm leading-7 text-foreground"><code>{`import { Button } from "@/components/ui/button";
    
    export function Example() {
        return (
            <Button variant="primary">
                Get started
            </Button>
        );
    }`}</code></pre>

                </div>
            </section>

            {/* COMPONENT OVERVIEW */}
            <section class="mt-14">
                <div class="flex items-center justify-between gap-4">
                    <div>
                        <h2 class="text-2xl font-semibold tracking-tight">
                            Components
                        </h2>

                        <p class="mt-2 text-sm text-muted-foreground">
                            Explore the available building blocks.
                        </p>
                    </div>

                    <a
                        href="/docs/components"
                        class="text-sm font-medium text-primary hover:underline"
                    >
                        View all
                    </a>
                </div>

                <div class="mt-6 divide-y divide-border rounded-(--radius) border border-border">

                    <a
                        href="/docs/components/button"
                        class="flex items-center justify-between gap-4 p-4 transition-colors hover:bg-accent/50"
                    >
                        <div>
                            <h3 class="text-sm font-medium">
                                Button
                            </h3>

                            <p class="mt-1 text-sm text-muted-foreground">
                                Interactive buttons with variants,
                                sizes, and loading states.
                            </p>
                        </div>

                        <span class="text-muted-foreground">→</span>
                    </a>

                    <a
                        href="/docs/components/dropdown-menu"
                        class="flex items-center justify-between gap-4 p-4 transition-colors hover:bg-accent/50"
                    >
                        <div>
                            <h3 class="text-sm font-medium">
                                Dropdown Menu
                            </h3>

                            <p class="mt-1 text-sm text-muted-foreground">
                                Contextual menus with keyboard
                                navigation and positioning.
                            </p>
                        </div>

                        <span class="text-muted-foreground">→</span>
                    </a>

                    <a
                        href="/docs/components/sidebar"
                        class="flex items-center justify-between gap-4 p-4 transition-colors hover:bg-accent/50"
                    >
                        <div>
                            <h3 class="text-sm font-medium">
                                Sidebar
                            </h3>

                            <p class="mt-1 text-sm text-muted-foreground">
                                Responsive navigation with
                                collapsible and mobile states.
                            </p>
                        </div>

                        <span class="text-muted-foreground">→</span>
                    </a>

                    <a
                        href="/docs/components/navbar"
                        class="flex items-center justify-between gap-4 p-4 transition-colors hover:bg-accent/50"
                    >
                        <div>
                            <h3 class="text-sm font-medium">
                                Navbar
                            </h3>

                            <p class="mt-1 text-sm text-muted-foreground">
                                Responsive navigation components
                                for application layouts.
                            </p>
                        </div>

                        <span class="text-muted-foreground">→</span>
                    </a>

                    <a
                        href="/docs/components/carousel"
                        class="flex items-center justify-between gap-4 p-4 transition-colors hover:bg-accent/50"
                    >
                        <div>
                            <h3 class="text-sm font-medium">
                                Carousel
                            </h3>

                            <p class="mt-1 text-sm text-muted-foreground">
                                Interactive content sliders with
                                navigation and autoplay.
                            </p>
                        </div>

                        <span class="text-muted-foreground">→</span>
                    </a>

                </div>
            </section>

            {/* FOOTER NAVIGATION */}
            <div class="mt-16 flex items-center justify-between border-t border-border pt-6">
                <div>
                    <p class="text-xs text-muted-foreground">
                        Next
                    </p>

                    <a
                        href="/docs/installation"
                        class="mt-1 text-sm font-medium text-primary hover:underline"
                    >
                        Installation →
                    </a>
                </div>
            </div>

        </div>
    )
}

