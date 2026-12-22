export interface TimelineMilestone {
  date: string;
  label: string;
}

export interface MissedConversationEntry {
  date: string;
  paragraphs: string[];
  highlight?: boolean;
}

export const PIN_GATE_COPY = {
  eyebrow: 'A PRIVATE STORY',
  quote: '"Some stories are meant to be read by one person."',
  prompt: 'ENTER THE FOUR-DIGIT PIN',
  error: 'That PIN does not open this story.',
};

export const INTRO_COPY = {
  name: 'NANDHINI.',
  openingLine: 'You probably thought that chapter ended a long time ago.',
  secondLine: 'But I never really stopped writing it.',
  subLine:
    'Two years. Countless memories. A thousand unsent conversations. And one person I still want to know more about.',
  credit: 'A STORY BY BHARGAV',
  years: '2024 — 2026',
};

export const CHAPTER_ONE = {
  label: 'CHAPTER ONE — BEFORE EVERYTHING',
  title: 'Before Everything Changed',
  paragraphs: [
    "We weren't strangers.",
    'We were good friends before any of this happened.',
    'Somewhere along the way, I started seeing you differently.',
    "It wasn't something I planned. It just happened.",
    'You were my type. There was something about your nature and the way you were that made me feel differently about you.',
    "But I didn't immediately express everything I felt.",
    "I always believed that some things should happen at the right time. I didn't want to force a situation or rush something that wasn't ready.",
    'I remember those ten days in May 2024 when we played badminton.',
    'It might have been just a few ordinary days for you, but I still remember them.',
    'And yes, I still have that shuttlecock.',
    'It is on my computer desk even today.',
    "Maybe you won't understand why I kept something so small for so long.",
    'But some memories become special because of the person associated with them.',
  ],
};

export const CHAPTER_TWO = {
  label: 'CHAPTER TWO — NOVEMBER 2024',
  transitionDate: 'NOVEMBER 2024.',
  title: 'The First Time I Said It',
  paragraphs: [
    'In November 2024, I finally confessed my feelings.',
    'It took me around five months to make that decision.',
    "I wasn't someone who could easily express what was going on inside.",
    'I remember your response.',
    'You told me that you thought we were good friends.',
    "I understood that you didn't feel the same way at that moment.",
    "I won't pretend that it was easy for me, but I respected your response.",
    "I didn't want to turn our friendship into something uncomfortable.",
    'Still, what I felt was genuine.',
    "I didn't know then how much life was going to change over the next two years.",
    'But I remember how this story started.',
  ],
};

export const CHAPTER_THREE = {
  label: 'CHAPTER THREE — THE THINGS I WAS BUILDING',
  title: 'While Life Was Moving Forward',
  paragraphsBeforeTimeline: [
    'In May 2025, I started working seriously on KAATY.',
    'Those initial months were exhausting.',
    'I worked almost 14 hours a day.',
    'There was coding, testing, fixing bugs, planning, managing responsibilities and trying to turn an idea into something real.',
    'On December 24, 2025, I registered Benvora Groups Private Limited with my co-founder.',
    'I became the Managing Director of Benvora Groups.',
    'Slowly, things that once existed only in our plans started becoming real.',
    'After months of work, we launched KAATY on April 2, 2026.',
    'May came with improvements and expansion.',
    'I was building a company, managing responsibilities and learning how difficult it is to create something from scratch.',
  ],
  paragraphsAfterTimeline: [
    'But there was something else I was carrying.',
    'An apology I never properly gave you.',
    'A conversation I never completed.',
  ],
  timeline: [
    { date: 'MAY 2025', label: 'KAATY DEVELOPMENT' },
    { date: 'DECEMBER 24, 2025', label: 'BENVORA REGISTERED' },
    { date: 'APRIL 2, 2026', label: 'KAATY LAUNCH' },
    { date: 'MAY 2026', label: 'EXPANSION' },
  ] satisfies TimelineMilestone[],
};

export const CHAPTER_FOUR = {
  label: 'CHAPTER FOUR — THE APOLOGY',
  title: 'Something I Should Have Explained Earlier',
  paragraphs: [
    'Before I continue, I owe you a genuine apology.',
    "I'm extremely sorry for what I said when I texted you from my main account.",
    'I blamed you for things that happened and made it sound like everything was because of you.',
    "That wasn't fair.",
    'At that point, KAATY was in its early stages. I was working almost 14 hours a day and was mentally and physically exhausted.',
    'But none of that was your fault.',
    "I wasn't mature enough to express what I was going through.",
    "Instead of communicating properly, I said things I shouldn't have.",
    "I've thought about that conversation many times.",
    "I wanted to explain what was happening, but I couldn't find the right opportunity or the right words.",
    "I don't want to justify my mistakes.",
    "I just want you to know that I recognise them, and I'm genuinely sorry.",
  ],
};

