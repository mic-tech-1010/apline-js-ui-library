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
import { PageContent } from "./page-content";
import { TopBar } from "./top-bar";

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
                    <TopBar />

                    {/* PAGE CONTENT */}
                   <PageContent />
                </div>

            </SidebarProvider>
        </Layout>
    );
}