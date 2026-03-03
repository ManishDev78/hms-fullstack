"use client"

import { AlertContext } from "@/context/Alert/context"
import { useContext } from "react"

export const UseAlert = () => {
  const context = useContext(AlertContext)
  if (!context) {
    throw new Error("AlertContext must be used within a AlertProvider")
  }
  return context
}