export const CHAPTER_FIVE = {
  label: 'CHAPTER FIVE — ALL THOSE MISSED CONVERSATIONS',
  title: "I Kept Hoping We'd Meet",
  entries: [
    {
      date: 'JUNE 2026',
      paragraphs: ['I thought things would finally settle down, and I could meet you.'],
    },
    {
      date: 'JULY 2026',
      paragraphs: [
        "I had to undergo facial surgery. Recovery took away a lot of my energy, and things didn't work out.",
      ],
    },
    {
      date: 'AUGUST 2026',
      paragraphs: ['I returned to work and kept thinking about having that conversation.'],
    },
    {
      date: 'SEPTEMBER 18, 2026',
      highlight: true,
      paragraphs: [
        "I came to your college because I wanted to meet you. You weren't there that day.",
        'I started thinking about creating a natural opportunity for us to talk.',
        'I explored bringing KAATY to your college and connected with Lexis because I knew you were associated with it.',
        'I spoke to people and even discussed a possible KAATY deployment with the director.',
        "I want to be honest: I didn't have an independent business reason to approach Lexis or CMR. Meeting you was a significant personal reason behind those efforts.",
        "I had also asked my female friends for advice because I genuinely didn't know the right way to approach you after everything that had happened.",
      ],
    },
    {
      date: 'OCTOBER 2026',
      paragraphs: ["I came to your college again, hoping to meet you. But we didn't get that opportunity."],
    },
    {
      date: 'NOVEMBER 2, 2026',
      highlight: true,
      paragraphs: [
        'I came during your mid-examination period.',
        'I spent time there and met some of your friends.',
        'Later, I saw you near the shop, sitting across from the main entrance.',
        'I got nervous and walked away.',
        'That moment stayed in my mind.',
        "When I reached home, I texted you that I'd seen you.",
        'I came again the following day, mentioning a director meeting, but honestly, my main reason was to meet you.',
      ],
    },
    {
      date: 'DECEMBER 2026',
      paragraphs: [
        'I came again, but later discovered through your story that you were on a trip.',
        'Another missed opportunity.',
      ],
    },
  ] satisfies MissedConversationEntry[],
  closingParagraphs: [
    'There were many moments when I wanted to text you.',
    'But I also understood that you had your own space and your own life.',
    "I didn't want to repeatedly message you or make you uncomfortable.",
    'I chose to respect those boundaries.',
    "But respecting your space didn't mean my feelings had disappeared.",
    'I was still carrying the same feelings I had in 2024.',
  ],
};

export const CHAPTER_SIX = {
  label: 'CHAPTER SIX — TWO YEARS, ONE FEELING',
  title: 'What Never Really Changed',
  paragraphs: [
    'I think a thousand times before making important decisions.',
    'My career and the person I choose to share my life with are both important to me.',
    'I spent these years building something of my own.',
    'But I want you to understand something.',
    "I'm not telling you about Benvora or KAATY to impress you.",
    'I want you to know the person behind those achievements.',
    'Someone who has dreams, responsibilities, mistakes, ambitions and a lot more to learn.',
    'I remember your birthday, February 11, 2007.',
    'I remember those ten days of badminton.',
    'I still have that shuttlecock.',
    'I remember little things that probably seemed ordinary at the time.',
    'And there are so many reasons I like you.',
    'Your nature. Your personality. The similarities I see between us.',
    "I don't want to make you a character in an imaginary perfect love story.",
    'I want to know the real you.',
    'Your ambitions, your opinions, your happiness, your struggles and everything that makes you Nandhini.',
    'I want to be someone who supports your growth, celebrates your achievements and takes care of you through actions rather than empty promises.',
    "I don't want a temporary connection.",
    'I want something genuine, consistent and meaningful.',
  ],
};

export const CHAPTER_SEVEN = {
  label: 'CHAPTER SEVEN — THE CONFESSION',
  sentences: [
    "Now, after everything I've written, I want to tell you something directly.",
    "I'm not confused about my feelings.",
    "I'm not here because I'm bored, lonely or looking for someone to fill an empty space.",
    "I've had more than two years to understand what I feel.",
    'And I know what I want.',
    'I want you in my life.',
    'I want to know you beyond the memories we have.',
    'I want to have conversations that last longer than we planned.',
    'I want to hear about your day.',
    'I want to celebrate your achievements.',
    'I want to support your ambitions.',
    'I want to be someone you can trust.',
    'And if life gives us the opportunity, I genuinely want to build something meaningful together.',
    'I know that words are easy.',
    "I'm not asking you to believe every sentence just because I've written it beautifully.",
    "I'd rather show you through consistency, communication, patience and the way I treat you.",
    'I want to make you feel valued, respected and cared for.',
    'Not just today, but through ordinary days too.',
    'I spent two years building a future for myself.',
    'And somewhere in that future, I always imagined meeting you again.',
    'Nandhini,',
    'I love you.',
    "And I'm finally telling you without hiding behind anything.",
  ],
};

export const INVITATION_COPY = {
  lead: "Maybe we don't need another year of missed conversations.",
  questionLead: 'Can we meet?',
  paragraphs: [
    'Just you and me. Somewhere peaceful. Maybe a cafe, a coffee and an honest conversation.',
    "I want to hear your story too. I want to know who you've become, and I want you to know who I've become.",
    "I don't want to keep this as a story written on a website.",
    "I'd like the chance to turn it into a real conversation.",
  ],
  finalQuestion: 'NANDHINI, SHALL WE MEET?',
  ctaLabel: "Let's have that coffee ☕",
  footnote: 'One conversation. No pressure. Just honesty.',
};

export const SIGNATURE_COPY = {
  preface: 'With all the honesty I should have had from the beginning.',
  signature: 'Bhargav.',
  date: 'December 2026',
};
