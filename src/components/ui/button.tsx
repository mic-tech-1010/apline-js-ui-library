import { Html } from "@elysia/html";
import { cn, type NativeProps } from "../utils";

/* ----------------------------------------
   BUTTON VARIANTS
---------------------------------------- */

export type ButtonVariant =
    | "primary"
    | "secondary"
    | "alternate"
    | "inverse"
    | "info"
    | "danger"
    | "warning"
    | "success";

const buttonVariants: Record<ButtonVariant, string> = {
    primary: [
        "bg-primary",
        "border-primary dark:border-primary-dark",
        "text-on-primary",
        "dark:bg-primary-dark",
        "dark:text-on-primary-dark",
        "focus-visible:outline-primary",
        "dark:focus-visible:outline-primary-dark",
    ].join(" "),

    secondary: [
        "bg-secondary",
        "border-secondary dark:border-secondary-dark",
        "text-on-secondary",
        "dark:bg-secondary-dark",
        "dark:text-on-secondary-dark",
        "focus-visible:outline-secondary",
        "dark:focus-visible:outline-secondary-dark",
    ].join(" "),

    alternate: [
        "bg-surface-alt",
        "border-surface-alt dark:border-surface-dark-alt",
        "text-on-surface-strong",
        "dark:bg-surface-dark-alt",
        "dark:text-on-surface-dark-strong",
        "focus-visible:outline-surface-alt",
        "dark:focus-visible:outline-surface-dark-alt",
    ].join(" "),

    inverse: [
        "bg-surface-dark",
        "border-surface-dark dark:border-surface",
        "text-on-surface-dark",
        "dark:bg-surface",
        "dark:text-on-surface",
        "focus-visible:outline-surface-dark",
        "dark:focus-visible:outline-surface",
    ].join(" "),

    info: [
        "bg-info",
        "border-info",
        "text-on-info",
        "dark:bg-info",
        "dark:text-on-info",
        "focus-visible:outline-info",
        "dark:focus-visible:outline-info",
    ].join(" "),

    danger: [
        "bg-danger",
        "border-danger",
        "text-on-danger",
        "dark:bg-danger",
        "dark:text-on-danger",
        "focus-visible:outline-danger",
        "dark:focus-visible:outline-danger",
    ].join(" "),

    warning: [
        "bg-warning",
        "border-warning",
        "text-on-warning",
        "dark:bg-warning",
        "dark:text-on-warning",
        "focus-visible:outline-warning",
        "dark:focus-visible:outline-warning",
    ].join(" "),

    success: [
        "bg-success",
        "border-success",
        "text-on-success",
        "dark:bg-success",
        "dark:text-on-success",
        "focus-visible:outline-success",
        "dark:focus-visible:outline-success",
    ].join(" "),
};

/* ----------------------------------------
   BUTTON SIZES
---------------------------------------- */

export type ButtonSize =
    | "sm"
    | "default"
    | "lg"
    | "icon";

const buttonSizes: Record<ButtonSize, string> = {
    sm: "h-8 px-4 text-xs",

    default: "h-10 px-4 text-sm",

    lg: "h-11 px-6 text-sm",

    icon: "size-10 p-0",
};

/* ----------------------------------------
   BUTTON ROOT
---------------------------------------- */

export type ButtonProps = NativeProps<"button"> & {
    variant?: ButtonVariant;
    size?: ButtonSize;
    loading?: boolean;
};

export function Button({
    children,
    class: className,
    variant = "primary",
    size = "default",
    loading = false,
    disabled = false,
    attrs,
    ...props
}: ButtonProps) {

    const buttonAttrs =
        typeof attrs === "string"
            ? attrs
            : {
                ...attrs,
                "aria-busy": loading ? "true" : undefined,
            };

    return (
        <button
            type="button"
            class={cn(
                // Base styles
                "inline-flex items-center justify-center gap-2",
                "whitespace-nowrap rounded-radius border",
                "font-medium tracking-wide text-center",
                "transition hover:opacity-75",

                // Focus
                "focus-visible:outline-2",
                "focus-visible:outline-offset-2",

                // Active
                "active:opacity-100",
                "active:outline-offset-0",

                // Disabled
                "disabled:opacity-75",
                "disabled:cursor-not-allowed",

                // Variant and size
                buttonVariants[variant],
                buttonSizes[size],

                // Custom classes
                className,
            )}
            disabled={disabled || loading}
            attrs={buttonAttrs}
            {...props}
        >
            {children}
        </button>
    );
}

/* ----------------------------------------
   BUTTON ICON
---------------------------------------- */

export type ButtonIconProps = NativeProps<"span">;

export function ButtonIcon({
    children,
    class: className,
    ...props
}: ButtonIconProps) {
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
   BUTTON SPINNER
---------------------------------------- */

export type ButtonSpinnerProps = NativeProps<"svg">;

export function ButtonSpinner({
    class: className,
    ...props
}: ButtonSpinnerProps) {
    return (
        <svg
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            class={cn(
                "size-4 shrink-0",
                "animate-spin motion-reduce:animate-none",
                className,
            )}
            {...props}
        >
            <path
                opacity="0.25"
                d="M12,1A11,11,0,1,0,23,12,11,11,0,0,0,12,1Zm0,19a8,8,0,1,1,8-8A8,8,0,0,1,12,20Z"
            />

            <path
                d="M10.14,1.16a11,11,0,0,0-9,8.92A1.59,1.59,0,0,0,2.46,12,1.52,1.52,0,0,0,4.11,10.7a8,8,0,0,1,6.66-6.61A1.42,1.42,0,0,0,12,2.69h0A1.57,1.57,0,0,0,10.14,1.16Z"
            />
        </svg>
    );
}