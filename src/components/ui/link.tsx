import { Html } from "@elysia/html";
import { cn, mergeAttrs, type NativeProps } from "../utils";

/* ----------------------------------------
   NAVIGATION TYPES
---------------------------------------- */

export type NavigationSwap =
    | "innerHTML"
    | "outerHTML"
    | "beforebegin"
    | "afterbegin"
    | "beforeend"
    | "afterend"
    | "delete"
    | "none";

export type NavigationOptions = {
    target?: string;
    select?: string;
    swap?: NavigationSwap;
    transition?: boolean;
    history?: "push" | "replace" | "none";
};

/* ----------------------------------------
   LINK
---------------------------------------- */

export type LinkProps = NativeProps<"a"> & {
    href: string;
    navigate?: NavigationOptions | false;
};

function getNavigationAttrs(
    options: NavigationOptions | false
): Record<string, string> {
    if (options === false) {
        return {};
    }

    const attrs: Record<string, string> = {
        "hx-boost": "true",
    };

    if (options.target) {
        attrs["hx-target"] = options.target;
    }

    if (options.select) {
        attrs["hx-select"] = options.select;
    }

    if (options.swap) {
        attrs["hx-swap"] = options.swap;
    }

    if (options.transition) {
        const swap = options.swap ?? "innerHTML";

        attrs["hx-swap"] = `${swap} transition:true`;
    }

    if (options.history === "replace") {
        attrs["hx-replace-url"] = "true";
    }

    if (options.history === "none") {
        attrs["hx-push-url"] = "false";
    }

    return attrs;
}

export function Link({
    href,
    children,
    class: className,
    attrs,
    navigate = {},
    ...props
}: LinkProps) {
    return (
        <a
            href={href}
            class={cn(className)}
            attrs={mergeAttrs(
                attrs,
                getNavigationAttrs(navigate)
            )}
            {...props}
        >
            {children}
        </a>
    );
}