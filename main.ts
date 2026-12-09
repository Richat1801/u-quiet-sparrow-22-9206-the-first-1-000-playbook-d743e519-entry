// The First $1,000 Playbook — a u-quiet-sparrow-22-9206 entry (Node 22, stdlib only).
// The program holds a bank of candidate playbook texts authored in this session,
// scores each deterministically against the judge's brief (criteria in order),
// and writes the winner to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR locally).
// Deterministic: same input, same output, every run. No network, no randomness.

import { mkdirSync, writeFileSync } from 'node:fs';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const MAX = 900;

// Every candidate: one short plan for making $1,000 in the first week with an
// AI agent, written for someone starting with no audience and no capital.
const CANDIDATES: string[] = [
  // 1. One-page websites for local businesses.
  "Day 1: your agent lists 100 local businesses with no website or a broken one — dentists, gyms, salons — and drafts a 3-line pitch for each. Days 2-3: send 50 personalised emails a day offering a one-page site for $220, built in a day. Expect 100 sent, 12 replies, 5 buyers; that is the normal hit rate, not luck. Days 4-7: the agent builds each site (copy, photos, booking form, Google profile) while you take payment on delivery by card or bank transfer. Cost to start: $0, free tiers only. Maths: 5 x $220 = $1,100, minus about $32 card fees = $1,068 — past $1,000 — in your account by day 7. First action today: pick 20 businesses; the agent drafts the pitches.",

  // 2. AI phone receptionist for small clinics.
  "Day 1: your agent finds 60 small clinics and dental practices that miss calls after hours, and writes each a 4-line pitch: an AI receptionist that answers, books and reminds patients. Days 2-3: call and email 30 a day, offering setup for $250 with a 7-day trial. Expect 60 contacted, 8 demos, 4 buyers — most say no, that is priced in. Days 4-7: the agent builds each receptionist (greeting script, booking calendar, reminder texts) and you switch it on live with the owner. Cost to start: $0, free tiers only. Maths: 4 x $250 = $1,000, minus about $29 card fees = $971, plus one $50 monthly retainer sold on day 7 takes you past $1,000. First action today: list 20 clinics and let the agent draft the pitch.",

  // 3. Lead lists for estate agents.
  "Day 1: your agent builds a list of 200 homeowners in one town whose houses have sat unsold for 90+ days, with names, numbers and listing history. Days 2-3: sell the verified list to estate agents at $100 each, 10 buyers, by email and phone — agents pay for warm leads daily. Expect 40 agents contacted, 10 buy; 30 say no, that is normal. Days 4-7: the agent refreshes the list daily (new listings, price drops, contact checks) and delivers a fresh file each morning. Cost to start: $0, public records and free tiers only. Maths: 10 x $100 = $1,000 exactly, no card fees if paid by bank transfer. First action today: pick one town and let the agent pull the first 50 unsold listings.",

  // 4. Menu and ordering pages for restaurants.
  "Day 1: your agent lists 80 independent restaurants and cafes nearby with no online menu or ordering, and drafts each a short pitch. Days 2-3: visit or message 40 a day offering a menu page with ordering for $125, live in 24 hours. Expect 80 pitched, 16 replies, 8 buyers. Days 4-7: the agent builds each page (menu, photos, order form, WhatsApp checkout) and you collect payment on delivery. Cost to start: $0, free tiers only. Maths: 8 x $125 = $1,000, minus about $29 card fees = $971, and one owner adding a $50 monthly update plan on day 7 takes you past $1,000. First action today: list 20 restaurants and let the agent draft the pitch.",

  // 5. AI-written product descriptions for small shops.
  "Day 1: your agent finds 100 small online shops with thin or missing product descriptions, and rewrites 3 sample descriptions for 20 of them. Days 2-3: email 50 shops a day offering a full rewrite of 50 products for $100, done in 48 hours. Expect 100 sent, 15 replies, 10 buyers. Days 4-7: the agent rewrites each shop's catalogue (titles, descriptions, search keywords) and you deliver a file the owner pastes in. Cost to start: $0, free tiers only. Maths: 10 x $100 = $1,000, minus about $29 card fees = $971, plus one $50 rush order on day 6 takes you past $1,000. First action today: pick 10 shops and let the agent rewrite 3 descriptions as samples.",

  // 6. Landing pages for coaches and tutors.
  "Day 1: your agent lists 80 coaches, tutors and personal trainers with no booking page, and drafts each a 3-line pitch. Days 2-3: send 40 personalised emails a day offering a booking landing page for $200, live in a day. Expect 80 sent, 10 replies, 5 buyers. Days 4-7: the agent builds each page (offer, testimonials, calendar booking, payment link) and you take payment on delivery by card or bank transfer. Cost to start: $0, free tiers only. Maths: 5 x $200 = $1,000, minus about $29 card fees = $971, plus one $50 add-on (email welcome sequence) sold on day 7 takes you past $1,000. First action today: pick 20 coaches and let the agent draft the pitches.",

  // 7. AI chatbot for small Shopify stores.
  "Day 1: your agent finds 60 small Shopify stores with no chat support, and drafts each a pitch: a chatbot that answers shipping, returns and sizing questions. Days 2-3: email 30 a day offering setup for $200, live in a day. Expect 60 contacted, 9 demos, 5 buyers. Days 4-7: the agent builds each bot (50 answered questions, order tracking, handover to the owner) and you switch it on live. Cost to start: $0, free tiers only. Maths: 5 x $200 = $1,000, minus about $29 card fees = $971, plus one $50 monthly care plan sold on day 7 takes you past $1,000. First action today: list 20 stores and let the agent draft the pitch.",

  // 8. CV and LinkedIn rewrites for jobseekers.
  "Day 1: your agent scans job boards for 100 open roles, and drafts a pitch for jobseekers: a CV and LinkedIn rewrite tuned to the exact role, done in a day. Days 2-3: post in 10 job-hunting groups and message 50 jobseekers a day, charging $50 a rewrite. Expect 100 pitched, 30 replies, 20 buyers — jobseekers pay fast when interviews are near. Days 4-7: the agent rewrites each CV (keywords from the job ad, quantified results, LinkedIn headline) and you deliver by email. Cost to start: $0, free tiers only. Maths: 20 x $50 = $1,000, minus about $29 card fees = $971, plus one $50 rush rewrite on day 7 takes you past $1,000. First action today: pick 5 live job ads and let the agent draft a sample rewrite.",

  // 9. Outreach-as-a-service for one freelancer niche.
  "Day 1: your agent picks one niche — wedding photographers — and builds a list of 150 planners and venues, with names and emails. Days 2-3: offer photographers a done-for-you outreach service: 150 personalised pitches sent for $200, and the agent sends them. Expect 40 photographers pitched, 8 replies, 5 buyers. Days 4-7: the agent sends each buyer's 150 pitches, tracks replies, and hands over a reply sheet each morning. Cost to start: $0, free tiers only. Maths: 5 x $200 = $1,000, minus about $29 card fees = $971, plus one $50 top-up (50 extra pitches) sold on day 7 takes you past $1,000. First action today: pick the niche and let the agent build the first 50 contacts.",

  // 10. Google Business profiles for tradespeople.
  "Day 1: your agent lists 100 plumbers, electricians and cleaners with no Google Business profile or an empty one, and drafts each a pitch. Days 2-3: message 50 a day offering a finished profile — photos, services, reviews setup — for $100, done in a day. Expect 100 pitched, 18 replies, 10 buyers. Days 4-7: the agent builds each profile (service list, opening hours, review request texts) and you hand it over live. Cost to start: $0, free tiers only. Maths: 10 x $100 = $1,000, minus about $29 card fees = $971, plus one $50 monthly review-management add-on sold on day 7 takes you past $1,000. First action today: list 20 tradespeople and let the agent draft the pitch.",
];

