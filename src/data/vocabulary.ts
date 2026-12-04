import { VocabWord } from '../types/vocabulary';
import { LevelId } from '../types/grammar';

export const VOCAB_WORDS: VocabWord[] = [
  // ================= JUNIOR (10) =================
  {
    id: 'v-jr-borrow',
    level: 'junior',
    word: 'borrow',
    partOfSpeech: 'verb',
    ipa: '/ˈbɒr.oʊ/',
    phoneticHint: 'BOR-oh',
    meaning: 'To take and use something from someone for a short time, then give it back.',
    memoryTip: 'You BORROW FROM someone (take in), and you LEND TO someone (give out).',
    forms: [
      { label: 'Base', word: 'borrow' },
      { label: 'Past / V3', word: 'borrowed' },
      { label: '-ing', word: 'borrowing' },
      { label: 'Noun (Person)', word: 'borrower' }
    ],
    synonyms: ['take temporarily', 'use for a bit'],
    antonyms: ['lend', 'return'],
    collocations: ['borrow a pen', 'borrow money', 'borrow from a library'],
    conversation: {
      situation: 'In class or at the office',
      speakerA: 'Could I borrow your charger for twenty minutes?',
      speakerB: 'Sure! Just put it back on my desk when you are done.'
    }
  },
  {
    id: 'v-jr-schedule',
    level: 'junior',
    word: 'schedule',
    partOfSpeech: 'noun / verb',
    ipa: '/ˈskɛdʒ.uːl/',
    phoneticHint: 'SKED-jool (US) / SHED-yool (UK)',
    meaning: 'A plan that lists times when events, classes, or tasks happen.',
    memoryTip: 'Think of your daily calendar grid — "on schedule" means right on time!',
    forms: [
      { label: 'Noun', word: 'schedule' },
      { label: 'Plural', word: 'schedules' },
      { label: 'Past Verb', word: 'scheduled' },
      { label: 'Adjective', word: 'scheduled' }
    ],
    synonyms: ['timetable', 'plan', 'agenda', 'calendar'],
    collocations: ['busy schedule', 'on schedule', 'ahead of schedule'],
    conversation: {
      situation: 'Planning a coffee meetup',
      speakerA: 'What does your schedule look like on Thursday afternoon?',
      speakerB: 'I am free after 3 p.m. — let’s meet then!'
    }
  },
  {
    id: 'v-jr-prefer',
    level: 'junior',
    word: 'prefer',
    partOfSpeech: 'verb',
    ipa: '/prɪˈfɜːr/',
    phoneticHint: 'pri-FUR',
    meaning: 'To like one thing or choice more than another.',
    memoryTip: 'Say "prefer A TO B" (not "than"): "I prefer tea to coffee."',
    forms: [
      { label: 'Base', word: 'prefer' },
      { label: 'Past / V3', word: 'preferred (double r!)' },
      { label: 'Noun', word: 'preference' },
      { label: 'Adjective', word: 'preferable' }
    ],
    synonyms: ['favor', 'like better', 'choose', 'lean toward'],
    antonyms: ['dislike', 'reject'],
    collocations: ['prefer tea to coffee', 'would prefer to', 'personal preference'],
    conversation: {
      situation: 'Ordering lunch with a friend',
      speakerA: 'Do you want to sit inside or on the patio?',
      speakerB: 'I prefer sitting outside when the weather is breezy.'
    }
  },
  {
    id: 'v-jr-remind',
    level: 'junior',
    word: 'remind',
    partOfSpeech: 'verb',
    ipa: '/rɪˈmaɪnd/',
    phoneticHint: 'ri-MYND',
    meaning: 'To help someone remember something so they do not forget.',
    memoryTip: 'RE-MIND = put something back into someone’s mind! Remember: "remind someone TO do / OF something".',
    forms: [
      { label: 'Base', word: 'remind' },
      { label: 'Past / V3', word: 'reminded' },
      { label: 'Noun', word: 'reminder' }
    ],
    synonyms: ['prompt', 'jog someone’s memory', 'notify'],
    antonyms: ['forget'],
    collocations: ['remind me to call', 'a gentle reminder', 'remind me of home'],
    conversation: {
      situation: 'Getting ready to leave',
      speakerA: 'Please remind me to lock the back door before we head out.',
      speakerB: 'Got it — I’ll set a quick reminder on my phone.'
    }
  },
  {
    id: 'v-jr-recommend',
    level: 'junior',
    word: 'recommend',
    partOfSpeech: 'verb',
    ipa: '/ˌrɛk.əˈmɛnd/',
    phoneticHint: 'rek-uh-MEND',
    meaning: 'To suggest that something is good and worth trying.',
    memoryTip: 'Use in restaurants and travel: "What do you recommend?"',
    forms: [
      { label: 'Base', word: 'recommend' },
      { label: 'Past / V3', word: 'recommended' },
      { label: 'Noun', word: 'recommendation' }
    ],
    synonyms: ['suggest', 'advise', 'endorse', 'propose'],
    collocations: ['highly recommend', 'recommend a restaurant', 'ask for a recommendation'],
    conversation: {
      situation: 'At a neighborhood café',
      speakerA: 'It is my first time here — what pastry do you recommend?',
      speakerB: 'I highly recommend the almond croissant; it just came out of the oven!'
    }
  },
  {
    id: 'v-jr-comfortable',
    level: 'junior',
    word: 'comfortable',
    partOfSpeech: 'adjective',
    ipa: '/ˈkʌmf.tə.bəl/',
    phoneticHint: 'KUMF-tuh-bul (3 syllables!)',
    meaning: 'Feeling relaxed, cozy, and free from physical or mental stress.',
    memoryTip: 'Notice the silent "or" in fast speech — natives say "KUMF-ter-bul", not "com-for-ta-ble".',
    forms: [
      { label: 'Adjective', word: 'comfortable' },
      { label: 'Opposite', word: 'uncomfortable' },
      { label: 'Adverb', word: 'comfortably' },
      { label: 'Noun / Verb', word: 'comfort' }
    ],
    synonyms: ['cozy', 'relaxed', 'at ease', 'pleasant'],
    antonyms: ['uncomfortable', 'awkward', 'tense'],
    collocations: ['feel comfortable', 'comfortable shoes', 'make yourself comfortable'],
    conversation: {
      situation: 'Welcoming a guest home',
      speakerA: 'Come on in and make yourself comfortable on the sofa!',
      speakerB: 'Thanks! Your living room feels so warm and cozy.'
    }
  },
  {
    id: 'v-jr-polite',
    level: 'junior',
    word: 'polite',
    partOfSpeech: 'adjective',
    ipa: '/pəˈlaɪt/',
    phoneticHint: 'puh-LYT',
    meaning: 'Showing good manners, kindness, and respect toward others.',
    memoryTip: 'Saying "please", "thank you", and "excuse me" are polite habits.',
    forms: [
      { label: 'Adjective', word: 'polite' },
      { label: 'Opposite', word: 'impolite / rude' },
      { label: 'Adverb', word: 'politely' },
      { label: 'Noun', word: 'politeness' }
    ],
    synonyms: ['courteous', 'respectful', 'well-mannered', 'gracious'],
    antonyms: ['rude', 'impolite'],
    collocations: ['polite request', 'polite smile', 'politely decline'],
    conversation: {
      situation: 'Talking about a coworker',
      speakerA: 'Our new receptionist is always so polite to visitors.',
      speakerB: 'Yes, she greets everyone politely even on busy mornings.'
    }
  },
  {
    id: 'v-jr-explain',
    level: 'junior',
    word: 'explain',
    partOfSpeech: 'verb',
    ipa: '/ɪkˈspleɪn/',
    phoneticHint: 'ik-SPLAYN',
    meaning: 'To make an idea or situation clear and easy to understand.',
    memoryTip: 'Never say "explain me"! Say "explain it TO me" (verb + thing + TO + person).',
    forms: [
      { label: 'Base', word: 'explain' },
      { label: 'Past / V3', word: 'explained' },
      { label: 'Noun', word: 'explanation' },
      { label: 'Adjective', word: 'explanatory' }
    ],
    synonyms: ['clarify', 'describe', 'break down', 'spell out'],
    antonyms: ['confuse', 'complicate'],
    collocations: ['explain clearly', 'explain to someone', 'a simple explanation'],
    conversation: {
      situation: 'Asking for help with directions',
      speakerA: 'Could you explain to me how to transfer to Line 2?',
      speakerB: 'Of course! Just follow the green signs downstairs.'
    }
  },
  {
    id: 'v-jr-decide',
    level: 'junior',
    word: 'decide',
    partOfSpeech: 'verb',
    ipa: '/dɪˈsaɪd/',
    phoneticHint: 'di-SYD',
    meaning: 'To choose what you are going to do after thinking about options.',
    memoryTip: 'Verb = deCIDE (with D), Noun = deCISION (with S).',
    forms: [
      { label: 'Base', word: 'decide' },
      { label: 'Past / V3', word: 'decided' },
      { label: 'Noun', word: 'decision' },
      { label: 'Adjective', word: 'decisive' }
    ],
    synonyms: ['choose', 'make up your mind', 'pick', 'determine'],
    antonyms: ['hesitate', 'waver'],
    collocations: ['make a decision', 'decide on a date', 'hard to decide'],
    conversation: {
      situation: 'Choosing a weekend trip',
      speakerA: 'Have you decided where to go for the long weekend?',
      speakerB: 'Not yet — it is a tough decision between the mountains and the coast!'
    }
  },
  {
    id: 'v-jr-arrive',
    level: 'junior',
    word: 'arrive',
    partOfSpeech: 'verb',
    ipa: '/əˈraɪv/',
    phoneticHint: 'uh-RYV',
    meaning: 'To reach the place you were traveling toward.',
    memoryTip: 'Use "arrive AT" for buildings/stations (at the airport) and "arrive IN" for cities/countries (in Tokyo). Never "arrive to"!',
    forms: [
      { label: 'Base', word: 'arrive' },
      { label: 'Past / V3', word: 'arrived' },
      { label: 'Noun', word: 'arrival' }
    ],
    synonyms: ['reach', 'get to', 'show up', 'turn up'],
    antonyms: ['depart', 'leave'],
    collocations: ['arrive on time', 'arrive at the station', 'arrival time'],
    conversation: {
      situation: 'Texting after a flight',
      speakerA: 'Just letting you know we arrived in Seoul safely!',
      speakerB: 'Awesome! What time do you arrive at the hotel?'
    }
  },

  // ================= INTERMEDIATE (10) =================
  {
    id: 'v-int-clarify',
    level: 'intermediate',
    word: 'clarify',
    partOfSpeech: 'verb',
    ipa: '/ˈklær.ɪ.faɪ/',
    phoneticHint: 'KLAIR-uh-fy',
    meaning: 'To make a confusing point clearer by giving extra detail.',
    memoryTip: 'CLAR-ify = make CLEAR! Great polite word for meetings and emails.',
    forms: [
      { label: 'Base', word: 'clarify' },
      { label: 'Past / V3', word: 'clarified' },
      { label: 'Noun', word: 'clarification' },
      { label: 'Adjective', word: 'clear' }
    ],
    synonyms: ['explain', 'clear up', 'spell out', 'elaborate'],
    antonyms: ['confuse', 'blur'],
    collocations: ['just to clarify', 'clarify a question', 'need clarification'],
    conversation: {
      situation: 'Confirming details on a call',
      speakerA: 'Just to clarify, is our presentation on Tuesday or Wednesday morning?',
      speakerB: 'Good catch — it is Wednesday at 10 a.m.'
    }
  },
  {
    id: 'v-int-convenient',
    level: 'intermediate',
    word: 'convenient',
    partOfSpeech: 'adjective',
    ipa: '/kənˈviːn.jənt/',
    phoneticHint: 'kun-VEEN-yunt',
    meaning: 'Easy to use, close by, or fitting nicely into your schedule without trouble.',
    memoryTip: 'Careful: People aren’t "convenient" — TIMES, PLACES, and TOOLS are convenient! ("Whenever it is convenient for you.")',
    forms: [
      { label: 'Adjective', word: 'convenient' },
      { label: 'Opposite', word: 'inconvenient' },
      { label: 'Adverb', word: 'conveniently' },
      { label: 'Noun', word: 'convenience' }
    ],
    synonyms: ['handy', 'practical', 'accessible', 'well-timed'],
    antonyms: ['inconvenient', 'awkward', 'troublesome'],
    collocations: ['convenient location', 'at your convenience', 'convenient time'],
    conversation: {
      situation: 'Rescheduling a meeting',
      speakerA: 'Would 4 p.m. be convenient for you to jump on a quick call?',
      speakerB: 'Yes, 4 p.m. works great — very convenient right after my class.'
    }
  },
  {
    id: 'v-int-appreciate',
    level: 'intermediate',
    word: 'appreciate',
    partOfSpeech: 'verb',
    ipa: '/əˈpriː.ʃi.eɪt/',
    phoneticHint: 'uh-PREE-shee-ayt',
    meaning: 'To be genuinely grateful for something, or to recognize its value.',
    memoryTip: 'Say "I appreciate IT / your help" — always put a noun or "-ing" after appreciate, never "I appreciate you to help".',
    forms: [
      { label: 'Base', word: 'appreciate' },
      { label: 'Past / V3', word: 'appreciated' },
      { label: 'Noun', word: 'appreciation' },
      { label: 'Adjective', word: 'appreciative' }
    ],
    synonyms: ['value', 'be grateful for', 'thank', 'treasure'],
    antonyms: ['take for granted', 'undervalue'],
    collocations: ['really appreciate', 'appreciate your patience', 'show appreciation'],
    conversation: {
      situation: 'Thanking a teammate',
      speakerA: 'Thanks for covering my shift yesterday — I really appreciate it!',
      speakerB: 'Anytime! Happy to help out.'
    }
  },
  {
    id: 'v-int-compromise',
    level: 'intermediate',
    word: 'compromise',
    partOfSpeech: 'noun / verb',
    ipa: '/ˈkɒm.prə.maɪz/',
    phoneticHint: 'KOM-pruh-myz',
    meaning: 'An agreement where both sides give up a little so everyone is happy.',
    memoryTip: 'Meet halfway! "Reach a compromise" = find middle ground.',
    forms: [
      { label: 'Noun / Verb', word: 'compromise' },
      { label: 'Past / V3', word: 'compromised' },
      { label: 'Adjective', word: 'uncompromising' }
    ],
    synonyms: ['meet halfway', 'middle ground', 'settle', 'trade-off'],
    antonyms: ['stand firm', 'refuse'],
    collocations: ['reach a compromise', 'willing to compromise', 'healthy compromise'],
    conversation: {
      situation: 'Choosing dinner with roommates',
      speakerA: 'I want spicy noodles and you want pizza — how do we compromise?',
      speakerB: 'Let’s get Thai food tonight and pizza on Friday!'
    }
  },
  {
    id: 'v-int-hesitate',
    level: 'intermediate',
    word: 'hesitate',
    partOfSpeech: 'verb',
    ipa: '/ˈhɛz.ɪ.teɪt/',
    phoneticHint: 'HEZ-uh-tayt',
    meaning: 'To pause briefly because you feel unsure or nervous.',
    memoryTip: 'Super useful polite phrase: "Don’t hesitate to ask!" (Feel totally free to ask).',
    forms: [
      { label: 'Base', word: 'hesitate' },
      { label: 'Past / V3', word: 'hesitated' },
      { label: 'Noun', word: 'hesitation' },
      { label: 'Adjective', word: 'hesitant' }
    ],
    synonyms: ['pause', 'hold back', 'waver', 'think twice'],
    antonyms: ['rush in', 'act immediately'],
    collocations: ['don’t hesitate to reach out', 'without hesitation', 'hesitate before speaking'],
    conversation: {
      situation: 'Onboarding a new colleague',
      speakerA: 'If anything in the guide looks unclear, don’t hesitate to message me.',
      speakerB: 'Thank you — that makes me feel much more comfortable!'
    }
  },
  {
    id: 'v-int-reliable',
    level: 'intermediate',
    word: 'reliable',
    partOfSpeech: 'adjective',
    ipa: '/rɪˈlaɪ.ə.bəl/',
    phoneticHint: 'ri-LY-uh-bul',
    meaning: 'Someone or something you can trust to work well or keep promises every time.',
    memoryTip: 'RELY + ABLE = able to be relied on!',
    forms: [
      { label: 'Adjective', word: 'reliable' },
      { label: 'Opposite', word: 'unreliable' },
      { label: 'Noun', word: 'reliability' },
      { label: 'Verb', word: 'rely (on)' }
    ],
    synonyms: ['dependable', 'trustworthy', 'consistent', 'solid'],
    antonyms: ['unreliable', 'flaky', 'inconsistent'],
    collocations: ['reliable source', 'reliable friend', 'reliable public transit'],
    conversation: {
      situation: 'Recommending a mechanic',
      speakerA: 'Do you know a reliable car repair shop around here?',
      speakerB: 'Yes, try Oak Street Auto — they are honest and super dependable.'
    }
  },
  {
    id: 'v-int-overwhelmed',
    level: 'intermediate',
    word: 'overwhelmed',
    partOfSpeech: 'adjective',
    ipa: '/ˌoʊ.vərˈwɛlmd/',
    phoneticHint: 'oh-vur-WELMD',
    meaning: 'Feeling buried under too much work, emotion, or information at once.',
    memoryTip: '-ED for how YOU feel ("I feel overwhelmed"); -ING for the cause ("The workload is overwhelming").',
    forms: [
      { label: 'Feeling (-ed)', word: 'overwhelmed' },
      { label: 'Cause (-ing)', word: 'overwhelming' },
      { label: 'Verb', word: 'overwhelm' },
      { label: 'Adverb', word: 'overwhelmingly' }
    ],
    synonyms: ['swamped', 'stressed out', 'overloaded', 'flooded'],
    antonyms: ['calm', 'in control', 'unfazed'],
    collocations: ['feel overwhelmed by', 'overwhelmingly positive', 'overwhelmed with gratitude'],
    conversation: {
      situation: 'Checking in during finals week',
      speakerA: 'How are you holding up with three exams tomorrow?',
      speakerB: 'Honestly, a bit overwhelmed, so I am tackling one chapter at a time.'
    }
  },
  {
    id: 'v-int-flexible',
    level: 'intermediate',
    word: 'flexible',
    partOfSpeech: 'adjective',
    ipa: '/ˈflɛk.sə.bəl/',
    phoneticHint: 'FLEK-suh-bul',
    meaning: 'Able to bend easily, or willing to change plans when needed.',
    memoryTip: 'Useful in scheduling: "I’m flexible!" means "Any time works for me."',
    forms: [
      { label: 'Adjective', word: 'flexible' },
      { label: 'Opposite', word: 'inflexible / rigid' },
      { label: 'Noun', word: 'flexibility' },
      { label: 'Verb', word: 'flex' }
    ],
    synonyms: ['adaptable', 'open-minded', 'accommodating', 'versatile'],
    antonyms: ['rigid', 'stubborn', 'strict'],
    collocations: ['flexible hours', 'be flexible about', 'schedule flexibility'],
    conversation: {
      situation: 'Booking a hair appointment',
      speakerA: 'We have openings at 10 a.m. or 2:30 p.m. — which is better?',
      speakerB: 'I am pretty flexible today, so let’s go with 2:30 p.m.'
    }
  },
  {
    id: 'v-int-anticipate',
    level: 'intermediate',
    word: 'anticipate',
    partOfSpeech: 'verb',
    ipa: '/ænˈtɪs.ɪ.peɪt/',
    phoneticHint: 'an-TIS-uh-payt',
    meaning: 'To expect something before it happens and prepare for it.',
    memoryTip: 'More active than "expect": you see it coming AND get ready for it.',
    forms: [
      { label: 'Base', word: 'anticipate' },
      { label: 'Past / V3', word: 'anticipated' },
      { label: 'Noun', word: 'anticipation' },
      { label: 'Adjective', word: 'anticipated' }
    ],
    synonyms: ['expect', 'foresee', 'predict', 'look forward to'],
    antonyms: ['be caught off guard'],
    collocations: ['anticipate a problem', 'eagerly anticipated', 'in anticipation of'],
    conversation: {
      situation: 'Planning a holiday road trip',
      speakerA: 'We left at 6 a.m. because we anticipated heavy highway traffic.',
      speakerB: 'Smart move — the roads are usually packed by 9!'
    }
  },
  {
    id: 'v-int-emphasize',
    level: 'intermediate',
    word: 'emphasize',
    partOfSpeech: 'verb',
    ipa: '/ˈɛm.fə.saɪz/',
    phoneticHint: 'EM-fuh-syz',
    meaning: 'To give special importance or extra attention to a point.',
    memoryTip: 'Careful: Do NOT say "emphasize ON something". Just "emphasize something"!',
    forms: [
      { label: 'Base', word: 'emphasize' },
      { label: 'Past / V3', word: 'emphasized' },
      { label: 'Noun', word: 'emphasis (on)' },
      { label: 'Adjective', word: 'emphatic' }
    ],
    synonyms: ['highlight', 'stress', 'underline', 'underscore'],
    antonyms: ['downplay', 'ignore'],
    collocations: ['emphasize the importance', 'place emphasis on', 'cannot emphasize enough'],
    conversation: {
      situation: 'Giving feedback on a resume',
      speakerA: 'Make sure you emphasize your teamwork skills in the top summary.',
      speakerB: 'Good idea — I will highlight the cross-team launch right at the top.'
    }
  },

  // ================= ADVANCED (10) =================
  {
    id: 'v-adv-articulate',
    level: 'advanced',
    word: 'articulate',
    partOfSpeech: 'verb / adjective',
    ipa: '/ɑːrˈtɪk.jə.leɪt/',
    phoneticHint: 'ar-TIK-yuh-layt (verb) / -lut (adj)',
    meaning: 'To express complex thoughts clearly and fluently (or describe someone who speaks well).',
    memoryTip: 'Two pronunciations! Ends in "-ayt" as a verb ("articulate your point"), and "-ut" as an adjective ("an articulate speaker").',
    forms: [
      { label: 'Verb / Adj', word: 'articulate' },
      { label: 'Adverb', word: 'articulately' },
      { label: 'Noun', word: 'articulation' },
      { label: 'Opposite', word: 'inarticulate' }
    ],
    synonyms: ['eloquent', 'express clearly', 'verbalize', 'well-spoken'],
    antonyms: ['mumble', 'inarticulate', 'vague'],
    collocations: ['articulate a vision', 'remarkably articulate', 'struggle to articulate'],
    conversation: {
      situation: 'After a team debate',
      speakerA: 'Nina really articulated the customer’s perspective during the review.',
      speakerB: 'She did — she is always so articulate under pressure.'
    }
  },
  {
    id: 'v-adv-candid',
    level: 'advanced',
    word: 'candid',
    partOfSpeech: 'adjective',
    ipa: '/ˈkæn.dɪd/',
    phoneticHint: 'KAN-did',
    meaning: 'Open, honest, and straightforward — even when the truth is delicate.',
    memoryTip: '"To be candid with you..." is a polished conversation opener before giving honest feedback.',
    forms: [
      { label: 'Adjective', word: 'candid' },
      { label: 'Adverb', word: 'candidly' },
      { label: 'Noun', word: 'candor' }
    ],
    synonyms: ['frank', 'straightforward', 'forthright', 'honest'],
    antonyms: ['evasive', 'guarded', 'insincere'],
    collocations: ['candid feedback', 'candid conversation', 'speak candidly'],
    conversation: {
      situation: '1-on-1 mentorship chat',
      speakerA: 'Do you want polite encouragement or candid feedback on the pitch?',
      speakerB: 'Please be candid — I want to catch any weak spots before Friday.'
    }
  },
  {
    id: 'v-adv-subtle',
    level: 'advanced',
    word: 'subtle',
    partOfSpeech: 'adjective',
    ipa: '/ˈsʌt.əl/',
    phoneticHint: 'SUT-ul (the "b" is completely silent!)',
    meaning: 'Small, delicate, or understated — not obvious at first glance, yet meaningful.',
    memoryTip: 'NEVER pronounce the "b"! It rhymes with "shuttle" → "SUT-ul".',
    forms: [
      { label: 'Adjective', word: 'subtle' },
      { label: 'Adverb', word: 'subtly' },
      { label: 'Noun', word: 'subtlety' }
    ],
    synonyms: ['understated', 'nuanced', 'delicate', 'faint'],
    antonyms: ['obvious', 'blatant', 'heavy-handed'],
    collocations: ['subtle difference', 'subtle hint', 'subtle shift in tone'],
    conversation: {
      situation: 'Discussing a film or recipe',
      speakerA: 'Did you notice the subtle hint of cardamom in the espresso?',
      speakerB: 'Yes! It’s barely there, yet it completely transforms the finish.'
    }
  },
  {
    id: 'v-adv-pragmatic',
    level: 'advanced',
    word: 'pragmatic',
    partOfSpeech: 'adjective',
    ipa: '/præɡˈmæt.ɪk/',
    phoneticHint: 'prag-MAT-ik',
    meaning: 'Focused on practical, realistic results rather than abstract ideals.',
    memoryTip: 'Think PRAG-matic = PRAC-tical! Great compliment for problem-solvers.',
    forms: [
      { label: 'Adjective', word: 'pragmatic' },
      { label: 'Adverb', word: 'pragmatically' },
      { label: 'Noun', word: 'pragmatism' },
      { label: 'Person', word: 'pragmatist' }
    ],
    synonyms: ['practical', 'realistic', 'down-to-earth', 'sensible'],
    antonyms: ['idealistic', 'impractical'],
    collocations: ['pragmatic approach', 'pragmatic solution', 'stay pragmatic'],
    conversation: {
      situation: 'Trimming project scope',
      speakerA: 'Idealism is nice, but what is the pragmatic path before next week’s launch?',
      speakerB: 'Let’s ship the core search first and save dark mode for version 1.1.'
    }
  },
  {
    id: 'v-adv-resilient',
    level: 'advanced',
    word: 'resilient',
    partOfSpeech: 'adjective',
    ipa: '/rɪˈzɪl.jənt/',
    phoneticHint: 'ri-ZIL-yunt',
    meaning: 'Able to bounce back quickly from setbacks, stress, or difficulty.',
    memoryTip: 'A rubber ball or bamboo bending in wind and springing right back is resilient.',
    forms: [
      { label: 'Adjective', word: 'resilient' },
      { label: 'Adverb', word: 'resiliently' },
      { label: 'Noun', word: 'resilience' }
    ],
    synonyms: ['adaptable', 'tough', 'buoyant', 'hardy'],
    antonyms: ['fragile', 'brittle', 'vulnerable'],
    collocations: ['remarkably resilient', 'build resilience', 'resilient mindset'],
    conversation: {
      situation: 'Reflecting on a tough year',
      speakerA: 'Even after losing two key clients, the team stayed remarkably resilient.',
      speakerB: 'Agreed — their resilience turned that setback into a fresh strategy.'
    }
  },
  {
    id: 'v-adv-ambiguous',
    level: 'advanced',
    word: 'ambiguous',
    partOfSpeech: 'adjective',
    ipa: '/æmˈbɪɡ.ju.əs/',
    phoneticHint: 'am-BIG-yoo-us',
    meaning: 'Having more than one possible meaning; unclear or open to interpretation.',
    memoryTip: '"AMBI-" means BOTH (like ambidextrous) — an ambiguous phrase can mean BOTH A and B!',
    forms: [
      { label: 'Adjective', word: 'ambiguous' },
      { label: 'Opposite', word: 'unambiguous' },
      { label: 'Adverb', word: 'ambiguously' },
      { label: 'Noun', word: 'ambiguity' }
    ],
    synonyms: ['vague', 'unclear', 'open-ended', 'cryptic'],
    antonyms: ['explicit', 'crystal clear', 'unambiguous'],
    collocations: ['ambiguous wording', 'leave no ambiguity', 'deliberately ambiguous'],
    conversation: {
      situation: 'Reviewing a contract clause',
      speakerA: 'The phrase "reasonable notice" feels a bit ambiguous — does that mean 24 hours or a week?',
      speakerB: 'Let’s make it unambiguous and write "48 hours’ written notice".'
    }
  },
  {
    id: 'v-adv-alleviate',
    level: 'advanced',
    word: 'alleviate',
    partOfSpeech: 'verb',
    ipa: '/əˈliː.vi.eɪt/',
    phoneticHint: 'uh-LEE-vee-ayt',
    meaning: 'To make pain, stress, or a difficult problem less severe (without always erasing it completely).',
    memoryTip: 'Notice "LEV" (light, like levitate/elevate) — alleviate makes a heavy burden feel lighter!',
    forms: [
      { label: 'Base', word: 'alleviate' },
      { label: 'Past / V3', word: 'alleviated' },
      { label: 'Noun', word: 'alleviation' }
    ],
    synonyms: ['ease', 'relieve', 'soften', 'mitigate'],
    antonyms: ['aggravate', 'worsen', 'intensify'],
    collocations: ['alleviate stress', 'alleviate traffic', 'alleviate concerns'],
    conversation: {
      situation: 'Discussing customer wait times',
      speakerA: 'Adding an express pickup lane should alleviate the morning rush.',
      speakerB: 'Definitely — it won’t eliminate lines completely, but it will ease the bottleneck.'
    }
  },
  {
    id: 'v-adv-corroborate',
    level: 'advanced',
    word: 'corroborate',
    partOfSpeech: 'verb',
    ipa: '/kəˈrɒb.ə.reɪt/',
    phoneticHint: 'kuh-ROB-uh-rayt',
    meaning: 'To confirm or back up a claim, story, or theory with independent evidence.',
    memoryTip: 'Used in journalism, science, and discussions: two witnesses corroborate each other.',
    forms: [
      { label: 'Base', word: 'corroborate' },
      { label: 'Past / V3', word: 'corroborated' },
      { label: 'Noun', word: 'corroboration' },
      { label: 'Adjective', word: 'corroborating' }
    ],
    synonyms: ['confirm', 'substantiate', 'verify', 'back up'],
    antonyms: ['contradict', 'refute'],
    collocations: ['corroborate a story', 'corroborating evidence', 'data corroborates'],
    conversation: {
      situation: 'Comparing analytics with user interviews',
      speakerA: 'Our survey results corroborate what users told us in last week’s interviews.',
      speakerB: 'Great — having independent data back it up gives us real confidence.'
    }
  },
  {
    id: 'v-adv-meticulous',
    level: 'advanced',
    word: 'meticulous',
    partOfSpeech: 'adjective',
    ipa: '/məˈtɪk.jə.ləs/',
    phoneticHint: 'muh-TIK-yoo-lus',
    meaning: 'Showing extreme care and precision about every tiny detail.',
    memoryTip: 'Positive precision! Use it for designers, chefs, editors, or careful planners.',
    forms: [
      { label: 'Adjective', word: 'meticulous' },
      { label: 'Adverb', word: 'meticulously' },
      { label: 'Noun', word: 'meticulousness' }
    ],
    synonyms: ['thorough', 'painstaking', 'scrupulous', 'exacting'],
    antonyms: ['sloppy', 'careless', 'haphazard'],
    collocations: ['meticulous attention to detail', 'meticulously organized', 'meticulous planning'],
    conversation: {
      situation: 'Praising a colleague’s design',
      speakerA: 'Look at the spacing and typography in Maya’s deck — she is so meticulous.',
      speakerB: 'Truly, every single slide is meticulously aligned.'
    }
  },
  {
    id: 'v-adv-eloquent',
    level: 'advanced',
    word: 'eloquent',
    partOfSpeech: 'adjective',
    ipa: '/ˈɛl.ə.kwənt/',
    phoneticHint: 'EL-uh-kwunt',
    meaning: 'Fluent, expressive, and emotionally persuasive in speech or writing.',
    memoryTip: 'Articulate = clear; Eloquent = clear + moving/persuasive!',
    forms: [
      { label: 'Adjective', word: 'eloquent' },
      { label: 'Adverb', word: 'eloquently' },
      { label: 'Noun', word: 'eloquence' },
      { label: 'Opposite', word: 'ineloquent' }
    ],
    synonyms: ['expressive', 'persuasive', 'fluent', 'silver-tongued'],
    antonyms: ['inarticulate', 'halting'],
    collocations: ['eloquent speech', 'put it eloquently', 'eloquent tribute'],
    conversation: {
      situation: 'Leaving a keynote talk',
      speakerA: 'That closing story was one of the most eloquent speeches I have heard all year.',
      speakerB: 'She captured everyone’s feelings so eloquently in just two minutes.'
    }
  }
];

export function getVocabByLevel(level: LevelId | 'all'): VocabWord[] {
  if (level === 'all') return VOCAB_WORDS;
  return VOCAB_WORDS.filter((w) => w.level === level);
}
