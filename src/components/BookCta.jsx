export default function BookCta() {
  return (
    <section className="px-6 py-16 md:py-20 bg-hero text-white">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="font-serif text-3xl md:text-4xl font-medium mb-3">Ready to start speaking Turkish?</h2>
        <p className="text-white/85 mb-8">Your first 25-minute lesson is free. We'll talk about your goals and plan your lessons.</p>
        <a href="/book" className="inline-flex rounded-lg bg-accent px-6 py-3 font-bold text-deep shadow-md hover:bg-accent-light">
          Book a Free Trial →
        </a>
      </div>
    </section>
  )
}
