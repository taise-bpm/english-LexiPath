import { Lesson } from '../types/grammar';

export const intermediateLessons: Lesson[] = [
  {
    id: 'int-present-perfect-past',
    level: 'intermediate',
    order: 1,
    title: 'Present Perfect vs. Simple Past',
    subtitle: 'Connect past actions to the present without mixing up finished time markers.',
    estimatedMinutes: 8,
    tags: ['Present Perfect', 'For / Since', 'Past'],
    learn: {
      bigIdea:
        'Present Perfect (have/has + past participle) bridges the past and the present: the action happened before now, and either it is still true, just finished, or its exact time does not matter. Simple Past locks the event in a finished past time.',
      analogy:
        'Simple Past is a closed photo album dated "2022". Present Perfect is a glowing badge on your profile saying "Experience unlocked — active now!".',
      whenToUse: [
        'Present Perfect for life experiences without saying when ("I have visited Lisbon twice").',
        'Present Perfect for unfinished time periods or duration with "for" (length of time) and "since" (starting point): "She has lived here for five years / since 2021."',
        'Present Perfect with "just", "already", and "yet" ("Have you finished yet?").',
        'Switch to Simple Past as soon as you give a finished time ("I visited Lisbon in 2022", "We talked yesterday").'
      ],
      anatomy: [
        {
          label: 'Present Perfect (Duration / Bridge to Now)',
          parts: [
            { text: 'He', role: 'Subject', explanation: '3rd-person singular takes "has".', color: 'blue' },
            { text: 'has', role: 'Auxiliary', explanation: '"Has" (he/she/it) or "have" (I/you/we/they).', color: 'rose' },
            { text: 'worked', role: 'Past Participle (V3)', explanation: '3rd form of the verb (worked, seen, written, gone).', color: 'emerald' },
            { text: 'at this studio', role: 'Place', explanation: 'Context of the action.', color: 'amber' },
            { text: 'since 2022.', role: 'Starting Point', explanation: '"Since" + start date means he STILL works here now!', color: 'purple' }
          ]
        },
        {
          label: 'Simple Past (Closed Time)',
          parts: [
            { text: 'He', role: 'Subject', explanation: 'Same person.', color: 'blue' },
            { text: 'worked', role: 'Simple Past (V2)', explanation: 'No "has" — the job is finished!', color: 'emerald' },
            { text: 'at that studio', role: 'Place', explanation: 'Context.', color: 'amber' },
            { text: 'for two years,', role: 'Finished Duration', explanation: 'Two years that are already over.', color: 'purple' },
            { text: 'then left in 2024.', role: 'Finished Time', explanation: '"In 2024" locks the event in Simple Past.', color: 'rose' }
          ]
        }
      ],
      rules: [
        {
          title: 'For vs. Since',
          formula: 'for + duration (3 hours, 5 years)  |  since + start point (Monday, 2020)',
          explanation: '"For" counts the blocks of time; "since" points to the starting moment on the calendar.',
          example: 'We have known each other for ten years / since high school.'
        },
        {
          title: 'Already, Yet, Just',
          formula: 'already / just (before V3)  |  yet (end of negatives & questions)',
          explanation: '"Already" = sooner than expected; "just" = moments ago; "yet" = until now.',
          example: 'I’ve already sent the email, but Maya hasn’t replied yet.'
        },
        {
          title: 'Never pair Present Perfect with a finished past time',
          formula: 'yesterday / last week / in 2019 / ago → Simple Past ONLY',
          explanation: 'If you name a closed past time, drop have/has.',
          example: 'I saw her yesterday. ✓ (NOT I have seen her yesterday. ✗)'
        }
      ],
      commonMistakes: [
        {
          wrong: 'I have graduated from college in 2023.',
          right: 'I graduated from college in 2023.',
          why: '"In 2023" is a finished past time, so English requires Simple Past.'
        },
        {
          wrong: 'She lives in Berlin since three years.',
          right: 'She has lived in Berlin for three years.',
          why: 'Duration continuing until now uses Present Perfect, and "three years" is a length of time ("for", not "since").'
        },
        {
          wrong: 'Did you ever tried sushi?',
          right: 'Have you ever tried sushi?',
          why: 'Asking about life experience up to now uses "Have you ever + V3?" (or "Did you ever try" in casual past).'
        }
      ],
      quickCheck: {
        id: 'int-ppp-qc',
        type: 'mcq',
        prompt: 'We ___ each other since we were ten years old.',
        options: ['know', 'knew', 'have known', 'are knowing'],
        correctIndex: 2,
        explanation: '"Since we were ten" connects the past to right now, so use Present Perfect: "have known".'
      }
    },
    practice: {
      labPrompt: 'Compare open present relevance vs. closed past events:',
      labVariants: [
        {
          id: 'ppp1',
          group: 'Time Connection',
          label: 'Still true now (for)',
          sentence: 'I have lived in Austin for six years.',
          highlight: 'have lived ... for six years',
          note: 'You moved six years ago and STILL live in Austin today.'
        },
        {
          id: 'ppp2',
          group: 'Time Connection',
          label: 'Finished in past',
          sentence: 'I lived in Austin for six years before moving to Seattle.',
          highlight: 'lived ... before moving',
          note: 'You no longer live in Austin — the period is completely closed.'
        },
        {
          id: 'ppp3',
          group: 'Markers',
          label: 'Already vs. Yet',
          sentence: 'She has already packed, but she hasn’t called a cab yet.',
          highlight: 'has already packed ... hasn’t ... yet',
          note: '"Already" sits before the participle; "yet" goes at the end of negatives/questions.'
        },
        {
          id: 'ppp4',
          group: 'Conversation Shift',
          label: 'Intro → Details',
          sentence: 'Have you seen the new exhibit? Yes, I went on Saturday!',
          highlight: 'Have you seen ... went on Saturday',
          note: 'Start with Present Perfect for general experience, then switch to Simple Past once you mention "on Saturday".'
        }
      ],
      contexts: [
        {
          title: 'Job Interview',
          setting: 'Discussing work background',
          lines: [
            {
              speaker: 'Interviewer',
              segments: [
                { text: 'Have you ever managed', highlight: true, tip: 'Life/career experience up to today → Present Perfect.' },
                { text: ' a remote team?' }
              ]
            },
            {
              speaker: 'Candidate',
              segments: [
                { text: 'Yes, I ' },
                { text: 'have led', highlight: true, tip: 'Ongoing role continuing into the present.' },
                { text: ' a six-person team ' },
                { text: 'since 2024', highlight: true, tip: '"Since" + start year.' },
                { text: '. Before that, I ' },
                { text: 'worked', highlight: true, tip: 'Closed previous job ("in 2022") → Simple Past.' },
                { text: ' as a coordinator in 2022.' }
              ]
            }
          ]
        }
      ]
    },
    exercises: [
      {
        id: 'int-ppp-1',
        type: 'mcq',
        prompt: 'They ___ their project yesterday afternoon.',
        options: ['have finished', 'finished', 'finish', 'has finished'],
        correctIndex: 1,
        explanation: '"Yesterday afternoon" is a finished time, so Simple Past ("finished") is required.'
      },
      {
        id: 'int-ppp-2',
        type: 'fill',
        promptBefore: 'I have been waiting for the train',
        promptAfter: '45 minutes!',
        hint: 'for / since',
        wordBank: ['for', 'since'],
        acceptedAnswers: ['for'],
        explanation: '"45 minutes" is a duration/length of time, so use "for".'
      },
      {
        id: 'int-ppp-3',
        type: 'mcq',
        prompt: 'Have you booked the hotel ___?',
        options: ['already', 'just', 'yet', 'since'],
        correctIndex: 2,
        explanation: 'Questions asking if an expected action has happened up to now end with "yet".'
      },
      {
        id: 'int-ppp-4',
        type: 'reorder',
        instruction: 'Build a natural Present Perfect sentence:',
        words: ['never', 'have', 'seen', 'a', 'We', 'whale.'],
        correctSentence: 'We have never seen a whale.',
        explanation: '"Never" goes between the auxiliary "have" and the past participle "seen".'
      },
      {
        id: 'int-ppp-5',
        type: 'fix',
        instruction: 'Find the tense error and choose the fix:',
        segments: [
          { text: 'My uncle ' },
          { text: 'has moved', isError: true },
          { text: ' to Vancouver five years ago.' }
        ],
        correctionOptions: ['moved', 'has been moving', 'moves'],
        correctOptionIndex: 0,
        explanation: '"Five years ago" is a finished time marker; always pair "...ago" with Simple Past ("moved").'
      },
      {
        id: 'int-ppp-6',
        type: 'fill',
        promptBefore: 'Maya has played violin',
        promptAfter: 'she was six.',
        hint: 'for / since',
        wordBank: ['for', 'since'],
        acceptedAnswers: ['since'],
        explanation: '"She was six" marks the starting point in time, so use "since".'
      }
    ]
  },
  {
    id: 'int-future-forms',
    level: 'intermediate',
    order: 2,
    title: 'Future Forms (will, going to, Present Continuous)',
    subtitle: 'Choose the exact future form for instant decisions, plans, and arrangements.',
    estimatedMinutes: 7,
    tags: ['Future', 'Will vs Going to', 'Plans'],
    learn: {
      bigIdea:
        'English does not have just one "future tense" — your choice between "will", "be going to", and Present Continuous tells the listener WHEN you decided and HOW certain the plan is.',
      analogy:
        'Use "will" for a spontaneous spark in the moment; "be going to" for an intention already in your head; and Present Continuous for an event locked onto your calendar.',
      whenToUse: [
        '"Will + base verb": instant decisions made right now ("Oh, the phone’s ringing — I’ll get it!"), promises, offers, and opinion predictions ("I think it’ll be fun").',
        '"Be going to + base verb": prior intentions/plans ("We’re going to paint the kitchen this weekend") and predictions based on visible evidence ("Look at those dark clouds — it’s going to rain!").',
        'Present Continuous (am/is/are + -ing): fixed arrangements with a time/place/person ("I’m meeting Dr. Lee at 3:00 tomorrow").'
      ],
      anatomy: [
        {
          label: 'Instant Decision ("will")',
          parts: [
            { text: 'Wait,', role: 'Cue', explanation: 'Spontaneous reaction to what was just said.', color: 'amber' },
            { text: 'I’ll', role: 'Subject + Will', explanation: 'Spoken decision made at this exact moment.', color: 'rose' },
            { text: 'carry', role: 'Base Verb', explanation: 'Always base verb after "will".', color: 'emerald' },
            { text: 'those heavy bags for you.', role: 'Object + Offer', explanation: 'Friendly offer on the spot.', color: 'blue' }
          ]
        },
        {
          label: 'Visible Evidence ("going to")',
          parts: [
            { text: 'Watch out!', role: 'Evidence Cue', explanation: 'You can see what is about to happen.', color: 'amber' },
            { text: 'That glass', role: 'Subject', explanation: 'Singular subject.', color: 'blue' },
            { text: 'is going to', role: 'Be + Going To', explanation: 'Used for predictions backed by present visual proof.', color: 'rose' },
            { text: 'fall!', role: 'Base Verb', explanation: 'The predicted outcome.', color: 'emerald' }
          ]
        }
      ],
      rules: [
        {
          title: 'Time Clauses Use Simple Present (NOT "will")',
          formula: 'when / after / before / as soon as / if + Simple Present',
          explanation: 'Even when talking about the future, do not put "will" right after "when" or "as soon as".',
          example: 'Call me when you arrive. ✓ (NOT when you will arrive ✗)'
        },
        {
          title: 'Calendar Arrangement vs. General Intention',
          formula: 'Present Continuous = booked/scheduled  |  going to = personal plan',
          explanation: 'If tickets are bought or an appointment is set, Present Continuous sounds super natural.',
          example: 'I’m flying to Rome on Friday. (Ticket booked!)'
        }
      ],
      commonMistakes: [
        {
          wrong: 'I’ll text you as soon as I will get home.',
          right: 'I’ll text you as soon as I get home.',
          why: 'After future time words ("as soon as", "when", "until"), use Simple Present, not "will".'
        },
        {
          wrong: '"We’re out of milk." — "Really? I’m going to buy some right now!"',
          right: '"We’re out of milk." — "Really? I’ll buy some right now!"',
          why: 'Because you just found out and decided on the spot, "will" (I’ll) is natural.'
        }
      ],
      quickCheck: {
        id: 'int-ff-qc',
        type: 'mcq',
        prompt: 'Look at the traffic jam ahead! We ___ late.',
        options: ['will being', 'are going to be', 'are being', 'will to be'],
        correctIndex: 1,
        explanation: 'You see physical evidence right in front of you (a traffic jam), so "are going to be" fits best.'
      }
    },
    practice: {
      labPrompt: 'See how context shifts the best future expression:',
      labVariants: [
        {
          id: 'ff1',
          group: 'Context',
          label: 'Spontaneous Offer',
          sentence: 'Cold in here? I’ll close the window.',
          highlight: 'I’ll close',
          note: 'Decided right at the moment of speaking → "will".'
        },
        {
          id: 'ff2',
          group: 'Context',
          label: 'Prior Intention',
          sentence: 'I’m going to learn Spanish this year.',
          highlight: 'I’m going to learn',
          note: 'A goal already decided before speaking → "be going to".'
        },
        {
          id: 'ff3',
          group: 'Context',
          label: 'Fixed Appointment',
          sentence: 'I’m meeting my tutor at 4:00 p.m. today.',
          highlight: 'I’m meeting',
          note: 'Confirmed time with another person → Present Continuous.'
        },
        {
          id: 'ff4',
          group: 'Time Clause',
          label: 'After "when / as soon as"',
          sentence: 'We’ll start dinner when Sam arrives.',
          highlight: 'when Sam arrives',
          note: 'Never put "will" inside the "when" clause!'
        }
      ],
      contexts: [
        {
          title: 'Weekend Planning',
          setting: 'Two roommates in the kitchen',
          lines: [
            {
              speaker: 'Alex',
              segments: [
                { text: 'What are your plans? I ' },
                { text: 'am having', highlight: true, tip: 'Booked arrangement with family.' },
                { text: ' brunch with my cousins at 11.' }
              ]
            },
            {
              speaker: 'Jordan',
              segments: [
                { text: 'Nice! I’m ' },
                { text: 'going to clean', highlight: true, tip: 'Personal intention decided earlier.' },
                { text: ' the balcony. Oh, someone’s at the door — ' },
                { text: 'I’ll get', highlight: true, tip: 'Spontaneous decision right now!' },
                { text: ' it!' }
              ]
            }
          ]
        }
      ]
    },
    exercises: [
      {
        id: 'int-ff-1',
        type: 'mcq',
        prompt: '"Someone left the front door open." — "No worries, I ___ it."',
        options: ['am closing', 'will close', 'going to close', 'close'],
        correctIndex: 1,
        explanation: 'An instant decision or offer made while speaking uses "will" ("I will close").'
      },
      {
        id: 'int-ff-2',
        type: 'fill',
        promptBefore: 'Please message me as soon as the plane',
        promptAfter: '. (verb: "land")',
        hint: 'Time clause rule: Simple Present!',
        acceptedAnswers: ['lands'],
        explanation: 'After "as soon as", use Simple Present ("lands"), never "will land".'
      },
      {
        id: 'int-ff-3',
        type: 'mcq',
        prompt: 'She already bought the paint because she ___ her bedroom tomorrow.',
        options: ['is going to paint', 'will paint', 'paints', 'painted'],
        correctIndex: 0,
        explanation: 'Buying the paint shows a prior plan/intention → "is going to paint".'
      },
      {
        id: 'int-ff-4',
        type: 'reorder',
        instruction: 'Order the tiles to make a fixed arrangement:',
        words: ['dentist', 'at', 'am', 'noon.', 'the', 'I', 'seeing'],
        correctSentence: 'I am seeing the dentist at noon.',
        explanation: 'Confirmed appointments use Present Continuous: "I am seeing...".'
      },
      {
        id: 'int-ff-5',
        type: 'fix',
        instruction: 'Spot and fix the future-clause error:',
        segments: [
          { text: 'When she ' },
          { text: 'will finish', isError: true },
          { text: ' her report, we will celebrate.' }
        ],
        correctionOptions: ['finishes', 'finish', 'is going to finish'],
        correctOptionIndex: 0,
        explanation: 'Use Simple Present ("finishes") inside a "when" clause referring to the future.'
      },
      {
        id: 'int-ff-6',
        type: 'fill',
        promptBefore: 'Look at that runner’s lead — she',
        promptAfter: 'win the race! (visible evidence)',
        hint: 'be going to',
        acceptedAnswers: ['is going to', "'s going to"],
        explanation: 'Clear evidence in the present ("that runner’s lead") calls for "is going to".'
      }
    ]
  },
  {
    id: 'int-modals',
    level: 'intermediate',
    order: 3,
    title: 'Modals of Advice, Obligation & Possibility',
    subtitle: 'Express rules, polite requests, advice, and certainty with precision.',
    estimatedMinutes: 7,
    tags: ['Modals', 'Must vs Have to', 'Should'],
    learn: {
      bigIdea:
        'Modal verbs (can, could, should, must, might, may) add attitude to a main verb — showing whether something is a rule, a good idea, a skill, or just a guess.',
      analogy:
        'Think of modals as volume dials on obligation and certainty: "must" = 100% rule/certainty, "should" = friendly recommendation, "might" = 40% maybe.',
      whenToUse: [
        'Advice: "should" / "ought to" ("You should back up your files").',
        'Strong obligation: "must" (speaker’s strong feeling or written rule) & "have to" (external requirement).',
        'Crucial contrast: "mustn’t" = FORBIDDEN ("You mustn’t park here"), whereas "don’t have to" = NOT NECESSARY ("You don’t have to wear a tie — it’s optional!").',
        'Possibility: "might" / "may" / "could" ("Take a jacket — it might get chilly").'
      ],
      anatomy: [
        {
          label: 'Zero-Change Modal Rule',
          parts: [
            { text: 'She', role: 'Subject', explanation: 'Modals NEVER add -s for he/she/it!', color: 'blue' },
            { text: 'should', role: 'Modal Verb', explanation: 'Shows helpful advice (no "to" after should!).', color: 'rose' },
            { text: 'verify', role: 'Bare Infinitive', explanation: 'Always use base verb without "to" after true modals.', color: 'emerald' },
            { text: 'the address first.', role: 'Object + Adverb', explanation: 'Completes the advice.', color: 'amber' }
          ]
        },
        {
          label: 'Mustn’t vs. Don’t Have To',
          parts: [
            { text: 'Visitors', role: 'Subject', explanation: 'Plural noun.', color: 'blue' },
            { text: 'don’t have to', role: 'No Obligation', explanation: 'Means it is optional — you can if you want, no requirement!', color: 'emerald' },
            { text: 'pay,', role: 'Base Verb', explanation: 'Entry is free.', color: 'amber' },
            { text: 'but they mustn’t', role: 'Prohibition', explanation: 'Strictly forbidden — against the rules!', color: 'rose' },
            { text: 'touch the paintings.', role: 'Base Verb + Object', explanation: 'What is prohibited.', color: 'purple' }
          ]
        }
      ],
      rules: [
        {
          title: 'True Modals Never Take "-s", "to", or "do"',
          formula: 'modal + bare verb (no "to", no "-s", no "-ing")',
          explanation: 'Say "He can swim" (NOT "He cans swim" or "He can to swim"). Exception: "have to" and "ought to" include "to".',
          example: 'She might arrive early. Should we wait?'
        },
        {
          title: 'Mustn’t ≠ Don’t have to',
          formula: 'mustn’t = prohibited (0% allowed)  |  don’t have to = optional',
          explanation: 'In positive sentences, "must" and "have to" are similar; in negatives, their meanings split completely!',
          example: 'Tomorrow is a holiday, so I don’t have to wake up early.'
        }
      ],
      commonMistakes: [
        {
          wrong: 'You don’t must bring food — it’s provided.',
          right: 'You don’t have to bring food — it’s provided.',
          why: 'To say something is unnecessary, use "don’t have to" (never "don’t must").'
        },
        {
          wrong: 'He should to apologize to his teammate.',
          right: 'He should apologize to his teammate.',
          why: 'Never place "to" after should, must, can, could, may, or might.'
        }
      ],
      quickCheck: {
        id: 'int-mod-qc',
        type: 'mcq',
        prompt: 'Entrance to the park is completely free, so you ___ buy a ticket.',
        options: ["mustn't", "don't have to", "shouldn't", "can't"],
        correctIndex: 1,
        explanation: 'It is not necessary (free), so "don’t have to" is the exact match.'
      }
    },
    practice: {
      labPrompt: 'Hear how switching the modal changes obligation or certainty:',
      labVariants: [
        {
          id: 'mod1',
          group: 'Negatives',
          label: 'Optional (don’t have to)',
          sentence: 'You don’t have to wear formal shoes at our office.',
          highlight: 'don’t have to',
          note: 'Formal shoes are allowed, just not required.'
        },
        {
          id: 'mod2',
          group: 'Negatives',
          label: 'Forbidden (mustn’t)',
          sentence: 'You mustn’t wear outdoor shoes inside the lab.',
          highlight: 'mustn’t',
          note: 'Strictly prohibited for safety/cleanliness.'
        },
        {
          id: 'mod3',
          group: 'Certainty',
          label: 'Possibility (might)',
          sentence: 'Liam might be at the gym right now.',
          highlight: 'might be',
          note: 'Maybe 40-50% sure — just a guess.'
        },
        {
          id: 'mod4',
          group: 'Advice',
          label: 'Recommendation (should)',
          sentence: 'You should save your work before restarting.',
          highlight: 'should save',
          note: 'Helpful advice, not a legal rule.'
        }
      ],
      contexts: [
        {
          title: 'Museum Orientation',
          setting: 'Tour guide greeting guests',
          lines: [
            {
              speaker: 'Guide',
              segments: [
                { text: 'Welcome! You ' },
                { text: 'can', highlight: true, tip: 'Permission: allowed to take photos.' },
                { text: ' take photos without flash, but you ' },
                { text: 'mustn’t', highlight: true, tip: 'Prohibition: flash photography is banned.' },
                { text: ' use flash near the tapestries. Also, you ' },
                { text: 'don’t have to', highlight: true, tip: 'Optional — free to keep or check your bag.' },
                { text: ' check small backpacks, though you ' },
                { text: 'might', highlight: true, tip: 'Possibility: it could be helpful.' },
                { text: ' want to use a locker for heavy coats.' }
              ]
            }
          ]
        }
      ]
    },
    exercises: [
      {
        id: 'int-mod-1',
        type: 'mcq',
        prompt: 'Drivers ___ use their phones while holding the steering wheel — it is illegal.',
        options: ["don't have to", "mustn't", "might not", "needn't"],
        correctIndex: 1,
        explanation: 'Illegal actions are strictly prohibited → "mustn’t".'
      },
      {
        id: 'int-mod-2',
        type: 'fill',
        promptBefore: 'It is Sunday tomorrow, so I',
        promptAfter: 'go to work. (not necessary)',
        hint: "don't have to",
        acceptedAnswers: ["don't have to", 'do not have to'],
        explanation: 'Lack of obligation uses "don’t have to".'
      },
      {
        id: 'int-mod-3',
        type: 'mcq',
        prompt: 'You look exhausted. You ___ get some rest tonight.',
        options: ['should', 'must to', 'ought', 'might to'],
        correctIndex: 0,
        explanation: '"Should" gives friendly advice and takes a bare verb.'
      },
      {
        id: 'int-mod-4',
        type: 'reorder',
        instruction: 'Assemble the polite request:',
        words: ['the', 'Could', 'pass', 'salt,', 'you', 'please?'],
        correctSentence: 'Could you pass the salt, please?',
        explanation: '"Could you + base verb" is a classic polite request.'
      },
      {
        id: 'int-mod-5',
        type: 'fix',
        instruction: 'Click the incorrect modal phrase and fix it:',
        segments: [
          { text: 'She ' },
          { text: 'cans speak', isError: true },
          { text: ' three languages fluently.' }
        ],
        correctionOptions: ['can speak', 'can to speak', 'can speaking'],
        correctOptionIndex: 0,
        explanation: 'Modal verbs never take an "-s" ending in 3rd-person singular.'
      },
      {
        id: 'int-mod-6',
        type: 'fill',
        promptBefore: 'Bring an umbrella just in case; it',
        promptAfter: 'rain later. (possibility)',
        hint: 'might / may / could',
        wordBank: ['might', 'must', 'should'],
        acceptedAnswers: ['might', 'may', 'could'],
        explanation: '"Might" (or "may"/"could") expresses an uncertain future possibility.'
      }
    ]
  },
  {
    id: 'int-conditionals',
    level: 'intermediate',
    order: 4,
    title: 'Conditionals (Zero, First & Second)',
    subtitle: 'Talk clearly about facts, real future possibilities, and imaginary "what if" worlds.',
    estimatedMinutes: 8,
    tags: ['Conditionals', 'If Clauses', 'Hypothetical'],
    learn: {
      bigIdea:
        'Conditional sentences link a condition ("If...") to a result. English shifts verb tenses to tell the listener whether the situation is ALWAYS true (Zero), REAL & LIKELY (First), or IMAGINARY (Second).',
      analogy:
        'Zero = science rule. First = weather forecast / real plan. Second = daydream or superpower scenario.',
      whenToUse: [
        'Zero Conditional (If + Present, Present): general truths & habits ("If you heat ice, it melts").',
        'First Conditional (If + Present, will + base): real, likely future situations ("If it rains tomorrow, we’ll stay indoors").',
        'Second Conditional (If + Past Simple, would + base): unlikely or imaginary situations right now ("If I had a million dollars, I’d build a library").',
        'Comma rule: Put a comma after the "if" clause when it comes FIRST; omit the comma when "if" is in the middle!'
      ],
      anatomy: [
        {
          label: 'First Conditional (Real Future)',
          parts: [
            { text: 'If', role: 'Condition Marker', explanation: 'Starts the condition clause.', color: 'purple' },
            { text: 'you leave now,', role: 'Present Simple', explanation: 'Even for the future, NEVER put "will" in the "if" clause!', color: 'blue' },
            { text: 'you will catch', role: 'Will + Base Verb', explanation: 'The likely real-world result.', color: 'emerald' },
            { text: 'the early bus.', role: 'Object', explanation: 'Completes the result.', color: 'amber' }
          ]
        },
        {
          label: 'Second Conditional (Imaginary Now)',
          parts: [
            { text: 'If I', role: 'Condition Subject', explanation: 'Hypothetical setup.', color: 'blue' },
            { text: 'were', role: 'Unreal Past ("were")', explanation: 'In formal/standard English, "were" is preferred for all subjects ("If I were you")!', color: 'rose' },
            { text: 'the mayor,', role: 'Complement', explanation: 'Imaginary role (I am NOT the mayor).', color: 'amber' },
            { text: 'I would add', role: 'Would + Base Verb', explanation: '"Would" marks the imagined result.', color: 'emerald' },
            { text: 'more bike lanes.', role: 'Object', explanation: 'Imaginary outcome.', color: 'purple' }
          ]
        }
      ],
      rules: [
        {
          title: 'Never put "will" or "would" inside the "if" clause',
          formula: 'If + Present → will  |  If + Past → would',
          explanation: 'Keep "will" and "would" in the RESULT half, not the "if" half.',
          example: 'If she calls, I will tell her. ✓ (NOT If she will call ✗)'
        },
        {
          title: '"If I were you..." for Advice',
          formula: 'If I were + person, I would + base verb',
          explanation: 'Using "were" instead of "was" with I/he/she signals a purely imaginary scenario.',
          example: 'If I were you, I’d accept the offer.'
        }
      ],
      commonMistakes: [
        {
          wrong: 'If I will see Tom, I’ll give him the book.',
          right: 'If I see Tom, I’ll give him the book.',
          why: 'First Conditional uses Simple Present inside the "if" clause.'
        },
        {
          wrong: 'If I would have more time, I would learn cello.',
          right: 'If I had more time, I would learn cello.',
          why: 'Second Conditional uses Simple Past ("had") in the "if" clause, and "would" only in the result clause.'
        }
      ],
      quickCheck: {
        id: 'int-cond-qc',
        type: 'mcq',
        prompt: 'If I ___ closer to the office, I wouldn’t need a car.',
        options: ['live', 'lived', 'will live', 'would live'],
        correctIndex: 1,
        explanation: '"Wouldn’t need" tells us this is an imaginary Second Conditional, so the "if" clause needs Simple Past ("lived").'
      }
    },
    practice: {
      labPrompt: 'Toggle between Zero, First, and Second Conditionals to feel the shift in reality:',
      labVariants: [
        {
          id: 'c0',
          group: 'Reality Level',
          label: 'Zero (Always True)',
          sentence: 'If you mix blue and yellow, you get green.',
          highlight: 'mix ... get',
          note: 'Present + Present for scientific or universal facts.'
        },
        {
          id: 'c1',
          group: 'Reality Level',
          label: 'First (Real Possibility)',
          sentence: 'If you study tonight, you will pass tomorrow’s quiz.',
          highlight: 'study ... will pass',
          note: 'Present + "will" for a real, achievable future outcome.'
        },
        {
          id: 'c2',
          group: 'Reality Level',
          label: 'Second (Daydream)',
          sentence: 'If I had wings, I would fly over the traffic.',
          highlight: 'had ... would fly',
          note: 'Past form ("had") + "would" shows an unreal/imaginary situation.'
        },
        {
          id: 'c3',
          group: 'Advice',
          label: 'If I were you',
          sentence: 'If I were you, I would back up those photos.',
          highlight: 'If I were you, I would',
          note: 'Classic polite Second Conditional advice structure.'
        }
      ],
      contexts: [
        {
          title: 'Rainy Day Decision',
          setting: 'Planning an outdoor market stall',
          lines: [
            {
              speaker: 'Elena',
              segments: [
                { text: 'If the forecast ' },
                { text: 'stays', highlight: true, tip: 'First Conditional: Present Simple in the "if" clause.' },
                { text: ' clear, we ' },
                { text: 'will set up', highlight: true, tip: 'Real future result with "will".' },
                { text: ' outside. What do you think?' }
              ]
            },
            {
              speaker: 'Marco',
              segments: [
                { text: 'Good plan! Honestly, if I ' },
                { text: 'owned', highlight: true, tip: 'Second Conditional: imaginary situation right now.' },
                { text: ' a bigger van, I ' },
                { text: 'would bring', highlight: true, tip: 'Imagined result with "would".' },
                { text: ' a backup tent too!' }
              ]
            }
          ]
        }
      ]
    },
    exercises: [
      {
        id: 'int-cond-1',
        type: 'mcq',
        prompt: 'If you freeze water, it ___ into ice.',
        options: ['will turn', 'turns', 'would turn', 'turned'],
        correctIndex: 1,
        explanation: 'General scientific truths use Zero Conditional (Present + Present: "turns").'
      },
      {
        id: 'int-cond-2',
        type: 'fill',
        promptBefore: 'If Maya',
        promptAfter: 'harder, she will win the scholarship. (verb: "work")',
        hint: 'First conditional (Simple Present)',
        acceptedAnswers: ['works'],
        explanation: 'First Conditional uses Simple Present ("works") in the "if" clause.'
      },
      {
        id: 'int-cond-3',
        type: 'mcq',
        prompt: 'If I ___ you, I would double-check the deadline.',
        options: ['am', 'will be', 'were', 'would be'],
        correctIndex: 2,
        explanation: '"If I were you, I would..." is standard Second Conditional for giving advice.'
      },
      {
        id: 'int-cond-4',
        type: 'reorder',
        instruction: 'Arrange the Second Conditional sentence:',
        words: ['travel', 'If', 'time,', 'I', 'more.', 'had', 'would', 'I'],
        correctSentence: 'If I had time, I would travel more.',
        explanation: 'If + Simple Past ("had") + comma + "I would" + base verb.'
      },
      {
        id: 'int-cond-5',
        type: 'fix',
        instruction: 'Spot and repair the conditional mistake:',
        segments: [
          { text: 'If it ' },
          { text: 'will rain', isError: true },
          { text: ' this afternoon, we will cancel practice.' }
        ],
        correctionOptions: ['rains', 'rained', 'would rain'],
        correctOptionIndex: 0,
        explanation: 'Never use "will" inside the "if" clause; use Simple Present ("rains").'
      },
      {
        id: 'int-cond-6',
        type: 'fill',
        promptBefore: 'We would move to the coast if we',
        promptAfter: 'remotely. (verb: "work")',
        hint: 'Second conditional (Simple Past)',
        acceptedAnswers: ['worked'],
        explanation: '"We would move" signals Second Conditional, so the "if" clause takes Simple Past ("worked").'
      }
    ]
  },
  {
    id: 'int-passive-relative',
    level: 'intermediate',
    order: 5,
    title: 'Passive Voice & Relative Clauses',
    subtitle: 'Shift focus onto the receiver of an action and add crisp details with who/which/that.',
    estimatedMinutes: 8,
    tags: ['Passive Voice', 'Relative Clauses', 'Style'],
    learn: {
      bigIdea:
        'Passive voice (be + past participle) flips the spotlight from WHO did the action to WHAT received the action. Relative clauses (who, which, that, whose, where) attach extra description smoothly right after a noun.',
      analogy:
        'Active voice focuses on the chef ("The chef baked the cake"). Passive focuses on the cake ("The cake was baked this morning"). Relative clauses act like sticky notes attached to a noun ("The cake that won first prize...").',
      whenToUse: [
        'Use Passive when the doer is unknown, obvious, or less important than the result ("My bike was stolen", "English is spoken worldwide").',
        'Passive formula in ANY tense: conjugate "be" to the tense + Past Participle (is made, was built, has been sent, will be announced).',
        'Defining relative clauses (NO commas): identify WHICH noun you mean ("The woman who called you is waiting"). Use who/that for people, which/that for things.',
        'Non-defining relative clauses (WITH commas): add bonus info about an already-clear noun ("Paris, which is famous for art, attracts millions"). Never use "that" after a comma!'
      ],
      anatomy: [
        {
          label: 'Passive Voice Formula',
          parts: [
            { text: 'The bridge', role: 'Receiver (New Subject)', explanation: 'What receives the action becomes the front subject.', color: 'blue' },
            { text: 'was', role: 'Tense-Carrying "Be"', explanation: 'Past simple singular of "be" puts the whole sentence in the past.', color: 'rose' },
            { text: 'designed', role: 'Past Participle (V3)', explanation: 'Main action verb in V3 form.', color: 'emerald' },
            { text: 'by a local architect.', role: 'Optional "by" Agent', explanation: 'Include "by..." only if who did it matters.', color: 'amber' }
          ]
        },
        {
          label: 'Non-Defining Relative Clause (Commas!)',
          parts: [
            { text: 'My laptop,', role: 'Specific Noun', explanation: 'Already identified ("my laptop").', color: 'blue' },
            { text: 'which', role: 'Relative Pronoun', explanation: 'Must use "which" (NEVER "that") after a comma for things!', color: 'rose' },
            { text: 'I bought in 2023,', role: 'Bonus Detail', explanation: 'Extra info wrapped in two commas.', color: 'amber' },
            { text: 'still runs fast.', role: 'Main Predicate', explanation: 'Completes the main thought.', color: 'emerald' }
          ]
        }
      ],
      rules: [
        {
          title: 'Keep the tense inside "be"',
          formula: 'be (is / was / has been / will be) + V3',
          explanation: 'The past participle never changes — only "be" shifts tense.',
          example: 'The package is delivered / was delivered / will be delivered.'
        },
        {
          title: 'No "that" after commas!',
          formula: 'Noun, who/which ..., verb  (NEVER ", that")',
          explanation: 'Commas signal extra (non-defining) info; use "who" for people and "which" for things.',
          example: 'Dr. Patel, who teaches physics, won an award.'
        }
      ],
      commonMistakes: [
        {
          wrong: 'The Eiffel Tower, that is in Paris, is iconic.',
          right: 'The Eiffel Tower, which is in Paris, is iconic.',
          why: 'In non-defining clauses (with commas), never use "that" — use "which" for things.'
        },
        {
          wrong: 'The letter was send yesterday.',
          right: 'The letter was sent yesterday.',
          why: 'Passive voice always requires the Past Participle (V3: "sent"), not the base form.'
        }
      ],
      quickCheck: {
        id: 'int-pr-qc',
        type: 'mcq',
        prompt: 'Thousands of electric cars ___ in this factory every year.',
        options: ['produce', 'are produced', 'are producing', 'were produce'],
        correctIndex: 1,
        explanation: 'Cars do not produce themselves ("every year" = present habit passive) → "are produced".'
      }
    },
    practice: {
      labPrompt: 'Flip between Active vs. Passive and Defining vs. Non-Defining clauses:',
      labVariants: [
        {
          id: 'pr1',
          group: 'Voice',
          label: 'Active (Doer first)',
          sentence: 'Engineers tested the new satellite yesterday.',
          highlight: 'Engineers tested',
          note: 'Focuses on who performed the test.'
        },
        {
          id: 'pr2',
          group: 'Voice',
          label: 'Passive (Result first)',
          sentence: 'The new satellite was tested yesterday.',
          highlight: 'was tested',
          note: 'Focuses on the satellite; "was" + V3 ("tested").'
        },
        {
          id: 'pr3',
          group: 'Relative Clause',
          label: 'Essential ID (No commas)',
          sentence: 'The app that tracks my sleep is free.',
          highlight: 'that tracks my sleep',
          note: 'Essential to identify WHICH app — no commas, "that" or "which" works.'
        },
        {
          id: 'pr4',
          group: 'Relative Clause',
          label: 'Bonus Detail (Commas)',
          sentence: 'Kyoto, which has hundreds of temples, is peaceful.',
          highlight: ', which has hundreds of temples,',
          note: 'Kyoto is already unique, so commas + "which" add bonus context.'
        }
      ],
      contexts: [
        {
          title: 'Museum Audio Guide',
          setting: 'Describing a famous painting',
          lines: [
            {
              segments: [
                { text: 'This portrait ' },
                { text: 'was painted', highlight: true, tip: 'Past Simple Passive: focus is on the artwork.' },
                { text: ' in 1889 by an artist ' },
                { text: 'who', highlight: true, tip: 'Defining relative pronoun for a person ("an artist").' },
                { text: ' lived nearby. Today, the canvas ' },
                { text: 'is protected', highlight: true, tip: 'Present Simple Passive describing its current state.' },
                { text: ' by special glass, ' },
                { text: 'which', highlight: true, tip: 'Non-defining clause after a comma → must use "which".' },
                { text: ' blocks harmful UV light.' }
              ]
            }
          ]
        }
      ]
    },
    exercises: [
      {
        id: 'int-pr-1',
        type: 'mcq',
        prompt: 'This novel ___ into more than thirty languages since 2018.',
        options: ['translated', 'has translated', 'has been translated', 'is translating'],
        correctIndex: 2,
        explanation: 'The novel receives the action ("since 2018" = Present Perfect Passive): "has been translated".'
      },
      {
        id: 'int-pr-2',
        type: 'fill',
        promptBefore: 'The artist',
        promptAfter: 'designed this mural is from Mexico City. (person)',
        hint: 'who / that',
        wordBank: ['who', 'which', 'whose'],
        acceptedAnswers: ['who', 'that'],
        explanation: 'For people in defining clauses without commas, use "who" or "that".'
      },
      {
        id: 'int-pr-3',
        type: 'mcq',
        prompt: 'My hometown, ___ lies near the mountains, gets heavy snow.',
        options: ['that', 'which', 'who', 'what'],
        correctIndex: 1,
        explanation: 'After a comma (non-defining clause for a place/thing), use "which", never "that".'
      },
      {
        id: 'int-pr-4',
        type: 'reorder',
        instruction: 'Build the passive sentence:',
        words: ['yesterday.', 'sent', 'The', 'invitations', 'were'],
        correctSentence: 'The invitations were sent yesterday.',
        explanation: 'Plural past passive: "The invitations" + "were" + V3 "sent".'
      },
      {
        id: 'int-pr-5',
        type: 'fix',
        instruction: 'Select the error in the relative clause and fix it:',
        segments: [
          { text: 'The neighbor ' },
          { text: 'which', isError: true },
          { text: ' rescued our cat lives next door.' }
        ],
        correctionOptions: ['who', 'what', 'whom'],
        correctOptionIndex: 0,
        explanation: '"The neighbor" is a person acting as subject of "rescued", so use "who" (or "that"), not "which".'
      },
      {
        id: 'int-pr-6',
        type: 'fill',
        promptBefore: 'Dinner will',
        promptAfter: 'at 7:30 p.m. in the main hall. (passive of "serve")',
        hint: 'be + past participle',
        acceptedAnswers: ['be served'],
        explanation: 'Future passive uses "will + be + past participle" → "be served".'
      }
    ]
  }
];
