import React from 'react'
export function Button({ asChild, children, className = "", variant, style, ...props }) {
  const base = "inline-flex items-center justify-center px-4 py-2 font-medium transition rounded-md focus:outline-none focus:ring"
  const styles = variant === "secondary"
    ? "border bg-white hover:bg-neutral-50"
    : "text-white hover:opacity-95"
  const Comp = asChild ? 'span' : 'button'
  return <Comp className={base + " " + styles + " " + className} style={style} {...props}>{children}</Comp>
}
