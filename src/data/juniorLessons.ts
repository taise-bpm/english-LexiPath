import { Lesson } from '../types/grammar';

export const juniorLessons: Lesson[] = [
  {
    id: 'jr-nouns-articles',
    level: 'junior',
    order: 1,
    title: 'Nouns & Articles (a, an, the)',
    subtitle: 'Master singular, plural, and choosing between a, an, and the naturally.',
    estimatedMinutes: 6,
    tags: ['Articles', 'Countable', 'Basics'],
    learn: {
      bigIdea:
        'Articles are tiny signpost words placed before nouns. "A" and "an" introduce something general or new to the listener, while "the" points to a specific noun both you and the listener already know.',
      analogy:
        'Think of "a / an" as pointing into a crowded shelf ("hand me a pen — any pen"), and "the" as pointing with a laser ("hand me the blue pen on your desk").',
      whenToUse: [
        'Use "a" before singular countable nouns starting with a consonant sound (a book, a university).',
        'Use "an" before singular countable nouns starting with a vowel sound (an apple, an hour).',
        'Use "the" when there is only one (the sun), or when the listener already knows which one you mean.',
        'Use no article (zero article) for general plural nouns (Cats are cute) or uncountable nouns (Water is essential).'
      ],
      anatomy: [
        {
          label: 'New vs. Known Item',
          parts: [
            { text: 'I', role: 'Subject', explanation: 'The person doing the action.', color: 'blue' },
            { text: 'bought', role: 'Past Verb', explanation: 'Action completed in the past.', color: 'purple' },
            { text: 'an', role: 'Indefinite Article', explanation: 'Used before a vowel sound ("um-brel-la") for a new, unspecific item.', color: 'amber' },
            { text: 'umbrella', role: 'Singular Noun', explanation: 'Countable singular noun introduced for the first time.', color: 'emerald' },
            { text: 'because', role: 'Connector', explanation: 'Introduces the reason.', color: 'blue' },
            { text: 'the', role: 'Definite Article', explanation: 'Points to the specific sky above us — only one exists!', color: 'rose' },
            { text: 'sky turned dark.', role: 'Noun + Predicate', explanation: 'Completes the reason.', color: 'emerald' }
          ]
        },
        {
          label: 'Sound Rule Trap',
          parts: [
            { text: 'She waited', role: 'Subject + Verb', explanation: 'Who acted and what they did.', color: 'blue' },
            { text: 'an', role: 'Indefinite Article', explanation: 'Even though "hour" starts with "h", the "h" is silent — it sounds like "our" (vowel sound)!', color: 'amber' },
            { text: 'hour', role: 'Singular Noun', explanation: 'Pronounced /aʊər/, starting with a vowel sound.', color: 'emerald' },
            { text: 'at', role: 'Preposition', explanation: 'Indicates the place.', color: 'purple' },
            { text: 'a', role: 'Indefinite Article', explanation: '"University" starts with a "yoo" consonant sound (/j/), so it takes "a", not "an"!', color: 'rose' },
            { text: 'university.', role: 'Singular Noun', explanation: 'Pronounced /juːnɪˈvɜːrsəti/.', color: 'emerald' }
          ]
        }
      ],
      rules: [
        {
          title: 'Follow the SOUND, not the spelling',
          formula: 'a + consonant sound  |  an + vowel sound',
          explanation: 'Say the word out loud. If your mouth opens with a vowel sound (a, e, i, o, u sound), choose "an".',
          example: 'an honest person (silent h) • a European trip ("yoo" sound)'
        },
        {
          title: 'First mention vs. Second mention',
          formula: 'a/an (new) → the (known)',
          explanation: 'Introduce a noun with a/an, then switch to "the" once your listener knows which one.',
          example: 'I saw a dog in the park. The dog was chasing a ball.'
        },
        {
          title: 'General plurals & uncountables stay bare',
          formula: 'Ø + plural / uncountable noun (general)',
          explanation: 'Do not put "the" when talking about things in general.',
          example: 'Coffee wakes me up. Dogs are loyal friends.'
        }
      ],
      commonMistakes: [
        {
          wrong: 'She is an university student.',
          right: 'She is a university student.',
          why: '"University" begins with a "y" consonant sound (/juː/), so use "a".'
        },
        {
          wrong: 'The love is important in life.',
          right: 'Love is important in life.',
          why: 'Abstract or uncountable ideas used in general do not take "the".'
        },
        {
          wrong: 'I need advice from an friend.',
          right: 'I need advice from a friend.',
          why: '"Friend" starts with /f/ (consonant sound), and "advice" is uncountable (no "an advice").'
        }
      ],
      quickCheck: {
        id: 'jr-na-qc',
        type: 'mcq',
        prompt: 'Choose the natural sentence:',
        options: [
          'He gave me a useful advice before the exam.',
          'He gave me an useful advice before the exam.',
          'He gave me useful advice before the exam.',
          'He gave me the useful advices before an exam.'
        ],
        correctIndex: 2,
        explanation: '"Advice" is uncountable in English (never "an advice" or "advices"), and "the exam" refers to a specific upcoming exam.'
      }
    },
    practice: {
      labPrompt: 'Toggle how the noun is used and watch how the article changes:',
      labVariants: [
        {
          id: 'v1',
          group: 'Specificity',
          label: 'Any pen (new)',
          sentence: 'Could you pass me a pen from your bag?',
          highlight: 'a pen',
          note: 'You do not care which pen — any singular countable pen works.'
        },
        {
          id: 'v2',
          group: 'Specificity',
          label: 'Known pen (specific)',
          sentence: 'Could you pass me the pen next to your laptop?',
          highlight: 'the pen',
          note: 'Both speakers can identify the exact pen being pointed out.'
        },
        {
          id: 'v3',
          group: 'Sound Rule',
          label: 'Silent "h" (hour)',
          sentence: 'The train arrives in an hour.',
          highlight: 'an hour',
          note: '"Hour" begins with a vowel sound (/aʊər/), so "an" glides smoothly.'
        },
        {
          id: 'v4',
          group: 'Sound Rule',
          label: 'Consonant "y" sound',
          sentence: 'Wearing a uniform keeps things simple.',
          highlight: 'a uniform',
          note: '"Uniform" starts with a /j/ ("yoo") consonant sound, so use "a".'
        },
        {
          id: 'v5',
          group: 'General Plural',
          label: 'All cats in general',
          sentence: 'Cats love sleeping in sunny spots.',
          highlight: 'Cats',
          note: 'No article is used when speaking about plural things in general.'
        }
      ],
      contexts: [
        {
          title: 'At a Café',
          setting: 'Ordering breakfast with a friend',
          lines: [
            {
              speaker: 'Maya',
              segments: [
                { text: 'I’d love ' },
                { text: 'a croissant', highlight: true, tip: 'First mention — any fresh croissant from the tray.' },
                { text: ' and ' },
                { text: 'an espresso', highlight: true, tip: '"Espresso" starts with a vowel sound /e/, so we use "an".' },
                { text: '.' }
              ]
            },
            {
              speaker: 'Leo',
              segments: [
                { text: 'Great choice! ' },
                { text: 'The croissants', highlight: true, tip: 'Refers specifically to the croissants at this café.' },
                { text: ' here are always warm, and ' },
                { text: 'coffee', highlight: true, tip: 'General uncountable noun — no article needed!' },
                { text: ' gives me energy.' }
              ]
            }
          ]
        },
        {
          title: 'Quick Story',
          setting: 'Finding something lost',
          lines: [
            {
              segments: [
                { text: 'Yesterday I found ' },
                { text: 'a wallet', highlight: true, tip: 'Introduced for the first time with "a".' },
                { text: ' on ' },
                { text: 'the sidewalk', highlight: true, tip: 'Specific sidewalk the narrator was walking on.' },
                { text: '. Inside ' },
                { text: 'the wallet', highlight: true, tip: 'Second mention! Now we know which wallet, so "a" becomes "the".' },
                { text: ', there was ' },
                { text: 'an ID card', highlight: true, tip: '"ID" starts with the vowel sound /aɪ/ ("eye-dee"), so use "an"!' },
                { text: '.' }
              ]
            }
          ]
        }
      ]
    },
    exercises: [
      {
        id: 'jr-na-1',
        type: 'mcq',
        prompt: 'My sister works as ___ engineer in Toronto.',
        options: ['a', 'an', 'the', 'no article'],
        correctIndex: 1,
        explanation: 'Jobs take an indefinite article (a/an), and "engineer" starts with a vowel sound (/ɛ/).'
      },
      {
        id: 'jr-na-2',
        type: 'fill',
        promptBefore: 'Wait for me! I will be ready in',
        promptAfter: 'hour.',
        hint: 'a / an / the',
        wordBank: ['a', 'an', 'the'],
        acceptedAnswers: ['an'],
        explanation: 'The "h" in "hour" is silent, so it starts with a vowel sound → "an hour".'
      },
      {
        id: 'jr-na-3',
        type: 'mcq',
        prompt: 'Look up! ___ moon looks huge tonight.',
        options: ['A', 'An', 'The', 'No article'],
        correctIndex: 2,
        explanation: 'There is only one moon in our sky, so we always use "the moon".'
      },
      {
        id: 'jr-na-4',
        type: 'reorder',
        instruction: 'Arrange the tiles to form a correct sentence:',
        words: ['adopted', 'They', 'a', 'rescue', 'cute', 'dog.'],
        correctSentence: 'They adopted a cute rescue dog.',
        explanation: 'Article ("a") comes before adjectives ("cute rescue") and the singular noun ("dog").'
      },
      {
        id: 'jr-na-5',
        type: 'fix',
        instruction: 'Tap the word or phrase with an article mistake, then fix it:',
        segments: [
          { text: 'I always drink ' },
          { text: 'the water', isError: true },
          { text: ' when I feel thirsty.' }
        ],
        correctionOptions: ['water', 'a water', 'an water'],
        correctOptionIndex: 0,
        explanation: 'When speaking about water in general (uncountable noun), drop "the": "I always drink water".'
      },
      {
        id: 'jr-na-6',
        type: 'fill',
        promptBefore: 'I saw a stray cat outside.',
        promptAfter: 'cat looked very hungry.',
        hint: 'Second mention article',
        wordBank: ['A', 'An', 'The'],
        acceptedAnswers: ['The', 'the'],
        explanation: 'Because the cat was already introduced in the first sentence, use "The" on the second mention.'
      }
    ]
  },
  {
    id: 'jr-pronouns-possessives',
    level: 'junior',
    order: 2,
    title: 'Pronouns & Possessives',
    subtitle: 'Stop confusing I/me, my/mine, and its/it’s in everyday speech.',
    estimatedMinutes: 6,
    tags: ['Pronouns', 'Possessives', 'Apostrophes'],
    learn: {
      bigIdea:
        'Pronouns replace nouns so we do not repeat names over and over. English changes the pronoun depending on whether it DOES the action (subject), RECEIVES the action (object), or OWNS something (possessive).',
      analogy:
        'Subject pronouns (I, she, they) are the drivers of the sentence. Object pronouns (me, her, them) are the passengers.',
      whenToUse: [
        'Subject pronouns (I, you, he, she, it, we, they) go BEFORE the verb: "She called me."',
        'Object pronouns (me, you, him, her, it, us, them) go AFTER a verb or preposition: "Give it to him."',
        'Possessive adjectives (my, your, his, her, its, our, their) sit BEFORE a noun: "That is my phone."',
        'Possessive pronouns (mine, yours, his, hers, ours, theirs) stand ALONE without a noun: "That phone is mine."'
      ],
      anatomy: [
        {
          label: 'Subject vs. Object vs. Possessive',
          parts: [
            { text: 'She', role: 'Subject Pronoun', explanation: 'Performs the action ("lent"). Never say "Her lent".', color: 'blue' },
            { text: 'lent', role: 'Verb', explanation: 'The action connecting giver and receiver.', color: 'purple' },
            { text: 'me', role: 'Object Pronoun', explanation: 'Receives the action after the verb "lent".', color: 'emerald' },
            { text: 'her', role: 'Possessive Adjective', explanation: 'Modifies the noun "notebook" (always followed by a noun).', color: 'amber' },
            { text: 'notebook.', role: 'Noun', explanation: 'The thing being owned.', color: 'rose' }
          ]
        },
        {
          label: 'Stand-Alone Possessive Pronoun',
          parts: [
            { text: 'Your', role: 'Possessive Adjective', explanation: 'Stands in front of the noun "seat".', color: 'amber' },
            { text: 'seat is', role: 'Noun + Verb', explanation: 'What we are talking about.', color: 'blue' },
            { text: 'by the window,', role: 'Prepositional Phrase', explanation: 'Location of the seat.', color: 'purple' },
            { text: 'and', role: 'Conjunction', explanation: 'Joins two clauses.', color: 'blue' },
            { text: 'mine', role: 'Possessive Pronoun', explanation: 'Replaces "my seat" completely — never add a noun after "mine"!', color: 'emerald' },
            { text: 'is over there.', role: 'Verb + Location', explanation: 'Completes the comparison.', color: 'rose' }
          ]
        }
      ],
      rules: [
        {
          title: 'The "Remove the other person" trick',
          formula: 'Sara and I / Sara and me → test without "Sara and"',
          explanation: 'Drop the other person’s name to hear instantly whether "I" or "me" is right.',
          example: '"Mom drove Sara and me" (Mom drove me ✓, not Mom drove I ✗).'
        },
        {
          title: 'Possessive Adjectives vs. Possessive Pronouns',
          formula: 'my + noun  vs.  mine (no noun)',
          explanation: 'Never put a noun directly after mine, yours, hers, ours, or theirs.',
          example: 'Is this your coat? Yes, it is mine.'
        },
        {
          title: 'Its vs. It’s',
          formula: 'its = belonging to it  |  it’s = it is / it has',
          explanation: 'Possessive pronouns and adjectives NEVER have apostrophes (his, hers, its, yours, ours, theirs).',
          example: 'The dog wagged its tail. It’s so happy today!'
        }
      ],
      commonMistakes: [
        {
          wrong: 'Me and Alex went to the movies.',
          right: 'Alex and I went to the movies.',
          why: 'Together they are the subject doing the action ("I went", not "Me went").'
        },
        {
          wrong: 'This book is your’s.',
          right: 'This book is yours.',
          why: 'Possessive pronouns (yours, hers, ours, theirs, its) never use an apostrophe.'
        },
        {
          wrong: 'The cat licked it’s paws.',
          right: 'The cat licked its paws.',
          why: '"It’s" means "it is". Here we need possessive "its" (belonging to the cat).'
        }
      ],
      quickCheck: {
        id: 'jr-pp-qc',
        type: 'mcq',
        prompt: 'Which sentence is grammatically correct?',
        options: [
          'Between you and I, the test was easy.',
          'Between you and me, the test was easy.',
          'Between your and mine, the test was easy.',
          'Between you and my, the test was easy.'
        ],
        correctIndex: 1,
        explanation: '"Between" is a preposition, and prepositions are always followed by object pronouns ("me", not "I").'
      }
    },
    practice: {
      labPrompt: 'Switch roles in the sentence to see how pronouns transform:',
      labVariants: [
        {
          id: 'pp1',
          group: 'Role',
          label: 'Subject (Doer)',
          sentence: 'They invited us to the picnic.',
          highlight: 'They',
          note: '"They" is in the subject slot before the verb.'
        },
        {
          id: 'pp2',
          group: 'Role',
          label: 'Object (Receiver)',
          sentence: 'We invited them to the picnic.',
          highlight: 'them',
          note: 'When moved after the verb, "they" changes to object form "them".'
        },
        {
          id: 'pp3',
          group: 'Ownership',
          label: 'Before a noun',
          sentence: 'That red bike is their bike.',
          highlight: 'their bike',
          note: '"Their" is a possessive adjective and needs a noun after it.'
        },
        {
          id: 'pp4',
          group: 'Ownership',
          label: 'Standing alone',
          sentence: 'That red bike is theirs.',
          highlight: 'theirs',
          note: '"Theirs" replaces "their bike" cleanly without repeating the noun.'
        },
        {
          id: 'pp5',
          group: 'Its vs. It’s',
          label: 'Possession (no apostrophe)',
          sentence: 'The cafe changed its menu.',
          highlight: 'its menu',
          note: '"Its" shows the menu belongs to the cafe.'
        }
      ],
      contexts: [
        {
          title: 'Sharing Notes',
          setting: 'Two classmates after lecture',
          lines: [
            {
              speaker: 'Sam',
              segments: [
                { text: 'Hey, did ' },
                { text: 'you', highlight: true, tip: 'Subject pronoun doing the action "borrow".' },
                { text: ' borrow ' },
                { text: 'my', highlight: true, tip: 'Possessive adjective sitting before "charger".' },
                { text: ' charger?' }
              ]
            },
            {
              speaker: 'Priya',
              segments: [
                { text: 'No, this white one is ' },
                { text: 'mine', highlight: true, tip: 'Possessive pronoun replacing "my charger".' },
                { text: '. Ask Ben — I saw ' },
                { text: 'him', highlight: true, tip: 'Object pronoun after the verb "saw".' },
                { text: ' using one earlier!' }
              ]
            }
          ]
        },
        {
          title: 'Lost Puppy Poster',
          setting: 'Neighborhood bulletin board',
          lines: [
            {
              segments: [
                { text: 'Have ' },
                { text: 'you', highlight: true, tip: 'Subject pronoun.' },
                { text: ' seen a small brown puppy? ' },
                { text: 'It’s', highlight: true, tip: 'Short for "It is" — note the apostrophe!' },
                { text: ' very friendly and wearing ' },
                { text: 'its', highlight: true, tip: 'Possessive "its" (no apostrophe) before "blue collar".' },
                { text: ' blue collar. Please call ' },
                { text: 'us', highlight: true, tip: 'Object pronoun receiving the action "call".' },
                { text: '!' }
              ]
            }
          ]
        }
      ]
    },
    exercises: [
      {
        id: 'jr-pp-1',
        type: 'mcq',
        prompt: 'Dad took my brother and ___ to the science museum.',
        options: ['I', 'me', 'my', 'mine'],
        correctIndex: 1,
        explanation: 'Drop "my brother and": "Dad took me" (object pronoun after verb "took").'
      },
      {
        id: 'jr-pp-2',
        type: 'fill',
        promptBefore: 'Our car is blue, and',
        promptAfter: 'is silver.',
        hint: 'Possessive pronoun for "they"',
        wordBank: ['they', 'them', 'their', 'theirs'],
        acceptedAnswers: ['theirs'],
        explanation: 'No noun follows the blank, so we need the stand-alone possessive pronoun "theirs".'
      },
      {
        id: 'jr-pp-3',
        type: 'mcq',
        prompt: 'The company announced ___ new recycling program today.',
        options: ['it’s', 'its', 'its’', 'their’s'],
        correctIndex: 1,
        explanation: '"Its" (without an apostrophe) means belonging to the company.'
      },
      {
        id: 'jr-pp-4',
        type: 'reorder',
        instruction: 'Build the correct sentence:',
        words: ['with', 'Please', 'send', 'the', 'her.', 'package'],
        correctSentence: 'Please send the package with her.',
        explanation: 'After the preposition "with", use the object pronoun "her".'
      },
      {
        id: 'jr-pp-5',
        type: 'fix',
        instruction: 'Click the incorrect pronoun and choose the fix:',
        segments: [
          { text: 'Sara and ' },
          { text: 'me', isError: true },
          { text: ' are baking cookies for the party.' }
        ],
        correctionOptions: ['I', 'mine', 'my'],
        correctOptionIndex: 0,
        explanation: 'In the subject position before "are baking", use "I" ("Sara and I").'
      },
      {
        id: 'jr-pp-6',
        type: 'fill',
        promptBefore: 'This umbrella isn’t mine; is it',
        promptAfter: '?',
        hint: 'Possessive pronoun for "you"',
        wordBank: ['your', 'yours', 'you’re'],
        acceptedAnswers: ['yours'],
        explanation: 'Standing alone at the end without a noun, "yours" is the possessive pronoun (never with an apostrophe).'
      }
    ]
  },
  {
    id: 'jr-present-tenses',
    level: 'junior',
    order: 3,
    title: 'Simple Present & Present Continuous',
    subtitle: 'Know when to say "I work" vs. "I am working" with total confidence.',
    estimatedMinutes: 7,
    tags: ['Tenses', 'Habits', 'Now'],
    learn: {
      bigIdea:
        'English splits the "present" into two main ideas: things that are ALWAYS or USUALLY true (Simple Present), and things happening RIGHT NOW or temporarily around now (Present Continuous).',
      analogy:
        'Simple Present is your profile bio (facts, habits, routines). Present Continuous is a live video stream (action in progress right at this moment).',
      whenToUse: [
        'Simple Present: daily routines, habits, permanent facts, timetables ("Water boils at 100°C", "She walks to school").',
        'Present Continuous (am/is/are + verb-ing): actions happening right now ("Look! It is snowing") or temporary situations ("I’m staying with my aunt this week").',
        'Do NOT use Present Continuous with stative verbs of feeling, thinking, or owning (know, love, want, believe, own) — say "I know", not "I am knowing".'
      ],
      anatomy: [
        {
          label: 'Simple Present (3rd Person -s)',
          parts: [
            { text: 'Maya', role: '3rd Person Subject', explanation: 'He, she, it, or a single name triggers "-s" on the verb.', color: 'blue' },
            { text: 'drinks', role: 'Simple Present Verb', explanation: 'Ends in -s because Maya is singular (habits/routines).', color: 'emerald' },
            { text: 'green tea', role: 'Object', explanation: 'What she drinks.', color: 'amber' },
            { text: 'every morning.', role: 'Time Signal', explanation: '"Every morning" signals a repeated habit → Simple Present.', color: 'purple' }
          ]
        },
        {
          label: 'Present Continuous (Live Action)',
          parts: [
            { text: 'Maya', role: 'Subject', explanation: 'Who is doing the action.', color: 'blue' },
            { text: 'is', role: 'Auxiliary "be"', explanation: 'Matches singular "Maya" (am / is / are).', color: 'rose' },
            { text: 'brewing', role: 'Verb + -ing', explanation: 'Shows an action actively in progress.', color: 'emerald' },
            { text: 'green tea', role: 'Object', explanation: 'What is being brewed.', color: 'amber' },
            { text: 'right now.', role: 'Time Signal', explanation: '"Right now" / "at the moment" signals Present Continuous.', color: 'purple' }
          ]
        }
      ],
      rules: [
        {
          title: 'Simple Present Questions & Negatives',
          formula: 'do / does + base verb (drop the -s!)',
          explanation: 'Once "does" or "doesn’t" enters the sentence, it steals the -s from the main verb.',
          example: 'Does she live here? ✓ (NOT Does she lives here? ✗)'
        },
        {
          title: 'Present Continuous Formula',
          formula: 'am / is / are + verb-ing',
          explanation: 'Never forget the helping verb (am/is/are). Saying "She running" is incomplete.',
          example: 'They are studying in the library today.'
        },
        {
          title: 'Watch out for Stative Verbs',
          formula: 'know, like, want, need, understand, own → Simple Present',
          explanation: 'Mental states and feelings are usually not progressive actions.',
          example: 'I understand the lesson now. ✓ (NOT I am understanding ✗)'
        }
      ],
      commonMistakes: [
        {
          wrong: 'Does he plays guitar?',
          right: 'Does he play guitar?',
          why: '"Does" already carries the 3rd-person marker, so use the base verb "play".'
        },
        {
          wrong: 'I am knowing the answer.',
          right: 'I know the answer.',
          why: '"Know" is a stative verb (a state of mind, not an action you watch happen).'
        },
        {
          wrong: 'Listen! Someone knocks at the door.',
          right: 'Listen! Someone is knocking at the door.',
          why: '"Listen!" signals an action happening at this exact second → Present Continuous.'
        }
      ],
      quickCheck: {
        id: 'jr-pt-qc',
        type: 'mcq',
        prompt: 'Be quiet, please! The baby ___.',
        options: ['sleeps', 'is sleeping', 'are sleeping', 'sleep'],
        correctIndex: 1,
        explanation: '"Be quiet, please!" tells us the action is happening right now, so use Present Continuous: "is sleeping".'
      }
    },
    practice: {
      labPrompt: 'Compare routine vs. right-now vs. stative verbs:',
      labVariants: [
        {
          id: 'pt1',
          group: 'Meaning',
          label: 'Daily Routine',
          sentence: 'Liam takes the bus to work every day.',
          highlight: 'takes',
          note: 'Repeated habit → Simple Present with -s for "Liam".'
        },
        {
          id: 'pt2',
          group: 'Meaning',
          label: 'Temporary This Week',
          sentence: 'Liam is riding his bike to work this week.',
          highlight: 'is riding',
          note: 'Temporary change around now → Present Continuous.'
        },
        {
          id: 'pt3',
          group: 'Form',
          label: 'Question (Simple)',
          sentence: 'Does Liam take the bus on Saturdays?',
          highlight: 'Does ... take',
          note: 'Use "Does" + base verb "take" (no -s on take).'
        },
        {
          id: 'pt4',
          group: 'Stative',
          label: 'State of Mind',
          sentence: 'Liam prefers the morning train.',
          highlight: 'prefers',
          note: '"Prefer" is a stative verb, so we keep Simple Present even about right now.'
        }
      ],
      contexts: [
        {
          title: 'Phone Call',
          setting: 'Catching up during lunch',
          lines: [
            {
              speaker: 'Noah',
              segments: [
                { text: 'Hey! What ' },
                { text: 'are you doing', highlight: true, tip: 'Asking about this exact moment → Present Continuous.' },
                { text: ' right now?' }
              ]
            },
            {
              speaker: 'Chloe',
              segments: [
                { text: 'I’m eating', highlight: true, tip: 'Action happening right now.' },
                { text: ' lunch at the park. Usually I ' },
                { text: 'eat', highlight: true, tip: '"Usually" signals a regular habit → Simple Present.' },
                { text: ' at my desk, so this feels nice!' }
              ]
            }
          ]
        },
        {
          title: 'Travel Update',
          setting: 'Postcard from Tokyo',
          lines: [
            {
              segments: [
                { text: 'Right now we ' },
                { text: 'are staying', highlight: true, tip: 'Temporary situation during the trip.' },
                { text: ' near a quiet temple. Every morning, a bakery downstairs ' },
                { text: 'opens', highlight: true, tip: 'Regular daily schedule → Simple Present with -s.' },
                { text: ' at 7 a.m., and we ' },
                { text: 'love', highlight: true, tip: '"Love" is a stative verb → Simple Present.' },
                { text: ' their pastries!' }
              ]
            }
          ]
        }
      ]
    },
    exercises: [
      {
        id: 'jr-pt-1',
        type: 'mcq',
        prompt: 'The museum ___ at 9:00 a.m. every weekday.',
        options: ['open', 'opens', 'is opening', 'opening'],
        correctIndex: 1,
        explanation: 'Schedules and repeated facts use Simple Present; singular "museum" takes "-s".'
      },
      {
        id: 'jr-pt-2',
        type: 'fill',
        promptBefore: 'Look out the window! It',
        promptAfter: 'heavily right now.',
        hint: 'Present continuous of "rain"',
        acceptedAnswers: ['is raining', "'s raining"],
        explanation: '"Look" and "right now" indicate action in progress: "is raining".'
      },
      {
        id: 'jr-pt-3',
        type: 'mcq',
        prompt: '___ your brother work in London?',
        options: ['Do', 'Is', 'Does', 'Are'],
        correctIndex: 2,
        explanation: '"Your brother" is singular (he), and "work" is a base verb, so use "Does".'
      },
      {
        id: 'jr-pt-4',
        type: 'reorder',
        instruction: 'Put the words in the right order:',
        words: ['does', 'usually', 'not', 'coffee.', 'drink', 'She'],
        correctSentence: 'She does not usually drink coffee.',
        explanation: 'Adverbs like "usually" sit between "does not" and the main base verb "drink".'
      },
      {
        id: 'jr-pt-5',
        type: 'fix',
        instruction: 'Find the grammar error and pick the correction:',
        segments: [
          { text: 'I ' },
          { text: 'am wanting', isError: true },
          { text: ' to learn how to play piano.' }
        ],
        correctionOptions: ['want', 'wants', 'am want'],
        correctOptionIndex: 0,
        explanation: '"Want" is a stative verb and rarely uses -ing; say "I want".'
      },
      {
        id: 'jr-pt-6',
        type: 'fill',
        promptBefore: 'We usually walk, but today we',
        promptAfter: 'the subway because it is cold.',
        hint: 'Present continuous of "take"',
        acceptedAnswers: ['are taking', "'re taking"],
        explanation: '"Today" shows a temporary exception happening now → "are taking".'
      }
    ]
  },
  {
    id: 'jr-simple-past',
    level: 'junior',
    order: 4,
    title: 'Simple Past & Irregular Verbs',
    subtitle: 'Talk cleanly about finished events using -ed endings, irregular verbs, and "did".',
    estimatedMinutes: 7,
    tags: ['Past Tense', 'Irregular Verbs', 'Did'],
    learn: {
      bigIdea:
        'Use Simple Past for actions that started AND finished in the past (yesterday, last week, in 2020, five minutes ago). Regular verbs add -ed, while common irregular verbs change shape (go → went, buy → bought).',
      analogy:
        'Simple Past is a stamped postcard from a finished trip — the event is boxed up in the past.',
      whenToUse: [
        'Finished actions at a specific past time (yesterday, last night, two days ago).',
        'A sequence of past events in a story ("She opened the door, looked around, and smiled").',
        'Questions and negatives ALWAYS use "did" / "didn’t" + the base verb ("Did you go?", "I didn’t see it").',
        'Exception: The verb "be" (was / were) never uses "did" ("Were you tired?", "She wasn’t home").'
      ],
      anatomy: [
        {
          label: 'Past Affirmative (Irregular)',
          parts: [
            { text: 'We', role: 'Subject', explanation: 'Simple past has the SAME verb form for I, you, he, she, we, they!', color: 'blue' },
            { text: 'went', role: 'Irregular Past Verb', explanation: 'Past form of "go" (no -ed!).', color: 'emerald' },
            { text: 'to the beach', role: 'Place', explanation: 'Where the action happened.', color: 'amber' },
            { text: 'last Sunday.', role: 'Finished Time', explanation: '"Last Sunday" anchors the action in the finished past.', color: 'purple' }
          ]
        },
        {
          label: 'Past Question ("Did" + Base Verb)',
          parts: [
            { text: 'Did', role: 'Past Auxiliary', explanation: '"Did" already shows past tense for the whole question.', color: 'rose' },
            { text: 'you', role: 'Subject', explanation: 'Person being asked.', color: 'blue' },
            { text: 'see', role: 'Base Verb', explanation: 'Because "Did" carries the past tense, use "see" — NOT "saw"!', color: 'emerald' },
            { text: 'the sunset?', role: 'Object', explanation: 'Completes the question.', color: 'amber' }
          ]
        }
      ],
      rules: [
        {
          title: '"Did" resets the main verb to base form',
          formula: 'Did + subject + base verb  |  didn’t + base verb',
          explanation: 'Never put two past forms in the same clause.',
          example: 'I didn’t go. ✓ (NOT I didn’t went. ✗)'
        },
        {
          title: 'Was vs. Were (the "be" exception)',
          formula: 'I/he/she/it → was  |  you/we/they → were',
          explanation: '"Was" and "were" flip directly to the front in questions and take "n’t" in negatives.',
          example: 'Were they late? No, they weren’t.'
        },
        {
          title: 'Spelling -ed cleanly',
          formula: 'study → studied  |  stop → stopped  |  play → played',
          explanation: 'Consonant + y changes to -ied; short single-vowel + consonant doubles the final letter (stop → stopped).',
          example: 'She tried hard and planned the whole trip.'
        }
      ],
      commonMistakes: [
        {
          wrong: 'Did you bought the tickets?',
          right: 'Did you buy the tickets?',
          why: 'After "Did", always return the verb to its base form ("buy").'
        },
        {
          wrong: 'He didn’t went to class yesterday.',
          right: 'He didn’t go to class yesterday.',
          why: '"Didn’t" already signals past tense, so use base "go".'
        },
        {
          wrong: 'Did you were at the concert?',
          right: 'Were you at the concert?',
          why: '"Be" (was/were) never mixes with "did".'
        }
      ],
      quickCheck: {
        id: 'jr-sp-qc',
        type: 'mcq',
        prompt: 'Choose the correct negative past sentence:',
        options: [
          'They didn’t saw the sign.',
          'They didn’t see the sign.',
          'They not saw the sign.',
          'They weren’t see the sign.'
        ],
        correctIndex: 1,
        explanation: 'Use "didn’t" + base verb ("see") for past negatives of action verbs.'
      }
    },
    practice: {
      labPrompt: 'Toggle statement, negative, question, and "be" verb forms in the past:',
      labVariants: [
        {
          id: 'sp1',
          group: 'Action Verb',
          label: 'Statement',
          sentence: 'Elena wrote three postcards yesterday.',
          highlight: 'wrote',
          note: 'Irregular past of "write" used in a positive statement.'
        },
        {
          id: 'sp2',
          group: 'Action Verb',
          label: 'Negative',
          sentence: 'Elena didn’t write any postcards yesterday.',
          highlight: 'didn’t write',
          note: '"Didn’t" takes the past marker, so "wrote" returns to "write".'
        },
        {
          id: 'sp3',
          group: 'Action Verb',
          label: 'Question',
          sentence: 'Did Elena write postcards yesterday?',
          highlight: 'Did ... write',
          note: '"Did" at the front + base verb "write".'
        },
        {
          id: 'sp4',
          group: 'Verb "Be"',
          label: 'Was / Were',
          sentence: 'The postcards were colorful, and Elena was happy.',
          highlight: 'were ... was',
          note: 'Plural "postcards" uses "were"; singular "Elena" uses "was".'
        }
      ],
      contexts: [
        {
          title: 'Monday Morning Chat',
          setting: 'Talking about the weekend',
          lines: [
            {
              speaker: 'Jay',
              segments: [
                { text: 'How ' },
                { text: 'was', highlight: true, tip: 'Past of "be" for singular "weekend" — no "did" needed.' },
                { text: ' your weekend? ' },
                { text: 'Did you go', highlight: true, tip: '"Did" + base verb "go" for past questions.' },
                { text: ' hiking?' }
              ]
            },
            {
              speaker: 'Tina',
              segments: [
                { text: 'No, it ' },
                { text: 'rained', highlight: true, tip: 'Regular verb + -ed for finished past weather.' },
                { text: ', so I ' },
                { text: 'stayed', highlight: true, tip: 'Vowel + y keeps the y: stay → stayed.' },
                { text: ' home and ' },
                { text: 'baked', highlight: true, tip: 'Sequence of finished past actions.' },
                { text: ' banana bread!' }
              ]
            }
          ]
        }
      ]
    },
    exercises: [
      {
        id: 'jr-sp-1',
        type: 'mcq',
        prompt: 'Last night we ___ a great documentary about oceans.',
        options: ['watch', 'watched', 'were watch', 'did watched'],
        correctIndex: 1,
        explanation: '"Last night" marks a finished past time, and "watch" is a regular -ed verb.'
      },
      {
        id: 'jr-sp-2',
        type: 'fill',
        promptBefore: 'I looked everywhere, but I',
        promptAfter: 'find my keys. (negative of "find")',
        hint: "didn't + base verb",
        acceptedAnswers: ["didn't find", 'did not find'],
        explanation: 'Negatives in the simple past use "didn’t" + base verb ("find").'
      },
      {
        id: 'jr-sp-3',
        type: 'mcq',
        prompt: 'Where ___ you born?',
        options: ['did', 'was', 'were', 'are'],
        correctIndex: 2,
        explanation: '"You" always takes "were" in the past tense of "be".'
      },
      {
        id: 'jr-sp-4',
        type: 'reorder',
        instruction: 'Arrange the tiles into a past question:',
        words: ['museum?', 'enjoy', 'Did', 'the', 'they'],
        correctSentence: 'Did they enjoy the museum?',
        explanation: 'Past questions start with "Did" + subject + base verb.'
      },
      {
        id: 'jr-sp-5',
        type: 'fix',
        instruction: 'Tap the mistake in this sentence and fix it:',
        segments: [
          { text: 'She ' },
          { text: 'didn’t brought', isError: true },
          { text: ' her umbrella to school.' }
        ],
        correctionOptions: ["didn't bring", 'not brought', 'wasn’t bring'],
        correctOptionIndex: 0,
        explanation: 'After "didn’t", always use the base verb "bring", not "brought".'
      },
      {
        id: 'jr-sp-6',
        type: 'fill',
        promptBefore: 'She',
        promptAfter: 'her phone on the bus two days ago. (past of "lose")',
        hint: 'Irregular past of lose',
        acceptedAnswers: ['lost'],
        explanation: '"Lose" is irregular: lose → lost.'
      }
    ]
  },
  {
    id: 'jr-adjectives-adverbs-prepositions',
    level: 'junior',
    order: 5,
    title: 'Adjectives, Adverbs & in / on / at',
    subtitle: 'Describe people and actions clearly, and nail time/place prepositions.',
    estimatedMinutes: 7,
    tags: ['Adjectives', 'Adverbs', 'Prepositions'],
    learn: {
      bigIdea:
        'Adjectives describe NOUNS (a quick runner), while adverbs describe VERBS, adjectives, or other adverbs (runs quickly). Meanwhile, "at", "on", and "in" zoom from exact points to big spaces!',
      analogy:
        'Think of a pyramid for "at → on → in": AT is a pinpoint (at 5:00, at the door), ON is a flat surface or day (on the table, on Monday), IN is a container or big time box (in a box, in July, in 2026).',
      whenToUse: [
        'Use adjectives after linking verbs like be, seem, look, feel, taste ("The soup tastes good", NOT "tastes well").',
        'Use adverbs (-ly, plus irregulars like "well", "fast", "hard") to explain HOW an action happens ("She sings well").',
        'AT: exact clock times (at 7:30, at noon, at night) & exact spots (at the bus stop, at home).',
        'ON: days and dates (on Friday, on May 4th) & surfaces (on the wall, on the floor).',
        'IN: months, years, seasons, parts of day (in April, in 2025, in the morning) & enclosed spaces/cities (in the room, in Tokyo).'
      ],
      anatomy: [
        {
          label: 'Adjective vs. Adverb',
          parts: [
            { text: 'The', role: 'Article', explanation: 'Points to the specific chef.', color: 'blue' },
            { text: 'careful', role: 'Adjective', explanation: 'Describes the noun "chef".', color: 'amber' },
            { text: 'chef', role: 'Noun', explanation: 'The person.', color: 'emerald' },
            { text: 'sliced', role: 'Action Verb', explanation: 'What the chef did.', color: 'purple' },
            { text: 'the carrots', role: 'Object', explanation: 'What was sliced.', color: 'blue' },
            { text: 'carefully.', role: 'Adverb (-ly)', explanation: 'Describes HOW the chef sliced!', color: 'rose' }
          ]
        },
        {
          label: 'Time Pyramid (in / on / at)',
          parts: [
            { text: 'We meet', role: 'Subject + Verb', explanation: 'The planned action.', color: 'blue' },
            { text: 'at 9:00 a.m.', role: 'AT (Exact Time)', explanation: 'Pinpoint clock time uses "at".', color: 'rose' },
            { text: 'on Mondays', role: 'ON (Day)', explanation: 'Days of the week always take "on".', color: 'amber' },
            { text: 'in the spring.', role: 'IN (Season)', explanation: 'Seasons, months, and years take "in".', color: 'emerald' }
          ]
        }
      ],
      rules: [
        {
          title: 'Good (adjective) vs. Well (adverb)',
          formula: 'good + noun / linking verb  |  action verb + well',
          explanation: '"Good" describes a thing; "well" describes how you do something (and also means healthy).',
          example: 'She is a good swimmer. She swims very well.'
        },
        {
          title: 'Sense verbs take Adjectives',
          formula: 'look / sound / smell / taste / feel + adjective',
          explanation: 'When you describe what something seems like, use an adjective, not -ly.',
          example: 'That idea sounds great! (NOT sounds greatly!)'
        },
        {
          title: 'Quick In / On / At Cheat Sheet',
          formula: 'AT = pinpoint  |  ON = day/surface  |  IN = inside/month/year',
          explanation: 'Note the classic exception: "in the morning / afternoon / evening", but "at night".',
          example: 'I study in the morning, work on Tuesday, and sleep at night.'
        }
      ],
      commonMistakes: [
        {
          wrong: 'He speaks English very good.',
          right: 'He speaks English very well.',
          why: '"Speaks" is an action verb, so it needs the adverb "well", not the adjective "good".'
        },
        {
          wrong: 'My birthday is in October 12th.',
          right: 'My birthday is on October 12th.',
          why: 'Months alone use "in" (in October), but a specific date/day uses "on" (on October 12th).'
        },
        {
          wrong: 'The flowers smell sweetly.',
          right: 'The flowers smell sweet.',
          why: '"Smell" is a sense linking verb here describing the flowers, so use the adjective "sweet".'
        }
      ],
      quickCheck: {
        id: 'jr-aap-qc',
        type: 'mcq',
        prompt: 'The train leaves ___ 6:15 p.m. ___ Friday.',
        options: ['in / on', 'at / on', 'on / at', 'at / in'],
        correctIndex: 1,
        explanation: 'Exact clock times take "at" (at 6:15 p.m.), and days take "on" (on Friday).'
      }
    },
    practice: {
      labPrompt: 'Explore adjective vs. adverb and time prepositions:',
      labVariants: [
        {
          id: 'aap1',
          group: 'Adjective vs. Adverb',
          label: 'Describing a Noun',
          sentence: 'She is a quiet reader.',
          highlight: 'quiet',
          note: '"Quiet" describes the noun "reader" → adjective.'
        },
        {
          id: 'aap2',
          group: 'Adjective vs. Adverb',
          label: 'Describing an Action',
          sentence: 'She reads quietly in the corner.',
          highlight: 'quietly',
          note: '"Quietly" describes how she reads → adverb.'
        },
        {
          id: 'aap3',
          group: 'Time Pyramid',
          label: 'Exact Time (AT)',
          sentence: 'The concert starts at 8:00 p.m.',
          highlight: 'at 8:00 p.m.',
          note: 'Pinpoint clock times always take "at".'
        },
        {
          id: 'aap4',
          group: 'Time Pyramid',
          label: 'Day / Date (ON)',
          sentence: 'The concert is on Saturday, June 14th.',
          highlight: 'on Saturday, June 14th',
          note: 'Days and exact calendar dates take "on".'
        },
        {
          id: 'aap5',
          group: 'Time Pyramid',
          label: 'Month / Year (IN)',
          sentence: 'The festival happens in June every year.',
          highlight: 'in June',
          note: 'Months, seasons, and years without a day number take "in".'
        }
      ],
      contexts: [
        {
          title: 'Concert Plans',
          setting: 'Text messages between friends',
          lines: [
            {
              speaker: 'Maya',
              segments: [
                { text: 'Let’s meet ' },
                { text: 'at', highlight: true, tip: 'Specific location pinpoint ("the main gate").' },
                { text: ' the main gate ' },
                { text: 'at', highlight: true, tip: 'Exact clock time.' },
                { text: ' 7:00 ' },
                { text: 'on', highlight: true, tip: 'Specific day of the week.' },
                { text: ' Friday.' }
              ]
            },
            {
              speaker: 'Ben',
              segments: [
                { text: 'Sounds ' },
                { text: 'great', highlight: true, tip: 'Adjective after sense verb "sounds".' },
                { text: '! Just walk ' },
                { text: 'quickly', highlight: true, tip: 'Adverb explaining HOW to walk.' },
                { text: ' — traffic moves ' },
                { text: 'slowly', highlight: true, tip: 'Adverb describing "moves".' },
                { text: ' in the evening!' }
              ]
            }
          ]
        }
      ]
    },
    exercises: [
      {
        id: 'jr-aap-1',
        type: 'mcq',
        prompt: 'You played that piano piece really ___!',
        options: ['good', 'well', 'nice', 'goodly'],
        correctIndex: 1,
        explanation: '"Played" is an action verb, so we modify it with the adverb "well".'
      },
      {
        id: 'jr-aap-2',
        type: 'fill',
        promptBefore: 'Our summer vacation begins',
        promptAfter: 'July.',
        hint: 'in / on / at',
        wordBank: ['in', 'on', 'at'],
        acceptedAnswers: ['in'],
        explanation: 'Months without a specific date number always use "in".'
      },
      {
        id: 'jr-aap-3',
        type: 'mcq',
        prompt: 'Please put the keys ___ the kitchen counter.',
        options: ['in', 'on', 'at', 'to'],
        correctIndex: 1,
        explanation: 'A counter is a flat surface, so use "on".'
      },
      {
        id: 'jr-aap-4',
        type: 'reorder',
        instruction: 'Build the correct sentence:',
        words: ['calmly', 'answered', 'every', 'question.', 'He'],
        correctSentence: 'He calmly answered every question.',
        explanation: 'The adverb "calmly" describes how he answered.'
      },
      {
        id: 'jr-aap-5',
        type: 'fix',
        instruction: 'Select the error and fix it:',
        segments: [
          { text: 'The fresh bread smells ' },
          { text: 'wonderfully', isError: true },
          { text: ' right out of the oven.' }
        ],
        correctionOptions: ['wonderful', 'wonder', 'well'],
        correctOptionIndex: 0,
        explanation: '"Smells" links "bread" to its description, so use the adjective "wonderful".'
      },
      {
        id: 'jr-aap-6',
        type: 'fill',
        promptBefore: 'I never drink coffee',
        promptAfter: 'night because it keeps me awake.',
        hint: 'in / on / at',
        wordBank: ['in', 'on', 'at'],
        acceptedAnswers: ['at'],
        explanation: 'Remember: "in the morning / afternoon / evening", but "at night"!'
      }
    ]
  }
];
