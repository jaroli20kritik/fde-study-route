// Final deep-dive sections for stages 1, 3, 4, 5, 7, 8
NOTES.role+=md`
## Second case study: an AI agent at a bank, told by its mistakes
This invented story follows Sana, an FDE at an AI company. Her customer is a bank whose staff answer 1,100 internal questions a day, such as "Which form do I need for a joint account?"
**Mistake 1: she began with the best users.** The pilot group were ten experts from head office. They liked the tool. In the branches it failed, because branch staff ask differently: short, in two languages, with a customer waiting in front of them. Expert questions had been 25 words long, and branch questions were 6. *Lesson: test with the people who will use it, in their real situation.*
**Mistake 2: she trusted the document folder.** The folder "Current rules" contained 380 files, and 61 of them were out of date. The assistant quoted a fee from 2022. *Lesson: "current" is a claim. Check it with the owner of each document.*
**Mistake 3: she reported an average.** "87% correct" sounded good. But questions about loans were at 64%, and those are the expensive ones. The head of lending found it himself, in a meeting. *Lesson: report by group, and show the weakest one first, yourself.*
**Mistake 4: she solved it alone.** For three weeks she corrected documents at night. Then she was ill for four days, and nothing moved. *Lesson: a system that needs you is not finished.*
**What she did right.** After each mistake she wrote five lines to everyone: what happened, whom it affected, what was changed, what they would notice, and how to prevent it. After the third such note, the head of lending said: "I trust your numbers, because you send me the bad ones." He became her strongest supporter.
**The end.** After four months: 90% on loans, 94% overall. Each document has a named owner and an expiry date. Two people in the bank run the evals every Monday. Sana visits once a month.
## Exercise: write the five-line note
Think of a mistake that you made in the last year, at work, in your studies or at home. Write the five lines about it. If this is difficult, that is normal. It is also one of the most valuable skills of the job.
## Ethics: four situations to think through
**1.** The customer wants the tool to record which employee works slowest. Ask what decision it is for, whether the employees know, and what the law and the works council say. Offer group numbers instead of personal ones.
**2.** During your work you see that a manager's expense claims look strange. It is not your task to investigate or to tell stories. Tell your own manager, once and factually, and let the right people decide.
**3.** The customer asks you to use the data of another customer "just as an example". No. Say it kindly and at once.
**4.** You are sure that the AI feature will not help, but the customer wants to pay for it. Say it, with your reasons and a better proposal. If they still want it, agree on a small test with a clear stop.
There are not always perfect answers. What matters is that you notice such moments, slow down, and do not decide alone.
`;
NOTES.compare+=md`
## Role-play: explain your role at three tables
**At a family dinner:** *"Companies buy clever software and then don't know how to fit it into their daily work. I go there, watch, and build the missing part until people really use it."*
**To a software engineer:** *"I own delivery at the customer: integration, evals, deployment and rollout. About half code. I bring patterns back to the platform team."*
**To a customer's director:** *"I am responsible for this working in your company, not just being installed. You will see one number from me each week."*
Practise all three. If you need more than twenty seconds, it is not clear to you yet.
## Working with the neighbouring roles
| Situation | Good behaviour |
| --- | --- |
| Handover from sales | Ask for the promises in writing. Call the sales engineer: "What are they most worried about?" |
| The architect's design does not fit reality | Go to them first, with facts. "Their firewall blocks this. I see two ways." |
| Customer success asks for the status | Send the same weekly note to everyone. One truth. |
| Support gets tickets about your work | Write a page of known problems before launch |
| Product engineers think that field code is dirty | Show the tests, and mark honestly what is temporary |
Many customers are lost in the gaps between good people. An FDE often holds the thread, simply by writing things down and calling people.
`;
NOTES.cycle+=md`
## Toolbox: questions for each step
Print this page, and take it with you.
**Discover.** What happened the last time? Who notices first? What does it cost? What have you tried? Who would be against a solution?
**Scope.** Which number will change? What is it today? Who measures it? What is explicitly not included? What happens if we stop after four weeks?
**Prototype.** Which assumption would kill the project? How can we test it by hand? Whose real data do we use? Who will tell us honestly that it is bad?
**Integrate.** Who owns each system? What are the limits? How do we log in? What if it is not reachable? Where may the data be stored?
**Harden.** What if it comes twice? What if it is empty? What if it is a hundred times larger? What if someone does it on purpose? How do we switch it off?
**Roll out.** Who is first, and why? What do they stop doing? Who sits beside them? What would make us go back? How do we know after one week if it helps?
**Hand over.** Who owns it on Monday? Have they repaired something alone? What is by hand that nobody has noticed? What have we built three times already?
## A project retrospective in one hour
Ten minutes: each person writes the facts on a timeline. Fifteen: what helped? Fifteen: what cost time? Ten: which *one* thing do we do differently next time? Ten: who does it, by when?
Two rules: speak about the system and not about people, and choose one or two actions, not twelve. Keep the results in one place, and read them before the next project begins. A team that repeats this for a year becomes visibly faster.
`;
NOTES.fit+=md`
## A realistic day, hour by hour
| Time | What | Thought |
| --- | --- | --- |
| 8:30 | Read alerts and the numbers from the night. All normal. | Ten quiet minutes are worth gold |
| 9:00 | Call with the customer's IT: access is still missing | Ask, "What would make this easier for you?" |
| 9:30 | Write code: the matching rule for suppliers | Phone away until 11:30 |
| 11:30 | A user calls: "It is wrong again" | It is not wrong, but it is not clear. Change one label. |
| 12:30 | Lunch with the warehouse team | Learn that everything is different on Thursdays |
| 13:30 | Eval run: two cases broken by the morning's change | Good that the test exists |
| 15:00 | Meeting with the sponsor, 20 minutes | One number, one risk, one request |
| 15:30 | Review a colleague's code | Learn a better way to do paging |
| 16:30 | Write the runbook page for today's alert | Boring, and useful at 3 am |
| 17:15 | Three lines: done, next, blocked | Tomorrow begins easily |
Count: about four and a half hours of building, two of talking, and one of writing. Some days are all meetings, and some are all code. If you see no code for two weeks, change something.
## Money and time: a study budget
Most material is free. Sensible costs: one good book, a domain name, a small cloud budget with an alert, and a little credit for an AI API. You can begin with almost nothing. Be careful with expensive courses that promise a job. Ask for contact with three former students before you pay.
If you have a job or a family, plan small and fixed: five times a week, 60 minutes, at the same time. Sixty minutes on 200 days are 200 hours in a year. That is enough for four strong projects.
`;
NOTES.model+=md`
## Practice: find the modelling mistake
**1.** *Table ~students~ with columns ~subject1~, ~subject2~, ~subject3~.* What about the fourth subject? Make a table for enrolments.
**2.** *Column ~full_address~ as text, and the customer wants reports by city.* Keep the original text, and add separate fields for city and pincode.
**3.** *The status is saved as 1, 2, 3.* Nobody knows the meaning in two years. Use words with a check, or a lookup table.
**4.** *One ~users~ table for patients, doctors and suppliers, with 60 columns, mostly empty.* These are different things. Separate tables, with a shared login table if needed.
**5.** *~age~ is stored.* It is wrong after the next birthday. Store the birth date and calculate.
**6.** *Deleting a customer also deletes the invoices.* Laws often require you to keep invoices. Mark as inactive, and remove personal data according to the rules.
## Lab: a history that can be asked
**The question.** "What did this product cost on 10 February?"
~~~python
import sqlite3
db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE prices (sku TEXT, price INTEGER, valid_from TEXT, valid_to TEXT);
INSERT INTO prices VALUES ('A', 100, '2026-01-01', '2026-02-01'), ('A', 120, '2026-02-01', NULL);
""")

def price_on(sku, day):
    row = db.execute("""SELECT price FROM prices WHERE sku = ? AND valid_from <= ?
                        AND (valid_to IS NULL OR valid_to > ?)""", (sku, day, day)).fetchone()
    return row[0] if row else None

def change(sku, new_price, day):
    with db:        # both steps or none
        db.execute("UPDATE prices SET valid_to = ? WHERE sku = ? AND valid_to IS NULL", (day, sku))
        db.execute("INSERT INTO prices VALUES (?, ?, ?, NULL)", (sku, new_price, day))

change("A", 150, "2026-03-01")
print([price_on("A", d) for d in ("2025-12-31", "2026-01-31", "2026-02-10", "2026-03-01")])
# [None, 100, 120, 150]
~~~
The rule "from is included, to is not included" prevents gaps and overlaps. Use the same rule for each period in your system.
`;
NOTES.pipe+=md`
## Checklist: is this pipeline ready for production?
- It can run twice without harm, and I have tried it
- It can run for one single past day
- The raw data is kept, with date and source
- Bad rows land somewhere visible, with a reason
- It stops when the data looks wrong, instead of publishing it
- Someone gets a message when it fails, *and when it does not start*
- The message says what to do
- Two runs cannot happen at the same time
- Secrets are not in the code
- A second person has repaired it once
- Each report shows "data as of…"
Each line comes from a night that somebody spent with a broken pipeline.
`;
NOTES.http+=md`
## Lab: read the documentation of an unknown API in 20 minutes
Take any public API and fill in this page. Do it three times, and you will be fast.
| Question | Example answer |
| --- | --- |
| Base address, and is there a test environment? | ~https://api.example.com/v2~, sandbox at another address |
| How do I log in, and how long does it last? | OAuth, token for 60 minutes |
| Which limits? | 100 a minute, 10,000 a day, headers show what is left |
| How do pages work? | Cursor in ~next~, at most 200 for each page |
| How do errors look? | JSON with ~code~ and ~message~ |
| How do I learn about changes? | Webhook, or a filter ~updated_since~ |
| Can I send the same request twice safely? | Yes, with the header ~Idempotency-Key~ |
| How are changes announced? | Change log, six months before |
| What is missing? | Deleted records do not appear. Ask support. |
The last line is the most important. Every API hides something, and it is cheaper to find it in the first hour. Then test your three most important assumptions with ~curl~, before you write code.
`;
NOTES.auth+=md`
## Practice: find the hole
**1.** *After logout, the old token still works for eight hours.* Tokens live too long. Shorten them, and keep a list of cancelled sessions.
**2.** *The page hides the delete button from viewers. The address ~DELETE /users/7~ works for them anyway.* Hiding is not protection. The server must check.
**3.** *"Forgot password" says "This email does not exist".* An attacker learns who has an account. Always answer: "If the address exists, we have sent a message."
**4.** *An export link contains a long random code and never expires.* Someone forwards the email. Let links expire, and ask for login.
**5.** *All 14 service accounts have the same password.* If one leaks, you must change everything at once. One account and one secret for each service.
**6.** *A support colleague can log in as any customer.* It may be necessary, but only with a reason, a time limit, a record, and a sign on the screen.
`;
NOTES.docker+=md`
## Lab: an installation package for a customer
**The goal.** Someone who does not know you installs your app in 20 minutes, without calling you. The package contains:
~~~text
tickets-1.4/
  README.md            what it is, what you need, the five steps
  compose.yaml         fixed versions, no "latest"
  .env.example         each setting with an explanation
  check.sh             tests the environment before the start
  images/              image files for places without internet
  CHECKSUMS.txt        proves that nothing was changed
  UPGRADE.md           how to update, and how to go back
~~~
A check before installing saves most support calls:
~~~bash
#!/usr/bin/env bash
set -u
ok=0
need() { if command -v "$1" >/dev/null; then echo "ok   $1"; else echo "MISSING $1"; ok=1; fi; }
need docker
need curl
free_gb=$(df -Pk . | awk 'NR==2 {print int($4/1024/1024)}')
if [ "$free_gb" -ge 10 ]; then echo "ok   $free_gb GB free"; else echo "MISSING space: need 10 GB, have $free_gb"; ok=1; fi
[ -f .env ] && echo "ok   .env" || { echo "MISSING .env (copy .env.example)"; ok=1; }
exit $ok
~~~
Then give it to a friend, sit beside them and say nothing. Each time they look at you, the guide has a gap.
`;
NOTES.secure+=md`
## Practice: what do you say?
**1. "Just send me the customer list by WhatsApp, it is faster."** *"I'd rather not, because it has phone numbers of 3,000 people in it. I am putting it in your shared folder now. You will have it in two minutes."*
**2. "Can we use real patient data for the demo tomorrow?"** *"No, but I can make 200 realistic patients by this evening. Nobody will see a difference, and we need no approval."*
**3. "We share one login in the team, it is easier."** *"I understand. But then nobody can prove who approved what, and your auditors will ask. Single sign-on needs no new password. May I show you?"*
**4. "The security check takes six weeks. Can't we begin already?"** *"With made-up data, yes, today. With real data, no. I will fill in the form this afternoon, so that the six weeks begin now."*
Notice the pattern: a clear no to the risk, and immediately a practical way. People choose the unsafe way when the safe one is slow. So make the safe one fast.
## Your personal security routine
A password manager, a second factor everywhere, an encrypted laptop, a locked screen, updates each week, separate accounts for each customer, no customer data in private tools, and once a month 15 minutes to delete old files and accesses. You hold the keys to many houses.
`;
NOTES.observe+=md`
## Practice: choose the right signal
**1.** *"The app is slow today."* First percentiles against yesterday, then a trace of one slow request. **2.** *"Did my document arrive?"* A log search by document ID. **3.** *"Are we growing?"* A business metric by week. **4.** *"Why did this one claim fail?"* A trace with the request ID, then the log of the failed step. **5.** *"Will the disk be full this month?"* A metric with a trend, and an alert when seven days are left. **6.** *"Is the AI getting worse?"* Pass rate on a daily sample, corrections by users, and share sent to a person.
`;
NOTES.discover+=md`
## Second dialogue: the customer who already knows the solution
> **Kabir:** We need a chatbot on the website. My competitor has one.
> **You:** I have seen it. What do you hope will be different for you once you have one?
> **Kabir:** Fewer emails. My team is drowning.
> **You:** How many are there, roughly?
> **Kabir:** 200 a day, three people.
> **You:** May we read the last twenty together? It takes ten minutes.
*(You read. Eleven ask, "Where is my order?" Four want to change an address. Five are different.)*
> **You:** What do you notice?
> **Kabir:** Half of them only want to know where the parcel is.
> **You:** What does the customer get today after ordering?
> **Kabir:** A confirmation. Then nothing until it arrives.
> **You:** What if they got a message with a tracking link at each step? Then these eleven would not need to write. And a chatbot would not have to answer them.
> **Kabir:** *(laughs)* That is much less exciting.
> **You:** True. But it could be live in a week. After that we look at the remaining emails, and then we know if a chatbot is worth it.
**What happened.** You did not say, "A chatbot is wrong." You opened the evidence together and let him see it. People defend a conclusion that they found themselves.
`;
NOTES.decompose+=md`
## Worked case 4: small and technical, "Our nightly report arrives too late"
Not every case is a large strategy. This one is typical for a second round.
**Clarify.** It should be ready at 7, and arrives between 7:30 and 10. Who needs it at 7? The branch managers, for their 7:30 meeting. What do they look at? Only three numbers out of forty pages.
**The process with times.** Files from 120 branches: 1:00 to 5:30. Loading: 40 minutes. Calculation: 90. Creating the PDF: 25. Sending: 10.
**The insight.** 118 branches deliver before 2:00. Two arrive at about 5:30, since their internet is slow. The whole report waits for the last branch.
**Options.** Make the calculation faster (saves perhaps 45 minutes, costs two weeks). Do not wait: calculate at 2:00 with 118 branches, and add the two later (costs two days). Send the three numbers first, as a message at 6:30 (one day).
**Recommendation.** First the message with three numbers, with the note "118 of 120 branches". Then the calculation without waiting. The faster calculation only if it is still needed.
**What it shows.** The obvious solution, "make the code faster", was the most expensive one, and would not have been enough: 5:30 plus two hours is still after 7. Do such small sums aloud in the interview.
`;
NOTES.politics+=md`
## Simulation: the week before launch
Decide each time before you read on.
**Monday.** The champion, Meena, is suddenly moved to another department. *What do you do?* Meet her today, and ask for three things: an introduction to her successor, her view of the risks, and one sentence of support by email. Then see the successor within two days, with the scope page and not with a demo.
**Tuesday.** The successor says, "I want to look at everything from the beginning." *Your answer?* "That makes sense. May I show you in 20 minutes what is decided, and why? Then you tell me what you would change." Usually they want respect and not a restart.
**Wednesday.** A user writes to everyone: "The tool gave me a wrong answer!" *Your reaction?* Answer to everyone within the hour, calmly: "Thank you, Ritu. I am looking at it, and will write here by 3 pm." At 3 pm: the cause, the fix, and "please go on sending me such cases". Public thanks for criticism changes the mood of a whole team.
**Thursday.** IT finds an open point in the security form. The launch is on Monday. *What now?* Do not hide it, and do not panic. Ask for the exact risk. Offer a launch with one team and made-up data, or two days later. The sponsor decides.
**Friday.** Everything is ready. *What do you do in the last hour?* Test the off switch. Write to the first five users where you sit on Monday. Go home on time.
`;
NOTES.scope+=md`
## Template with guiding questions
> **Problem.** Who has which difficulty, how often, and what does it cost? One or two sentences, in their words.
> **Success.** Which number, from what to what, by when, measured by whom?
> **Guard.** What must not get worse?
> **In scope.** At most five lines. Each can be checked with yes or no.
> **Out of scope.** What might someone assume? Write exactly that.
> **We need from you.** Thing, person, date.
> **Plan.** Something visible each week. The riskiest first. Reserve at the end.
> **Decision.** Date, person, three possibilities: expand, change, stop.
> **Changes.** New wishes go on a list. Every Friday we decide together what moves.
If it is longer than one page, you are describing the solution and not the agreement.
`;
NOTES.sysdes+=md`
## Worked design 4: an agent platform for one large company
**The question.** "Ten departments want AI agents. Design a shared base, so that not everyone starts from zero."
**Clarify.** Who builds: engineers or business staff? Which systems are connected? What may agents do alone? Who pays? I assume: 30 engineers in the departments, 12 systems, reading alone and writing with approval, cost by department.
**What is shared, and what is not?**
| Shared base | Each department |
| --- | --- |
| Login and permissions | Task and instructions |
| Gateway to models, with budget and logs | Choice of model, within the allowed list |
| Catalogue of approved tools (MCP servers) | Which tools their agent needs |
| Approval service | Who approves what |
| Eval runner and dashboard | Their cases and limits |
| Audit log | Reading their own part |
**The path of one action.** The agent wants to change a supplier's address. It calls the tool through the gateway. The gateway checks: which person started it, may *this person* do it, which risk level? It is "write", so the approval service creates a card with the old value, the new value and the reason. The owner approves. The tool runs with the rights of the person, and not with a super account. Everything is logged under one ID.
**Why the rights of the person?** Otherwise the agent becomes a way around permissions: someone who may not see salaries simply asks the agent. This is known as the **confused deputy** problem. Naming it leaves a strong impression.
**Where I would begin.** With two departments and four tools, and not with a platform for ten. What both need becomes the base. A platform that is built before its first users usually solves the wrong problems.
**Risks.** The base becomes a bottleneck (clear interfaces, departments can add tools after a review). Costs explode (budgets with a hard stop). Nobody maintains old agents (each has an owner and an expiry date).
## A design template to memorise
1. Users, volume, speed, limits, what an error costs
2. Two quick sums
3. The simplest path, drawn
4. One request, told from start to end
5. Data: what, where, how long, who may see it
6. What if each part fails?
7. Login, rights, audit
8. AI: evals, human review, fallback, cost
9. Rollout, measuring, going back
10. Three trade-offs, and what comes later
Practise until you can write this list from memory in one minute. Then the structure is safe, and your head is free for the problem.
`;
NOTES.loop+=md`
## Coding round: a worked example with speech
**The task.** "Here is a log of badge scans: name, door, time, in or out. Find everyone who is in the building at 18:00."
> *"Let me repeat: each line is one scan, and I want the people whose last scan before 18:00 is 'in'. May I ask three things? Are the lines sorted by time? Can a scan be missing, for example someone who goes out behind a colleague? And is it one building with several doors?"*
**Interviewer:** Not sorted. Yes, scans can be missing. One building.
> *"Then the door does not matter. I keep the last scan for each person up to 18:00. If the scan 'out' is missing, the person counts as inside. In an emergency, that is the safer mistake. I will say so in the result. One pass, a dictionary, no sorting needed."*
~~~python
def inside(lines, at):
    last, bad = {}, []
    for number, line in enumerate(lines, start=1):
        parts = [p.strip() for p in line.split(",")]
        if len(parts) != 4 or parts[3] not in ("in", "out"):
            bad.append(number)
            continue
        name, _, time, way = parts
        if time <= at and (name not in last or time >= last[name][0]):
            last[name] = (time, way)
    return sorted(n for n, (_, way) in last.items() if way == "in"), bad

log = ["asha, A, 09:01, in", "ravi, B, 09:10, in", "ravi, A, 17:40, out",
       "zoya, A, 18:20, in", "broken line", "asha, B, 12:00, out", "asha, B, 12:45, in"]
print(inside(log, "18:00"))      # (['asha'], [5])
~~~
> *"Times compare correctly as text, because they have two digits each. If '9:01' can appear, I must convert it. It is O(n) in time, and memory grows with the number of people. With more time, I would add tests for equal times, and for a shift over midnight, which breaks this solution."*
**Why this scores well.** Three questions that change the solution, a safety thought, clean code, bad lines reported, and the weak point named by the candidate.
## Twenty quick technical questions
| Question | Short answer |
| --- | --- |
| Process or thread? | A process has its own memory. Threads share it. |
| Why an index? | To find rows without reading them all |
| PUT or PATCH? | Replace everything, or change a part |
| What is a race condition? | The result depends on who is faster |
| Hash or encryption? | A hash cannot be reversed. Encryption can, with the key. |
| What is a transaction? | Several changes: all or none |
| TCP or UDP? | Reliable and ordered, or fast without a guarantee |
| What does DNS do? | Turns a name into an address |
| 401 or 403? | Not logged in, or not allowed |
| What is idempotent? | Twice has the same effect as once |
| Container or VM? | Shares the kernel, or brings its own system |
| What is a deadlock? | Two wait for each other |
| Cache problem number one? | Old data |
| What is an embedding? | Meaning as a list of numbers |
| Precision or recall? | How many hits are right, or how many right ones were found |
| What is overfitting? | Learned by heart instead of understood |
| Why a queue? | To separate receiving from doing |
| What is CORS? | The browser's rule for calls to other sites |
| Blue-green? | Two versions side by side, then switch |
| What is prompt injection? | Text in the data that gives orders to the model |
Say the short answer first, and then offer an example. If you do not know one: *"I don't know it exactly. I would guess X, because Y, and check it like this."*
`;
NOTES.cap+=md`
## Diary of a capstone that nearly failed
**Week 1.** Three shops say no. The fourth, a tailor, says: "Come on Thursday." On Thursday she has no time. On Friday I bring tea, and she talks for an hour.
**Week 2.** The problem: she forgets promised dates. Last month four customers came, and the clothes were not ready. I count from her notebook: 9 of 60 orders were late.
**Week 3.** I build a beautiful calendar. She looks at it politely.
**Week 4.** She does not use it. "The notebook is faster." She is right: 5 seconds against 40.
**Week 5.** I nearly give up. Then I ask, "What if you keep the notebook?" She photographs the page each evening. A model reads names and dates. Each morning at 8 she gets a message: "Today: Mrs. Joshi, blouse. Tomorrow: two." That is all.
**Week 6.** Handwriting: 7 of 30 dates are read wrongly. I ask her to write the date in a box at the edge. Now it is 1 of 30. She confirms unclear ones with one tap.
**Week 8.** She calls me: "The message did not come today." It is the first time that she misses it. I am strangely happy.
**Week 10.** 2 of 58 orders late. She has told two other tailors about it.
**What I learned.** The notebook was not the enemy. The best interface was the one that she already had. And the most important sentence of the whole project was, "What if you keep the notebook?"
The story is invented, but its shape is real: a polite no, a beautiful wrong solution, a low point, a simple idea from watching. Expect the low point around week four. It means that you are learning something true.
`;
NOTES.apply+=md`
## Turn one project into five things
You finished the document assistant. Now use it fully.
1. **Resume line** with a measured number.
2. **Case study,** one page, for your portfolio.
3. **Post,** 150 words, about one surprising lesson: *"I tried a model that costs four times more. It answered exactly the same number of questions correctly. My problem was the PDF tables."* People share such honest details.
4. **Interview story** about a decision or a failure.
5. **Talk,** ten minutes, at a local meetup or in your college.
Most people do number one and stop. Numbers three and five lead to conversations, and conversations lead to interviews.
## Check your application before sending
- Would a stranger know after ten seconds what I can do?
- Does each number survive the question, "How did you measure that?"
- Do all links work on a phone, without a login?
- Are the three most important words of the post in my resume, truthfully?
- Is the company's name right everywhere?
- Did someone else read it?
- Is the file named with my name?
A small mistake in an application for a job that is about care costs more than a missing skill.
`;
NOTES.fit+=md`
## Glossary: fifty words for your first month
| Word | Meaning |
| --- | --- |
| Adoption | How many people really use something |
| Agent | A model that chooses its own steps and uses tools |
| API | A door through which programs talk to each other |
| Backlog | List of open work |
| Baseline | The simple comparison that a new solution must beat |
| Batch | Work done together, for example every night |
| Canary | A release to a small share first |
| Change management | Helping people to work in a new way |
| Connector | Code that joins two systems |
| Data lake or warehouse | A collection of company data for analysis |
| Deployment | Bringing software into use |
| Eval | A repeatable test for AI quality |
| Fallback | What happens if the main way fails |
| Feature flag | A switch for a function |
| Go-live | The day of first real use |
| Ground truth | The correct answers that you compare with |
| Hallucination | A made-up answer that sounds right |
| Handover | Passing on responsibility |
| Human in the loop | A person checks or decides |
| Idempotent | Twice has the same effect as once |
| Integration | Making systems work together |
| KPI | A number by which success is measured |
| Latency | Waiting time for an answer |
| Legacy system | Old, important, hard to change |
| MCP | A standard for connecting tools to AI |
| MVP | The smallest version that is useful |
| NDA | An agreement to keep things secret |
| On-prem | On the customer's own servers |
| On-call | Ready to help at certain hours |
| Pipeline | A chain of steps for data or releases |
| Procurement | The buying department |
| Production | The system that real users depend on |
| RAG | Answers from documents that were searched first |
| RBAC | Rights by role |
| Rollback | Going back to the last good version |
| Runbook | Instructions for operation and problems |
| SaaS | Software used over the internet, by subscription |
| Scope | What is included, and what is not |
| Shadow mode | Running along silently, without effect |
| SLA | A promise in the contract, for example on availability |
| SME | An expert in the subject |
| Sponsor | Pays, and wants the result |
| SSO | One login for everything |
| Staging | The last test environment before production |
| Stakeholder | Anyone who is affected or can decide |
| Tenant | One customer within a shared system |
| Token | A piece of text for a model, or a digital pass |
| Triage | Sorting by urgency |
| Webhook | A call that tells you that something happened |
| Workaround | How people help themselves when the system does not |
Learn five each day. Explain each with an example from your own life, and it will stay.
`;
