import { Html } from "@elysia/html";
import { Layout } from "../../layout/layout";

import { Button } from "../../components/ui/button";

import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "../../components/ui/dropdown-menu";

import {
    SidebarProvider,
    Sidebar,
    SidebarTrigger,
    SidebarOverlay,
    SidebarHeader,
    SidebarContent,
    SidebarFooter,
    SidebarSeparator,
    SidebarGroup,
    SidebarGroupLabel,
    SidebarGroupContent,
    SidebarMenu,
    SidebarMenuItem,
    SidebarMenuButton,
    SidebarRail,
} from "../../components/ui/sidebar";

export function HomePage() {
    return (
        <Layout
            title="Documentation | UI Library"
            description="Documentation, guides, and component references for our UI library."
        >
            <SidebarProvider class="relative w-full min-w-0 overflow-x-clip">

                {/* SIDEBAR */}
                <Sidebar>

                    <SidebarHeader>
                        <a
                            href="/"
                            class="flex items-center gap-3 px-2 py-2"
                        >
                            <div class="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground font-bold">
                                U
                            </div>

                            <div
                                attrs={{
                                    "x-show": "!collapsed || isMobile",
                                }}
                                class="min-w-0"
                            >
                                <p class="font-semibold text-sidebar-foreground">
                                    UI Library
                                </p>
                                <p class="text-xs text-muted-foreground">
                                    Documentation
                                </p>
                            </div>
                        </a>
                    </SidebarHeader>

                    <SidebarSeparator />

                    <SidebarContent>

                        {/* GETTING STARTED */}
                        <SidebarGroup>
                            <SidebarGroupLabel>
                                Getting Started
                            </SidebarGroupLabel>

                            <SidebarGroupContent>
                                <SidebarMenu>

                                    <SidebarMenuItem>
                                        <SidebarMenuButton
                                            href="/docs"
                                            isActive
                                            tooltip="Introduction"
                                        >
                                            <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                viewBox="0 0 24 24"
                                                fill="none"
                                                stroke="currentColor"
                                                stroke-width="1.8"
                                                class="size-4 shrink-0"
                                            >
                                                <path
                                                    stroke-linecap="round"
                                                    stroke-linejoin="round"
                                                    d="M12 6.75v10.5m-5.25-5.25h10.5M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                                                />
                                            </svg>

                                            <span
                                                attrs={{
                                                    "x-show": "!collapsed || isMobile",
                                                }}
                                            >
                                                Introduction
                                            </span>
                                        </SidebarMenuButton>
                                    </SidebarMenuItem>

                                    <SidebarMenuItem>
                                        <SidebarMenuButton
                                            href="/docs/installation"
                                            tooltip="Installation"
                                        >
                                            <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                viewBox="0 0 24 24"
                                                fill="none"
                                                stroke="currentColor"
                                                stroke-width="1.8"
                                                class="size-4 shrink-0"
                                            >
                                                <path
                                                    stroke-linecap="round"
                                                    stroke-linejoin="round"
                                                    d="M12 3v12m0 0 4-4m-4 4-4-4M5 17v3h14v-3"
                                                />
                                            </svg>

                                            <span
                                                attrs={{
                                                    "x-show": "!collapsed || isMobile",
                                                }}
                                            >
                                                Installation
                                            </span>
                                        </SidebarMenuButton>
                                    </SidebarMenuItem>

                                    <SidebarMenuItem>
                                        <SidebarMenuButton
                                            href="/docs/quick-start"
                                            tooltip="Quick start"
                                        >
                                            <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                viewBox="0 0 24 24"
                                                fill="none"
                                                stroke="currentColor"
                                                stroke-width="1.8"
                                                class="size-4 shrink-0"
                                            >
                                                <path
                                                    stroke-linecap="round"
                                                    stroke-linejoin="round"
                                                    d="m8 9-3 3 3 3m8-6 3 3-3 3m-3-9-2 12"
                                                />
                                            </svg>

                                            <span
                                                attrs={{
                                                    "x-show": "!collapsed || isMobile",
                                                }}
                                            >
                                                Quick Start
                                            </span>
                                        </SidebarMenuButton>
                                    </SidebarMenuItem>

                                </SidebarMenu>
                            </SidebarGroupContent>
                        </SidebarGroup>

                        <SidebarSeparator />

                        {/* COMPONENTS */}
                        <SidebarGroup>
                            <SidebarGroupLabel>
                                Components
                            </SidebarGroupLabel>

                            <SidebarGroupContent>
                                <SidebarMenu>

                                    <SidebarMenuItem>
                                        <SidebarMenuButton
                                            href="/docs/components/button"
                                            tooltip="Button"
                                        >
                                            <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                viewBox="0 0 24 24"
                                                fill="none"
                                                stroke="currentColor"
                                                stroke-width="1.8"
                                                class="size-4 shrink-0"
                                            >
                                                <rect
                                                    x="3"
                                                    y="7"
                                                    width="18"
                                                    height="10"
                                                    rx="3"
                                                />
                                            </svg>

                                            <span
                                                attrs={{
                                                    "x-show": "!collapsed || isMobile",
                                                }}
                                            >
                                                Button
                                            </span>
                                        </SidebarMenuButton>
                                    </SidebarMenuItem>

                                    <SidebarMenuItem>
                                        <SidebarMenuButton
                                            href="/docs/components/dropdown-menu"
                                            tooltip="Dropdown Menu"
                                        >
                                            <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                viewBox="0 0 24 24"
                                                fill="none"
                                                stroke="currentColor"
                                                stroke-width="1.8"
                                                class="size-4 shrink-0"
                                            >
                                                <path
                                                    stroke-linecap="round"
                                                    stroke-linejoin="round"
                                                    d="M4 6h16M4 12h16M4 18h10"
                                                />
                                            </svg>

                                            <span
                                                attrs={{
                                                    "x-show": "!collapsed || isMobile",
                                                }}
                                            >
                                                Dropdown Menu
                                            </span>
                                        </SidebarMenuButton>
                                    </SidebarMenuItem>

                                    <SidebarMenuItem>
                                        <SidebarMenuButton
                                            href="/docs/components/navbar"
                                            tooltip="Navbar"
                                        >
                                            <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                viewBox="0 0 24 24"
                                                fill="none"
                                                stroke="currentColor"
                                                stroke-width="1.8"
                                                class="size-4 shrink-0"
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

                                            <span
                                                attrs={{
                                                    "x-show": "!collapsed || isMobile",
                                                }}
                                            >
                                                Navbar
                                            </span>
                                        </SidebarMenuButton>
                                    </SidebarMenuItem>

                                    <SidebarMenuItem>
                                        <SidebarMenuButton
                                            href="/docs/components/sidebar"
                                            tooltip="Sidebar"
                                        >
                                            <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                viewBox="0 0 24 24"
                                                fill="none"
                                                stroke="currentColor"
                                                stroke-width="1.8"
                                                class="size-4 shrink-0"
                                            >
                                                <rect
                                                    x="3"
                                                    y="4"
                                                    width="18"
                                                    height="16"
                                                    rx="2"
                                                />
                                                <path d="M9 4v16" />
                                            </svg>

                                            <span
                                                attrs={{
                                                    "x-show": "!collapsed || isMobile",
                                                }}
                                            >
                                                Sidebar
                                            </span>
                                        </SidebarMenuButton>
                                    </SidebarMenuItem>

                                    <SidebarMenuItem>
                                        <SidebarMenuButton
                                            href="/docs/components/carousel"
                                            tooltip="Carousel"
                                        >
                                            <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                viewBox="0 0 24 24"
                                                fill="none"
                                                stroke="currentColor"
                                                stroke-width="1.8"
                                                class="size-4 shrink-0"
                                            >
                                                <rect
                                                    x="3"
                                                    y="5"
                                                    width="18"
                                                    height="14"
                                                    rx="2"
                                                />
                                                <path d="m8 12 3-3 5 6" />
                                            </svg>

                                            <span
                                                attrs={{
                                                    "x-show": "!collapsed || isMobile",
                                                }}
                                            >
                                                Carousel
                                            </span>
                                        </SidebarMenuButton>
                                    </SidebarMenuItem>

                                    <SidebarMenuItem>
                                        <SidebarMenuButton
                                            href="/docs/components/skeleton"
                                            tooltip="Skeleton"
                                        >
                                            <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                viewBox="0 0 24 24"
                                                fill="none"
                                                stroke="currentColor"
                                                stroke-width="1.8"
                                                class="size-4 shrink-0"
                                            >
                                                <rect
                                                    x="3"
                                                    y="4"
                                                    width="18"
                                                    height="16"
                                                    rx="2"
                                                />
                                                <path d="M7 9h10M7 13h6" />
                                            </svg>

                                            <span
                                                attrs={{
                                                    "x-show": "!collapsed || isMobile",
                                                }}
                                            >
                                                Skeleton
                                            </span>
                                        </SidebarMenuButton>
                                    </SidebarMenuItem>

                                </SidebarMenu>
                            </SidebarGroupContent>
                        </SidebarGroup>

                        <SidebarSeparator />

                        {/* OTHER */}
                        <SidebarGroup>
                            <SidebarGroupLabel>
                                Resources
                            </SidebarGroupLabel>

                            <SidebarGroupContent>
                                <SidebarMenu>

                                    <SidebarMenuItem>
                                        <SidebarMenuButton
                                            href="/docs/theming"
                                            tooltip="Theming"
                                        >
                                            <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                viewBox="0 0 24 24"
                                                fill="none"
                                                stroke="currentColor"
                                                stroke-width="1.8"
                                                class="size-4 shrink-0"
                                            >
                                                <circle cx="12" cy="12" r="9" />
                                                <path d="M12 3v18M3 12h18" />
                                            </svg>

                                            <span
                                                attrs={{
                                                    "x-show": "!collapsed || isMobile",
                                                }}
                                            >
                                                Theming
                                            </span>
                                        </SidebarMenuButton>
                                    </SidebarMenuItem>

                                </SidebarMenu>
                            </SidebarGroupContent>
                        </SidebarGroup>

                    </SidebarContent>

                    <SidebarSeparator />

                    <SidebarFooter>
                        <a
                            href="https://github.com"
                            target="_blank"
                            rel="noreferrer"
                            class="flex items-center gap-2 rounded-md px-2 py-2 text-sm text-muted-foreground transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 24 24"
                                fill="currentColor"
                                class="size-4 shrink-0"
                            >
                                <path
                                    fill-rule="evenodd"
                                    d="M12 2a10 10 0 0 0-3.162 19.487c.5.092.682-.217.682-.482 0-.237-.009-.866-.013-1.7-2.782.604-3.369-1.342-3.369-1.342-.455-1.157-1.11-1.465-1.11-1.465-.908-.621.069-.609.069-.609 1.004.071 1.532 1.031 1.532 1.031.892 1.529 2.341 1.087 2.91.831.091-.647.35-1.087.636-1.337-2.22-.253-4.555-1.11-4.555-4.944 0-1.092.39-1.984 1.03-2.683-.103-.253-.447-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0 1 12 6.82a9.56 9.56 0 0 1 2.505.336c1.909-1.294 2.748-1.025 2.748-1.025.547 1.377.203 2.394.1 2.647.64.699 1.028 1.591 1.028 2.683 0 3.844-2.339 4.688-4.566 4.936.359.309.679.919.679 1.852 0 1.337-.012 2.415-.012 2.743 0 .267.18.578.688.48A10.002 10.002 0 0 0 12 2Z"
                                    clip-rule="evenodd"
                                />
                            </svg>

                            <span attrs={{ "x-show": "!collapsed || isMobile" }}>
                                GitHub
                            </span>
                        </a>
                    </SidebarFooter>

                    <SidebarRail />

                </Sidebar>

                <SidebarOverlay />

                {/* DOCUMENTATION CONTENT */}
                <div class="relative flex min-h-svh w-full min-w-0 flex-1 flex-col bg-background">

                    {/* TOP BAR */}
                    <header class="sticky top-0 z-20 flex h-14 items-center justify-between gap-4 border-b border-border bg-background/95 px-4 backdrop-blur sm:px-6">

                        <div class="flex min-w-0 items-center gap-3">
                            <SidebarTrigger class="text-foreground hover:bg-accent hover:text-accent-foreground">
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    stroke-width="2"
                                    class="size-5"
                                    aria-hidden="true"
                                >
                                    <path
                                        stroke-linecap="round"
                                        stroke-linejoin="round"
                                        d="M4 6h16M4 12h16M4 18h16"
                                    />
                                </svg>
                            </SidebarTrigger>

                            <div class="hidden h-5 w-px bg-border sm:block" />

                            <nav
                                aria-label="Breadcrumb"
                                class="hidden items-center gap-2 text-sm sm:flex"
                            >
                                <span class="text-muted-foreground">
                                    Documentation
                                </span>

                                <span class="text-muted-foreground">/</span>

                                <span class="font-medium text-foreground">
                                    Introduction
                                </span>
                            </nav>
                        </div>

                        <div class="flex items-center gap-2">

                            {/* SEARCH PLACEHOLDER */}
                            <button
                                type="button"
                                class="hidden h-9 items-center gap-3 rounded-md border border-input bg-background px-3 text-sm text-muted-foreground transition-colors hover:bg-accent sm:flex"
                            >
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    stroke-width="1.8"
                                    class="size-4"
                                >
                                    <circle cx="11" cy="11" r="7" />
                                    <path
                                        stroke-linecap="round"
                                        d="m16 16 4 4"
                                    />
                                </svg>

                                Search documentation

                                <kbd class="ml-4 rounded border border-border px-1.5 py-0.5 text-xs">
                                    /
                                </kbd>
                            </button>

                            {/* THEME TOGGLE PLACEHOLDER */}
                            <button
                                type="button"
                                aria-label="Toggle theme"
                                title="Toggle theme"
                                class="inline-flex size-9 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
                                attrs={{
                                    "x-data": `{
                                        dark: document.documentElement.classList.contains('dark'),
                                        toggle() {
                                            this.dark = !this.dark;
                                            document.documentElement.classList.toggle('dark', this.dark);
                                            localStorage.setItem('theme', this.dark ? 'dark' : 'light');
                                        }
                                    }`,
                                    "x-on:click": "toggle()",
                                }}
                            >
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    stroke-width="1.8"
                                    class="size-4"
                                    attrs={{ "x-show": "dark" }}
                                    x-cloak
                                >
                                    <circle cx="12" cy="12" r="4" />
                                    <path
                                        stroke-linecap="round"
                                        d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"
                                    />
                                </svg>

                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    stroke-width="1.8"
                                    class="size-4"
                                    attrs={{ "x-show": "!dark" }}
                                    x-cloak
                                >
                                    <path
                                        stroke-linecap="round"
                                        stroke-linejoin="round"
                                        d="M20.5 15.5A8.5 8.5 0 0 1 8.5 3.5a8.5 8.5 0 1 0 12 12Z"
                                    />
                                </svg>
                            </button>

                            {/* MORE MENU */}
                            <DropdownMenu>
                                <DropdownMenuTrigger>
                                    <button
                                        type="button"
                                        aria-label="Open menu"
                                        class="inline-flex size-9 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
                                    >
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            viewBox="0 0 24 24"
                                            fill="currentColor"
                                            class="size-5"
                                        >
                                            <circle cx="5" cy="12" r="1.5" />
                                            <circle cx="12" cy="12" r="1.5" />
                                            <circle cx="19" cy="12" r="1.5" />
                                        </svg>
                                    </button>
                                </DropdownMenuTrigger>

                                <DropdownMenuContent align="end">
                                    <DropdownMenuLabel>
                                        Resources
                                    </DropdownMenuLabel>

                                    <DropdownMenuItem href="/docs">
                                        Documentation
                                    </DropdownMenuItem>

                                    <DropdownMenuItem href="https://github.com">
                                        GitHub
                                    </DropdownMenuItem>

                                    <DropdownMenuSeparator />

                                    <DropdownMenuItem href="/docs/installation">
                                        Installation
                                    </DropdownMenuItem>
                                </DropdownMenuContent>
                            </DropdownMenu>

                        </div>
                    </header>

                    {/* PAGE CONTENT */}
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
                </div>

            </SidebarProvider>
        </Layout>
    );
}