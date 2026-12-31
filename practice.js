const QUESTIONS=[
['Coding','Parse a log file and return the ten slowest endpoints.','Ask about file size and format. Stream line by line. Skip and count bad lines. Group by endpoint; ask whether “slowest” means average, 95th percentile or maximum. Use a heap or sort. Mention cost: O(n) to read.'],
['Coding','Write a rate limiter that allows 100 requests a minute per user.','Offer fixed window (simple, bursts at edges), sliding window, and token bucket. Implement one per user in a dictionary. Inject the clock for tests. Then discuss many servers: shared store such as Redis with an atomic update.'],
['Coding','Merge two customer lists with different column names and duplicates.','Map both to one schema. Normalise email, phone and name. Match on strong IDs first. Keep the source of each value. Return conflicts for review instead of choosing silently.'],
['Coding','Flatten a deeply nested JSON object into dotted keys.','Use recursion or a stack. Decide how to treat lists, empty objects and keys that already contain dots. Say your choices aloud and test them.'],
['Coding','Build a small in-memory key-value store with expiry.','Store value and expiry time. Remove on read, plus an optional sweep. Pass in a clock. Discuss memory growth and concurrent access.'],
['Coding','Group overlapping meeting times into busy blocks.','Sort by start. Extend the current block if the next start is before or equal to its end; otherwise begin a new one. O(n log n). Ask whether touching times count as overlap.'],
['Coding','Retry a flaky API call correctly.','Retry timeouts, 429 and 5xx only. Exponential backoff with randomness. Respect Retry-After. Limit attempts. Use an idempotency key for writes.'],
['SQL','Find customers who bought in January but not in February.','Use NOT EXISTS, or a left join with IS NULL. Avoid NOT IN if the subquery can contain NULL. Use half-open date ranges: >= start and < next month.'],
['SQL','Show each month’s revenue and its change from the month before.','Aggregate by month in a CTE, then LAG() over month order. Protect against division by zero with NULLIF. Mention months with no sales.'],
['SQL','A report query takes four minutes. What do you do?','Look at EXPLAIN ANALYZE. Check for full scans, bad row estimates and functions on indexed columns. Add an index, filter earlier, or pre-aggregate. Confirm that the result stays the same.'],
['Design','Design a document intake system for an insurer: 50,000 PDFs a day.','Clarify types, languages, deadline and accuracy. Flow: upload, storage, queue, text extraction, field extraction, validation, human review, write to core system. Cover audit trail, retries, evals per field, personal data and staged rollout.'],
['Design','Design a support assistant that answers from internal documents.','Confirm who asks and what a wrong answer costs. Ingest with permissions, hybrid search, answer with citations, refuse when unsupported, pass to a person. Cover evals, stale documents, feedback and cost.'],
['Design','Sync a customer’s CRM with your product in near real time.','Webhooks plus a scheduled reconciliation job. Idempotent upserts, ordering by update time, rate limits, field mapping, conflict rules, dead-letter queue, and a screen showing sync health.'],
['Design','Deploy your product to a bank with no internet access.','Signed images moved by an approved route, internal registry, offline licences, local model or approved gateway, their identity system, their logging, manual upgrade and rollback guide, remote support plan.'],
['Design','Design fraud alerts for a payments company.','Balance speed and accuracy. Rules first, then a model. Stream events, compute features, score, act by risk level. Analysts’ decisions feed back as labels. Track false alarms as closely as missed fraud.'],
['AI','How would you evaluate a RAG system?','Separate retrieval (recall at k on labelled questions) from answers (correct, supported by the source, refuses when it should). Read real failures, count types, and use code checks first. Watch live samples after launch.'],
['AI','The customer says, “The AI is wrong too often.” What now?','Get examples. Label 50–100 outputs with them. Agree on what counts as wrong. Find the largest failure group. Compare with the human error rate. Report one number and a plan.'],
['AI','Prompting, RAG or fine-tuning: how do you choose?','Prompting for behaviour and format. RAG for private or changing facts. Fine-tuning for consistent style or a narrow task at high volume, once you have good data and evals. Often a mix, in that order.'],
['AI','How do you protect an agent from prompt injection?','Assume documents may be hostile. Least access, separate instructions from data, approval for risky actions, limits on outgoing channels, logging and tests with planted attacks. Say clearly that no filter is complete.'],
['AI','How would you cut the cost of an AI feature by half?','Measure cost per task first. Try a smaller model against your evals, route easy cases to it, cache repeated context, shorten retrieved text, cap output and batch work that can wait.'],
['Customer','The client’s engineer says your approach will never work.','Ask what they have seen fail. Take the concern seriously; they know the system. Agree on a small test that would settle it. Give them credit if they are right.'],
['Customer','Explain an API to a hospital manager.','Use one everyday comparison, such as a waiter who carries orders between table and kitchen. Then link it to their case: “It lets the lab system send results to your ward screen, so nobody retypes them.” Check that it made sense.'],
['Customer','The sponsor wants to launch. You found a serious bug.','State the effect in business terms, give options with dates, and recommend one: limited launch without the affected part, or a short delay. Put it in writing.'],
['Customer','Two departments want opposite things.','Meet each alone first. Find the shared goal and the numbers behind each view. Bring one proposal to the sponsor, who decides. Do not decide politics by writing code.'],
['Customer','Users are not using the tool you shipped.','Watch five of them work. Look for extra steps, missing trust, slow speed or an old habit that still works. Fix the largest cause, then measure weekly use again.'],
['Behavioural','Tell me about a time you worked with unclear requirements.','Set the scene in two lines. Focus on how you reduced doubt: who you asked, what you tested, what you decided without full information. End with result and lesson.'],
['Behavioural','Tell me about a failure.','Choose a real one that was your responsibility. Say what you missed, how you told people, how you repaired it, and what you now do differently. No hidden boasting.'],
['Behavioural','Why forward deployed, and not a normal engineering role?','Link to evidence: a time you enjoyed working with users, solving a vague problem or seeing real use. Admit the costs, such as travel, and say why you accept them.'],
['Behavioural','Tell me about learning something quickly.','Explain your method: map the topic, find an expert, build something small, check your understanding. Give the time it took and what you delivered.'],
['Behavioural','What do you want to ask us?','What share of the week is coding? Who owns the system after launch? How much travel? How does field feedback reach product? What made your best FDE successful? What made the last project hard?']
];
const CASES=[
{id:'hospital',t:'Hospital emergency waits',p:'A 400-bed hospital says: “Patients wait too long in emergency. Use AI to fix it.” You have six weeks and access to their IT team.',
o:['Goal: which wait? Arrival to triage, triage to doctor, or decision to ward bed? Ask for today’s median and worst 10%.','People: patients, triage nurses, doctors, bed managers, IT, privacy officer. Sponsor may be the chief operating officer.','Today: follow ten patients on paper. The long wait is often for a ward bed, not for a doctor.','Data: arrival times, triage level, bed status, discharge times. Expect late manual entry.','Pieces: live timeline view, bed-status feed, discharge prediction, alerts to the bed manager.','First slice: a screen for one bed manager showing who is waiting for a ward bed and which discharges are likely today.','Risks: patient safety, staff trust, bad timestamps. AI must not decide clinical priority. Compare with the same weekday in earlier weeks.']},
{id:'factory',t:'Factory line stoppages',p:'A car-parts maker loses money when machines stop without warning. They have five years of sensor data “somewhere” and a maintenance team that keeps paper notes.',
o:['Goal: fewer unplanned stop hours on the costliest line. Get the cost per hour.','People: plant head, maintenance lead, operators, automation vendor.','Today: how do they notice a problem? Experienced staff often hear or feel it first.','Data: sensors, stop logs, paper repairs, spare parts. Failure labels are the scarce part.','Pieces: collect sensor data, digitise repair notes, simple threshold alerts, later a prediction model.','First slice: one machine type, basic alerts, sent to the maintenance lead’s phone, with “useful or not” feedback.','Risks: too few failures to learn from, false alarms, network access to machines. Start with rules before machine learning.']},
{id:'bank',t:'Bank loan documents',p:'A bank takes nine days to approve small-business loans. Officers read 40 pages for each application. The bank wants “an AI that approves loans”.',
o:['Goal: shorter time to decision with no rise in bad loans. Reframe: assist officers, do not approve.','People: loan officers, credit risk, compliance, applicants, IT security.','Today: split nine days into work time and waiting time. Missing documents may cause most of the delay.','Data: PDFs, bank statements, credit bureau, past decisions (which may contain bias).','Pieces: completeness check at upload, field extraction with page links, risk summary, officer review screen, audit log.','First slice: automatic check for missing documents on one loan product.','Risks: unfair treatment, explanation duties, personal data, wrong extraction. Measure each field and keep a human decision.']},
{id:'retail',t:'Retailer out of stock',p:'A grocery chain with 300 shops says popular items are often missing from shelves although the system shows stock.',
o:['Goal: higher on-shelf availability for the top 200 items. Ask how they measure it now.','People: shop managers, shelf staff, supply planners, suppliers.','Today: system stock is wrong through theft, damage, mis-scans, or goods sitting in the back room.','Data: sales by hour, deliveries, stock counts. A fast seller with zero sales for hours is a strong signal.','Pieces: detect likely empty shelves, task list for staff, count correction, order adjustment.','First slice: ten shops, daily morning list of 20 items to check, with one-tap answers.','Risks: extra work for busy staff, poor signal for slow items. Compare with ten similar shops without the list.']},
{id:'city',t:'City complaints line',p:'A city receives 8,000 complaints a day by phone, app and WhatsApp in several languages. Many reach the wrong department and stay open for weeks.',
o:['Goal: right department first time, and time to resolution. Get both numbers today.','People: citizens, call agents, 30 departments, elected officials.','Today: who assigns complaints, and what happens to a wrong one? It may simply bounce.','Data: text, voice, photos, location, past routing (partly wrong, so not perfect labels).','Pieces: intake, language handling, category and location, duplicate grouping, routing with confidence, status messages.','First slice: suggest the department for two categories, for example water and roads, with an agent confirming.','Risks: emergencies must skip the queue, weaker results in some languages, privacy, blame between departments. Report accuracy by language.']},
{id:'support',t:'Software company support',p:'A software firm’s support costs doubled in a year. The CEO wants to “automate 80% of tickets with an agent” by next quarter.',
o:['Goal: lower cost per solved ticket while keeping satisfaction. Question the 80% kindly, using data.','People: CEO, support head, agents who fear for jobs, product team, customers.','Today: sample 200 tickets and group them. A few causes often create most of the volume, and some are product bugs.','Data: tickets, help articles, account data, past replies.','Pieces: fix top product causes, better help search, draft replies, automatic answers for safe types, handover to people.','First slice: draft replies for the largest safe category, with agents editing. Measure how much they change.','Risks: confident wrong answers, actions on accounts, unhappy customers stuck with a bot. Automate a category only after it passes an agreed bar.']}
];
const TEMPLATES=[
['Discovery call notes',`Customer / team:
People in the call and their roles:

What they asked for (their words):
Last time the problem happened, step by step:
How often:
Time or money lost each time:
Current workaround:
Systems and data involved, with owners:
Who decides? Who could block it?
What "fixed" looks like to them:

What I heard (read back to them):
Open questions:
Next step, owner, date:`],
['One-page scope',`PROBLEM
In one sentence, in the customer's words.

SUCCESS METRIC
Today:            Target:            Measured by:

IN SCOPE
-
OUT OF SCOPE
-
WHAT WE NEED FROM YOU
Item / person / date

PLAN
Week 1: working slice on real data
Week 2-3: integration and security review
Week 4: pilot with named users
Week 5-6: fix, measure, decide

RISKS AND HOW WE TEST THEM EARLY
-
DECISION
On (date), (name) decides: expand, change or stop.`],
['Weekly update',`Status: on track / at risk / off track

One-line summary:
Metric this week:            Last week:

Done:
-
Next week:
-
Risks (and what we are doing):
-
Needed from you, by when:
-`],
['Incident message',`What is happening:
Who is affected, since when:
What we have done so far:
Workaround for now:
Next update at (time, time zone):

-- After it is fixed --
Cause:
How we fixed it:
What we are changing so it does not happen again:`],
['Decomposition worksheet',`Goal and metric:
Users / decider / possible blocker:
How it works today, and where it waits or fails:
Data: source, freshness, quality:
Assumptions (mark the riskiest):

Pieces (input -> output):
1.
2.
3.

First slice, usable by one person in two weeks:
How I will know it worked:
What I am leaving out, and why:
Recommendation:`],
['Interview story',`Situation (two sentences):
What I was responsible for:
Hardest choice, and options I rejected:
What I did (use "I"):
Result, with a true number:
What I would do differently:
Which questions this story answers:`],
['Handover note',`What the system does, in two sentences:
Who owns it now (business / technical):
Diagram link:
How to deploy, roll back and restore:
Alerts, and what to do for each:
Known limits:
Monthly checks:
Who to call, and until what date:`]
];
