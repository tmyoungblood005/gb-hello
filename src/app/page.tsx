"use client"

import { useState } from "react"

export default function Home() {
  const [status, setStatus] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    setStatus(null)

    const form = new FormData(e.currentTarget)
    const payload = {
      firstName: String(form.get("firstName") || "").trim(),
      lastName: String(form.get("lastName") || "").trim(),
      email: String(form.get("email") || "").trim(),
      phone: String(form.get("phone") || "").trim(),
    }

    const res = await fetch("/api/contacts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    })
    const json = await res.json()
    setLoading(false)

    if (!res.ok) {
      setStatus(`Error: ${json.error || "unknown error"}`)
      return
    }
    setStatus("Saved! Thanks for saying hi.")
    e.currentTarget.reset()
  }

  return (
    <div className="mx-auto max-w-2xl py-10">
      <h1 className="text-3xl font-bold mb-6">Hello World — Contact Form</h1>

      <form onSubmit={onSubmit} className="bg-white border rounded-2xl shadow p-6 space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium">First Name *</label>
            <input
              name="firstName"
              required
              className="mt-1 w-full rounded-md border p-2 focus:outline-none focus:ring-2 focus:ring-black/20"
              placeholder="Jane"
            />
          </div>
          <div>
            <label className="block text-sm font-medium">Last Name *</label>
            <input
              name="lastName"
              required
              className="mt-1 w-full rounded-md border p-2 focus:outline-none focus:ring-2 focus:ring-black/20"
              placeholder="Doe"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium">Email *</label>
          <input
            name="email"
            type="email"
            required
            className="mt-1 w-full rounded-md border p-2 focus:outline-none focus:ring-2 focus:ring-black/20"
            placeholder="jane@example.com"
          />
        </div>

        <div>
          <label className="block text-sm font-medium">Phone</label>
          <input
            name="phone"
            type="tel"
            className="mt-1 w-full rounded-md border p-2 focus:outline-none focus:ring-2 focus:ring-black/20"
            placeholder="(555) 123-4567"
          />
        </div>

        <button
          disabled={loading}
          className="w-full rounded-md bg-black text-white py-2 font-medium hover:opacity-90 disabled:opacity-50"
        >
          {loading ? "Submitting..." : "Submit"}
        </button>

        {status && <p className="text-sm text-gray-700">{status}</p>}
        <p className="text-xs text-gray-500">Saves to Supabase using a secure server route.</p>
      </form>
    </div>
  )
}