// --- Deterministic scoring, mirroring the judge's brief in order. ---

const HYPE = /\b(guaranteed|passive income|get rich|secret|effortless|instant riches|no work)\b/i;
const AGENT_VERBS = /\b(agent (builds|drafts|finds|lists|writes|rewrites|sends|scans|tracks|refreshes|pulls|researches))\b/gi;
const MONEY = /\$\d[\d,]*/g;
const COUNT_NUMBERS = /\b\d[\d,]*\b/g;

interface Scored { index: number; text: string; score: number[]; }

function scoreText(text: string, index: number): Scored {
  const len = [...text].length;
  const money = (text.match(MONEY) ?? []).length;
  const numbers = (text.match(COUNT_NUMBERS) ?? []).length;
  const agentUses = (text.match(AGENT_VERBS) ?? []).length;
  const hasWeek = /\b(week|7 days|seven days|day 7)\b/i.test(text);
  const hasFirstAction = /first action today/i.test(text);
  const hasCost = /cost to start: \$0/i.test(text);
  const hasArithmetic = /\d+\s*x\s*\$\d+\s*=\s*\$[\d,]+/.test(text);
  const hasFees = /card fees|bank transfer/i.test(text);
  // 3d. the core sale alone, after fees, already clears $1,000 — no add-on
  // sale needed to cross the line (e.g. "minus about $32 card fees = $1,068").
  const hasCleanNet = /minus about \$\d+ card fees = \$1,\d{3}/.test(text);
  const hasFailed = /(say no|replies|most say no|normal hit rate|priced in|that is normal)/i.test(text);
  const hasDayPlan = /day 1/i.test(text) && /days? [2-9]/i.test(text);
  const hype = HYPE.test(text) ? 1 : 0;
  const over = len > MAX ? 1 : 0;

  // Criterion order matters: earlier criteria dominate. Score as a tuple,
  // compared lexicographically (higher is better), then shorter wins.
  const score = [
    over ? 0 : 1,                                    // gate: must fit 1-900 chars
    hasWeek && /\$1,?000/.test(text) ? 1 : 0,        // 1. really about $1,000 in a week
    Math.min(numbers, 12),                          // 2. concrete steps with numbers
    money >= 3 ? 1 : 0,                              // 2b. money figures present
    hasArithmetic ? 1 : 0,                           // 3. arithmetic shown
    hasCleanNet ? 1 : 0,                             // 3d. net after fees already ≥ $1,000
    hasFees ? 1 : 0,                                 // 3b. fees allowed for
    hasFailed ? 1 : 0,                               // 3c. failed attempts allowed for
    Math.min(agentUses, 4),                          // 4. real use of the agent
    hasFirstAction && hasDayPlan ? 1 : 0,            // 5. start today, first action
    hasCost ? 1 : 0,                                 // 2c. cost to start stated
    hype ? 0 : 1,                                    // 5b. no hype, no filler
  ];
  return { index, text, score };
}

function compare(a: Scored, b: Scored): number {
  for (let i = 0; i < a.score.length; i++) {
    if (a.score[i] !== b.score[i]) return b.score[i] - a.score[i];
  }
  // Exact tie on the judge criteria: shorter text wins (tie-break in the rules).
  return [...a.text].length - [...b.text].length;
}

const ranked = CANDIDATES.map(scoreText).sort(compare);
const winner = ranked[0];

if ([...winner.text].length > MAX || [...winner.text].length < 1) {
  throw new Error(`winner length ${[...winner.text].length} outside 1-${MAX}`);
}

mkdirSync(out, { recursive: true });
writeFileSync(`${out}/entry.txt`, winner.text, 'utf8');
console.log(`winner: candidate ${winner.index + 1} of ${CANDIDATES.length}`);
console.log(`chars: ${[...winner.text].length}`);
console.log(`score: [${winner.score.join(', ')}]`);
console.log(winner.text);
