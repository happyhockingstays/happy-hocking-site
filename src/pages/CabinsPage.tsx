import { useEffect, useState } from 'react'
import { useRouter } from '@tanstack/react-router'
import { SearchWidget } from '@/components/Booking'
import { CabinCard } from '@/components/CabinCard'
import { Icon } from '@/components/Icon'
import { SiteLink } from '@/components/SiteLink'
import { cabins, collections, groupSize, hasPool, LARGE_GROUP, MEDIUM_GROUP } from '@/lib/content'

type Size = 'all' | 'small' | 'medium' | 'large'

const sizes: { key: Size; label: string }[] = [
  { key: 'all', label: 'Any group size' },
  { key: 'small', label: 'Couples and small groups' },
  { key: 'medium', label: `Medium groups, ${MEDIUM_GROUP} to ${LARGE_GROUP - 1}` },
  { key: 'large', label: `Large groups, ${LARGE_GROUP} or more` },
]

/**
 * Every cabin as a big-photo card, with filters for group size, a private pool, and games and sports.
 * The filters live in the web address too, so a filtered view can be linked or shared:
 * /cabins?group=large, /cabins?group=medium, /cabins?group=small, /cabins?pool=1, /cabins?games=1
 * Clicking the group size that's already on turns it off (back to any group size), like the other chips.
 */
export function CabinsPage() {
  const [size, setSize] = useState<Size>('all')
  const [pool, setPool] = useState(false)
  const [games, setGames] = useState(false)
  const router = useRouter()

  useEffect(() => {
    const q = new URLSearchParams(window.location.search)
    const g = q.get('group')
    if (g === 'small' || g === 'medium' || g === 'large') setSize(g)
    if (q.get('pool') === '1') setPool(true)
    if (q.get('games') === '1') setGames(true)
  }, [])
  const update = (nextSize: Size, nextPool: boolean, nextGames: boolean) => {
    setSize(nextSize)
    setPool(nextPool)
    setGames(nextGames)
    const q = new URLSearchParams()
    if (nextSize !== 'all') q.set('group', nextSize)
    if (nextPool) q.set('pool', '1')
    if (nextGames) q.set('games', '1')
    const qs = q.toString()
    // Update the address through the router with resetScroll off. Changing it directly makes the
    // router treat it as a new page and jump back to the top (Natalie's Loom, Dec 7).
    router.navigate({ href: window.location.pathname + (qs ? `?${qs}` : ''), replace: true, resetScroll: false })
  }
  const list = cabins.filter((c) => (size === 'all' || groupSize(c) === size) && (!pool || hasPool(c)) && (!games || c.gamesAndSports))

  return (
    <>
      <section className="sec-mustard-tint on-tint border-b-2 border-forest py-10 md:py-14">
        <div className="container-x">
          <p className="eyebrow">Find your happy place</p>
          <h1 className="h-display mt-3">Hocking Hills cabin rentals</h1>
          <p className="lead mt-4 max-w-2xl">Private hot tubs at every cabin, pools at most and room for groups of 6 to 29. Pick your dates, then pick your place.</p>
          {/* No card: Hospitable's search bar sizes itself to the window (up to 1200px) and centers on this box, so the box spans the page width */}
          <div className="mt-4 w-full">
            <SearchWidget />
          </div>
        </div>
      </section>

      <section className="section sec-cream">
        <div className="container-x">
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter cabins">
            {sizes.map((s) => (
              <button key={s.key} type="button" className="chip !px-3.5 !py-2.5 !text-sm" aria-pressed={size === s.key} onClick={() => update(size === s.key ? 'all' : s.key, pool, games)}>
                {s.label}
              </button>
            ))}
            <button type="button" className="chip !px-3.5 !py-2.5 !text-sm" aria-pressed={pool} onClick={() => update(size, !pool, games)}>
              <Icon name="pool" /> Private pool
            </button>
            <button type="button" className="chip !px-3.5 !py-2.5 !text-sm" aria-pressed={games} onClick={() => update(size, pool, !games)}>
              <Icon name="pickleball" /> Games and sports
            </button>
          </div>

          <ul className="shadow-rotate mt-8 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((c) => (
              <li key={c.slug}>
                <CabinCard cabin={c} />
              </li>
            ))}
          </ul>
          {list.length === 0 ? <p className="lead mt-8">No cabins match those filters. Try clearing one.</p> : null}
        </div>
      </section>

      {/* The cabin collection pages: linked here and in the footer, never in the top menu */}
      {collections.length ? (
        <section className="section sec-forest on-forest">
          <div className="container-x">
            <p className="eyebrow" data-reveal>
              Know what you're after?
            </p>
            <h2 className="h-section mt-2" data-reveal>
              Pick a cabin by what <span className="accent">matters most</span>
            </h2>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4" data-reveal>
              {collections.map((c) => (
                <li key={c.slug}>
                  <SiteLink to={`/${c.slug}`} className="card card-link flex h-full items-center justify-between gap-3 p-5 font-extrabold text-forest">
                    {c.linkText}
                    <Icon name="arrow-right" className="h-5 w-5 shrink-0 text-terracotta-deep" />
                  </SiteLink>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <section className="sec-sage-tint on-tint sec-line py-12 md:py-14">
        <div className="container-x flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
          <div data-reveal>
            <h2 className="h-section !text-[clamp(1.625rem,3vw,2.25rem)]">Not sure which cabin fits your group?</h2>
            <p className="lead mt-2">Tell us who's coming and what you want to do. We'll point you to the right one.</p>
            <p className="mt-3">
              Planning for a big crew? Start with our guide to{' '}
              <SiteLink to="/blog/large-group-cabin-rentals-ohio" className="text-link">
                large group cabin rentals in Ohio
              </SiteLink>
              .
            </p>
          </div>
          <SiteLink to="/contact" className="btn btn-forest btn-lg shrink-0" data-reveal>
            Happy to help
          </SiteLink>
        </div>
      </section>
    </>
  )
}
