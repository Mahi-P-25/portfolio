import { forwardRef } from "react"
import { twMerge } from "tailwind-merge"

const variants = {
  primary:
    "bg-foreground text-bg hover:bg-foreground/90 active:bg-foreground/80 hover:-translate-y-[3px] active:translate-y-0 border border-transparent shadow-sm hover:shadow-[0_8px_28px_-8px_rgba(245,245,245,0.12)] active:shadow-sm transition-all duration-500",
  secondary:
    "bg-transparent text-foreground border border-border hover:bg-accent/8 hover:border-accent/35 hover:-translate-y-[3px] active:translate-y-0 active:bg-accent/15 hover:shadow-[0_8px_28px_-10px_rgba(214,198,168,0.08)] transition-all duration-500",
  ghost: "bg-transparent text-muted hover:text-foreground border border-transparent hover:-translate-y-[2px] active:translate-y-0 transition-all duration-500",
}

const sizes = {
  sm: "px-5 py-2.5 text-sm",
  md: "px-7 py-3.5 text-sm",
  lg: "px-9 py-4 text-base",
}

const Button = forwardRef(function Button(
  { variant = "primary", size = "md", className, children, as: Component = "button", ...props },
  ref
) {
  return (
    <Component
      ref={ref}
      className={twMerge(
        "inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-wide transition-all duration-300 cursor-pointer",
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {children}
    </Component>
  )
})

export default Button