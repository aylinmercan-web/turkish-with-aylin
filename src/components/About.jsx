const facts = [
  'Teaching since 2016',
  'Teaching online since 2020',
  'Over 6,000 online lessons',
  'BA in Translation and Interpreting',
  'MA in Interpersonal Communication (thesis on cross-cultural communication)',
  'Certificate in Teaching Turkish as a Foreign Language',
  'Native speaker from Turkey',
]

export default function About() {
  return (
    <section id="about" className="px-6 py-16 md:py-20">
      <div className="max-w-3xl mx-auto">
        <p lang="tr" className="font-hand text-2xl text-primary dark:text-accent text-center mb-1">Merhaba, sevgili öğrencim…</p>
        <h2 className="section-title mb-6 text-center !text-primary dark:!text-accent">A Little Bit About Me</h2>

        <video
          controls
          playsInline
          preload="none"
          poster="/video/aylin-tanitim-v3-poster.jpg"
          className="w-full rounded-2xl shadow-lg border border-line mb-8 bg-black aspect-video"
        >
          <source src="/video/aylin-tanitim-v3.mp4" type="video/mp4" />
        </video>

        <ul className="flex flex-wrap justify-center gap-2 mb-8">
          {facts.map((f) => (
            <li key={f} className="rounded-full bg-mint border border-line px-3 py-1 text-xs font-semibold text-brand">
              {f}
            </li>
          ))}
        </ul>

        <div className="space-y-4 text-ink leading-relaxed">
          <p>
            I'm a qualified Turkish teacher and communication coach with a Master's degree in Interpersonal
            Communication. I started teaching in 2016, teaching English and French at language schools, small tutoring
            centres and in private lessons. Later I moved on to teaching Turkish, and I've been teaching it online since
            2020. I still love what I do. I grew up in İzmir and spent many of my adult years in İstanbul.
          </p>
          <p>
            My lessons are interactive and focus on speaking, to build your <strong>confidence</strong> and{' '}
            <strong>fluency</strong>. I use course books and online materials, with a cross-cultural approach, and
            I plan every lesson around your goals. And yes, we laugh a lot: humor is one of my favourite teaching tools.
          </p>
          <p>
            Learning a language isn't always easy, but I'll support you every step of the way. All you need is to
            take the first step and keep learning a little every day!
          </p>
        </div>
      </div>
    </section>
  )
}
