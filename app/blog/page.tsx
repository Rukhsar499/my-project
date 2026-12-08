
import Link from 'next/link'

export const metadata = {
  title: 'Blog | Edu Site',
  description: 'Tutorials, notes, and guides for students.',
}

export default function BlogPage() {
  return (
    <main className="space-y-8">
      <section className="space-y-3">
        <h1 className="text-4xl font-bold">Our Blog</h1>

        <p className="text-lg text-slate-600">
          Tutorials, notes, and guides for students and self-learners.
        </p>
      </section>

      <section className="rounded-xl bg-white p-8 shadow-sm">
        <h2 className="text-2xl font-semibold">
          No blog posts available yet.
        </h2>

        <p className="mt-2 text-slate-500">
          New articles will be published here soon.
        </p>

        <Link
          href="/"
          className="mt-5 inline-block rounded-lg bg-sky-600 px-5 py-2 text-white hover:bg-sky-700"
        >
          Back to Home
        </Link>
      </section>
    </main>
  )
}
