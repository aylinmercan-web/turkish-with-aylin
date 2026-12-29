export default function AboutTeaser() {
  return (
    <section className="px-6 py-16 md:py-20">
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        <a href="/about" className="block">
          <img src="/video/aylin-tanitim-v3-poster.jpg" alt="Aylin Mercan" className="w-full rounded-2xl shadow-lg border border-line" />
        </a>
        <div>
          <p lang="tr" className="font-hand text-2xl text-primary dark:text-accent mb-1">Merhaba, sevgili öğrencim…</p>
          <h2 className="section-title mb-4">A Little Bit About Me</h2>
          <p className="text-ink leading-relaxed mb-6">
            I'm a qualified Turkish teacher and communication coach. I've been teaching since 2016, and teaching Turkish online since 2020, to students
            from all around the world. My lessons focus on speaking, to build your confidence and fluency.
          </p>
          <a href="/about" className="btn-primary">More about me →</a>
        </div>
      </div>
    </section>
  )
}
