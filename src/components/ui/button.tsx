import type { ComponentProps } from "react";
import { Slot } from "radix-ui";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex max-w-full shrink-0 cursor-pointer select-none items-center justify-center gap-2 rounded-md py-2 text-center text-base font-medium transition-[transform,background-color,border-color,color,box-shadow] duration-(--duration-fast) ease-out active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "bg-accent text-accent-fg shadow-sm hover:bg-accent/92",
        secondary: "bg-secondary text-secondary-fg shadow-sm hover:bg-secondary/92",
        outline: "border border-line bg-bg text-fg hover:border-accent/45 hover:bg-surface",
        ghost: "text-fg hover:bg-surface",
        link: "text-accent underline underline-offset-4 hover:text-fg",
        destructive: "bg-danger text-bg hover:bg-danger/90",
      },
      size: {
        sm: "min-h-11 px-4 text-sm",
        md: "min-h-11 px-5",
        lg: "min-h-12 px-6 text-base",
        icon: "size-11",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
);

export interface ButtonProps extends ComponentProps<"button">, VariantProps<typeof buttonVariants> {
  /** Render the child element (for example a router Link) with button styles instead of a <button>. */
  asChild?: boolean;
}

function Button({ className, variant, size, asChild = false, type, ...props }: ButtonProps) {
  const Comp = asChild ? Slot.Root : "button";
  return (
    <Comp
      data-slot="button"
      {...(asChild ? {} : { type: type ?? "button" })}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
}

export { Button, buttonVariants };
