import type { MetadataRoute } from 'next'
import { blogPosts } from '@/data/blogPosts'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ['/', '/ear-tuner', '/ear-tuner/engineering', '/ear-tuner/listening.html']

  if (blogPosts.length > 0) {
    paths.push('/blog', ...blogPosts.map(post => `/blog/${post.slug}`))
  }

  return paths.map(path => ({ url: `https://collinschupman.com${path}` }))
}
