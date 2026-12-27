'use strict';
/* ---------- shared library: replies, 100 topics, areas of life ---------- */
const SIDE = [
  ['A friend asks me out', 'I really want to, but this week is full. Can we do {day} instead?'],
  [
    'A favour I have no time for',
    "I can't take this on right now, and I'd rather tell you than do it badly.",
  ],
  ['A long call', "I've got 10 minutes now, or a proper call on {day}. Which is better?"],
  ['Someone pushes', "I know, I'll miss it too. My exams come first until they're done."],
];
const TOPICS = [
  [
    'Psychology',
    'var(--card)',
    'Psychological projection|Scarcity mindset|Imposter syndrome|Learned helplessness|Cognitive dissonance|Confirmation bias|Attachment theory|Locus of control|Self-serving bias|Halo effect',
  ],
  [
    'Neuroscience',
    'var(--card)',
    'Neuroplasticity|Dopamine reward pathways|Mirror neurons|Amygdala hijack|Default mode network|Synaptic pruning|Brain lateralization|Neurogenesis|Fight-or-flight response|Cortisol regulation',
  ],
  [
    'Finance',
    'var(--card)',
    'Compound interest|Quantitative easing|Asset bubbles|Opportunity cost|Portfolio diversification|Time value of money|Market cycles|Behavioral finance|Risk premium|Capital allocation',
  ],
  [
    'Business',
    'var(--card)',
    'First-mover advantage|Competitive moats|Economies of scale|Product-market fit|Customer lifetime value|Pricing psychology|Business model innovation|Brand positioning|Unit economics|Disruptive innovation',
  ],
  [
    'Technology',
    'var(--card)',
    "Technological singularity|Algorithmic bias|Surveillance capitalism|Moore's law|Network effects|Artificial general intelligence|Blockchain decentralization|Quantum computing|Attention economy|Automation and job displacement",
  ],
  [
    'Philosophy',
    'var(--card)',
    "Stoicism|Existentialism|Nihilism|Utilitarianism|Absurdism|The paradox of choice|The trolley problem|Free will vs. determinism|Plato's allegory of the cave|The philosophy of happiness",
  ],
  [
    'Economics',
    'var(--card)',
    'Supply and demand|Inflation targeting|Game theory|Tragedy of the commons|Comparative advantage|Price elasticity|Moral hazard|Wealth inequality|Economic recessions|Creative destruction',
  ],
  [
    'Productivity and learning',
    'var(--card)',
    "Pareto principle|Parkinson's law|Flow state|Deep work|Spaced repetition|Feynman technique|Active recall|Habit formation|Cognitive load theory|Decision fatigue",
  ],
  [
    'Human behavior',
    'var(--card)',
    'Dunning-Kruger effect|Bystander effect|Social proof|Groupthink|Loss aversion|Reciprocity principle|Sunk cost fallacy|Herd mentality|Hedonic adaptation|Self-fulfilling prophecy',
  ],
  [
    'Critical thinking',
    'var(--card)',
    "First-principles thinking|Second-order thinking|Occam's razor|Hanlon's razor|Survivorship bias|Inversion thinking|Bayesian reasoning|Systems thinking|Black swan theory|Circle of competence",
  ],
].map(([c, col, l], i) => ({ c, col, l: l.split('|').map((t, j) => ({ id: i + '-' + j, t, c, col })) }));
const AREAS = [
  ['money', 'Money and comfort', 'How much do you want saved by December? What would you buy first?'],
  ['shine', 'Recognition', 'What do you want to be known for? Where is your name printed?'],
  ['love', 'Love', 'What should it feel like? What will you not settle for?'],
  ['home', 'Family and home', 'What does a perfect ordinary evening at home look like?'],
  ['me', 'Me, strong and happy', 'How do you want to feel when you wake up?'],
  ['make', 'Creativity and hobbies', 'What do you want to make with your own hands?'],
  ['learn', 'Wisdom and skills', "What will you know by December that you don't know today?"],
  ['work', 'Career', 'Which place, which role, starting when?'],
  ['travel', 'Travel', 'Which exact place, which month, with whom?'],
];
