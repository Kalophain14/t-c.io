import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'

const postsDirectory = path.join(process.cwd(), 'content/posts')

export interface PostImage {
  src: string
  alt: string
  caption?: string
}

export interface Post {
  slug: string
  title: string
  date: string
  description: string
  coverImage?: string
  images?: PostImage[]
  href: string
  content: string
}

export async function getAllPosts(): Promise<Post[]> {
  if (!fs.existsSync(postsDirectory)) {
    return []
  }

  const filenames = fs
    .readdirSync(postsDirectory)
    .filter((filename) => filename.endsWith('.mdx'))

  const posts = filenames.flatMap((filename) => {
    const slug = filename.replace(/\.mdx$/, '')
    const fullPath = path.join(postsDirectory, filename)
    const fileContents = fs.readFileSync(fullPath, 'utf8')
    const { data, content } = matter(fileContents)

    if (data.draft === true) {
      return []
    }

    return [{
      slug,
      title: data.title ?? slug,
      date: data.date ?? '',
      description: data.description ?? '',
      coverImage: data.coverImage,
      images: data.images,
      href: `/posts/${slug}`,
      content,
    }]
  })

  return posts.sort((a, b) => (a.date < b.date ? 1 : -1))
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
  const fullPath = path.join(postsDirectory, `${slug}.mdx`)

  if (!fs.existsSync(fullPath)) {
    return null
  }

  const fileContents = fs.readFileSync(fullPath, 'utf8')
  const { data, content } = matter(fileContents)

  if (data.draft === true) {
    return null
  }

  return {
    slug,
    title: data.title ?? slug,
    date: data.date ?? '',
    description: data.description ?? '',
    coverImage: data.coverImage,
    images: data.images,
    href: `/posts/${slug}`,
    content,
  }
}
