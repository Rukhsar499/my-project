
import ContactForm from '@/app/components/ContactForm'

export default function ContactPage() {
    return (
        <main className="min-h-screen bg-slate-50 text-slate-900">

            {/* Hero Section */}
            <section className="relative overflow-hidden bg-[#101D40] px-6 pb-24 pt-32 text-white">
                <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-blue-500/20 blur-3xl" />
                <div className="absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-cyan-400/10 blur-3xl" />

                <div className="relative mx-auto max-w-6xl text-center">
                    <span className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-blue-200">
                        We're Here to Help
                    </span>

                    <h1 className="mt-6 text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
                        Let's Start Your
                        <span className="block text-cyan-300">
                            Learning Journey
                        </span>
                    </h1>

                    <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
                        Have questions about courses, admissions, or learning opportunities?
                        Our team is here to guide you every step of the way.
                    </p>
                </div>
            </section>

            {/* Contact Section */}
            <section className="relative px-5 pb-20">
                <div className="mx-auto -mt-12 grid max-w-6xl gap-8 lg:grid-cols-[0.85fr_1.15fr]">

                    {/* Left Information */}
                    <div className="rounded-3xl bg-[#101D40] p-8 text-white shadow-xl sm:p-10">
                        <span className="text-sm font-semibold uppercase tracking-widest text-cyan-300">
                            Contact Information
                        </span>

                        <h2 className="mt-5 text-3xl font-bold leading-tight">
                            We'd Love to
                            <br />
                            Hear From You.
                        </h2>

                        <p className="mt-5 text-sm leading-7 text-slate-300">
                            Whether you're a student, parent, or educator,
                            feel free to reach out. We're always happy to help.
                        </p>

                        <div className="mt-10 space-y-7">

                            <div className="flex gap-4">
                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10 text-xl">
                                    ✉
                                </div>
                                <div>
                                    <h3 className="font-semibold">Email Us</h3>
                                    <p className="mt-1 text-sm text-slate-300">
                                        Send us your queries anytime.
                                    </p>
                                    <p className="mt-2 text-sm font-medium text-cyan-300">
                                        Contact through the form
                                    </p>
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10 text-xl">
                                    🎓
                                </div>
                                <div>
                                    <h3 className="font-semibold">Student Support</h3>
                                    <p className="mt-1 text-sm leading-6 text-slate-300">
                                        Get guidance regarding courses, admissions
                                        and learning resources.
                                    </p>
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10 text-xl">
                                    💬
                                </div>
                                <div>
                                    <h3 className="font-semibold">Quick Assistance</h3>
                                    <p className="mt-1 text-sm leading-6 text-slate-300">
                                        Share your question and our team will
                                        get back to you.
                                    </p>
                                </div>
                            </div>

                        </div>

                        <div className="mt-12 rounded-2xl border border-white/10 bg-white/5 p-5">
                            <p className="text-sm font-semibold text-cyan-300">
                                Your Future Starts Here
                            </p>
                            <p className="mt-2 text-sm leading-6 text-slate-300">
                                Every great learning journey begins with a question.
                                Don't hesitate to ask yours.
                            </p>
                        </div>
                    </div>

                    {/* Right Form */}
                    <div className="rounded-3xl border border-slate-100 bg-white p-7 shadow-xl shadow-slate-200/60 sm:p-10">
                        <div className="mb-8">
                            <span className="text-sm font-bold uppercase tracking-widest text-blue-600">
                                Get In Touch
                            </span>

                            <h2 className="mt-3 text-3xl font-extrabold text-slate-900">
                                Send Us a Message
                            </h2>

                            <p className="mt-3 text-sm leading-6 text-slate-500">
                                Fill out the form below and we'll get back to you
                                as soon as possible.
                            </p>
                        </div>

                        <ContactForm />
                    </div>

                </div>
            </section>

            {/* Bottom CTA */}
            <section className="px-5 pb-16">
                <div className="mx-auto max-w-6xl rounded-3xl bg-blue-50 px-6 py-10 text-center">
                    <h2 className="text-2xl font-bold text-slate-900">
                        Have a Question About Your Education?
                    </h2>
                    <p className="mt-3 text-sm text-slate-600">
                        We're ready to help you make the right learning decisions.
                    </p>
                </div>
            </section>

        </main>
    )
}
