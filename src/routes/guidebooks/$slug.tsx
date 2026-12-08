import { createFileRoute, notFound } from '@tanstack/react-router'
import { GuidebookPage } from '@/pages/GuidebookPage'
import { guidebookBySlug } from '@/lib/content'
import { seo } from '@/lib/seo'

// Private guest guidebook pages (content/guidebooks). Reached only from the link the hosts send before
// check-in: noindex, left out of the sitemap by scripts/postbuild.mjs and never linked from the site.
export const Route = createFileRoute('/guidebooks/$slug')({
  loader: ({ params }) => {
    const g = guidebookBySlug(params.slug)
    if (!g) throw notFound()
    return { g }
  },
  head: ({ loaderData }) => {
    if (!loaderData) return {}
    const g = loaderData.g
    return seo({
      title: `${g.cabinName || 'Your'} guidebook | Happy Hocking Stays`,
      description: `Your guidebook for your stay${g.cabinName ? ` at ${g.cabinName}` : ''} with Happy Hocking Stays.`,
      path: `/guidebooks/${g.slug}`,
      image: g.image || undefined,
      noindex: true,
    })
  },
  component: GuidebookRoute,
})

function GuidebookRoute() {
  const { g } = Route.useLoaderData()
  return <GuidebookPage key={g.slug} g={g} />
}
