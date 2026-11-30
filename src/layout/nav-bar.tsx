import { Html } from "@elysia/html";
import {
    Navbar,
    NavbarBrand,
    NavbarContent,
    NavbarMenu,
    NavbarActions,
    NavbarTrigger,
} from "../components/ui/navigation";
import { ThemeToggle } from "../components/theme-toggle";

export function NavBar() {
    return (
        <Navbar class="border-b border-border bg-background">
            <NavbarBrand href="/">
                Penguin<span class="text-primary">UI</span>
            </NavbarBrand>

            <NavbarContent>
                <NavbarMenu>
                    <li>
                        <a
                            href="/"
                            class="font-medium text-muted-foreground transition-colors hover:text-foreground"
                        >
                            Home
                        </a>
                    </li>

                    <li>
                        <a
                            href="/components"
                            class="font-medium text-muted-foreground transition-colors hover:text-foreground"
                        >
                            Components
                        </a>
                    </li>

                    <li>
                        <a
                            href="/docs"
                            class="font-medium text-muted-foreground transition-colors hover:text-foreground"
                        >
                            Documentation
                        </a>
                    </li>
                </NavbarMenu>

                <NavbarActions>
                    
                    <ThemeToggle class="mr-2" />

                    <a
                        href="/login"
                        class="text-sm font-medium text-foreground transition-colors hover:text-primary"
                    >
                        Login
                    </a>
                </NavbarActions>

                <NavbarTrigger />
            </NavbarContent>
        </Navbar>
    );
}