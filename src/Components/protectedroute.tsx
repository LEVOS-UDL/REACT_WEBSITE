import { Navigate } from "react-router-dom"
import { useStore } from "../Zustand/Store"
import type React from "react"

function protectedroute({children}: {children: React.ReactNode}){
  const loggedin = useStore((state) => state.loggedin)
  if (!loggedin){
    return <Navigate to="/Login" replace />
  }
    return<>{children}</>
}

export default protectedroute