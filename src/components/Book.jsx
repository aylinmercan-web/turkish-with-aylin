import catCityCover from '../assets/cat-city-cover.jpg'
import caseCover from '../assets/hangi-durum-eki-cover.jpg'
import catCityA2Cover from '../assets/cat-city-a2-cover.jpg'
import { site } from '../config'

const catCityFeatures = [
  '8 short illustrated stories',
  'Picture dictionary and grammar notes',
  'Activities with an answer key',
  'English versions of the stories',
  'Audio for every story',
]

const caseFeatures = [
  'Turkish verbs and the case they take',
  'Colour-coded case endings',
  'Simple everyday examples, Turkish first',
  'Exercises with an answer key',
]

function Features({ items }) {
  return (
    <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2 mb-7">
      {items.map((f) => (
        <li key={f} className="flex gap-2 text-sm text-ink">
          <span className="text-brand font-bold">✓</span>
          {f}
        </li>
      ))}
    </ul>
  )
}

function AmazonLinks({ links }) {
  if (!links.paperback && !links.kindle) return null
  return (
    <div className="flex flex-wrap gap-3">
      {links.paperback && (
        <a href={links.paperback} target="_blank" rel="noopener noreferrer" className="btn-primary px-6">
          Paperback on Amazon
        </a>
      )}
      {links.kindle && (
        <a
          href={links.kindle}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center rounded-lg border-2 border-primary px-6 py-3 text-sm font-semibold text-primary dark:border-accent dark:text-accent transition-colors hover:bg-primary hover:text-white"
        >
          Kindle e-book
        </a>
      )}
    </div>
  )
}

function CatCity() {
  return (
    <div className="flex flex-col md:flex-row gap-10 md:gap-14 items-center">
      <img
        src={catCityCover}
        alt="Cat City İstanbul book cover"
        width="510"
        height="720"
        className="w-56 md:w-72 rounded-lg shadow-xl rotate-[-2deg] flex-shrink-0"
        loading="lazy"
      />

      <div lang="en">
        <p className="text-xs font-bold uppercase tracking-widest text-brand mb-2">A1 Turkish reader</p>
        <h3 className="text-3xl md:text-4xl font-medium text-ink mb-1">
          Cat City <span lang="tr">İstanbul</span>
        </h3>
        <p lang="tr" className="text-lg font-semibold text-brand mb-5">Simit'in Maceraları</p>

        <p className="text-ink leading-relaxed mb-5">
          Meet Simit, an orange street cat from Kadıköy. In eight short stories he shows you around his city, and
          you learn your first Turkish words and grammar along the way. Great for self-study or with a teacher.
        </p>

        <Features items={catCityFeatures} />

        <a href="/cat-city/dinle#bolum-1" className="inline-flex items-center gap-2 text-sm font-semibold text-brand underline mb-6">
          Listen to the stories, read by the author →
        </a>

        <AmazonLinks links={site.amazon.catCity} />
      </div>
    </div>
  )
}

function CatCityA2() {
  return (
    <div className="flex items-center gap-6 md:gap-8 bg-card border border-line rounded-2xl p-5 md:p-6 shadow-sm max-w-2xl mx-auto">
      <img
        src={catCityA2Cover}
        alt="Cat City İstanbul A2 book cover"
        width="600"
        height="849"
        className="w-24 md:w-32 rounded-md shadow-lg flex-shrink-0"
        loading="lazy"
      />
      <div lang="en">
        <span className="inline-block rounded-full bg-accent px-3 py-1 text-xs font-bold uppercase tracking-wide text-deep mb-2">
          <span lang="tr">Yakında</span> · Coming soon
        </span>
        <h3 className="text-xl md:text-2xl font-medium text-ink">
          Cat City <span lang="tr">İstanbul</span> · A2
        </h3>
        <p lang="tr" className="font-semibold text-brand mb-2">Simit'in Maceraları</p>
        <p className="text-sm text-ink leading-relaxed">
          Simit's adventures continue at A2 level, with new stories and audio read by the author.
        </p>
      </div>
    </div>
  )
}

function CaseBook() {
  return (
    <div className="flex flex-col md:flex-row-reverse gap-10 md:gap-14 items-center">
      <img
        src={caseCover}
        alt="Hangi Durum Eki? book cover"
        width="636"
        height="900"
        className="w-56 md:w-72 rounded-lg shadow-xl rotate-[2deg] flex-shrink-0"
        loading="lazy"
      />

      <div lang="en">
        <p className="text-xs font-bold uppercase tracking-widest text-brand mb-2">All levels · Turkish grammar</p>
        <h3 lang="tr" className="text-3xl md:text-4xl font-medium text-ink mb-1">Hangi Durum Eki?</h3>
        <p className="text-lg font-semibold text-brand mb-5">Which Grammatical Case?</p>

        <p className="text-ink leading-relaxed mb-5">
          <span lang="tr">Saate bakmak, köpekten korkmak, Ahmet'le evlenmek…</span> Which case does a Turkish verb
          take? This book answers the question my students ask me every week: 500 verbs, over 1,000 example sentences
          and 315 exercises.
        </p>

        <Features items={caseFeatures} />

        {(site.amazon.caseBook.paperback || site.amazon.caseBook.kindle) && (
          <div className="mb-8">
            <AmazonLinks links={site.amazon.caseBook} />
          </div>
        )}

        <a href="/free-guides#guide-case" className="text-sm font-semibold text-brand underline underline-offset-4 hover:no-underline">
          Not sure yet? Try 30 verbs free →
        </a>
      </div>
    </div>
  )
}

export default function Book() {
  return (
    <section id="book" className="px-6 py-16 md:py-20 bg-cream">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="section-title mb-1">My Books</h2>
          <p lang="tr" className="text-brand font-semibold">Kitaplarım</p>
        </div>
        <div className="space-y-16">
          <CatCity />
          <CatCityA2 />
          <CaseBook />
        </div>
      </div>
    </section>
  )
}
