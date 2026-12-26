import profilFoto from '../../assets/profil.jpeg'

export default function LessonInfo({ lesson }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8 mb-5 px-1 max-w-3xl mx-auto">
      <div className="flex items-center gap-3 flex-shrink-0">
        <img src={profilFoto} alt="Aylin Mercan" width="56" height="56" className="h-14 w-14 rounded-full object-cover object-top" />
        <div>
          <p className="font-serif text-lg font-medium text-ink leading-tight">Aylin Mercan</p>
          <p className="text-xs text-muted">Turkish Teacher &amp; Communication Coach</p>
        </div>
      </div>

      <div className="sm:border-l border-line sm:pl-8">
        <p className="text-sm font-semibold text-ink">
          {[lesson.title, lesson.duration, lesson.price !== 'Free' && lesson.price, 'Live on Zoom'].filter(Boolean).join(' · ')}
        </p>
        <p className="text-sm text-muted leading-relaxed">{lesson.text}</p>
      </div>
    </div>
  )
}
