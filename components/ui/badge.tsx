import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2",
  {
    variants: {
      variant: {
        default:
          "border-transparent text-white shadow-sm",
        secondary:
          "border-transparent bg-neutral-100 text-neutral-900 dark:bg-neutral-800 dark:text-neutral-100",
        destructive:
          "border-transparent bg-gradient-to-r from-red-500 to-pink-500 text-white shadow-sm",
        outline:
          "border-neutral-200 text-neutral-900 dark:border-neutral-700 dark:text-neutral-100",
        success:
          "border-transparent text-white shadow-sm",
        warning:
          "border-transparent text-white shadow-sm",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  // Apply yellow gradient for default, success, and warning variants
  const yellowGradient = (variant === 'default' || variant === 'success' || variant === 'warning')
    ? 'bg-gradient-to-r from-yellow-400 to-yellow-600'
    : '';

  return (
    <div className={cn(badgeVariants({ variant }), yellowGradient, className)} {...props} />
  )
}

export { Badge, badgeVariants }

