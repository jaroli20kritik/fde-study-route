// Extra revision questions (shown under "Test yourself"). Format: ? question :: answer
const addQ=(id,t)=>{NOTES[id]+='\n'+t.trim()+'\n'};
addQ('role',md`
? Explain the FDE role to a ten-year-old. :: "A company buys a clever machine but does not know how to use it. I go there, look at their work, and build the missing piece until it helps them every day."
? Why can too much custom work harm the FDE's own company? :: Every custom build must be maintained. Costs grow with each customer, and profit falls. Repeated needs should become product.
? In the hospital story, why did Nikhil show one chart instead of a long report? :: One chart moved everyone from "predict beds" to "start paperwork earlier". A decision needed one fact, not forty pages.
? Why were medicine doses copied by code and not written by the model? :: An error there can harm a patient. Exact values from a trusted system should be copied, never generated.
? What is the difference between a pilot and a rollout? :: A pilot tests with a few users whether it works and is worth it. A rollout brings it to everyone, with training and support.
? A customer says "just build what we wrote down". How do you answer? :: "Gladly. So that the first part brings the most, may I watch the work behind points 2, 5 and 9 for half a day?"
? Name three signs of a healthy FDE team. :: Repeated work becomes product, no customer depends on one person, and results at the customer are measured instead of hours.
? What do you do on your last day at a customer? :: Check that the named owners can deploy, repair and roll back alone, hand over the list of weak points, and agree on a call after 30 days.
`);
addQ('compare',md`
? A sales engineer and an FDE both give demos. What is different? :: The sales engineer shows what is possible in order to win the contract. The FDE shows the customer's own work, in order to decide the next step.
? Why does "15 accounts at the same time" matter in a job post? :: You cannot go deep with any of them. It points to configuration or support, and not to building.
? Which question shows best what an "FDE" job really is? :: "What did the last FDE on your team bring to production, and who supports it now?"
? What should you do in the first week with promises made by sales? :: Collect them in writing, compare them with the contract and the technology, and clear up differences internally before the customer notices.
? Which gap is hardest for a consultant who wants to be an FDE? :: Production code. It needs months of building, with visible projects as proof.
? Why compare fixed pay first between two offers? :: It is the only part that you can plan with. Bonus and shares may be zero.
`);
addQ('cycle',md`
? Why was the hand test with 40 messages so valuable? :: It tested the riskiest assumption in two days, without code: do patients read and answer? It also showed that some answers need a person.
? What makes the weekly update in week 3 good? :: It names the risk early, asks one person for one thing by a date, and says what happens if it does not work.
? The clinic without reminders also improved a little. What does that mean? :: Part of the change comes from other causes, such as the season. Only the difference between the two is likely to be your effect.
? Why does "90% done" for three weeks point to a scope problem? :: "Done" was never defined, so small open points keep appearing.
? Which three documents would you never skip? :: The discovery note, the one-page scope and the runbook.
? In the law firm example, why did partners first mark the differences themselves? :: To define "important", and to see how far experts agree. The tool cannot be clearer than the people.
? When do you stop a pilot? :: When the agreed metric cannot be reached with the available data or access, or when the cost is higher than the benefit. Say so as soon as you know it.
`);
addQ('fit',md`
? Why is recall better than reading again? :: Bringing something back from memory strengthens it. Reading again only feels familiar.
? What does "evidence" mean in a skill plan? :: Something that others can see: solved tasks, a deployed project, a number. "Learn Docker" is not evidence.
? You have been stuck for 25 minutes. What now? :: Write down what you expected, what happened and what you tried. Then ask, with this text.
? Why learn an industry before you apply? :: You understand problems faster, ask better questions, and stand out among people who know only the technology.
? You see that you build a lot but talk to nobody. What do you change? :: Plan one conversation or observation each week, as fixed as a coding session.
? Which two abilities does a customer test in the first week? :: Whether you admit what you do not know, and how you react to criticism.
`);
addQ('sql',md`
? What is the difference between ~COUNT(*)~ and ~COUNT(column)~? :: The first counts rows. The second counts rows in which the column is not NULL.
? Why is ~BETWEEN~ dangerous with timestamps? :: The end date means midnight, so nearly the whole last day is missing. Use >= start and < next start.
? What does a window function do that ~GROUP BY~ cannot? :: It calculates over a group and still keeps each row.
? ~ROW_NUMBER~, ~RANK~ or ~DENSE_RANK~ for "the second-highest price"? :: ~DENSE_RANK~, because equal highest prices then count as one place.
? How do you test an ~UPDATE~ before you run it? :: Write the same ~WHERE~ as a ~SELECT~, check the rows, then run it inside a transaction.
? How do you find rows in A that are missing in B? :: ~LEFT JOIN~ B and keep rows where B's key is NULL, or use ~NOT EXISTS~.
? A number falls. What is your first step in SQL? :: Split it into factors, such as customers, orders per customer and average order, and see which one moved.
`);
addQ('model',md`
? What does the "grain" of a table mean? :: What exactly one row stands for. Every column must fit that sentence.
? Why does an invoice line store the price again? :: The product price can change later, and the invoice must keep the price of that day.
? How do you prevent two people from overwriting each other's change? :: With a version number: update only if the version is still the one that was read.
? How do you prevent selling the last item twice? :: One single update with the condition "quantity greater than zero", then check that a row was changed.
? When is it right to store data twice? :: In reporting tables that can be rebuilt from the original at any time.
? Why "from included, to not included" for periods? :: So that periods meet without a gap and without an overlap.
`);
addQ('messy',md`
? Why are wrong dates that look right worse than broken ones? :: Broken ones fail and are noticed. Wrong ones enter the reports silently.
? Why use several blocking keys? :: A pair that shares no key is never compared, and can never be found later.
? How do you choose a matching threshold? :: From labelled examples and the cost of each kind of error, together with the customer.
? What belongs in a data report for the customer? :: What is good, what needs a decision, what is not usable, and the next step with a name and a date.
? The customer wants to delete the "bad" 2% of rows. What do you show first? :: How much money or how many important customers are in those rows.
`);
addQ('pipe',md`
? What makes a load idempotent? :: A stable key with an upsert, or replacing a whole day in one transaction.
? Why look back a few minutes behind the watermark? :: Late rows and different clocks would otherwise be skipped for ever.
? What should happen if a file is empty? :: Stop and alert before the old data is replaced.
? What is a data contract? :: A written agreement on fields, types, units, freshness and how changes are announced.
? Which alert do people forget most often? :: The one for a job that never started.
`);
addQ('http',md`
? What do 502 and 504 tell you? :: The gateway works. The app behind it gave a bad answer, or none in time.
? Why is an API client class better than many single calls? :: Login, timeout, paging and errors are in one place, and can be tested and changed there.
? A page works at 5:29 and fails at 5:31 each morning in India. First idea? :: Something changes at midnight UTC: a token, a daily limit or a date calculation.
? What do you check first in the documentation of a new API? :: Login, limits, paging, how to get only changes, and what is missing, such as deleted records.
`);
addQ('fastapi',md`
? Why ask the database for ~limit + 1~ rows? :: The extra row shows if there is a next page, without a second query.
? Why does uniqueness belong in the database? :: Two requests at the same moment can both pass a check in code. The database cannot be passed twice.
? What is the N+1 problem? :: One query for a list, and then one more for each row. Load the related data in one query.
? Why separate routes from service functions? :: The rules can be used and tested without HTTP, for example by a nightly job.
`);
addQ('auth',md`
? What is inside a JWT, and who can read it? :: Facts such as user, role, audience and expiry. Everyone who holds it can read it, but nobody can change it unnoticed.
? What does PKCE protect against? :: A stolen login code. Without the secret verifier, it is useless.
? Why check the audience of a token? :: Otherwise a token for a harmless app would also open yours.
? The owner of a clinic wants to see all medical notes. Automatically yes? :: No. Owning is not a medical reason. Access should follow the task, and be recorded.
`);
addQ('resilient',md`
? Why does "exactly once" not exist between two systems? :: If the confirmation is lost, the sender cannot know what happened. So deliver at least once, and process idempotently.
? What is a lease in a job queue? :: A time limit for a claimed job. If the worker crashes, the job becomes free again.
? A payment times out. What do you tell the user? :: That it is being checked. Then ask for the status, or repeat with the same key. Do not say "failed".
? When does a circuit breaker close again? :: After a rest, one test call is allowed. If it works, normal calls go on.
`);
addQ('legacy',md`
? Where do you look for a hidden interface in an old system? :: Reports, printer files, emails and exports that already leave it.
? Why not write directly into the old database? :: You skip all rules of its screens, and can damage data without noticing.
? What is the control line at the end of a file for? :: It proves that the file is complete and that the number of rows is right.
`);
addQ('docker',md`
? Exit code 137 – what do you check? :: The memory. The container was probably killed for using too much.
? Why no "latest" in a customer installation? :: Nobody knows which version runs, and a restart can change it.
? What belongs in an installation package? :: Fixed versions, an explained settings file, a check script, images for offline places, checksums, and an upgrade and rollback guide.
? Why is a container a weaker wall than a virtual machine? :: All containers share the kernel of the host.
`);
addQ('cloud',md`
? What do RPO and RTO mean? :: How much data may be lost, and how long the system may be down.
? Why ask for the customer's address ranges early? :: Overlapping ranges cannot be connected directly, and changing yours later is expensive.
? "Timeout" or "connection refused": what is the difference? :: A timeout usually means that traffic is dropped on the way. "Refused" means that the machine answered, but nothing listens there.
? What is wrong with ~"Action": "*"~? :: It allows everything. If the key leaks, everything is open.
`);
addQ('cicd',md`
? Why did going back make it worse in the Friday story? :: The old code needed a column that was already gone. Database changes must suit both versions.
? What is a release in rings? :: First your own system, then friendly customers, then all others.
? With what should a canary be compared? :: With the old version at the same moment, not with a fixed number.
`);
addQ('observe',md`
? In the simulation, why were technical alerts green although nothing worked? :: The workers were hanging without an error. Only the business number showed it.
? What does a burn rate of 14 mean? :: The error budget for the month would be gone in about two days. Someone must act now.
? What makes a runbook good? :: A tired stranger can follow it at 3 am: meaning, checks, repair, what not to do, whom to call.
`);
addQ('secure',md`
? A key was committed to a public repository. First step? :: Cancel the key. Then stop strange resources, read the logs, and clean up.
? What are the six letters of STRIDE? :: Spoofing, tampering, repudiation, information disclosure, denial of service, elevation of privilege.
? Why offer a safe way at the same time as a no? :: People choose the unsafe way when the safe one is slow. Make the safe one easy.
`);
addQ('discover',md`
? Which sentence should end each discovery talk? :: "What did I get wrong?" It nearly always brings something new.
? Farah's request was "AI for invoices". What was her real reason? :: Fear of another double payment and of the next question from her director.
? How do you handle a group that only agrees with the boss? :: Let each person write their three largest problems before anyone speaks.
? How did you convince Kabir without contradicting him? :: You read twenty emails together. He saw for himself that half of them only asked about the parcel.
? What do you write down when you watch someone work? :: Time, action, tool, waiting and each surprise, such as private lists and copying.
`);
addQ('decompose',md`
? Why begin with a simple baseline? :: It is quick, often good enough, and shows if a complicated model is worth it.
? In the call centre case, what was the best call? :: The one that is not needed, because the customer has already received a message.
? How do you recognise that a slice is too large? :: No single real user could use it in two weeks.
? In the case of the late report, why was faster code the wrong answer? :: The report waited for the last branch until 5:30. Even faster code would have been late.
? What must be in your last sentence? :: One clear recommendation, with the first step and the number to watch.
`);
addQ('scope',md`
? What is the critical path? :: The longest chain of dependent tasks. Only if it becomes shorter does the end date move.
? In the school project, what was on the critical path? :: The consent form, and not the programming.
? How do you answer "Your competitor needs only three weeks"? :: Ask what is included there, especially the integration and the security review.
? What does a guard metric do? :: It prevents a success that harms something else, such as faster but with more errors.
`);
addQ('commun',md`
? What five things belong in bad news? :: What happened, the effect, what you are doing, what you need, and when you will report again.
? Why show an error in a demo? :: It proves honesty, and shows how the system handles it. A perfect demo makes experienced people suspicious.
? How do you ask for access so that you get it? :: Exactly what, what not, for how long, by when, and an open door for concerns.
? What do you say if you don't know the answer? :: "I don't know. I will find out, and write to you by tomorrow noon." And then do it.
`);
addQ('politics',md`
? What was really behind the "resistance" of the technicians? :: Eleven taps with gloves, lost reports without network, and unpaid work in the evening.
? Which person was missing on the map in the insurance example? :: Compliance. Forgotten, they can stop everything one day before the launch.
? How do you test whether a handover works? :: Be away for three days, and see what breaks.
? Why should a user and not you teach the next team? :: Colleagues trust someone who does the same work.
`);
addQ('sysdes',md`
? 15,000 questions a day: is that much? :: No, about 0.5 a second on average. The difficulty is correctness and rights, not scale.
? How do you stop an endless loop between two synced systems? :: Write only when a value is really different, and recognise your own changes.
? What is a confused deputy? :: A program with many rights that someone with few rights uses to get around their limits. So act with the rights of the person.
? Why does the audit table store the document version as well? :: So that you can find every answer that used a wrong document.
? Why not copy deletes automatically? :: One wrong bulk delete would destroy both systems within a minute.
`);
addQ('cap',md`
? Why did version 1 for the pharmacy fail? :: 40 seconds for each of 1,400 items is over 15 hours of typing. The arithmetic showed it.
? What was the turning point for the tailor? :: The question "What if you keep the notebook?" The best interface was the one that she already used.
? How do you know that your tool is really used? :: Someone complains when it is missing.
? What do you say if your customer is a relative? :: Say so openly, and show that the problem and the use are real.
`);
addQ('loop',md`
? In the bank transcript, what was the key insight? :: Two hours of work in nine days. So waiting is the problem, and not reading speed.
? How did the candidate handle the board's wish for automatic approval? :: He understood it, named the risk, and offered a number that could be tested first.
? What is the first sentence to an angry customer? :: One that names the effect on them, followed by a step that stops the harm now.
? What do you do with a coding task in the first two minutes? :: Repeat it, ask about sorting, missing and broken data, and say your plan.
? How much feedback does a friend give after a mock interview? :: One strength and one thing to change.
`);
addQ('apply',md`
? What must each number on your resume survive? :: The question, "How did you measure that?"
? You get no replies at all. What do you change first? :: The top third of the resume and the level of the roles.
? How do you ask for more money? :: Once, clearly, with a reason and a number, after thanking them.
? How can one project bring five results? :: Resume line, case study, short post, interview story and a talk.
`);
