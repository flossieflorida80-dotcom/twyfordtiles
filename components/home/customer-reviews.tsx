import { Star } from 'lucide-react'

export function CustomerReviews() {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="container-page">
        <div className="mx-auto max-w-2xl text-center mb-12">
          <p className="eyebrow">Customer Reviews</p>
          <h2 className="mt-4 font-display text-3xl font-medium tracking-tight text-balance md:text-4xl">
            What Our Customers Say
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            Read reviews from our satisfied customers or share your experience with Twyford Tiles Kenya.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {/* Review 1 */}
          <div className="rounded-xl border border-border bg-card p-6">
            <div className="flex items-center gap-1 mb-4">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star key={star} className="size-4 fill-amber-500 text-amber-500" aria-hidden="true" />
              ))}
            </div>
            <p className="text-sm text-muted-foreground mb-4">Posted 2 weeks ago</p>
            <p className="text-base leading-relaxed text-foreground mb-4">
              Excellent quality tiles and great customer service. The team helped me choose the perfect tiles for my bathroom renovation. Very impressed with the delivery and installation support.
            </p>
            <div className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-full bg-primary/10">
                <span className="text-sm font-semibold text-primary">JD</span>
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">John D.</p>
                <p className="text-xs text-muted-foreground">Nairobi</p>
              </div>
            </div>
          </div>

          {/* Review 2 */}
          <div className="rounded-xl border border-border bg-card p-6">
            <div className="flex items-center gap-1 mb-4">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star key={star} className="size-4 fill-amber-500 text-amber-500" aria-hidden="true" />
              ))}
            </div>
            <p className="text-sm text-muted-foreground mb-4">Posted 1 month ago</p>
            <p className="text-base leading-relaxed text-foreground mb-4">
              The marble effect tiles are absolutely stunning. I used them in my living room and they look exactly like real marble. WhatsApp ordering was so convenient and the team confirmed everything before delivery.
            </p>
            <div className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-full bg-primary/10">
                <span className="text-sm font-semibold text-primary">SK</span>
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">Sarah K.</p>
                <p className="text-xs text-muted-foreground">Mombasa</p>
              </div>
            </div>
          </div>

          {/* Review 3 */}
          <div className="rounded-xl border border-border bg-card p-6">
            <div className="flex items-center gap-1 mb-4">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star key={star} className="size-4 fill-amber-500 text-amber-500" aria-hidden="true" />
              ))}
            </div>
            <p className="text-sm text-muted-foreground mb-4">Posted 3 weeks ago</p>
            <p className="text-base leading-relaxed text-foreground mb-4">
              Professional service from start to finish. The team helped calculate the exact quantity I needed for my kitchen floor and even suggested grout color options. Tiles arrived on time and in perfect condition.
            </p>
            <div className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-full bg-primary/10">
                <span className="text-sm font-semibold text-primary">PM</span>
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">Peter M.</p>
                <p className="text-xs text-muted-foreground">Kisumu</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 text-center">
          <a
            href="https://wa.me/254135370940?text=Hello%20Twyford%20Tiles,%20I%20would%20like%20to%20share%20my%20review"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-primary px-8 text-sm font-medium text-primary transition-colors hover:bg-primary/5"
          >
            Share Your Review
          </a>
        </div>
      </div>
    </section>
  )
}
