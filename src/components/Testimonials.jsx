import testimonials from '../data/testimonials.json'
import TestimonialCard from './TestimonialCard'

export default function Testimonials() {
  const loop = [...testimonials, ...testimonials]

  return (
    <section id="testimonials" className="py-16 md:py-20 bg-soft overflow-hidden">
      <h2 className="section-title mb-10 text-center px-6 !text-primary dark:!text-accent">Kind Words from My Students</h2>

      <div className="marquee">
        <div className="marquee-track gap-5 pr-5">
          {loop.map((item, i) => (
            <TestimonialCard key={`${item.id}-${i}`} item={item} />
          ))}
        </div>
      </div>
    </section>
  )
}
