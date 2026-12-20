export const levels = ['A1', 'A2', 'B1', 'B2', 'C1']

export const levelInfo = {
  Beginner: {
    name: 'Beginner',
    text: 'You are just starting out. A1 lessons will give you the basics: greetings, numbers, everyday phrases and simple sentences.',
  },
  A1: {
    name: 'Beginner',
    text: 'You know the basics: simple sentences, present tense and everyday words. Next step: past and future tenses, and talking about your day.',
  },
  A2: {
    name: 'Elementary',
    text: 'You can talk about your day, your plans and your past in simple sentences. Next step: longer sentences and connecting your ideas.',
  },
  B1: {
    name: 'Intermediate',
    text: 'You can handle most everyday situations and tell a story. Next step: complex sentences, conditionals and speaking more naturally.',
  },
  B2: {
    name: 'Upper intermediate',
    text: 'You can follow and join real conversations on many topics. Next step: formal Turkish, idioms and fine details of meaning.',
  },
  C1: {
    name: 'Advanced',
    text: 'Your Turkish is strong and flexible. Lessons at this level focus on style, fluency and the Turkish you hear in the news and in books.',
  },
}

export const questions = [
  { level: 'A1', prompt: 'Ben öğretmen___.', options: ['im', 'sın', 'dir', 'iz'] },
  { level: 'A1', prompt: 'Kitap masa___.', options: ['masada', 'masadan', 'masaya', 'masanın'] },
  { level: 'A1', prompt: 'Ali çay içmiyor, kahve ___.', options: ['içiyor', 'içiyorum', 'içiyorsun', 'içiyoruz'] },
  { level: 'A1', prompt: 'Evde iki ___ var.', options: ['kedi', 'kediler', 'kediyi', 'kedinin'] },
  { level: 'A1', prompt: 'Hangisi diğerlerinden farklı?', options: ['masa', 'elma', 'muz', 'armut'] },
  { level: 'A1', prompt: '"Teşekkür ederim." – "___"', options: ['Rica ederim', 'Günaydın', 'Görüşürüz', 'Hoş geldiniz'] },

  { level: 'A2', prompt: 'Dün akşam sinemaya ___.', options: ['gittim', 'gidiyorum', 'gideceğim', 'giderim'] },
  { level: 'A2', prompt: 'Yarın hava güzel olursa pikniğe ___.', options: ['gideceğiz', 'gittik', 'gidiyorduk', 'gitmiştik'] },
  { level: 'A2', prompt: 'Bu çanta senin ___ daha büyük.', options: ['çantandan', 'çantanda', 'çantana', 'çantanın'] },
  { level: 'A2', prompt: 'Türkçe ___ istiyorum.', options: ['öğrenmek', 'öğreniyorum', 'öğrendim', 'öğrenecek'] },
  { level: 'A2', prompt: 'Hesabı ___ misiniz?', options: ['getirir', 'yapar', 'eder', 'alır'] },
  { level: 'A2', prompt: 'Çok yoruldum, biraz ___ istiyorum.', options: ['dinlenmek', 'koşmak', 'çalışmak', 'temizlemek'] },

  { level: 'B1', prompt: 'Ödevimi ___ sonra televizyon izledim.', options: ['bitirdikten', 'bitirince', 'bitirmeden', 'bitirerek'] },
  { level: 'B1', prompt: 'Geçen yaz ___ otel çok güzeldi.', options: ['kaldığımız', 'kalan', 'kaldık', 'kalmak'] },
  { level: 'B1', prompt: 'Eğer daha erken ___, otobüsü kaçırmazdık.', options: ['çıksaydık', 'çıkarsak', 'çıktık', 'çıkıyoruz'] },
  { level: 'B1', prompt: 'Eve geldiğimde annem yemeği çoktan ___.', options: ['hazırlamıştı', 'hazırlayacak', 'hazırlıyor', 'hazırlar'] },
  { level: 'B1', prompt: 'Toplantı yarına ___.', options: ['ertelendi', 'uzatıldı', 'bekletildi', 'kaldırıldı'] },
  { level: 'B1', prompt: '"Yarın kesin gelirim" diye ___ veremem, belki işim çıkar.', options: ['söz', 'ders', 'kulak', 'emek'] },

  { level: 'B2', prompt: 'Sınava hiç çalışmadığı ___ yüksek not aldı.', options: ['halde', 'için', 'kadar', 'gibi'] },
  { level: 'B2', prompt: 'Doktor, ilacı günde iki kez ___ gerektiğini söyledi.', options: ['almam', 'almamı', 'aldığımı', 'alacağımı'] },
  { level: 'B2', prompt: 'Bu kadar para harcayıp yeni telefon ___, eskisini tamir ettirmeyi tercih ederim.', options: ['almaktansa', 'alınca', 'alırken', 'almadan'] },
  { level: 'B2', prompt: 'Bu köprü 19. yüzyılda bir padişah tarafından ___.', options: ['yaptırılmıştır', 'yaptırmıştır', 'yapmıştır', 'yapılmışlar'] },
  { level: 'B2', prompt: 'Bu konuda kimseye ___ vermek zorunda değilim.', options: ['hesap', 'yol', 'göz', 'ayak'] },
  { level: 'B2', prompt: 'Ekonomik kriz nedeniyle birçok şirket ___ gitti.', options: ['iflasa', 'zarara', 'borca', 'batıya'] },

  { level: 'C1', prompt: 'Ekonomistler ___, fiyatlar artmaya devam ediyor.', options: ['tartışadursun', 'tartışsalar', 'tartışınca', 'tartışarak'] },
  { level: 'C1', prompt: 'Onu tanıdığım ___, böyle bir şey yapacağını sanmıyorum.', options: ['kadarıyla', 'halde', 'üzere', 'takdirde'] },
  { level: 'C1', prompt: 'O kadar tartışmadan sonra, sanki hiçbir şey ___ gülümsüyordu.', options: ['olmamışçasına', 'olmadığından', 'olmayınca', 'olmaksızın'] },
  { level: 'C1', prompt: 'Proje, bütçe yetersiz ___ zamanında tamamlandı.', options: ['olmakla birlikte', 'olduğundan', 'olunca', 'olacağına'] },
  { level: 'C1', prompt: 'Yaptığı açıklamalar kamuoyunda büyük ___ uyandırdı.', options: ['yankı', 'ses', 'gürültü', 'iz'] },
  { level: 'C1', prompt: 'Bu sorunun çözümü için henüz ___ bir adım atılmadı.', options: ['somut', 'katı', 'sert', 'yoğun'] },
]

export const displayLevel = (result) => (levels.includes(result) ? result : 'A1')

export function scoreTest(answers) {
  const byLevel = Object.fromEntries(levels.map((l) => [l, 0]))
  questions.forEach((q, i) => {
    if (answers[i] === q.options[0]) byLevel[q.level] += 1
  })
  let result = 'Beginner'
  for (const l of levels) {
    if (byLevel[l] >= 4) result = l
    else break
  }
  const total = Object.values(byLevel).reduce((a, b) => a + b, 0)
  return { result, byLevel, total }
}
