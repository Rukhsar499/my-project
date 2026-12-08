
import Link from 'next/link'
import { notFound } from 'next/navigation'

type Props = {
  params: Promise<{ slug: string }>
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params

  // No blog data available yet
  notFound()

  return (
    <article className="space-y-6 rounded-xl bg-white p-8 shadow-sm">
      <Link
        href="/blog"
        className="text-sm text-sky-600 hover:underline"
      >
        ← Back to blog
      </Link>

      <h1 className="text-3xl font-bold">
        Blog Post
      </h1>
    </article>
  )
}
