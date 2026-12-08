
import Link from 'next/link'

export default function HomePage() {
  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="space-y-4">
        <h1 className="text-4xl font-bold">
          Learn something new every day
        </h1>

        <p className="text-lg text-slate-600">
          Tutorials, notes, and guides for students and self-learners.
        </p>

        <div className="flex gap-3">
          <Link
            href="/blog"
            className="rounded-lg bg-sky-600 px-5 py-2 text-white hover:bg-sky-700"
          >
            Read the blog
          </Link>

          <Link
            href="/contact"
            className="rounded-lg border px-5 py-2 hover:bg-white"
          >
            Contact us
          </Link>
        </div>
      </section>

      {/* Latest Posts Section */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">
          Latest posts
        </h2>

        <p className="text-slate-500">
          Blog posts will be available here soon.
        </p>
      </section>
    </div>
  )
}
