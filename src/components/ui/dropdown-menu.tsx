import { Html } from "@elysia/html";
import { cn, type NativeProps } from "../utils";

/* ----------------------------------------
   TYPES
---------------------------------------- */

export type DropdownMenuTriggerMode = "click" | "hover";

export type DropdownMenuAlign = "start" | "center" | "end";

export type DropdownMenuSide = "top" | "bottom";

/* ----------------------------------------
   ATTRIBUTE UTILITIES

   KitaJS attrs supports both strings
   and objects. Preserve either format.
---------------------------------------- */

function escapeAttr(value: string) {
    return value
        .replace(/&/g, "&amp;")
        .replace(/"/g, "&quot;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");
}

function mergeAttrs(
    attrs: any,
    extra: Record<string, unknown>,
): any {
    if (typeof attrs === "string") {
        const additionalAttrs = Object.entries(extra)
            .filter(([, value]) => value !== undefined && value !== null)
            .map(([key, value]) => {
                if (value === true) return key;
                if (value === false) return "";

                return `${key}="${escapeAttr(String(value))}"`;
            })
            .filter(Boolean)
            .join(" ");

        return [attrs, additionalAttrs].filter(Boolean).join(" ");
    }

    return {
        ...(typeof attrs === "object" && attrs !== null ? attrs : {}),
        ...extra,
    };
}

/* ----------------------------------------
   ROOT
---------------------------------------- */

export type DropdownMenuProps = NativeProps<"div"> & {
    trigger?: DropdownMenuTriggerMode;
    closeOnEscape?: boolean;
    closeOnOutsideClick?: boolean;
};

export function DropdownMenu({
    children,
    class: className,
    attrs,
    trigger = "click",
    closeOnEscape = true,
    closeOnOutsideClick = true,
    ...props
}: DropdownMenuProps) {
    const hoverAttrs =
        trigger === "hover"
            ? {
                "x-on:mouseenter": "if (leaveTimeout) clearTimeout(leaveTimeout); isOpen = true",
                "x-on:mouseleave": "leaveTimeout = setTimeout(() => { isOpen = false }, 250)",
            }
            : {};

    return (
        <div
            class={cn("relative w-fit", className)}
            attrs={mergeAttrs(attrs, {
                "x-data": `{
          isOpen: false,
          openedWithKeyboard: false,
          leaveTimeout: null,

          open() {
            this.isOpen = true;
          },

          close() {
            this.isOpen = false;
            this.openedWithKeyboard = false;
          },

          toggle() {
            this.isOpen = !this.isOpen;
            this.openedWithKeyboard = false;
          },

          openWithKeyboard() {
            this.isOpen = true;
            this.openedWithKeyboard = true;
          }
        }`,

                ...(closeOnEscape
                    ? {
                        "x-on:keydown.esc.window": "close()",
                    }
                    : {}),

                ...(closeOnOutsideClick
                    ? {
                        "x-on:click.outside": "close()",
                    }
                    : {}),

                ...hoverAttrs,
            })}
            {...props}
        >
            {children}
        </div>
    );
}

/* ----------------------------------------
   TRIGGER
---------------------------------------- */

export type DropdownMenuTriggerProps = NativeProps<"button"> & {
    asChild?: boolean;
};

export function DropdownMenuTrigger({
    children,
    class: className,
    attrs,
    disabled,
    ...props
}: DropdownMenuTriggerProps) {
    return (
        <button
            type="button"
            class={cn(
                "inline-flex items-center justify-center gap-2",
                "whitespace-nowrap rounded-radius border",
                "border-outline bg-surface-alt",
                "px-4 py-2 text-sm font-medium tracking-wide",
                "text-on-surface transition hover:opacity-75",
                "focus-visible:outline-2 focus-visible:outline-offset-2",
                "focus-visible:outline-outline-strong",
                "disabled:pointer-events-none disabled:opacity-50",
                "dark:border-outline-dark",
                "dark:bg-surface-dark-alt",
                "dark:text-on-surface-dark",
                "dark:focus-visible:outline-outline-dark-strong",
                "[&>svg]:size-4 [&>svg]:shrink-0",
                className,
            )}
            disabled={disabled}
            aria-haspopup="menu"
            attrs={mergeAttrs(attrs, {
                "x-on:click": "toggle()",
                "x-on:keydown.space.prevent": "openWithKeyboard()",
                "x-on:keydown.enter.prevent": "openWithKeyboard()",
                "x-on:keydown.down.prevent": "openWithKeyboard()",
                "x-bind:class":
                    "isOpen || openedWithKeyboard ? 'text-on-surface-strong dark:text-on-surface-dark-strong' : ''",
                "x-bind:aria-expanded": "isOpen || openedWithKeyboard",
            })}
            {...props}
        >
            {children}
        </button>
    );
}

/* ----------------------------------------
   CONTENT
---------------------------------------- */

export type DropdownMenuContentProps = NativeProps<"div"> & {
    align?: DropdownMenuAlign;
    side?: DropdownMenuSide;
    sideOffset?: number;
};

const contentAlignments: Record<DropdownMenuAlign, string> = {
    start: "left-0",
    center: "left-1/2 -translate-x-1/2",
    end: "right-0",
};

export function DropdownMenuContent({
    children,
    class: className,
    attrs,
    align = "start",
    side = "bottom",
    sideOffset = 8,
    style,
    ...props
}: DropdownMenuContentProps) {
    const positionClasses =
        side === "bottom"
            ? "top-full"
            : "bottom-full";

    const positionStyle =
        side === "bottom"
            ? `margin-top: ${sideOffset}px`
            : `margin-bottom: ${sideOffset}px`;

    return (
        <div
            class={cn(
                "absolute z-50 flex w-fit min-w-48 flex-col",
                "overflow-hidden rounded-radius border",
                "border-outline bg-surface-alt",
                "text-on-surface shadow-md",
                "dark:border-outline-dark",
                "dark:bg-surface-dark-alt",
                "dark:text-on-surface-dark",
                contentAlignments[align],
                positionClasses,
                className,
            )}
            style={[positionStyle, style].filter(Boolean).join(";")}
            role="menu"
            attrs={mergeAttrs(attrs, {
                "x-cloak": true,
                "x-show": "isOpen || openedWithKeyboard",
                "x-transition": true,
                "x-trap": "openedWithKeyboard",
                "x-on:keydown.down.prevent": "$focus.wrap().next()",
                "x-on:keydown.up.prevent": "$focus.wrap().previous()",
                "x-on:keydown.esc.stop": "close()",
            })}
            {...props}
        >
            {children}
        </div>
    );
}

/* ----------------------------------------
   GROUP
---------------------------------------- */

export type DropdownMenuGroupProps = NativeProps<"div">;

export function DropdownMenuGroup({
    children,
    class: className,
    ...props
}: DropdownMenuGroupProps) {
    return (
        <div
            class={cn("flex flex-col py-1.5", className)}
            {...props}
        >
            {children}
        </div>
    );
}

/* ----------------------------------------
   LABEL
---------------------------------------- */

export type DropdownMenuLabelProps = NativeProps<"div">;

export function DropdownMenuLabel({
    children,
    class: className,
    ...props
}: DropdownMenuLabelProps) {
    return (
        <div
            class={cn(
                "px-4 py-2 text-xs font-semibold",
                "text-on-surface-strong",
                "dark:text-on-surface-dark-strong",
                className,
            )}
            {...props}
        >
            {children}
        </div>
    );
}

/* ----------------------------------------
   ITEM
---------------------------------------- */

const itemClasses = [
    "flex w-full items-center gap-2",
    "bg-surface-alt px-4 py-2 text-left text-sm",
    "text-on-surface transition-colors",
    "hover:bg-surface-dark-alt/5",
    "hover:text-on-surface-strong",
    "focus-visible:bg-surface-dark-alt/10",
    "focus-visible:text-on-surface-strong",
    "focus-visible:outline-hidden",
    "disabled:pointer-events-none disabled:opacity-50",
    "dark:bg-surface-dark-alt",
    "dark:text-on-surface-dark",
    "dark:hover:bg-surface-alt/5",
    "dark:hover:text-on-surface-dark-strong",
    "dark:focus-visible:bg-surface-alt/10",
    "dark:focus-visible:text-on-surface-dark-strong",
    "[&>svg]:size-4 [&>svg]:shrink-0",
].join(" ");

export type DropdownMenuItemProps = NativeProps<"a"> & {
    disabled?: boolean;
};

export function DropdownMenuItem({
    children,
    class: className,
    disabled = false,
    attrs,
    ...props
}: DropdownMenuItemProps) {
    return (
        <a
            role="menuitem"
            aria-disabled={disabled ? "true" : undefined}
            tabindex={disabled ? -1 : 0}
            class={cn(
                itemClasses,
                disabled ? "pointer-events-none opacity-50" : undefined,
                className,
            )}
            attrs={mergeAttrs(attrs, {
                ...(disabled
                    ? {
                        "x-on:click.prevent": "",
                    }
                    : {}),
            })}
            {...props}
        >
            {children}
        </a>
    );
}

/* ----------------------------------------
   ACTION

   Button-based alternative to DropdownMenuItem.
---------------------------------------- */

export type DropdownMenuActionProps = NativeProps<"button">;

export function DropdownMenuAction({
    children,
    class: className,
    attrs,
    disabled,
    ...props
}: DropdownMenuActionProps) {
    return (
        <button
            type="button"
            role="menuitem"
            tabindex={disabled ? -1 : 0}
            disabled={disabled}
            class={cn(itemClasses, className)}
            attrs={attrs}
            {...props}
        >
            {children}
        </button>
    );
}

/* ----------------------------------------
   ICON
---------------------------------------- */

export type DropdownMenuIconProps = NativeProps<"span">;

export function DropdownMenuIcon({
    children,
    class: className,
    ...props
}: DropdownMenuIconProps) {
    return (
        <span
            aria-hidden="true"
            class={cn(
                "inline-flex shrink-0 items-center justify-center",
                "[&>svg]:size-4",
                className,
            )}
            {...props}
        >
            {children}
        </span>
    );
}

/* ----------------------------------------
   SHORTCUT
---------------------------------------- */

export type DropdownMenuShortcutProps = NativeProps<"span">;

export function DropdownMenuShortcut({
    children,
    class: className,
    ...props
}: DropdownMenuShortcutProps) {
    return (
        <span
            class={cn(
                "ml-auto text-xs tracking-widest",
                "text-on-surface/60",
                "dark:text-on-surface-dark/60",
                className,
            )}
            {...props}
        >
            {children}
        </span>
    );
}

/* ----------------------------------------
   SEPARATOR
---------------------------------------- */

export type DropdownMenuSeparatorProps = NativeProps<"div">;

export function DropdownMenuSeparator({
    class: className,
    ...props
}: DropdownMenuSeparatorProps) {
    return (
        <div
            role="separator"
            class={cn(
                "h-px shrink-0 bg-outline",
                "dark:bg-outline-dark",
                className,
            )}
            {...props}
        />
    );
}