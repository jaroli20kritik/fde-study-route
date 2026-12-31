// Detailed lesson notes, stages 7-8. Same mini-markup as notes-1.js
NOTES.discover=md`
## Why requests mislead
People describe the solution that they can imagine. "We need a dashboard" may mean "I am surprised by bad news every Monday". If you build the dashboard, the surprise may continue.
Your first job is to move from the **request** to the **problem**, and from the problem to the **cause**.
## Prepare for one hour
- Read about the company, its industry and its recent news.
- Learn ten words of their business.
- Write what you believe already, so that you can notice when you are wrong.
- Decide the three things that you must know by the end.
- Ask to meet someone who does the work, and not only their manager.
## Shape of a 45-minute conversation
1. **Open (5 min).** "I want to understand how this works today. I may ask simple questions. Is it all right if I take notes?"
2. **A real story (20 min).** "Tell me about the last time this happened. Start at the beginning."
3. **Size (10 min).** How often, how long, how many people, what does it cost when it goes wrong?
4. **Tried before (5 min).** "What have you already tried? Why did it stop?"
5. **Close (5 min).** Say it back, ask what you got wrong, ask who else you should meet.
## Strong and weak questions
| Weak | Why | Better |
| --- | --- | --- |
| "Would you use this?" | Polite people say yes | "What did you do the last time?" |
| "Is it slow?" | You suggest the answer | "How long did yesterday's take?" |
| "Do you want alerts?" | Sells your idea | "How did you find out about the problem?" |
| "What features do you need?" | Asks them to design | "Which part do you dread?" |
| "Do you usually check it?" | "Usually" hides the truth | "Did you check it on Tuesday?" |
Then stay silent. Count to five in your head. The most useful sentence often comes after the pause.
## A short example
> **You:** Tell me about the last time a delivery went wrong.
> **Meera:** Yesterday. Forty parcels went to the wrong city.
> **You:** How did you find out?
> **Meera:** The customers phoned.
> **You:** What happened between the file arriving and the parcels leaving?
> **Meera:** Kiran fixes the columns. She was on leave, so Amit did it. He didn't know that one client puts the pincode under "Zone".
Look at what appeared: hidden knowledge in one person's head, no check before dispatch, and discovery by angry customers. None of this was in the request, which was "help us with Excel".
## Watch the work
Ask to sit beside someone for an hour. Note every time they copy and paste, wait, open a private spreadsheet, ask a colleague, or sigh. **Workarounds are requirements.** A sticky note on a monitor is a missing feature.
## Find the size
Turn pain into a number: 6 people × 3 hours × 250 days = 4,500 hours a year. Add the cost of errors. Ask them to correct your calculation. A number they helped to make is one they will defend.
## Find the cause
Ask "why?" several times, gently. Parcels went wrong → the pincode was in another column → files differ → no agreed format → sales promises clients "any format is fine". You may not fix sales. Now you know why the problem keeps returning.
## After the meeting
On the same day, send a short note: what I heard, the numbers, what I am unsure about, next step. Wrong ideas get corrected while they are cheap.
? The manager and the worker describe different processes. Whom do you believe? :: Watch the work. The manager often describes the official process, and the worker the real one.
? Someone says "everyone wants this feature". What do you ask? :: "Who asked last, and what were they trying to do?"
`;
NOTES.decompose=md`
## What decomposition means
You take a vague goal, such as "reduce delays", and turn it into parts that people can build, test and measure. In interviews it shows how you think. At work it prevents six months of building the wrong thing.
## The method, with an example
The task: *"A city's ambulances arrive too late. Help."*
**1. Goal.** Late compared with what? Suppose the target is 8 minutes for critical calls, and today 62% meet it. The metric is the share of critical calls reached within 8 minutes. Guard metric: other calls must not get much worse.
**2. People.** Callers, call-takers, dispatchers, crews, hospitals, the health department. The dispatcher will use the tool. The health department decides. The staff union may worry about tracking.
**3. Today's process with times.** Call answered (0:20) → questions (1:40) → ambulance chosen (1:10) → crew leaves (1:30) → drive (6:00). The total is 10:40. Now you can see it: driving is the largest part, but almost 5 minutes pass before the wheels move.
**4. Data.** Call times, GPS of vehicles, roads, hospital handover times. Ask how exact the timestamps are, since some are typed in by hand.
**5. Pieces.**
| Piece | Input | Output |
| --- | --- | --- |
| Early dispatch | First answers in the call | "Send now" while the questions continue |
| Best vehicle | GPS, traffic, crew skills | The top three choices |
| Waiting places | Past calls by hour and area | Where to park free vehicles |
| Hospital delay view | Handover times | Which hospital is blocked |
**6. First slice.** Show dispatchers the three nearest suitable vehicles, with real travel times, in one district, for two weeks. It needs only GPS and a map service. The dispatcher still decides.
**7. Risks.** Wrong GPS, dispatchers not trusting it, unfairness to villages far away. Test: run it silently for a week beside the real decisions, and compare.
**Recommendation.** "I would start with vehicle choice in one district, because the data exists and a person stays in control. In parallel I would measure early dispatch, which may save more but needs medical approval."
## Useful ways to split
- **By step** in the process, as above.
- **By type of case:** 20% of the types often cause 80% of the trouble.
- **By user:** each role needs something different.
- **By formula:** revenue = visitors × share who buy × average order. Which part moved?
- **By certainty:** what do we know, what do we assume, what must we find out?
Good pieces do not overlap, together they cover the problem, and each can be tested alone.
## How to choose the first slice
Score each idea from 1 to 5 for **value**, **ease** (data and access available now) and **learning** (does it test our riskiest assumption?). Choose a small one with a high total. Do not start with the largest just because it is exciting.
## In a 45-minute interview
| Time | Do |
| --- | --- |
| 0–8 min | Clarify the goal, the metric and the limits |
| 8–15 | Users and today's process, drawn on the board |
| 15–25 | Data and pieces |
| 25–35 | First slice in detail, with a simple design |
| 35–42 | Risks, tests, rollout |
| 42–45 | Summary and recommendation |
Say your assumptions: "I will assume we have GPS for all vehicles. Is that fair?" When the interviewer adds a problem, do not defend your plan. Think about it, and change the plan if needed. That is what they want to see.
## Common mistakes
- Starting with "I would use an LLM".
- Asking twenty questions and never deciding.
- A plan that shows no value for six months.
- Forgetting who might say no.
? Why measure the time of each step? :: It shows where the delay really is, which is often not where people expect.
? What makes a slice "vertical"? :: It goes through all layers, from data to screen, for one narrow case, so a real user can use it.
`;
NOTES.scope=md`
## What a scope is for
It is a shared memory. In week five, when someone says "I thought this included reports", you both open the page.
## A finished example
> **Problem.** Finance staff type 900 supplier invoices a month by hand. It takes about 6 minutes each, and in October one supplier was paid twice.
> **Success.** Average handling time falls from 6 minutes to 2 by 30 April, with no duplicate payment. Measured by finance on 200 invoices.
> **In scope.** PDF and scanned invoices from the 40 largest suppliers. Reading, checking, review screen, export to the finance system.
> **Out of scope.** Handwritten invoices, foreign currency, automatic payment, mobile app.
> **We need from you.** 200 sample invoices by 3 March (Farah). Test access to the finance system by 7 March (IT, Suresh). Two reviewers for 3 hours a week.
> **Plan.** Week 1: ten real invoices end to end. Weeks 2–3: integration, security review. Week 4: pilot with two reviewers. Weeks 5–6: fix and measure.
> **Decision.** On 30 April, Farah decides: expand, change or stop.
Each line removes an argument. "The 40 largest suppliers" is far better than "most invoices".
## Good metrics
A good metric has a value today, a target, a method and a person who measures it. It matches what the customer cares about. Add a **guard metric**, so that you do not win in a bad way: faster handling, but not more errors.
## Estimating
1. Split the work into pieces of one or two days.
2. For each, write a likely time and a bad-case time.
3. Add the waiting: access, approvals, holidays.
4. Give a range with its main reason. "Three to five weeks. It depends mostly on how fast we get test access."
~~~python
def estimate(pieces):
    """pieces: (likely, bad case) in days. Uncertainty partly cancels out."""
    likely = sum(l for l, _ in pieces)
    spread = sum((b - l) ** 2 for l, b in pieces) ** 0.5
    return likely, round(likely + spread, 1)

print(estimate([(2, 4), (3, 8), (1, 2), (4, 6)]))    # (10, 15.8)
~~~
This assumes the pieces are independent. If one cause, such as late access, delays them all, use the full bad case.
## Risks first
Do the thing that could kill the project in week one. If nobody knows whether scans are readable, test twenty scans on day two, not in week four.
## When new requests arrive
1. **Understand it.** "What would this let you do?"
2. **Size it.** "I will tell you tomorrow what it costs."
3. **Show the trade.** Later date, something removed, or phase two.
4. **They choose.**
5. **Write it down** on the same day.
Small favours done in secret become expected. If you do one, mention it.
## Saying no
- To an unsafe request: "I can't give the tool admin rights. I can show the exact change for your admin to approve in one click."
- To an impossible date: "Friday is not realistic for the full version. By Friday you can have the read-only view for the top ten suppliers. Would that help with the board meeting?"
Give the reason, and always offer something real.
## Stopping is also a result
If week two shows that the data cannot support the goal, say so. "We learned that 60% of invoices are handwritten. Continuing as planned would waste a month. Here are two other options." Customers remember such honesty.
? Why list what is out of scope? :: People assume that unlisted things are included. Writing them down moves the disagreement to a time when it is cheap.
? The date is fixed and the work is too large. What can move? :: The scope. Deliver a smaller version that works, instead of a larger one that does not.
`;
NOTES.commun=md`
## Writing that busy people read
Put the conclusion first, then the reason, then the details.
**Before:** *"Hi all, as you know we have been working on the integration and during testing we observed that in some cases the sync was experiencing delays which after investigation appear to be related to rate limiting, and we are exploring options."*
**After:** *"The CRM sync will go live on 14 March, not 10 March. The CRM allows fewer calls a day than its documentation says. We are changing to bulk calls, and testing ends on the 12th. You do not need to do anything."*
The second has a date, a cause, an action and what the reader must do.
Rules: one message for one purpose. Short sentences. Names and dates instead of "soon" and "someone". Put the request in its own line: **"Suresh, please approve the firewall change by Tuesday."**
## Adjust to the listener
Tell the same news three ways.
| Listener | Cares about | You say |
| --- | --- | --- |
| Director | Money, risk, date | "It cuts invoice cost by about half. The main risk is handwritten bills, which stay manual." |
| Daily user | Their work | "You will check only the yellow fields. Press Enter to approve." |
| Engineer | Interfaces, failure | "We upsert by invoice ID, retry five times and then use a dead-letter queue." |
## Explaining technical things
Use one comparison from their world, link it to their case, then check that it worked. "An API is like a counter at the bank: you fill in a fixed form, and you get a fixed kind of answer. Here, your lab system hands results to the ward screen that way. How would you describe it to your team?"
## A demo that works
1. **Begin with the problem.** "Last week Kiran spent three hours on this."
2. **One user, one story.** Do not tour the menus.
3. **Reach the best moment within three minutes.**
4. **Use their data** and their words.
5. **Show one failure** and how it is handled. This builds more trust than perfection.
6. **End with a question or a decision.** "What would stop you from using this on Monday?"
Prepare: test on the real screen and network, close private windows, use large text, have a recording ready, and write down the first sentence.
## Giving bad news
Tell it early, directly and with a plan. Five parts: what happened, the effect, what we are doing, what we need, when you will hear next.
> "The pilot will not start on Monday. The security team found that our logs contain account numbers. That was our mistake. We are removing them today, and the team will test again on Thursday. The new start is the following Monday. I will confirm on Thursday by 5."
Do not hide it in the middle of good news. Do not say "unfortunately there were some challenges".
## When someone is angry
1. Let them finish. Do not correct details yet.
2. Name the effect: "You had to explain this to forty customers."
3. Own your part, without excuses.
4. Say the next concrete step and its time.
5. Do it, then report it.
Avoid "calm down", "as I already said" and "that's not our side".
## Meetings
Send the purpose before. Begin with the decision that is needed. End with who does what by when, and send it in writing within an hour. If there is nothing to decide, send a message instead.
## Disagreeing with a customer
"I see why that is attractive. My worry is X, because Y happened in the test. Could we try Z for one week and compare?" You respect the goal, give evidence and offer a small test.
## Practice
Each evening, write a three-line update about your study day: done, next, blocked. In a month you will write clear updates without effort.
? Your demo fails in the middle. What do you say? :: Name it, switch to the recording and continue the story. Send the cause the same day.
? What must every request in a message have? :: A name, an action and a date.
`;
NOTES.politics=md`
## Why good tools stay unused
Usually not because of code. The tool adds a step, a respected person was not asked, people fear for their jobs, or nobody owns it after you leave.
## Map the people
| Role | Wants | Fears | What you do |
| --- | --- | --- | --- |
| Sponsor | A result to show | Public failure | A short update each week with one number |
| Champion | Progress, recognition | Being left alone with it | Give them early access and credit |
| Daily user | Easier days | Losing control or the job | Involve them in design, fix their irritations fast |
| Gatekeeper (security, legal, IT) | No surprises | Being blamed | Meet in week one, answer in writing |
| Quiet opponent | Their own project or budget | Losing influence | Listen, find a shared goal, do not surprise them |
Ask your champion: "Who else should feel good about this for it to work?" The answer often names the person who could stop it.
## Trust
Trust grows from small promises kept. Say "I will send it by 5", and send it by 4:30. Admit what you do not know. Give credit in public. Never speak badly about their old vendor or colleagues.
## Talking about jobs
People will ask, "Is this going to replace me?" Do not promise what you cannot decide. Say what you know: "I don't make staffing decisions. The plan I have been given is that typing goes down, and your team handles disputes. I think you should ask Farah about the long term, and I will tell her that people are asking." Then make sure the question reaches her.
## Rollout plan
1. **One willing team.** Choose people who are interested and also respected.
2. **Sit with them** for the first two days. Fix small problems on the same day.
3. **Let a user teach.** Colleagues trust Sunita more than they trust you.
4. **Remove the old way** only when the new one is clearly better. Two systems for ever means double work.
5. **Widen,** team by team, with the numbers from the first.
## Measure adoption
- Weekly active users as a share of those who should use it
- Share of the work that really goes through the tool
- People who came once and never again: call three of them
- How often they override the AI, and why
Logins are a weak measure. People log in because the manager asked.
## Handover
Before you leave: a named business owner and a named technical owner, a runbook, training material, known limits, an alert route, and a date for a check after 30 days. Test it by letting them fix a small problem while you watch.
## Feedback to your product team
A useful note:
> **Need:** approve in bulk. **Who:** 3 of 5 finance customers. **Evidence:** reviewers approve 80 simple invoices one by one, about 25 minutes a day. **Workaround:** a script for each customer, 2 days each. **Suggestion:** select-all for items that passed all checks.
Now the product manager can compare it with other needs. "Customers want bulk approve" cannot be compared with anything.
## Custom or product?
Build it once by hand. The second time, notice what is the same. The third time, propose it as a product feature. Making it general too early gives you the wrong abstraction. Too late gives you ten different copies to maintain.
## Ethics
You will see salaries, health data and disagreements. Do not repeat them. If you are asked to build something harmful, such as secret monitoring of staff, raise it with your manager and say why.
? Login numbers are high but the work still goes through spreadsheets. What do you do? :: Watch some users. Find the step that the tool does not support, and measure work done in the tool, not logins.
? When should you turn a custom solution into a product feature? :: When about three customers need the same thing and you can show evidence.
`;
NOTES.sysdes=md`
## How an FDE design round is different
A classic question is "design Twitter". An FDE question is "design claims processing for an insurer with 50,000 documents a day, an old core system and a strict security team". Scale matters less. Integration, trust, failure and rollout matter more.
## A repeatable structure
**1. Clarify (5 minutes).** Who uses it? How much, and at what peak? How fast? What does an error cost? Where may data live? What exists already? What is the deadline?
**2. Quick sums.**
~~~python
docs = 50_000
hours = 10                       # they arrive in office hours
average = docs / (hours * 3600)
peak = average * 5
seconds_each = 20                # time to process one
print(round(average, 2), round(peak, 1), "workers at peak:", round(peak * seconds_each))
# 1.39 6.9 workers at peak: 139
~~~
That number changes the design. Do you need 139 parallel workers? No, if the business accepts results within an hour. A queue spreads the peak, and about 28 busy workers cover the average. Ask before you add machines.
**3. Draw the simplest version** that works, with one arrow for each movement of data.
**4. Walk through one request** aloud, from upload to final record.
**5. Go deep** on one or two hard parts. Ask which the interviewer prefers.
**6. Failure, security, monitoring, rollout.**
**7. Summary:** main trade-offs, and what you would do later.
## Worked example: claims intake
1. **Upload.** Portal, email or SFTP. Store the original in object storage, with a hash to find duplicates. Return a claim ID at once.
2. **Queue.** Each document becomes a job. Peaks wait here instead of breaking things.
3. **Prepare.** Virus scan, page split, rotation, text extraction.
4. **Classify and extract.** What kind of document? Which fields? Each field keeps its page and evidence.
5. **Check.** Rules: does the policy exist, is the date inside the cover, does the total match?
6. **Decide.** All checks pass → go on. Anything doubtful → a person's review queue.
7. **Write** to the core system with an idempotent call. If it only accepts nightly files, create one.
8. **Audit log.** Who or what decided, with which model and prompt version.
**Storage:** PostgreSQL for status and fields, object storage for files. **Access:** company SSO, roles by region. **Monitoring:** oldest waiting job, share sent to review, accuracy from corrections, cost per claim.
**Failure:** model provider down → jobs wait, the page says "delayed", and people can still work by hand. Core system down → keep and retry. Same file twice → the hash catches it.
**Rollout:** two weeks in shadow mode, where the system works silently and is compared with people. Then one region with every result reviewed. Then only doubtful cases reviewed.
## Building blocks and when to use them
| Block | Use it when | Price you pay |
| --- | --- | --- |
| Queue | Work is slow or comes in peaks | Results come later, duplicates possible |
| Cache | The same reads repeat | Data may be old |
| Read replica | Many reads or reports | Slightly behind |
| Search index | Text search, filters | A second copy to keep in step |
| Splitting (sharding) | One database is truly too small | Much more complexity: last choice |
| Separate services | Teams or scaling needs differ | Network failures, more operations |
Begin with one application, one database and one queue. Many companies never need more.
## Consistency in plain words
If you copy data, the copies can differ for a moment. Ask, "Is it a problem if this is 30 seconds old?" For a bank balance, yes. For a report, no.
To save a record **and** send a message reliably, use the **outbox pattern**: write both the record and a "to send" row in the same transaction. A worker sends it later. Otherwise a crash between the two loses the message.
## Build or buy?
Buy what is common (login, payments, email). Build what is special to the customer. Consider price, lock-in, data location and who maintains it.
## What interviewers notice
Good: asks about users, begins simple, does the sums, names trade-offs, thinks about the person who must operate it. Weak: draws twelve boxes in the first minute, and cannot say why.
? Why return a claim ID immediately instead of the result? :: Processing takes time and may fail. The user gets proof of receipt, and the system can retry safely.
? What is shadow mode? :: The new system runs on real cases without affecting them, so its results can be compared with today's process.
`;
NOTES.cap=md`
## Why this matters most
Courses show that you can follow. A capstone shows that you can find a problem, decide, build and get used. In interviews it answers "tell me about a customer you worked with".
## Week by week
**Week 0: find the customer.** List twenty people who run something: a clinic, shop, school office, gym, NGO, workshop. Ask five for 20 minutes.
> "I am learning to build useful software for small organisations. May I watch how you handle [orders / appointments / stock] for half an hour? If I find something I can improve, I will build it free. You owe me nothing."
**Week 1: watch and measure.** Choose the problem that is frequent, costly and safe. Time it, or count errors, for five working days.
**Week 2: scope.** One page and one metric. Agree in writing what data you may use.
**Weeks 3–4: first version.** The smallest thing that replaces one painful step. Use boring, simple tools.
**Weeks 5–8: real use.** Visit every week. Keep a log: what they said, what you changed.
**Week 9: handover and story.**
## Good and bad problems
| Good | Risky |
| --- | --- |
| Expiry list for a pharmacy | Suggesting medicines |
| Appointment reminders | Reading medical images |
| Fee follow-up for a coaching class | Handling the money itself |
| Stock count for a small shop | A full replacement of their accounting |
| Sorting enquiries for an NGO | Deciding who gets help |
Stay away from decisions about health, money, law or safety. Support the person who decides.
## Example log entry
> **12 March, visit 3.** Shop closed twice this week without entering stock. Reason: the phone is behind the counter, and both hands are busy. Change: voice note, which I turn into entries at night. Next check: Thursday.
This honest entry is worth more in an interview than any feature list.
## If the tool is not used
Ask to watch, not "why didn't you use it?". The typical causes are an extra step, a slow start, mistakes in the first week that broke trust, or the wrong person was trained. Fix one and look again.
## Measure honestly
Compare the same task, before and after, for at least a week each. Write down what else changed, such as a new helper or a festival season. Report the bad numbers too.
## Case study outline (one page)
1. **Who and what:** a neighbourhood pharmacy, two staff.
2. **Problem:** 4 hours each Sunday, and expired stock last month.
3. **Limits:** one phone, weak internet, no budget.
4. **What I did:** three key decisions and why.
5. **Result:** before and after, with how it was measured.
6. **What went wrong,** and what I changed.
7. **What I would do next.**
Add a diagram, two screenshots without private data, and a link to a three-minute video. Ask permission before you name them.
## Three-minute video
0:00 the problem in the owner's words. 0:30 the old way. 1:00 the new way on real tasks. 2:15 the numbers. 2:40 one thing you learned.
## Ethics
Written permission for data. Delete it at the end if they wish. Do not leave them dependent on you: give them an export, instructions and a way back to the old method.
? What if you can find only a tiny problem? :: Take it. A small, finished and used solution beats a large unfinished one.
? The result was worse than hoped. Do you still show it? :: Yes. Explain what you measured, why it happened and what you changed. That is real field experience.
`;
NOTES.loop=md`
## Recruiter call (30 minutes)
Prepare a 60-second story: what you do now, two pieces of evidence that you like customers and code, and why this company. Ask about the rounds, tools allowed and travel. If asked for salary early, ask for their range first.
**"Why FDE?"** A strong shape: *"In my last project, the code took a week and understanding the clinic took three. I enjoyed the three. I like staying until people use it. I know that this means travel and unclear needs, and I have tried both."*
## Hiring manager (45–60 minutes)
They look for ownership. Choose two projects and know them deeply: the problem, your own part, a decision you rejected and why, the result, and what broke. Expect five follow-up questions on any claim. If you did not do something yourself, say so.
## Practical coding (60 minutes)
Typical tasks: parse a messy file, call an API with paging, build a rate limiter, transform nested JSON, extend a small existing program.
1. Read the whole task. Ask about bad input.
2. Get a simple version working in 15 minutes.
3. Test it with your own example.
4. Improve names, edge cases and errors.
5. Say what you would add with more time.
If AI tools are allowed, explain what you ask and check what you get. If the rules are not clear, ask.
## System design (60 minutes)
Use the structure from the system design lesson. Always include permissions, failure, monitoring and rollout. For AI systems, always include evals and human review.
## Decomposition case (45–60 minutes)
Use the seven steps. Speak to the interviewer as if they were the customer. Write visibly. Recommend one thing at the end.
## Client role-play (45 minutes)
The interviewer plays an angry, vague or pushy customer. They test your calm, honesty and curiosity.
- **Angry:** acknowledge the effect, ask for the facts, give a next step with a time.
- **Vague:** ask for the last real example.
- **Pushy:** find the need behind the request, and offer a smaller thing that you can stand behind.
- **Technical doubter:** ask what they have seen fail, and suggest a small test.
Never invent a feature or a date to escape the pressure. That is the trap.
## Behavioural (45–60 minutes)
Use **STAR**: situation, task, action, result. Keep the situation to two sentences, and spend most of the time on action.
> **Weak:** "We had a tight deadline and the team worked hard and delivered."
> **Strong:** "Two days before launch I found that 8% of records were duplicated. I told the customer the same hour, offered two options, and recommended launching without the report. She agreed. I fixed the matching rule in a week, and added a check that has caught it twice since."
## Take-home (4–8 hours)
Read the scoring rules. Finish a small complete thing, not a large broken one. Include a README: how to run it, decisions, what you left out, what you would do next. For AI tasks, include a small eval with results, even 20 cases. Respect the time limit, and say how long you took.
## Preparing in four weeks
| Week | Focus |
| --- | --- |
| 1 | Six stories written and spoken. Ten coding tasks. |
| 2 | Four system designs. Two cases. |
| 3 | Mock interviews: one of each type. Fix the weakest. |
| 4 | Company research, three more mocks, rest before the day. |
## Company research
Use the product if you can. Read three customer stories and note the industry, the problem and the result. Find one thing that you would ask their FDE about.
## After each round
Write down each question on the same day, and what you would answer now. If you are rejected, ask politely for one piece of advice. Many people succeed on a second try.
## Comparing offers
Look at fixed pay, bonus rules, shares and their conditions, travel, team, manager, and the kind of customers. For contracts and tax, ask a professional.
? You realise halfway through a case that your plan is wrong. What now? :: Say it, explain what changed your mind, and adjust. Interviewers count that as strength.
? The role-play customer demands a promise you cannot keep. What do you say? :: What you can commit to today, what you must check, and exactly when you will answer.
`;
NOTES.apply=md`
## Your resume
One page if you have less than ten years of experience. Order: name and links, a two-line summary, experience or projects, skills, education.
**Bullet formula:** action + what + for whom + measured result.
| Before | After |
| --- | --- |
| Worked on data pipelines | Rebuilt a nightly import for 3 warehouses. Failed runs fell from 5 a month to none in 4 months. |
| Made a chatbot using RAG | Built a cited assistant over 180 pages of policy rules. Answer pass rate rose from 58% to 83% on 40 test questions. |
| Good communication skills | Ran weekly reviews with 2 clinic managers. Agreed scope changes in writing. |
These are examples. Use only your own true numbers. If you have no number, count something now: users, files, minutes, tests.
Mirror the words of the post where they are true for you. If it says "evals" and you wrote "testing LLM outputs", use "evals".
## Skills section
List what you could be questioned on for ten minutes. Group it: languages, data, cloud, AI. Leave out rating bars and tools that you opened once.
## Portfolio page
A visitor gives you about a minute. Show:
1. One sentence: what you do, and for whom.
2. Two or three projects, each with the problem, your part, the result, a live link, the code and a short video.
3. A contact link.
Test it on a phone. Ask a friend to say after 30 seconds what you do.
## README for each project
What problem it solves, a screenshot, how to run it in three commands, a diagram, the results of tests or evals, known limits, and what you would do next. Hiring engineers do read these.
## Six stories to prepare
| Theme | Prompt for your memory |
| --- | --- |
| Unclear needs | When did you start without knowing the goal? |
| Conflict | When did you disagree and stay respectful? |
| Failure | What did you break or miss? |
| Deadline | What did you cut in order to finish? |
| Unhappy user | Who was annoyed, and what did you do that day? |
| Learning fast | What did you learn in a week because you had to? |
Write each in 150 words. Say them aloud until they sound natural and not memorised. One good story can answer several questions.
## Finding jobs
- Search all the related titles, and not only "FDE".
- Look at the career pages of AI and data companies directly.
- Look at their customers and partners too, since they hire implementation engineers.
- Go to meetups, and show your capstone.
## Messages that get answers
> "Hi Ananya, I read your post about rolling out search at a hospital. I built a small cited assistant over public insurance rules, and hit the same problem with old document versions: [link]. Did you solve it with filters or by re-indexing? I am also applying for the FDE role in Pune, and would value any advice."
It is short, specific, shows work and asks one real question. Do not send the same text to a hundred people.
## Tracking
Keep a sheet: company, role, date, contact, stage, next step, lesson learned. Then read your own data.
| What you see | Likely problem | Do this |
| --- | --- | --- |
| No replies | Resume or level | Rewrite the top third, apply to nearer roles |
| Calls but no second round | Your story | Practise the 60-second answer |
| Fail at coding | Practice | 20 timed tasks |
| Fail at the case | Structure | Six cases aloud |
| Final round, no offer | Depth or fit | Ask for feedback, prepare better questions |
## A steady routine
Ten careful applications a week, five personal messages, one mock interview, one improvement to a project. Take a day off. Searching is tiring, and a steady pace works better than one frantic week.
## Honesty
Do not claim projects, titles or numbers that are not yours. FDE interviews go deep, and the job is built on trust. "This was a self-built project with sample data" is a perfectly good sentence.
? You have no business numbers for a project. What can you write? :: Technical ones that you can measure: test cases passed, accuracy on a labelled set, time per file, number of users who tried it.
? You get calls but fail each first round. What do you change first? :: Your short introduction and your reasons for this role. Practise with a friend and record it.
`;
