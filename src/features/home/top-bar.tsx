import { Html } from "@elysia/html";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "../../components/ui/dropdown-menu";
import {
    SidebarTrigger,
} from "../../components/ui/sidebar";

export function TopBar() {
    return (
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

                {/* MORE MENU */}
                <DropdownMenu>
                    <DropdownMenuTrigger
                        class="inline-flex size-9 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
                        aria-label="Open menu"
                        title="Open menu"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 24 24"
                            fill="currentColor"
                            class="size-5"
                            aria-hidden="true"
                        >
                            <circle cx="5" cy="12" r="1.5" />
                            <circle cx="12" cy="12" r="1.5" />
                            <circle cx="19" cy="12" r="1.5" />
                        </svg>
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
    )
}
