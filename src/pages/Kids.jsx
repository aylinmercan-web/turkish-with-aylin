import { useEffect } from "react";
import { setPageMeta } from "../utils/meta";
import { kidsMeta, kidsPoints } from "../data/kids";
import CheckList from "../components/CheckList";
import photo from "../assets/kids.jpg";

export default function Kids() {
  useEffect(() => {
    setPageMeta(kidsMeta.title, kidsMeta.description);
  }, []);

  return (
    <main>
      <section className="bg-hero px-6 py-14 md:py-20 text-white">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-10 items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent mb-4">
              For children
            </p>
            <h1 className="font-serif text-3xl md:text-5xl font-medium leading-tight mb-5">
              Turkish for Kids
            </h1>
            <p className="text-white/85 text-lg leading-relaxed mb-8">
              Fun online Turkish lessons for children, with flashcards, games
              and lots of speaking.
            </p>
            <a
              href="/#booking"
              className="inline-flex rounded-lg bg-accent px-6 py-3 font-bold text-deep shadow-md hover:bg-accent-light"
            >
              Book a Free Trial
            </a>
          </div>
          <img
            src={photo}
            alt="A young girl in an online lesson at her desk"
            className="w-full rounded-2xl shadow-lg"
          />
        </div>
      </section>

      <section className="px-6 py-14">
        <div className="max-w-3xl mx-auto">
          <h2 className="section-title mb-6 text-center">
            How the lessons work
          </h2>
          <CheckList items={kidsPoints} />
        </div>
      </section>
    </main>
  );
}
