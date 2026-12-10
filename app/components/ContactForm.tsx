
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
        const params = new URLSearchParams(window.location.search)

        const payload = {
            ...Object.fromEntries(form.entries()),
            utm_source: params.get('utm_source') || '',
            utm_medium: params.get('utm_medium') || '',
            utm_campaign: params.get('utm_campaign') || '',
            landing_page: window.location.pathname,
        }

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

    const inputClass =
        'mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-500/10'

    const labelClass = 'text-xs font-semibold text-slate-700'

    return (
        <form onSubmit={handleSubmit} className="space-y-3">

            {status === 'sent' && (
                <div className="rounded-lg border border-green-200 bg-green-50 p-3 text-xs text-green-700">
                    Thank you! Your message has been sent successfully.
                </div>
            )}

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                    <label htmlFor="name" className={labelClass}>Your Name *</label>
                    <input id="name" name="name" type="text" placeholder="Full name" required className={inputClass} />
                </div>

                <div>
                    <label htmlFor="email" className={labelClass}>Email Address *</label>
                    <input id="email" name="email" type="email" placeholder="Email address" required className={inputClass} />
                </div>

                <div>
                    <label htmlFor="phone" className={labelClass}>Phone Number</label>
                    <input id="phone" name="phone" type="tel" placeholder="Phone number" className={inputClass} />
                </div>

                <div>
                    <label htmlFor="subject" className={labelClass}>Subject</label>
                    <input id="subject" name="subject" type="text" placeholder="Subject" className={inputClass} />
                </div>

                <div>
                    <label htmlFor="city" className={labelClass}>City</label>
                    <input id="city" name="city" type="text" placeholder="Enter city" className={inputClass} />
                </div>

                <div>
                    <label htmlFor="branch" className={labelClass}>Preferred Branch</label>
                    <input id="branch" name="branch" type="text" placeholder="Select branch" className={inputClass} />
                </div>

                <div>
                    <label htmlFor="board" className={labelClass}>Board</label>
                    <select id="board" name="board" defaultValue="" className={inputClass}>
                        <option value="">Select board</option>
                        <option value="WBBSE">WBBSE</option>
                        <option value="CBSE">CBSE</option>
                        <option value="ICSE">ICSE</option>
                        <option value="Other">Other</option>
                    </select>
                </div>

                <div>
                    <label htmlFor="student_class" className={labelClass}>Class</label>
                    <select id="student_class" name="student_class" defaultValue="" className={inputClass}>
                        <option value="">Select class</option>
                        {Array.from({ length: 12 }, (_, i) => i + 1).map((item) => (
                            <option key={item} value={`Class ${item}`}>Class {item}</option>
                        ))}
                        <option value="Other">Other</option>
                    </select>
                </div>

                <div className="sm:col-span-2">
                    <label htmlFor="class_category" className={labelClass}>Class Category</label>
                    <select id="class_category" name="class_category" defaultValue="" className={inputClass}>
                        <option value="">Select category</option>
                        <option value="School">School</option>
                        <option value="Higher Secondary">Higher Secondary</option>
                        <option value="Other">Other</option>
                    </select>
                </div>

                <div className="sm:col-span-2">
                    <label htmlFor="message" className={labelClass}>Your Message *</label>
                    <textarea
                        id="message"
                        name="message"
                        rows={3}
                        required
                        placeholder="Write your message..."
                        className={`${inputClass} resize-none`}
                    />
                </div>
            </div>

            {/* Honeypot */}
            <div aria-hidden="true" style={{
                position: 'absolute',
                width: '1px',
                height: '1px',
                overflow: 'hidden',
                clip: 'rect(0, 0, 0, 0)',
            }}>
                <label htmlFor="website">Leave this field empty</label>
                <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
            </div>

            {status === 'error' && (
                <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-xs text-red-600">
                    {error}
                </div>
            )}

            <button
                type="submit"
                disabled={status === 'sending'}
                className="group flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-bold text-white shadow-md shadow-blue-600/20 transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
                {status === 'sending' ? 'Sending...' : 'Send Message'}
                {status !== 'sending' && <span className="transition group-hover:translate-x-1">→</span>}
            </button>

            <p className="text-center text-[11px] text-slate-400">
                Your information is safe with us. We will never share your details.
            </p>
        </form>
    )
}
