import { notFound } from 'next/navigation'
import Image from 'next/image'
import { MDXRemote } from 'next-mdx-remote/rsc'
import { getAllPosts, getPostBySlug } from '@/lib/posts'
import { formatDate } from '@/lib/formatDate'
import { ImageCarousel } from '@/components/ImageCarousel'
import cloudPractitionerBadge from '@/images/aws-certified-cloud-practitioner.png'
import aiPractitionerBadge from '@/images/aws-certified-ai-practitioner.png'

const awsCertifications = [
  {
    name: 'AWS Certified Cloud Practitioner',
    image: cloudPractitionerBadge,
    href: 'https://www.credly.com/badges/0c8de76a-2521-45d7-9110-cb530d289b32/public_url',
  },
  {
    name: 'AWS Certified AI Practitioner',
    image: aiPractitionerBadge,
    href: 'https://www.credly.com/badges/a759869a-abf8-4439-a774-7674a047ec09/public_url',
  },
]

export async function generateStaticParams() {
  const posts = await getAllPosts()
  return posts.map((post) => ({ slug: post.slug }))
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const post = await getPostBySlug(slug)

  if (!post) {
    notFound()
  }

  const isAwsPost = post.slug === 'aws'
  const mediaWidth = isAwsPost ? 'mx-auto w-full max-w-sm' : undefined
  const mediaSizes = isAwsPost ? '(max-width: 416px) calc(100vw - 2rem), 384px' : undefined

  const gallery = post.images?.length ? (
    <div className={`not-prose ${mediaWidth ?? ''}`}>
      <ImageCarousel images={post.images} sizes={mediaSizes} aspectRatio={isAwsPost ? 'square' : undefined} />
    </div>
  ) : null

  return (
    <article className="mx-auto max-w-3xl px-4 py-16 md:py-24">
      <header className="mb-6">
        <h1 className="font-serif text-4xl tracking-tight text-foreground sm:text-5xl">
          {post.title}
        </h1>
        <time dateTime={post.date} className="mt-3 block text-sm text-muted-foreground">
          {formatDate(post.date)}
        </time>
      </header>

      {post.coverImage && (
        <div className={`relative mb-8 overflow-hidden rounded-xl ${isAwsPost ? 'aspect-square' : 'aspect-video'} ${mediaWidth ?? ''}`}>
          <Image
            src={post.coverImage}
            alt={post.title}
            fill
            sizes={mediaSizes}
            className="object-contain"
            priority
          />
        </div>
      )}

      {!isAwsPost && gallery}

      <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
        <MDXRemote source={post.content} components={{ PhotoGallery: () => gallery }} />
      </div>

      {isAwsPost && (
        <section aria-labelledby="aws-certifications" className="mt-10 border-t border-border pt-6">
          <h2 id="aws-certifications" className="font-serif text-2xl">Verify my AWS certifications</h2>
          <ul className="mt-5 grid gap-4 sm:grid-cols-2">
            {awsCertifications.map(({ name, image, href }) => (
              <li key={name}>
                <a
                  href={href}
                  aria-label={`Verify ${name} on Credly`}
                  className="flex flex-col items-center gap-3 rounded-xl border border-border p-4 text-center text-sm font-medium transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2"
                >
                  <Image src={image} alt="" className="h-auto w-24" />
                  <span>{name}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}
    </article>
  )
}
