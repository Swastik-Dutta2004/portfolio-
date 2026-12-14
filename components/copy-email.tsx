"use client"

import { useState } from "react"

import { Button } from "@/components/ui/button"

export function CopyEmail({ email }: { email: string }) {
  const [label, setLabel] = useState("Copy")

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(email)
      setLabel("Copied")
    } catch {
      const field = document.createElement("textarea")
      field.value = email
      field.setAttribute("readonly", "")
      field.style.position = "fixed"
      field.style.opacity = "0"
      document.body.appendChild(field)
      field.select()
      const copied = document.execCommand("copy")
      field.remove()
      setLabel(copied ? "Copied" : "Select and copy")
    }

    window.setTimeout(() => setLabel("Copy"), 2000)
  }

  return (
    <Button
      type="button"
      variant="outline"
      size="sm"
      className="copy-button"
      onClick={handleCopy}
      aria-live="polite"
    >
      {label}
    </Button>
  )
}
