import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import readingTime from 'reading-time'
import { resolvePricingTokens, UnknownPricingTokenError } from './pricing'

const postsDirectory = path.join(process.cwd(), 'content/blog')

function readPostSource(fullPath: string): string {
  return resolvePricingTokens(fs.readFileSync(fullPath, 'utf8'), fullPath)
}

export interface BlogPost {
  slug: string
  title: string
  date: string
  updated?: string
  excerpt: string
  content: string
  readingTime: string
  tags?: string[]
  author?: string
  image?: string
  seoTitle?: string
  seoDescription?: string
  ctaHeadline?: string
  ctaDescription?: string
  ctaButtonText?: string
  ctaButtonUrl?: string
  faq?: { question: string; answer: string }[]
}

export function getModifiedDate({ date, updated }: Pick<BlogPost, 'date' | 'updated'>): string {
  return updated && !Number.isNaN(Date.parse(updated)) ? updated : date
}

export function getBylineDate(post: Pick<BlogPost, 'date' | 'updated'>): { prefix: string; value: string } {
  const modified = getModifiedDate(post)
  return Date.parse(modified) > Date.parse(post.date)
    ? { prefix: 'Updated ', value: modified }
    : { prefix: '', value: post.date }
}

export function getAllPosts(): BlogPost[] {
  if (!fs.existsSync(postsDirectory)) {
    return []
  }

  const fileNames = fs.readdirSync(postsDirectory)
  const allPostsData = fileNames
    .filter((fileName) => fileName.endsWith('.md'))
    .map((fileName) => {
      const slug = fileName.replace(/\.md$/, '')
      const fullPath = path.join(postsDirectory, fileName)
      const fileContents = readPostSource(fullPath)
      const { data, content } = matter(fileContents)
      const readTime = readingTime(content)

      return {
        slug,
        title: data.title || slug,
        date: data.date || new Date().toISOString(),
        updated: data.updated,
        excerpt: data.excerpt || content.substring(0, 160) + '...',
        content,
        readingTime: readTime.text,
        tags: data.tags || [],
        author: data.author || 'WebLeads Team',
        image: data.image || null,
        seoTitle: data.seo_title,
        seoDescription: data.seo_description,
        ctaHeadline: data.cta_headline,
        ctaDescription: data.cta_description,
        ctaButtonText: data.cta_button_text,
        ctaButtonUrl: data.cta_button_url,
        faq: data.faq,
      }
    })
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())

  return allPostsData
}

export function getPostBySlug(slug: string): BlogPost | null {
  try {
    const fullPath = path.join(postsDirectory, `${slug}.md`)
    const fileContents = readPostSource(fullPath)
    const { data, content } = matter(fileContents)
    const readTime = readingTime(content)

    return {
      slug,
      title: data.title || slug,
      date: data.date || new Date().toISOString(),
      updated: data.updated,
      excerpt: data.excerpt || content.substring(0, 160) + '...',
      content,
      readingTime: readTime.text,
      tags: data.tags || [],
      author: data.author || 'WebLeads Team',
      image: data.image || null,
      seoTitle: data.seo_title,
      seoDescription: data.seo_description,
      ctaHeadline: data.cta_headline,
      ctaDescription: data.cta_description,
      ctaButtonText: data.cta_button_text,
      ctaButtonUrl: data.cta_button_url,
      faq: data.faq,
    }
  } catch (error) {
    if (error instanceof UnknownPricingTokenError) throw error
    return null
  }
}

export function getAllTags(): string[] {
  const posts = getAllPosts()
  const allTags = posts.flatMap((post) => post.tags || [])
  return Array.from(new Set(allTags))
} 