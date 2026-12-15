import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

/**
 * One button system for the whole site.
 *
 * Square-cornered plates (2px radius) set in the condensed display face, like
 * a stencilled equipment label. `default` is the beret-maroon action used for
 * buying the book; everything else is graphite so the maroon stays rare.
 * White on beret is 9:1, so the primary label is always legible.
 */
const buttonVariants = cva(
  "ui inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-sm transition-[background-color,border-color,color] duration-150 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 aria-invalid:border-destructive",
  {
    variants: {
      variant: {
        default:
          "bg-beret text-white hover:bg-beret-deep",
        outline:
          "border border-graphite/30 bg-transparent text-graphite hover:border-graphite hover:bg-graphite/[0.04]",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-rule",
        contrast:
          "bg-graphite text-paper hover:bg-black",
        ghost: "text-graphite hover:bg-graphite/[0.06]",
        link: "text-beret underline decoration-1 underline-offset-4 hover:decoration-2 px-0",
        destructive:
          "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        onDark:
          "bg-paper text-graphite hover:bg-white",
      },
      size: {
        sm: "h-9 px-4 text-[0.95rem]",
        default: "h-11 px-5 text-[1.05rem]",
        lg: "h-12 px-6 text-[1.125rem]",
        xl: "h-14 px-8 text-[1.25rem]",
        icon: "size-10",
        "icon-sm": "size-9",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot : "button"

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
