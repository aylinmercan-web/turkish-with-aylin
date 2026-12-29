import { categoryOf, formatDate } from '../data/posts'

function LevelBadge({ level }) {
  if (!level) return null
  return (
    <span className="rounded-md bg-primary/10 px-2 py-0.5 text-xs font-extrabold text-brand dark:bg-primary/40">
      {level}
    </span>
  )
}

export function PostMeta({ post, long = false }) {
  return (
    <div className="flex flex-wrap items-center gap-2 text-xs text-muted">
      <LevelBadge level={post.level} />
      <span className="whitespace-nowrap">
        <span lang="tr" className="font-semibold text-brand">
          {categoryOf(post)?.tr}
        </span>{' '}
        · {categoryOf(post)?.en}
      </span>
      <span className="whitespace-nowrap">· {long ? `${post.minutes} min read` : `${post.minutes} min`}</span>
      {long && (
        <>
          <span>·</span>
          <span>{formatDate(post.date)}</span>
        </>
      )}
    </div>
  )
}

export default function PostCard({ post }) {
  return (
    <a
      href={`/blog/${post.slug}`}
      className="group flex flex-col bg-card rounded-2xl border border-line p-6 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
    >
      <div className="mb-3">
        <PostMeta post={post} />
      </div>
      <h3 lang={post.titleLang || post.lang || 'tr'} className="text-lg font-medium text-ink">
        {post.title}
      </h3>
      <p lang={(post.titleLang || post.lang) === 'en' ? 'tr' : 'en'} className="text-xs text-muted mb-3">{post.titleEn}</p>
      <p lang={post.lang || 'tr'} className="text-sm text-ink leading-relaxed flex-1">
        {post.summaryTr}
      </p>
      <span lang="tr" className="mt-4 text-sm font-semibold text-brand group-hover:underline">
        Oku · Read →
      </span>
    </a>
  )
}
