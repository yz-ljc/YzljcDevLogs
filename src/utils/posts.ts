import { getCollection, type CollectionEntry } from 'astro:content'

export type PostEntry = CollectionEntry<'posts'>

export async function getPublishedPosts(): Promise<PostEntry[]> {
  const posts = await getCollection('posts', ({ data }) => !data.draft)
  return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf())
}

export function formatDate(date: Date): string {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

export function formatShortDate(date: Date): string {
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${m}-${d}`
}

export function estimateReadingTime(body: string | undefined): { words: number; minutes: number } {
  const text = (body || '')
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/[#>*`_\-\[\]()]/g, ' ')
  const cnChars = (text.match(/[\u4e00-\u9fa5]/g) || []).length
  const enWords = (text.replace(/[\u4e00-\u9fa5]/g, ' ').match(/[A-Za-z0-9]+/g) || []).length
  const words = cnChars + enWords
  const minutes = Math.max(1, Math.ceil(cnChars / 320 + enWords / 200))
  return { words, minutes }
}

export function getExcerpt(post: PostEntry): string {
  if (post.data.description?.trim()) return post.data.description.trim()
  const raw = (post.body || '')
    .split(/<!--\s*more\s*-->/i)[0]
    .replace(/```[\s\S]*?```/g, '')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/^#+\s+/gm, '')
    .replace(/[*_`>~]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
  return raw.length > 140 ? `${raw.slice(0, 140)}…` : raw
}
