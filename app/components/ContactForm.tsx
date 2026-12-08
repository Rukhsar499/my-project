
'use client'

import { useState, type FormEvent } from 'react'

export default function ContactForm() {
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
                headers: {
                    'Content-Type': 'application/json',
                },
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

    const inputClass =
        'mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10'

    return (
        <form onSubmit={handleSubmit} className="space-y-5">

            {status === 'sent' && (
                <div className="rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-700">
                    Thank you! Your message has been sent successfully. Our team will contact you soon.
                </div>
            )}

            <div className="grid gap-5 sm:grid-cols-2">
                <div>
                    <label htmlFor="name" className="text-sm font-semibold text-slate-700">
                        Your Name *
                    </label>
                    <input
                        id="name"
                        name="name"
                        type="text"
                        placeholder="Enter your full name"
                        required
                        className={inputClass}
                    />
                </div>

                <div>
                    <label htmlFor="email" className="text-sm font-semibold text-slate-700">
                        Email Address *
                    </label>
                    <input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="you@example.com"
                        required
                        className={inputClass}
                    />
                </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
                <div>
                    <label htmlFor="phone" className="text-sm font-semibold text-slate-700">
                        Phone Number
                    </label>
                    <input
                        id="phone"
                        name="phone"
                        type="tel"
                        placeholder="Enter your phone number"
                        className={inputClass}
                    />
                </div>

                <div>
                    <label htmlFor="subject" className="text-sm font-semibold text-slate-700">
                        Subject
                    </label>
                    <input
                        id="subject"
                        name="subject"
                        type="text"
                        placeholder="What is this regarding?"
                        className={inputClass}
                    />
                </div>
            </div>

            <div>
                <label htmlFor="message" className="text-sm font-semibold text-slate-700">
                    Your Message *
                </label>
                <textarea
                    id="message"
                    name="message"
                    rows={5}
                    required
                    placeholder="Tell us how we can help you..."
                    className={`${inputClass} resize-none`}
                />
            </div>

            {/* Honeypot field */}
            <div
                aria-hidden="true"
                style={{
                    position: 'absolute',
                    width: '1px',
                    height: '1px',
                    overflow: 'hidden',
                    clip: 'rect(0, 0, 0, 0)',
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
                <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600">
                    {error}
                </div>
            )}

            <button
                type="submit"
                disabled={status === 'sending'}
                className="group flex w-full items-center justify-center gap-3 rounded-xl bg-blue-600 px-6 py-4 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-0.5 hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
                {status === 'sending' ? 'Sending Message...' : 'Send Message'}

                {status !== 'sending' && (
                    <span className="transition group-hover:translate-x-1">→</span>
                )}
            </button>

            <p className="text-center text-xs text-slate-400">
                Your information is safe with us. We will never share your details.
            </p>
        </form>
    )
}
