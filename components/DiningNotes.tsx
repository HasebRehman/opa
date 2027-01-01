/** Surcharge, kids menu and allergy notes shown under the feast and lunch menus. */
export default function DiningNotes({ className = '' }: { className?: string }) {
  return (
    <section aria-label="Before you book" className={`text-charcoal ${className}`}>
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 sm:py-20 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20">
        <div>
          <h2 className="text-2xl sm:text-[1.7rem] font-serif leading-tight">Good to know</h2>
          <p className="mt-3 text-base leading-relaxed text-pretty">
            10% weekend surcharge, 20% on public holidays. Card payment surcharge applies.
          </p>
          <p className="mt-2 text-base leading-relaxed">Kids menu available on request.</p>
        </div>
        <div>
          <h2 className="text-2xl sm:text-[1.7rem] font-serif leading-tight">Allergies and dietary needs</h2>
          <p className="mt-3 text-base leading-relaxed text-pretty">
            Please tell our staff before you order. We cater for you as best we can, but the decision to
            consume a meal is the responsibility of the diner. Nuts, seafood, shellfish, sesame seeds,
            wheat, flour, eggs, fungi and dairy products are all handled on this premises.
          </p>
        </div>
      </div>
    </section>
  );
}
