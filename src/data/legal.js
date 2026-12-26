import { site } from '../config'

const updated = '26 December 2026'
const email = site.email

export const legalPages = [
  {
    path: '/privacy-policy',
    label: 'Privacy Policy',
    title: 'Privacy Policy',
    description: 'How Turkish with Aylin collects, uses and protects your personal information, and the rights you have under KVKK and the GDPR.',
    updated,
    intro: [
      `This page explains what personal information I collect on turkishwithaylin.com, why I collect it and what you can do about it. I’m Aylin Mercan, a Turkish teacher based in Türkiye, and I’m responsible for your information (the “data controller”). You can reach me at ${email}.`,
    ],
    sections: [
      {
        heading: 'What I collect and why',
        list: [
          'When you book a lesson or a free trial: your name, email, time zone, lesson time and anything you write in the form. I use it to arrange and give your lesson.',
          'When you download a free guide or take the level test: your email address and test result. I use it to send you the guide or your result.',
          'When you join the Word of the Day list or a waitlist: your email address. I use it to send only the emails you asked for.',
          'When you write to me by email or WhatsApp: your contact details and message. I use them to answer you.',
          'When you take lessons with me: lesson notes, homework and payment records. I use them to teach you and to keep the records the law requires.',
        ],
      },
      {
        paragraphs: [
          'I only send the Word of the Day and updates if you say yes. You can unsubscribe with the link in any email. I never sell your information.',
        ],
      },
      {
        heading: 'Legal reasons',
        paragraphs: [
          'I use your information because you asked me for a service, because you gave your consent (for example, for emails), because the law requires it (for example, payment records), or because I have a fair reason to run and protect my site.',
        ],
      },
      {
        heading: 'Who else handles it',
        paragraphs: ['I use these services to run the site and my lessons. They only get what they need for their job:'],
        list: [
          'Cloudflare: website hosting and security',
          'FormSubmit: delivering the messages you send through the site’s forms to my inbox',
          'Brevo: the Word of the Day and other emails',
          'Cal.com: lesson bookings',
          'Zoom: live lessons',
          'WhatsApp: messages, if you choose to write to me there',
          'iyzico: payments. I don’t see or keep your card number.',
          'YouTube: videos shown in some blog posts (loaded in privacy-enhanced mode)',
        ],
      },
      {
        paragraphs: [
          'Some of these companies store data outside your country, including outside Türkiye and the European Union. These transfers rely on legal safeguards such as the providers’ standard data protection contracts or, where needed, your explicit consent.',
        ],
      },
      {
        heading: 'How long I keep it',
        list: [
          'Mailing list: until you unsubscribe',
          'Messages and trial lesson requests: up to 12 months after our last contact',
          'Lesson and payment records: as long as the law requires',
        ],
      },
      {
        heading: 'Cookies and storage',
        paragraphs: [
          'The site doesn’t use advertising or tracking cookies. It only saves small settings in your browser, such as light or dark mode.',
          'Some services on the site, such as the booking calendar (Cal.com), Cloudflare security and embedded YouTube videos, may set their own cookies that they need to work.',
        ],
      },
      {
        heading: 'Children',
        paragraphs: [
          'If a student is under 18, a parent or guardian books the lessons and gives consent for the child’s information to be used. Please don’t let children send their information through the site themselves.',
        ],
      },
      {
        heading: 'Your rights',
        paragraphs: [
          'You can ask me to show, correct or delete your information, to stop using it, or to send you a copy. You can also take back your consent at any time. Write to me and I’ll answer within 30 days.',
          'These rights come from Türkiye’s data protection law (KVKK, Article 11) and, if you live in the EU or UK, from the GDPR. You can also complain to the Turkish Personal Data Protection Authority or to the authority in your country.',
        ],
      },
      {
        heading: 'Changes',
        paragraphs: ['If I change this policy, I’ll update the date at the top. If the change is important, I’ll tell the people on my mailing list.'],
      },
    ],
  },
  {
    path: '/terms',
    label: 'Terms & Conditions',
    title: 'Terms & Conditions',
    description: 'The rules for Turkish lessons with Aylin and for using turkishwithaylin.com: lessons, payments, packages, group classes and materials.',
    updated,
    intro: ['These are the rules for lessons and for using this site. By booking or paying for a lesson, you agree to them.'],
    sections: [
      {
        heading: 'Lessons',
        list: [
          'All lessons are live on Zoom. You need a stable internet connection.',
          'The free trial lesson is 25 minutes and is for new students, one per person.',
          'Lesson times are agreed with you and shown in your time zone when you book.',
          'If a student is under 18, a parent or guardian books the lessons and accepts these terms.',
        ],
      },
      {
        heading: 'Payments',
        list: [
          'Prices are shown on the site in US dollars. Lessons are paid for in advance.',
          'I send you a secure payment link. By paying, you agree to these terms and that your lessons can start within 14 days of payment.',
          'Cancellations and refunds follow the Cancellation & Refund Policy.',
        ],
      },
      {
        heading: 'Packages',
        list: [
          'A 10-lesson package is valid for 4 months from the day you buy it.',
          'Lessons not used within 4 months expire.',
        ],
      },
      {
        heading: 'Group classes',
        list: [
          'A group starts once a minimum of 4 students have enrolled.',
          'Group classes are paid monthly. Missed classes are not repeated or refunded, but you can ask me for the materials.',
          'If I have to cancel a group class, I’ll offer another time.',
        ],
      },
      {
        heading: 'Learning materials',
        paragraphs: [
          'The guides, worksheets, videos and texts on this site and in my lessons belong to Turkish with Aylin. You can use them for your own learning. Please don’t sell, copy or share them publicly.',
        ],
      },
      {
        heading: 'Recording',
        paragraphs: ['Please don’t record lessons without asking first. I won’t record you without asking either.'],
      },
      {
        heading: 'Results',
        paragraphs: [
          'I’ll do my best to help you reach your goal, but I can’t promise a certain level or exam result. That also depends on your practice.',
        ],
      },
      {
        heading: 'Law',
        paragraphs: [
          'These terms follow the laws of Türkiye. If you’re a consumer, you keep any rights your local law gives you.',
        ],
      },
      {
        heading: 'Questions',
        paragraphs: [`Write to me at ${email}.`],
      },
    ],
  },
  {
    path: '/cancellation-refund-policy',
    label: 'Cancellation & Refund Policy',
    title: 'Cancellation & Refund Policy',
    description: 'How to cancel or reschedule a Turkish lesson with Aylin, and when you can get a refund for private lessons, packages and group classes.',
    updated,
    intro: ['I want this to be simple and fair for both of us. Here’s how cancelling and refunds work.'],
    sections: [
      {
        heading: 'Cancelling or moving a private lesson',
        list: [
          'You can cancel or move a private lesson for free up to 24 hours before it starts.',
          'If you cancel later than that, the lesson counts as taken.',
          'If you’re late, I’ll wait 15 minutes. If you don’t join or let me know within 15 minutes, the lesson counts as taken.',
          'If I have to cancel, you choose: a new time or your money back for that lesson.',
        ],
      },
      {
        heading: 'Your 14-day right to cancel',
        paragraphs: [
          'You can cancel your purchase within 14 days of payment and get a full refund, as long as no lesson has taken place yet.',
          'When you pay, you agree that your lessons can start within these 14 days. Once your first lesson or class has taken place, the 14-day right to cancel ends for the lessons and classes already given.',
        ],
      },
      {
        heading: 'Packages',
        list: [
          'Within 14 days of payment and before your first lesson: full refund.',
          'After your first lesson: lessons already taken and lessons not used within 4 months are not refunded.',
        ],
      },
      {
        heading: 'Group classes',
        list: [
          'If the group doesn’t start because fewer than 4 students have enrolled, you get a full refund.',
          'Within 14 days of payment and before the first class: full refund.',
          'After the course has started: no refund, including for classes you miss.',
        ],
      },
      {
        heading: 'How to ask for a refund',
        paragraphs: [
          `Write to me at ${email} or on WhatsApp. I’ll send your refund within 14 days, using the same payment method you paid with.`,
        ],
      },
    ],
  },
  {
    path: '/distance-sales-agreement',
    label: 'Distance Sales Agreement',
    title: 'Distance Sales Agreement',
    description: 'The distance sales agreement for online Turkish lessons bought from Turkish with Aylin, under Turkish consumer law.',
    updated,
    intro: [
      'This agreement applies when you buy online Turkish lessons from me without meeting in person. It follows Türkiye’s Consumer Protection Law No. 6502 and the Regulation on Distance Contracts.',
    ],
    sections: [
      {
        heading: '1. Parties',
        list: [
          `Service provider: Aylin Mercan (Turkish with Aylin), Türkiye. Email: ${email}. Full postal address: sent to you in writing before payment.`,
          'Student: the person who books and pays for the lessons, with the name, email and contact details given at booking.',
        ],
      },
      {
        heading: '2. Subject',
        paragraphs: [
          'Live online Turkish lessons on Zoom: private lessons, lesson packages or group classes, as described on turkishwithaylin.com and agreed with you before payment.',
        ],
      },
      {
        heading: '3. Price and payment',
        list: [
          'The price, in US dollars and including all costs, is the one shown on the site or agreed in writing before payment.',
          'Payment is made in advance through a secure payment link (iyzico).',
        ],
      },
      {
        heading: '4. Performance',
        paragraphs: [
          'Lessons take place at the times agreed with you. The rules for cancelling, moving and missing lessons are in the Cancellation & Refund Policy, which is part of this agreement.',
        ],
      },
      {
        heading: '5. Right of withdrawal',
        paragraphs: [
          'You can withdraw from this agreement within 14 days of payment, without giving a reason and without paying any penalty, by writing to me by email or WhatsApp. I’ll refund you within 14 days.',
          'If, with your approval, the lessons start before the 14 days end, you can’t withdraw for the lessons already given (Regulation on Distance Contracts, Article 15).',
        ],
      },
      {
        heading: '6. Complaints and disputes',
        paragraphs: [
          'Please write to me first and I’ll do my best to solve the problem. If we can’t agree, consumers in Türkiye can apply to the Consumer Arbitration Committee or the Consumer Court, within the limits set each year by the Ministry of Trade. Consumers in other countries keep the rights their local law gives them.',
        ],
      },
      {
        heading: '7. Acceptance',
        paragraphs: [
          'You confirm that you read this agreement and the information above before paying. The agreement starts on the day of payment.',
        ],
      },
    ],
  },
]

export const legalPageFor = (path) => legalPages.find((p) => p.path === path)
