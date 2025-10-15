import React, { useState, createContext, useContext } from 'react'
const SheetCtx = createContext(null)
export function Sheet({ children }) {
  const [open, setOpen] = useState(false)
  return <SheetCtx.Provider value={{open, setOpen}}>{children}</SheetCtx.Provider>
}
export function SheetTrigger({ children, ...props }) {
  const { setOpen } = useContext(SheetCtx)
  return <button {...props} onClick={() => setOpen(true)}>{children}</button>
}
export function SheetContent({ children, side="right", className="" }) {
  const { open, setOpen } = useContext(SheetCtx)
  return (
    <div className={(open ? '' : 'hidden ') + "fixed inset-0 z-50"} onClick={() => setOpen(false)}>
      <div className="absolute inset-0 bg-black/40" />
      <div className={"absolute bg-white shadow-lg h-full w-64 " + className + " " + (side === "right" ? "right-0 top-0" : "left-0 top-0")} onClick={(e)=>e.stopPropagation()}>
        <button className="absolute top-2 right-3 text-2xl" onClick={()=>setOpen(false)} aria-label="Close">×</button>
        {children}
      </div>
    </div>
  )
}
