import { Html } from "@elysia/html";
import {
    Navbar,
    NavbarBrand,
    NavbarContent,
    NavbarMenu,
    NavbarActions,
    NavbarTrigger,
} from "../components/ui/navigation";

export function NavBar() {
    return (
        <Navbar>
            <NavbarBrand href="/">
                Penguin<span class="text-blue-600">UI</span>
            </NavbarBrand>

            <NavbarContent>
                <NavbarMenu>
                    <li>
                        <a href="/" class="font-medium hover:text-blue-600">
                            Home
                        </a>
                    </li>

                    <li>
                        <a href="/components" class="font-medium hover:text-blue-600">
                            Components
                        </a>
                    </li>

                    <li>
                        <a href="/docs" class="font-medium hover:text-blue-600">
                            Documentation
                        </a>
                    </li>
                </NavbarMenu>

                <NavbarActions>
                    {/* Custom search form, buttons, avatar, etc. */}
                    <a href="/login">Login</a>
                </NavbarActions>

                <NavbarTrigger />
            </NavbarContent>
        </Navbar>

    );
}

