"use client"

import { Toaster } from "react-hot-toast"
import React from "react"

interface ToastProviderProps {
  children: React.ReactNode
}

export function ToastProvider({ children }: ToastProviderProps) {
  return (
    <>
      {children}
      <Toaster position="top-center" reverseOrder={false} />
    </>
  )
}