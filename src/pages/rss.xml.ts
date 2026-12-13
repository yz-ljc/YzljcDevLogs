import rss from '@astrojs/rss'
import type { APIContext } from 'astro'
import { siteConfig } from '@/site.config'
import { getExcerpt, getPublishedPosts } from '@/utils/posts'

export async function GET(context: APIContext) {
  const posts = await getPublishedPosts()
  return rss({
    title: siteConfig.title,
    description: siteConfig.description,
    site: context.site ?? siteConfig.url,
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.pubDate,
      description: getExcerpt(post),
      link: `/posts/${post.id}/`,
    })),
  })
}
