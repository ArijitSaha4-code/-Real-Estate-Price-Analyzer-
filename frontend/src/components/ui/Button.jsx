import React from "react"
import { cn } from "../../lib/utils"

const Button = React.forwardRef(({ className, variant = "default", size = "default", ...props }, ref) => {
  const variants = {
    default: "bg-primary/20 backdrop-blur-md text-primary hover:bg-primary/40 border border-primary/50 shadow-[0_0_15px_rgba(0,180,255,0.3)] transition-all duration-300",
    outline: "border border-primary/30 bg-transparent hover:bg-primary/10 text-textMain transition-all duration-300",
    ghost: "hover:bg-white/5 text-textMuted hover:text-textMain transition-all duration-300",
    gradient: "bg-gradient-to-r from-primary to-secondary text-white hover:opacity-90 shadow-lg glow-purple transition-all duration-300"
  }
  const sizes = {
    default: "h-10 px-4 py-2",
    sm: "h-9 rounded-md px-3",
    lg: "h-12 rounded-lg px-8 text-lg font-medium",
    icon: "h-10 w-10"
  }

  return (
    <button
      ref={ref}
      className={cn(
        "inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98]",
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    />
  )
})
Button.displayName = "Button"

export { Button }
