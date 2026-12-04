import { Lesson } from '../types/grammar';

export const advancedLessons: Lesson[] = [
  {
    id: 'adv-mixed-conditionals',
    level: 'advanced',
    order: 1,
    title: 'Third & Mixed Conditionals',
    subtitle: 'Reimagine past decisions and trace how they would reshape the present.',
    estimatedMinutes: 9,
    tags: ['Third Conditional', 'Mixed Conditional', 'Counterfactuals'],
    learn: {
      bigIdea:
        'Third Conditional imagines a DIFFERENT past ("If I had caught that train, I would have arrived on time"). Mixed Conditionals connect a past unreal event to a PRESENT result ("If I had studied medicine, I would be a doctor now").',
      analogy:
        'Third Conditional stays completely in a time machine (Past → Past). Mixed Conditional pulls one lever in the past and watches the ripple land in TODAY (Past → Present).',
      whenToUse: [
        'Third Conditional (If + Past Perfect, would have + V3): regrets, relief, or analyzing past causes that cannot be changed.',
        'Mixed Conditional (Past → Present): "If + had + V3, would + base verb (now)" — how a different past choice would change your current state.',
        'Mixed Conditional (Present → Past): "If + Past Simple (ongoing trait), would have + V3 (past event)" — e.g., "If I spoke better French, I would have understood the guide yesterday."',
        'Formal Inversion (drop "if"): "Had I known earlier, I would have warned you."'
      ],
      anatomy: [
        {
          label: 'Third Conditional (Past → Past)',
          parts: [
            { text: 'If she', role: 'Subject', explanation: 'Counterfactual past subject.', color: 'blue' },
            { text: 'had checked', role: 'Past Perfect (had + V3)', explanation: 'Imagines the opposite of what actually happened.', color: 'rose' },
            { text: 'the forecast,', role: 'Object', explanation: 'She did NOT check it.', color: 'amber' },
            { text: 'she wouldn’t have gotten', role: 'Would Have + V3', explanation: 'Imagined past outcome.', color: 'emerald' },
            { text: 'soaked.', role: 'Result Adjective', explanation: 'Completed counterfactual.', color: 'purple' }
          ]
        },
        {
          label: 'Mixed Conditional (Past Action → Present Result)',
          parts: [
            { text: 'If we', role: 'Subject', explanation: 'Condition in the past.', color: 'blue' },
            { text: 'had left', role: 'Past Perfect', explanation: 'Unreal past action (we did not leave earlier).', color: 'rose' },
            { text: 'an hour ago,', role: 'Past Time Cue', explanation: 'Anchors the "if" clause in the past.', color: 'purple' },
            { text: 'we would be', role: 'Would + Base Verb', explanation: 'Notice NO "have"! This describes our state RIGHT NOW.', color: 'emerald' },
            { text: 'at the cabin now.', role: 'Present Cue ("now")', explanation: 'Confirms the result happens in the present.', color: 'amber' }
          ]
        }
      ],
      rules: [
        {
          title: 'Beware the "would have" double-trap',
          formula: 'If + had + V3  (NEVER "If + would have")',
          explanation: 'Even in rapid speech, standard English keeps "would have" out of the "if" clause.',
          example: 'If I had known, I would have helped. ✓ (NOT If I would have known ✗)'
        },
        {
          title: 'Time-cue compass for Mixed Conditionals',
          formula: 'yesterday/ago → had + V3  |  now/today → would + base',
          explanation: 'Check the time marker in each half independently to decide whether each clause points to the past or present.',
          example: 'If he hadn’t lost his passport yesterday, he would be on the flight right now.'
        }
      ],
      commonMistakes: [
        {
          wrong: 'If you would have told me, I would have helped.',
          right: 'If you had told me, I would have helped.',
          why: 'Use Past Perfect ("had told") in the "if" clause, never "would have".'
        },
        {
          wrong: 'If I had taken that job in 2020, I would have been rich now.',
          right: 'If I had taken that job in 2020, I would be rich now.',
          why: '"Now" points to a present state, so use Mixed Conditional ("would be"), not "would have been".'
        }
      ],
      quickCheck: {
        id: 'adv-mc-qc',
        type: 'mcq',
        prompt: 'If I hadn’t stayed up until 3 a.m. last night, I ___ so sleepy right now.',
        options: ["wouldn't have been", "wouldn't be", "won't be", "wasn't"],
        correctIndex: 1,
        explanation: 'The "if" clause is past ("last night"), while the result is present ("right now") → Mixed Conditional: "wouldn’t be".'
      }
    },
    practice: {
      labPrompt: 'Trace how changing the time target changes the conditional architecture:',
      labVariants: [
        {
          id: 'mc1',
          group: 'Architecture',
          label: 'Third (Past → Past)',
          sentence: 'If you had set an alarm, you wouldn’t have missed the flight.',
          highlight: 'had set ... wouldn’t have missed',
          note: 'Both the missed alarm and missed flight happened in the past.'
        },
        {
          id: 'mc2',
          group: 'Architecture',
          label: 'Mixed (Past → Now)',
          sentence: 'If you had set an alarm, you would be in Paris right now.',
          highlight: 'had set ... would be ... right now',
          note: 'Past mistake ("had set") creating a different present ("would be ... right now").'
        },
        {
          id: 'mc3',
          group: 'Architecture',
          label: 'Mixed (Trait → Past)',
          sentence: 'If she weren’t afraid of heights, she would have climbed the tower with us.',
          highlight: 'weren’t ... would have climbed',
          note: 'Ongoing present trait ("weren’t afraid") explaining a past refusal ("would have climbed").'
        },
        {
          id: 'mc4',
          group: 'Formal Style',
          label: 'Inverted (No "if")',
          sentence: 'Had I realized the deadline was today, I would have stayed late.',
          highlight: 'Had I realized',
          note: 'Formal omission of "if" by inverting "Had" before the subject.'
        }
      ],
      contexts: [
        {
          title: 'Project Post-Mortem',
          setting: 'Two engineers reviewing a launch',
          lines: [
            {
              speaker: 'Priya',
              segments: [
                { text: 'Honestly, ' },
                { text: 'had we run', highlight: true, tip: 'Formal inverted Third Conditional ("If we had run").' },
                { text: ' load tests earlier, the server ' },
                { text: 'wouldn’t have crashed', highlight: true, tip: 'Past counterfactual result.' },
                { text: ' on launch night.' }
              ]
            },
            {
              speaker: 'Devon',
              segments: [
                { text: 'True. And if we ' },
                { text: 'had automated', highlight: true, tip: 'Past condition in Mixed Conditional.' },
                { text: ' backups back in March, we ' },
                { text: 'would feel', highlight: true, tip: 'Present consequence right now!' },
                { text: ' a lot calmer today!' }
              ]
            }
          ]
        }
      ]
    },
    exercises: [
      {
        id: 'adv-mc-1',
        type: 'mcq',
        prompt: 'If they ___ the contract carefully, they wouldn’t have missed that fee.',
        options: ['read', 'had read', 'would have read', 'have read'],
        correctIndex: 1,
        explanation: 'Third Conditional requires Past Perfect ("had read") in the "if" clause.'
      },
      {
        id: 'adv-mc-2',
        type: 'fill',
        promptBefore: 'If Maya had saved her bonus last year, she',
        promptAfter: 'debt-free today. (verb: "be")',
        hint: 'Mixed conditional present result',
        acceptedAnswers: ['would be', "'d be"],
        explanation: 'Past action ("last year") → present result ("today") uses "would be".'
      },
      {
        id: 'adv-mc-3',
        type: 'mcq',
        prompt: '___ I known you were visiting, I would have baked a cake.',
        options: ['If', 'Were', 'Had', 'Would'],
        correctIndex: 2,
        explanation: 'Inverted Third Conditional drops "If" and puts "Had" at the start.'
      },
      {
        id: 'adv-mc-4',
        type: 'reorder',
        instruction: 'Build the Mixed Conditional sentence:',
        words: ['here', 'be', 'would', 'missed', 'we', 'If', 'hadn’t', 'the', 'bus,', 'we', 'now.'],
        correctSentence: 'If we hadn’t missed the bus, we would be here now.',
        explanation: 'Past unreal condition ("If we hadn’t missed...") + present unreal result ("we would be here now").'
      },
      {
        id: 'adv-mc-5',
        type: 'fix',
        instruction: 'Click the non-standard phrase and fix it:',
        segments: [
          { text: 'If he ' },
          { text: 'would have practiced', isError: true },
          { text: ' more, he would have won the match.' }
        ],
        correctionOptions: ['had practiced', 'practiced', 'has practiced'],
        correctOptionIndex: 0,
        explanation: 'Replace "would have practiced" with Past Perfect "had practiced" inside the "if" clause.'
      },
      {
        id: 'adv-mc-6',
        type: 'fill',
        promptBefore: 'If I spoke Japanese fluently, I',
        promptAfter: 'for that Tokyo role last month. (verb: "apply")',
        hint: 'Mixed conditional: present trait → past result',
        acceptedAnswers: ['would have applied', "'d have applied"],
        explanation: 'Ongoing condition ("If I spoke") affecting a past opportunity ("last month") uses "would have applied".'
      }
    ]
  },
  {
    id: 'adv-subjunctive-unreal',
    level: 'advanced',
    order: 2,
    title: 'Subjunctive Mood & Unreal Past',
    subtitle: 'Master formal demands ("insist that he be"), wishes, and "it’s high time".',
    estimatedMinutes: 8,
    tags: ['Subjunctive', 'Wish / If Only', 'Formal'],
    learn: {
      bigIdea:
        'English uses the Subjunctive and "Unreal Past" to express things that are NOT real facts yet — urgent recommendations, formal requirements, wishes, and overdue actions.',
      analogy:
        'Mandative subjunctive strips the verb down to its bare skeleton ("be", "go", "submit") regardless of subject, giving formal proposals crisp authority.',
      whenToUse: [
        'Mandative Subjunctive after verbs/adjectives of urgency (suggest, demand, insist, recommend, vital, essential + that): use the BARE INFINITIVE ("It is essential that she be present", "They insisted that he resign").',
        'Negative Subjunctive uses "not + bare verb" without "do": "The doctor recommended that he not lift heavy weights."',
        '"Wish / If only" + Past Simple = regret about NOW ("I wish I knew her number").',
        '"Wish / If only" + Past Perfect = regret about the PAST ("I wish I hadn’t said that").',
        '"It’s (high) time" + Past Simple = something should happen right now ("It’s high time we left").'
      ],
      anatomy: [
        {
          label: 'Mandative Subjunctive (Bare Form)',
          parts: [
            { text: 'The board', role: 'Subject', explanation: 'Authority making the request.', color: 'blue' },
            { text: 'insisted that', role: 'Trigger Verb + that', explanation: 'Triggers subjunctive mood.', color: 'purple' },
            { text: 'every applicant', role: 'Singular Subject', explanation: 'Normally takes "submits" or "is" — NOT here!', color: 'amber' },
            { text: 'submit', role: 'Bare Subjunctive Verb', explanation: 'No "-s" even for singular "every applicant"!', color: 'rose' },
            { text: 'a portfolio.', role: 'Object', explanation: 'What is required.', color: 'emerald' }
          ]
        },
        {
          label: 'Unreal Past ("Wish" & "It’s high time")',
          parts: [
            { text: 'It’s high time', role: 'Idiomatic Trigger', explanation: 'Means "this is overdue — we should do it now".', color: 'purple' },
            { text: 'we', role: 'Subject', explanation: 'Who needs to act.', color: 'blue' },
            { text: 'upgraded', role: 'Unreal Past Verb', explanation: 'Looks like past tense, but refers to NOW/urgent present!', color: 'rose' },
            { text: 'our security system.', role: 'Object', explanation: 'What needs upgrading.', color: 'emerald' }
          ]
        }
      ],
      rules: [
        {
          title: 'Zero "-s", zero "don’t", zero "is/are" in Mandative Subjunctive',
          formula: 'demand / suggest / vital + that + subject + (not) + bare verb',
          explanation: 'Use "be" instead of is/are, and "not + verb" instead of "doesn’t/don’t".',
          example: 'It is crucial that the report not be delayed.'
        },
        {
          title: 'Wish Timeline Shift',
          formula: 'wish + Past Simple (now)  |  wish + had V3 (past)  |  wish + would (annoying habit)',
          explanation: 'Shift one tense back to signal that reality is the opposite of your wish.',
          example: 'I wish I lived near the sea. / I wish it would stop raining!'
        }
      ],
      commonMistakes: [
        {
          wrong: 'The policy requires that every guest wears a badge.',
          right: 'The policy requires that every guest wear a badge.',
          why: 'Formal mandative subjunctive drops the "-s" after "requires that".'
        },
        {
          wrong: 'I wish I have a better memory.',
          right: 'I wish I had a better memory.',
          why: 'Wishes about a present situation use the unreal past ("had", not "have").'
        }
      ],
      quickCheck: {
        id: 'adv-sub-qc',
        type: 'mcq',
        prompt: 'The committee recommended that the director ___ notified immediately.',
        options: ['is', 'was', 'be', 'will be'],
        correctIndex: 2,
        explanation: 'After "recommended that", formal subjunctive uses the bare verb "be".'
      }
    },
    practice: {
      labPrompt: 'Test how subjunctive and unreal past triggers alter the verb:',
      labVariants: [
        {
          id: 'sub1',
          group: 'Mandative',
          label: 'Affirmative ("be")',
          sentence: 'It is vital that the patient be kept calm.',
          highlight: 'be kept',
          note: 'Bare "be" instead of "is" after "It is vital that".'
        },
        {
          id: 'sub2',
          group: 'Mandative',
          label: 'Negative ("not + verb")',
          sentence: 'She asked that her name not appear on the list.',
          highlight: 'not appear',
          note: 'No "does not" — simply "not" + bare verb.'
        },
        {
          id: 'sub3',
          group: 'Wishes',
          label: 'Present Wish',
          sentence: 'I wish I spoke Mandarin fluently.',
          highlight: 'spoke',
          note: 'Unreal past "spoke" expresses an unfulfilled wish right now.'
        },
        {
          id: 'sub4',
          group: 'Wishes',
          label: 'Past Regret',
          sentence: 'If only we had booked the seats earlier!',
          highlight: 'had booked',
          note: 'Past Perfect expresses regret about a past decision.'
        }
      ],
      contexts: [
        {
          title: 'Editorial Board Meeting',
          setting: 'Reviewing publishing ethics',
          lines: [
            {
              speaker: 'Editor',
              segments: [
                { text: 'Our charter insists that every journalist ' },
                { text: 'verify', highlight: true, tip: 'Mandative subjunctive: bare "verify" (not "verifies").' },
                { text: ' two independent sources and that confidential notes ' },
                { text: 'not leave', highlight: true, tip: 'Negative subjunctive without "do".' },
                { text: ' the newsroom.' }
              ]
            },
            {
              speaker: 'Reporter',
              segments: [
                { text: 'Agreed. Honestly, it’s high time our archive ' },
                { text: 'had', highlight: true, tip: 'Unreal past after "it’s high time" = overdue now.' },
                { text: ' encrypted search anyway!' }
              ]
            }
          ]
        }
      ]
    },
    exercises: [
      {
        id: 'adv-sub-1',
        type: 'mcq',
        prompt: 'The lawyer demanded that the witness ___ the exact truth.',
        options: ['tells', 'tell', 'told', 'is telling'],
        correctIndex: 1,
        explanation: 'After "demanded that", mandative subjunctive uses bare "tell".'
      },
      {
        id: 'adv-sub-2',
        type: 'fill',
        promptBefore: 'I wish I',
        promptAfter: 'brought my camera yesterday! (regret about past)',
        hint: 'had',
        acceptedAnswers: ['had', "'d"],
        explanation: 'Past regrets after "wish" take Past Perfect ("had brought").'
      },
      {
        id: 'adv-sub-3',
        type: 'mcq',
        prompt: 'It is essential that he ___ late for the briefing.',
        options: ["doesn't be", 'not be', 'not is', "isn't"],
        correctIndex: 1,
        explanation: 'Negative subjunctive places "not" directly before bare "be": "not be".'
      },
      {
        id: 'adv-sub-4',
        type: 'reorder',
        instruction: 'Build the "It’s high time" sentence:',
        words: ['home.', 'went', 'high', 'we', 'time', 'It’s'],
        correctSentence: 'It’s high time we went home.',
        explanation: '"It’s high time" + subject + unreal past verb ("went").'
      },
      {
        id: 'adv-sub-5',
        type: 'fix',
        instruction: 'Spot the error and apply the formal subjunctive:',
        segments: [
          { text: 'The professor suggested that Maya ' },
          { text: 'rewrites', isError: true },
          { text: ' the introduction.' }
        ],
        correctionOptions: ['rewrite', 'rewrote', 'is rewriting'],
        correctOptionIndex: 0,
        explanation: 'Remove the "-s" after "suggested that" → bare subjunctive "rewrite".'
      },
      {
        id: 'adv-sub-6',
        type: 'fill',
        promptBefore: 'If only I',
        promptAfter: 'how to fix this engine right now. (verb: "know")',
        hint: 'Unreal past for present wish',
        acceptedAnswers: ['knew'],
        explanation: 'Wishes about the present take Simple Past ("knew").'
      }
    ]
  },
  {
    id: 'adv-inversion-emphasis',
    level: 'advanced',
    order: 3,
    title: 'Inversion & Cleft Sentences for Emphasis',
    subtitle: 'Elevate persuasive writing with dramatic word order and spotlight structures.',
    estimatedMinutes: 8,
    tags: ['Inversion', 'Cleft Sentences', 'Rhetoric'],
    learn: {
      bigIdea:
        'When you want a sentence to pack dramatic punch, English flips the normal Subject + Verb order (Inversion) after negative starters like "Never" or "Not only", or splits a sentence into a spotlight frame ("It was Maya who...", "What I need is...").',
      analogy:
        'Normal word order is stage lighting turned on evenly. Inversion and cleft sentences aim a bright theater spotlight right onto the single fact you want the audience to remember.',
      whenToUse: [
        'Negative/restrictive adverbials at the front (Never, Seldom, Rarely, Little, Not only, No sooner... than, Hardly... when) force QUESTION-STYLE inversion: Auxiliary + Subject + Main Verb ("Never have I seen...").',
        'If there is no auxiliary in Simple Present/Past, insert do/does/did ("Rarely did she complain", "Not only does it save time...").',
        '"Only after / Only when / Not until + clause" inverts the SECOND (main) clause, not the first! ("Only after he arrived did the meeting begin.")',
        'It-cleft ("It was the soundtrack that made the film unforgettable") & Wh-cleft ("What surprised me was his patience") spotlight a specific element.'
      ],
      anatomy: [
        {
          label: 'Negative Adverbial Inversion',
          parts: [
            { text: 'Not only', role: 'Negative Starter', explanation: 'Fronting a negative/restrictive phrase triggers inversion.', color: 'rose' },
            { text: 'did', role: 'Inserted Auxiliary', explanation: 'Simple Past needs "did" before the subject.', color: 'purple' },
            { text: 'the team', role: 'Subject', explanation: 'Sits AFTER the auxiliary, like a question!', color: 'blue' },
            { text: 'beat', role: 'Base Verb', explanation: 'Base form because "did" carries the past tense.', color: 'emerald' },
            { text: 'the deadline, but they also cut costs.', role: 'Partner Clause', explanation: '"Not only ... but also" balances two achievements.', color: 'amber' }
          ]
        },
        {
          label: 'Delayed Inversion ("Only when / Not until")',
          parts: [
            { text: 'Only when the fog cleared', role: 'Fronted Time Clause', explanation: 'NO inversion inside this first time clause!', color: 'amber' },
            { text: 'could', role: 'Inverted Modal', explanation: 'Inversion happens right here in the MAIN clause!', color: 'rose' },
            { text: 'the pilots', role: 'Subject', explanation: 'Follows the modal.', color: 'blue' },
            { text: 'see the runway.', role: 'Base Verb + Object', explanation: 'Completes the dramatic reveal.', color: 'emerald' }
          ]
        }
      ],
      rules: [
        {
          title: 'Invert like a Yes/No Question',
          formula: 'Negative Adverb + Auxiliary (have/did/can/is) + Subject + Verb',
          explanation: 'Never swap the main verb directly before the subject in modern English; always invert an auxiliary!',
          example: 'Seldom have I read such clear prose. ✓ (NOT Seldom I have read ✗)'
        },
        {
          title: '"No sooner ... than" vs. "Hardly ... when"',
          formula: 'No sooner had S + V3 than ...  |  Hardly had S + V3 when ...',
          explanation: 'Pair "no sooner" with "than" (comparative!) and "hardly/scarcely" with "when".',
          example: 'No sooner had I sat down than the doorbell rang.'
        }
      ],
      commonMistakes: [
        {
          wrong: 'Never I have seen such a vibrant sunset.',
          right: 'Never have I seen such a vibrant sunset.',
          why: 'Fronting "Never" requires inverting "have" before "I".'
        },
        {
          wrong: 'No sooner had we arrived when it started snowing.',
          right: 'No sooner had we arrived than it started snowing.',
          why: '"No sooner" always pairs with "than" (because "sooner" is comparative).'
        }
      ],
      quickCheck: {
        id: 'adv-ie-qc',
        type: 'mcq',
        prompt: 'Little ___ that their invention would change the entire industry.',
        options: ['they knew', 'did they know', 'knew they', 'they did know'],
        correctIndex: 1,
        explanation: 'Negative/restrictive "Little" at the start triggers past inversion: "did they know".'
      }
    },
    practice: {
      labPrompt: 'Compare standard emphasis vs. inversion and cleft spotlights:',
      labVariants: [
        {
          id: 'ie1',
          group: 'Style',
          label: 'Neutral Statement',
          sentence: 'I have rarely tasted coffee this smooth.',
          highlight: 'have rarely tasted',
          note: 'Standard everyday word order.'
        },
        {
          id: 'ie2',
          group: 'Style',
          label: 'Inverted Emphasis',
          sentence: 'Rarely have I tasted coffee this smooth.',
          highlight: 'Rarely have I tasted',
          note: 'Fronting "Rarely" flips "have" before "I" for poetic/persuasive punch.'
        },
        {
          id: 'ie3',
          group: 'Spotlight',
          label: 'It-Cleft',
          sentence: 'It was her calm voice that reassured the crowd.',
          highlight: 'It was her calm voice that',
          note: 'Spotlights "her calm voice" as the exact cause.'
        },
        {
          id: 'ie4',
          group: 'Spotlight',
          label: 'Wh-Cleft',
          sentence: 'What the team needs most is reliable feedback.',
          highlight: 'What the team needs most is',
          note: 'Builds curiosity before delivering the key noun phrase.'
        }
      ],
      contexts: [
        {
          title: 'Keynote Speech',
          setting: 'Opening remarks at a design summit',
          lines: [
            {
              speaker: 'Speaker',
              segments: [
                { text: 'Seldom have we faced', highlight: true, tip: 'Inverted "Seldom + have + we + faced" grabs immediate attention.' },
                { text: ' a challenge this exciting. ' },
                { text: 'Not until we listened', highlight: true, tip: '"Not until" clause stays normal; inversion happens next!' },
                { text: ' to everyday users ' },
                { text: 'did we understand', highlight: true, tip: 'Main clause inverts with "did we understand".' },
                { text: ' what mattered. ' },
                { text: 'What makes great software', highlight: true, tip: 'Wh-cleft framing the punchline.' },
                { text: ' isn’t complexity — it’s clarity.' }
              ]
            }
          ]
        }
      ]
    },
    exercises: [
      {
        id: 'adv-ie-1',
        type: 'mcq',
        prompt: 'Not only ___ the marathon, but she also set a personal record.',
        options: ['she finished', 'did she finish', 'finished she', 'she did finish'],
        correctIndex: 1,
        explanation: '"Not only" at the start requires question-style inversion: "did she finish".'
      },
      {
        id: 'adv-ie-2',
        type: 'fill',
        promptBefore: 'No sooner had the concert begun',
        promptAfter: 'the lights flickered back on.',
        hint: 'than / when',
        wordBank: ['than', 'when', 'that'],
        acceptedAnswers: ['than'],
        explanation: '"No sooner" always pairs with "than".'
      },
      {
        id: 'adv-ie-3',
        type: 'mcq',
        prompt: 'Only after reading the fine print ___ the hidden fee.',
        options: ['he noticed', 'did he notice', 'noticed he', 'he did notice'],
        correctIndex: 1,
        explanation: '"Only after..." triggers inversion in the main clause ("did he notice").'
      },
      {
        id: 'adv-ie-4',
        type: 'reorder',
        instruction: 'Arrange the inverted sentence:',
        words: ['have', 'seen', 'a', 'such', 'Never', 'I', 'storm.'],
        correctSentence: 'Never have I seen such a storm.',
        explanation: 'Never + auxiliary "have" + subject "I" + past participle "seen".'
      },
      {
        id: 'adv-ie-5',
        type: 'fix',
        instruction: 'Spot and fix the faulty inversion:',
        segments: [
          { text: 'Rarely ' },
          { text: 'the museum allows', isError: true },
          { text: ' visitors inside the restoration vault.' }
        ],
        correctionOptions: ['does the museum allow', 'allows the museum', 'did the museum allowed'],
        correctOptionIndex: 0,
        explanation: 'Present simple inversion after "Rarely" requires inserting "does": "does the museum allow".'
      },
      {
        id: 'adv-ie-6',
        type: 'fill',
        promptBefore: 'It was the final chapter',
        promptAfter: 'changed my mind about the whole book. (cleft sentence)',
        hint: 'that / which',
        wordBank: ['that', 'what', 'whom'],
        acceptedAnswers: ['that'],
        explanation: 'It-clefts follow "It is/was + X" with "that" (or "who" for people).'
      }
    ]
  },
  {
    id: 'adv-participles-gerunds',
    level: 'advanced',
    order: 4,
    title: 'Participle Clauses & Gerund vs. Infinitive Nuance',
    subtitle: 'Write tighter, smoother sentences and avoid meaning traps like "stop doing" vs. "stop to do".',
    estimatedMinutes: 9,
    tags: ['Participles', 'Gerunds', 'Infinitives'],
    learn: {
      bigIdea:
        'Participle clauses compress two sentences into one sleek flow ("Having finished dinner, we went for a walk"). Meanwhile, certain verbs (remember, stop, try, regret) change meaning completely depending on whether "-ing" or "to + verb" follows them!',
      analogy:
        'A gerund (-ing) often looks BACKWARD at an experience or ongoing habit; an infinitive (to + verb) often looks FORWARD to an action you still need to perform.',
      whenToUse: [
        'Present Participle (-ing) replaces active clauses happening at the same time or showing cause ("Feeling tired, she went to bed early").',
        'Past Participle (V3) replaces passive clauses ("Built in 1910, the theater still shines").',
        'Perfect Participle ("Having + V3") shows an action finished BEFORE the main action ("Having read the brief, he asked sharp questions").',
        'Crucial rule: The subject of the participle clause MUST match the subject of the main clause — otherwise you create a funny "dangling modifier"!'
      ],
      anatomy: [
        {
          label: 'Perfect Participle (Sequence)',
          parts: [
            { text: 'Having checked', role: 'Perfect Participle', explanation: 'Shows this action finished BEFORE the next verb.', color: 'rose' },
            { text: 'all the locks,', role: 'Object', explanation: 'Completes the participle phrase.', color: 'amber' },
            { text: 'the guard', role: 'Matching Subject', explanation: 'CRITICAL: "the guard" is the one who checked the locks!', color: 'blue' },
            { text: 'turned off the lights.', role: 'Main Clause', explanation: 'Action that happened second.', color: 'emerald' }
          ]
        },
        {
          label: 'Passive Participle Opener',
          parts: [
            { text: 'Inspired', role: 'Past Participle (Passive)', explanation: 'Short for "Because she was inspired".', color: 'rose' },
            { text: 'by the lecture,', role: 'Agent Phrase', explanation: 'What inspired her.', color: 'amber' },
            { text: 'Maya', role: 'Matching Subject', explanation: 'Maya is the one who was inspired.', color: 'blue' },
            { text: 'started a robotics club.', role: 'Main Clause', explanation: 'Resulting action.', color: 'emerald' }
          ]
        }
      ],
      rules: [
        {
          title: 'Meaning-Shifters: -ing vs. to-infinitive',
          formula: 'stop -ing (quit) vs. stop to V (pause in order to)  |  remember -ing (memory) vs. remember to V (task)',
          explanation: 'Ask: did the action already happen (memory/quit → -ing) or is it a next step (task/purpose → to V)?',
          example: 'I remembered locking the door (memory). Remember to lock the door! (task)'
        },
        {
          title: 'Avoid Dangling Participles',
          formula: 'Participle clause, [SAME SUBJECT] + main verb',
          explanation: '"Walking down the street, the trees looked tall" implies the TREES were walking!',
          example: 'Walking down the street, I noticed the tall trees. ✓'
        }
      ],
      commonMistakes: [
        {
          wrong: 'Driving through the fog, a deer suddenly appeared.',
          right: 'Driving through the fog, we suddenly saw a deer.',
          why: 'The deer wasn’t driving! The subject right after the comma must be the driver ("we").'
        },
        {
          wrong: 'On the way home, he stopped buying milk.',
          right: 'On the way home, he stopped to buy milk.',
          why: '"Stopped buying" means he quit buying milk forever. "Stopped to buy" means he paused his walk in order to buy milk.'
        }
      ],
      quickCheck: {
        id: 'adv-pg-qc',
        type: 'mcq',
        prompt: 'She stopped ___ a coffee because she needed a break from studying.',
        options: ['grabbing', 'to grab', 'grab', 'having grabbed'],
        correctIndex: 1,
        explanation: 'She paused studying IN ORDER TO get coffee → "stopped to grab".'
      }
    },
    practice: {
      labPrompt: 'Compare gerund vs. infinitive meaning shifts and participle openers:',
      labVariants: [
        {
          id: 'pg1',
          group: 'Meaning Shift',
          label: 'Stop + -ing (Quit)',
          sentence: 'He stopped drinking soda last year.',
          highlight: 'stopped drinking',
          note: 'He quit the habit completely.'
        },
        {
          id: 'pg2',
          group: 'Meaning Shift',
          label: 'Stop + to (Purpose)',
          sentence: 'He stopped to drink water halfway up the hill.',
          highlight: 'stopped to drink',
          note: 'He paused hiking in order to drink.'
        },
        {
          id: 'pg3',
          group: 'Meaning Shift',
          label: 'Try + -ing (Experiment)',
          sentence: 'Try restarting the router to see if it helps.',
          highlight: 'Try restarting',
          note: 'Test one method as an experiment.'
        },
        {
          id: 'pg4',
          group: 'Participles',
          label: 'Prior Action (Having + V3)',
          sentence: 'Having packed her suitcase, she called a taxi.',
          highlight: 'Having packed',
          note: 'Packing finished first; calling the taxi happened second.'
        }
      ],
      contexts: [
        {
          title: 'Travel Essay Excerpt',
          setting: 'Magazine feature on Lisbon',
          lines: [
            {
              segments: [
                { text: 'Built', highlight: true, tip: 'Past participle passive opener ("Because it was built...").' },
                { text: ' across seven hills, Lisbon rewards anyone willing to explore on foot. ' },
                { text: 'Having climbed', highlight: true, tip: 'Perfect participle: climbing finishes before pausing.' },
                { text: ' the steep stone steps, travelers often stop ' },
                { text: 'to admire', highlight: true, tip: 'Infinitive of purpose ("stop in order to admire").' },
                { text: ' the tiled rooftops — a view nobody ever forgets ' },
                { text: 'seeing', highlight: true, tip: 'Forget + -ing = forgetting a past memory.' },
                { text: '.' }
              ]
            }
          ]
        }
      ]
    },
    exercises: [
      {
        id: 'adv-pg-1',
        type: 'mcq',
        prompt: '___ by the loud thunder, the puppy hid under the sofa.',
        options: ['Frightening', 'Frightened', 'Having frighten', 'To frighten'],
        correctIndex: 1,
        explanation: 'The puppy received the fright (passive meaning: "Because it was frightened") → "Frightened".'
      },
      {
        id: 'adv-pg-2',
        type: 'fill',
        promptBefore: 'I clearly remember',
        promptAfter: 'my passport in the drawer before we left. (memory of "put")',
        hint: 'gerund (-ing)',
        acceptedAnswers: ['putting'],
        explanation: 'Remembering a past memory takes a gerund: "remember putting".'
      },
      {
        id: 'adv-pg-3',
        type: 'mcq',
        prompt: 'Which sentence avoids a dangling modifier?',
        options: [
          'Opening the envelope, the check fell onto the floor.',
          'Opening the envelope, I watched the check fall onto the floor.',
          'Having opened the envelope, the floor caught the check.',
          'To open the envelope, scissors were needed on the desk.'
        ],
        correctIndex: 1,
        explanation: 'The person opening the envelope ("I") must be the subject directly after the comma.'
      },
      {
        id: 'adv-pg-4',
        type: 'reorder',
        instruction: 'Build the sequence with a perfect participle:',
        words: ['walked', 'Having', 'finished', 'out.', 'test,', 'the', 'she'],
        correctSentence: 'Having finished the test, she walked out.',
        explanation: 'Perfect participle ("Having finished the test,") + matching subject ("she") + main verb.'
      },
      {
        id: 'adv-pg-5',
        type: 'fix',
        instruction: 'Fix the meaning error in this reminder:',
        segments: [
          { text: 'Please don’t forget ' },
          { text: 'sending', isError: true },
          { text: ' the invoice before 5 p.m. today!' }
        ],
        correctionOptions: ['to send', 'send', 'having sent'],
        correctOptionIndex: 0,
        explanation: 'Remind someone of a future task with "don’t forget + to-infinitive" ("to send").'
      },
      {
        id: 'adv-pg-6',
        type: 'fill',
        promptBefore: 'We regret',
        promptAfter: 'you that tonight’s flight has been delayed. (formal announcement of "inform")',
        hint: 'infinitive (to + verb)',
        acceptedAnswers: ['to inform'],
        explanation: 'Formal bad-news announcements always use "regret + to inform / to tell / to say".'
      }
    ]
  },
  {
    id: 'adv-reported-deduction',
    level: 'advanced',
    order: 5,
    title: 'Reported Speech & Past Modals of Deduction',
    subtitle: 'Report ideas accurately with reporting verbs and deduce past events with must/can’t/should have.',
    estimatedMinutes: 9,
    tags: ['Reported Speech', 'Modals of Deduction', 'Precision'],
    learn: {
      bigIdea:
        'Reporting what someone said isn’t just changing tenses — great speakers choose vivid reporting verbs (warned, denied, insisted) and use past modals (must have, can’t have, might have, should have) to judge how likely or wise a past event was.',
      analogy:
        'Past modals of deduction are detective tools: "must have" = 99% sure it happened, "might have" = 50% clue, "can’t have" = 99% impossible, "should have" = hindsight critique.',
      whenToUse: [
        'Reported Speech backshifts tenses when the reporting verb is past ("I am busy" → "She said she was busy"; "I saw him" → "She said she had seen him").',
        'No backshift needed if the fact is STILL true right now ("He told me that water boils at 100°C").',
        'Rich reporting verbs follow specific patterns: "warned me TO leave", "suggested GOING", "denied TAKING", "apologized FOR being late".',
        'Past Deduction: "must have + V3" (near certainty it happened), "can’t/couldn’t have + V3" (impossible!), "might/may/could have + V3" (maybe), "should have + V3" (criticism/regret — it wasn’t done, though it was right).'
      ],
      anatomy: [
        {
          label: 'Past Deduction Detective',
          parts: [
            { text: 'The streets are wet;', role: 'Present Clue', explanation: 'Evidence you observe right now.', color: 'amber' },
            { text: 'it', role: 'Subject', explanation: 'Weather dummy subject.', color: 'blue' },
            { text: 'must have', role: 'Modal of Certainty (95%+)', explanation: 'Logical conclusion about the past — NOT obligation!', color: 'rose' },
            { text: 'rained', role: 'Past Participle (V3)', explanation: 'Completes "must have + V3".', color: 'emerald' },
            { text: 'overnight.', role: 'Past Time', explanation: 'Events in the past.', color: 'purple' }
          ]
        },
        {
          label: 'Reported Question (No "do" & Statement Order!)',
          parts: [
            { text: 'She asked me', role: 'Reporting Clause', explanation: 'Introduces an indirect question.', color: 'blue' },
            { text: 'where', role: 'Question Word', explanation: 'Use "if/whether" for yes/no questions.', color: 'purple' },
            { text: 'I had bought', role: 'Subject + Backshifted Verb', explanation: 'NO inversion ("where had I bought" ✗) and NO question mark!', color: 'rose' },
            { text: 'the jacket.', role: 'Object', explanation: 'Indirect statement word order.', color: 'emerald' }
          ]
        }
      ],
      rules: [
        {
          title: 'Opposite of "must have" is "can’t have" (NOT "mustn’t have")',
          formula: '99% sure YES → must have + V3  |  99% sure NO → can’t have + V3',
          explanation: 'We never use "mustn’t have" for logical impossibility; use "can’t have" or "couldn’t have".',
          example: 'She can’t have left already — her coat is still on the chair!'
        },
        {
          title: 'Reported Questions Keep Statement Word Order',
          formula: 'asked + wh-/if + Subject + Verb (NO do/did inversion)',
          explanation: 'Once a question sits inside "She asked...", treat the second half like a normal statement.',
          example: 'He asked when the train left. ✓ (NOT when did the train leave ✗)'
        }
      ],
      commonMistakes: [
        {
          wrong: 'He mustn’t have seen my email — his inbox is broken.',
          right: 'He can’t have seen my email — his inbox is broken.',
          why: 'Negative past deduction uses "can’t have" or "couldn’t have", never "mustn’t have".'
        },
        {
          wrong: 'She asked me where did I live.',
          right: 'She asked me where I lived.',
          why: 'Reported questions use statement word order (subject before verb) without "did".'
        }
      ],
      quickCheck: {
        id: 'adv-rd-qc',
        type: 'mcq',
        prompt: 'Maya ___ taken your keys by mistake — she wasn’t even in the building today!',
        options: ["mustn't have", "can't have", "shouldn't have", "didn't must have"],
        correctIndex: 1,
        explanation: 'Logical impossibility in the past uses "can’t have + V3".'
      }
    },
    practice: {
      labPrompt: 'Compare past deduction certainty and reporting verb patterns:',
      labVariants: [
        {
          id: 'rd1',
          group: 'Deduction',
          label: '95% Sure (Clue)',
          sentence: 'Look at the empty cookie jar — Leo must have eaten them all.',
          highlight: 'must have eaten',
          note: 'Strong logical deduction based on present evidence.'
        },
        {
          id: 'rd2',
          group: 'Deduction',
          label: 'Impossible (can’t have)',
          sentence: 'Leo can’t have eaten them — he is allergic to peanuts!',
          highlight: 'can’t have eaten',
          note: 'Logical impossibility in the past uses "can’t have".'
        },
        {
          id: 'rd3',
          group: 'Hindsight',
          label: 'Critique (should have)',
          sentence: 'We should have checked the tire pressure before leaving.',
          highlight: 'should have checked',
          note: 'It was the smart move, but we didn’t do it.'
        },
        {
          id: 'rd4',
          group: 'Reporting',
          label: 'Verb + -ing (deny)',
          sentence: 'The intern denied leaking the draft slides.',
          highlight: 'denied leaking',
          note: '"Deny", "admit", and "suggest" take a gerund (-ing) or "that" clause.'
        }
      ],
      contexts: [
        {
          title: 'Mystery in the Studio',
          setting: 'Two colleagues looking at a broken mug',
          lines: [
            {
              speaker: 'Sam',
              segments: [
                { text: 'The window is wide open. A gust of wind ' },
                { text: 'must have blown', highlight: true, tip: 'Strong deduction from the open window.' },
                { text: ' the mug off the shelf.' }
              ]
            },
            {
              speaker: 'Nina',
              segments: [
                { text: 'Maybe, or the cat ' },
                { text: 'might have jumped', highlight: true, tip: 'Uncertain past possibility (~50%).' },
                { text: ' up there. Still, I ' },
                { text: 'should have moved', highlight: true, tip: 'Hindsight regret — I didn’t move it, though I wish I had.' },
                { text: ' it earlier. Security asked me ' },
                { text: 'whether anyone had entered', highlight: true, tip: 'Reported yes/no question with "whether" + statement order!' },
                { text: ' after 8 p.m.' }
              ]
            }
          ]
        }
      ]
    },
    exercises: [
      {
        id: 'adv-rd-1',
        type: 'mcq',
        prompt: 'The bakery lights are off and the door is locked; they ___ closed early.',
        options: ['must have', 'should have', 'would have', "can't have"],
        correctIndex: 0,
        explanation: 'Visual clues make this a near-certain past conclusion → "must have".'
      },
      {
        id: 'adv-rd-2',
        type: 'fill',
        promptBefore: 'The receptionist asked me what my name',
        promptAfter: '. (reported speech of "What is your name?")',
        hint: 'Backshifted "be" in statement order',
        acceptedAnswers: ['was'],
        explanation: 'Reported question drops inversion and backshifts "is" → "was" at the end.'
      },
      {
        id: 'adv-rd-3',
        type: 'mcq',
        prompt: 'He apologized ___ missing the morning stand-up.',
        options: ['to', 'for', 'of', 'about to'],
        correctIndex: 1,
        explanation: '"Apologize" always pairs with "for + noun / -ing".'
      },
      {
        id: 'adv-rd-4',
        type: 'reorder',
        instruction: 'Assemble the past-impossibility deduction:',
        words: ['have', 'can’t', 'finished', 'already.', 'She', 'test', 'the'],
        correctSentence: 'She can’t have finished the test already.',
        explanation: 'Subject + "can’t have" + past participle "finished".'
      },
      {
        id: 'adv-rd-5',
        type: 'fix',
        instruction: 'Find and fix the reported-question mistake:',
        segments: [
          { text: 'They asked us ' },
          { text: 'did we want', isError: true },
          { text: ' extra time to review the contract.' }
        ],
        correctionOptions: ['if we wanted', 'whether did we want', 'that we wanted'],
        correctOptionIndex: 0,
        explanation: 'Yes/no reported questions use "if/whether" + subject + backshifted verb ("if we wanted").'
      },
      {
        id: 'adv-rd-6',
        type: 'fill',
        promptBefore: 'I got sunburned — I really',
        promptAfter: 'worn sunscreen! (hindsight regret with "wear")',
        hint: 'should have',
        acceptedAnswers: ['should have', "'d have", 'should’ve'],
        explanation: '"Should have + V3" expresses hindsight regret about something you failed to do.'
      }
    ]
  }
];
