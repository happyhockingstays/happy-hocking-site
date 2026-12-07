import { CabinRow } from '@/components/CabinRow'
import { ClosingBand } from '@/components/ClosingBand'
import { Icon } from '@/components/Icon'
import { Photo } from '@/components/Photo'
import { SiteLink } from '@/components/SiteLink'
import { cabins } from '@/lib/content'
import type { Guidebook } from '@/lib/types'

/**
 * A private guest guidebook page (Natalie, Dec 7). Guests get the link about 7 days before check-in.
 * It keeps them on our site, with a button that opens the PDF (kept in Google Drive or Dropbox)
 * and the rest of our cabins below, for their next trip. noindex, out of the sitemap, never linked.
 */
export function GuidebookPage({ g }: { g: Guidebook }) {
  const name = g.cabinName || 'your cabin'
  const others = cabins.filter((c) => c.slug !== g.cabin)
  return (
    <>
      <section className="sec-mustard-tint on-tint border-b-2 border-forest py-10 md:py-14">
        <div className="container-x grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="eyebrow">Your guidebook</p>
            <h1 className="h-display mt-3 !text-[clamp(2.25rem,5.2vw,3.75rem)]">{g.heading || `Welcome to ${name}`}</h1>
            <p className="lead mt-4 max-w-2xl">
              {g.text || 'Everything you need for your stay is in your guidebook. Open it now and save it to your phone, so it’s handy when you get here.'}
            </p>
            <a href={g.pdfLink} target="_blank" rel="noopener" className="btn btn-book btn-lg mt-8">
              <Icon name="book-open" className="h-5 w-5" /> Open your guidebook
            </a>
            <p className="meta mt-3">Opens the PDF in a new tab</p>
          </div>
          {g.image ? (
            <div className="frame lg:col-span-5">
              <Photo src={g.image} alt={g.alt} ratio="4 / 3" priority sizes="(min-width: 1024px) 40vw, 100vw" tint="mustard" />
            </div>
          ) : null}
        </div>
      </section>

      {others.length ? (
        <section className="section sec-cream">
          <div className="container-x">
            <p className="eyebrow" data-reveal>
              Already thinking about next time?
            </p>
            <h2 className="h-section mt-2" data-reveal>
              Meet the rest of our cabins
            </h2>
            <div className="mt-8" data-reveal>
              <CabinRow cabins={others} />
            </div>
            <SiteLink to="/cabins" className="btn btn-forest mt-8" data-reveal>
              See all cabins
            </SiteLink>
          </div>
        </section>
      ) : null}

      <ClosingBand text="Book direct and skip the booking-site service fees." />
    </>
  )
}
