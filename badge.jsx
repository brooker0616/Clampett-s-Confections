import React from 'react'
export function Badge({ children, className="", style }) {
  return <span className={"inline-flex items-center px-2 py-1 text-xs rounded-full " + className} style={style}>{children}</span>
}
