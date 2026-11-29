import type { MetadataRoute } from 'next'
import { publishedPosts } from '@/lib/blog'
import { locales, services, site, work } from '@/data/studio'

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    '',
    '/services',
    '/work',
    '/about',
    '/consultation',
    '/cv',
    '/blog',
    '/privacy',
    ...services.map((service) => '/services/' + service.slug),
    ...work.map((project) => '/work/' + project.slug),
    ...publishedPosts().map((post) => '/blog/' + post.slug),
  ]
  return paths.flatMap((path) =>
    locales.map((locale) => ({
      url: site.url + '/' + locale + path,
      alternates: {
        languages: {
          en: site.url + '/en' + path,
          id: site.url + '/id' + path,
          'x-default': site.url + '/en' + path,
        },
      },
    })),
  )
}
