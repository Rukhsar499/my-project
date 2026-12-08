
'use client'

import { useState, type FormEvent } from 'react'

export default function ContactPage() {
    const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
    const [error, setError] = useState('')

    async function handleSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault()
        setStatus('sending')
        setError('')

        const formElement = e.currentTarget
        const form = new FormData(formElement)
        const payload = Object.fromEntries(form.entries())

        try {
            const res = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload),
            })

            const data = await res.json()

            if (!res.ok) {
                throw new Error(data.message || data.error || 'Something went wrong')
            }

            setStatus('sent')
            formElement.reset()

        } catch (err) {
            setError(err instanceof Error ? err.message : 'Something went wrong')
            setStatus('error')
        }
    }

    const inputClass = 'mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 focus:border-sky-500 focus:outline-none'

    return (
        <div className="mx-auto max-w-xl space-y-6">
            <h1 className="text-3xl font-bold">Contact us</h1>

            {status === 'sent' && (
                <p className="rounded-lg bg-green-50 p-3 text-green-700">
                    Thanks! Your message was sent.
                </p>
            )}

            <form onSubmit={handleSubmit} className="space-y-4 rounded-xl bg-white p-6 shadow-sm">
                <div>
                    <label className="text-sm font-medium">Name</label>
                    <input name="name" required className={inputClass} />
                </div>

                <div>
                    <label className="text-sm font-medium">Email</label>
                    <input name="email" type="email" required className={inputClass} />
                </div>

                <div>
                    <label className="text-sm font-medium">Phone</label>
                    <input name="phone" type="tel" className={inputClass} />
                </div>

                <div>
                    <label className="text-sm font-medium">Subject</label>
                    <input name="subject" className={inputClass} />
                </div>

                <div>
                    <label className="text-sm font-medium">Message</label>
                    <textarea name="message" rows={5} required className={inputClass} />
                </div>

                <div
                    aria-hidden="true"
                    style={{
                        position: "absolute",
                        width: "1px",
                        height: "1px",
                        overflow: "hidden",
                        clip: "rect(0, 0, 0, 0)",
                    }}
                >
                    <label htmlFor="website">Leave this field empty</label>
                    <input
                        id="website"
                        name="website"
                        type="text"
                        tabIndex={-1}
                        autoComplete="off"
                    />
                </div>

                {status === 'error' && (
                    <p className="text-sm text-red-600">{error}</p>
                )}

                <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="rounded-lg bg-sky-600 px-5 py-2 text-white hover:bg-sky-700 disabled:opacity-50"
                >
                    {status === 'sending' ? 'Sending…' : 'Send message'}
                </button>
            </form>
        </div>
    )
}
