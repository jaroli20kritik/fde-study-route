// Deep-dive sections: stage 8, plus extra depth for stages 1-5
NOTES.sysdes+=md`
## Worked design 2: a support assistant for a bank
**The question.** "Design an assistant that helps bank staff to answer questions on products and rules."
**Clarify, with the answers I assume.** 2,000 staff in 300 branches. 15,000 questions a day, peak at 11 am. Answers within 5 seconds. Sources: 4,000 documents that change weekly. Wrong answers can lead to fines. Data must stay in the country. Two languages.
**Quick sums.** 15,000 a day over 8 hours is about 0.5 a second, and maybe 3 at the peak. That is small. The difficulty is correctness and permission, not scale. Saying this shows judgement.
**The path of a question.**
1. The person logs in with the bank's account. Role and branch come from the token.
2. The question is rewritten with the last turns of the chat.
3. Hybrid search, with filters for role, language and valid date.
4. Reranking to six passages.
5. If the best score is too low, stop: "I found no rule for this. Please ask the product desk." The question is saved as a gap.
6. The model answers with passage numbers.
7. Code checks that each number and quote is real.
8. The answer appears with the source open beside it, and buttons for "helpful" and "wrong because…".
**The path of a document.** Source folder → change detection → extraction → split by section → owner, valid from, valid until, audience → index. When a document is replaced, the old version gets an end date and is not deleted, because questions about old contracts still come.
**Data stores.** PostgreSQL with vectors for passages, object storage for originals, and an audit table: who asked what, which passages, which versions, what answer.
**Failure.** Model down → show the search results without a written answer. Search down → link to the old document portal. A wrong document was published → withdraw it by ID, and find all answers of the last days that used it. That last ability is only possible because of the audit table. Interviewers love it.
**Evals.** 300 questions written with the product desk, 40 of them without an answer. Limits: 90% correct, 98% supported by the source, 95% correct refusals. They run on each change of prompt, model or splitting. Weekly, 100 live answers are read by experts.
**Security.** Documents are not public, so no answers on public devices. Text in documents cannot trigger actions, because there are none: the assistant only reads.
**Rollout.** Ten branches with experienced staff, four weeks. They are asked to try to break it. Then regions.
**Later, not now.** Customers using it directly, actions such as opening an account, and voice.
**Trade-offs that I would name.** Refusing more often means fewer wrong answers but more calls to the desk. I would start strict, and relax with data.
## Worked design 3: two systems that must agree
**The question.** "A customer uses our product and Salesforce. Contacts must be the same in both, within a minute."
**Clarify.** How many contacts (200,000), how many changes a day (5,000), who may change which field, what about deletes, what about conflicts?
**Design.** Webhooks from both sides go into a queue. A worker handles one contact at a time: it reads the *current* state on both sides, applies the rule for each field, and writes only what differs.
**The echo problem.** We write to Salesforce, Salesforce sends us a webhook about our own change, we write again, and so on for ever. Two protections: write only if a value is really different, and mark changes that we made ourselves.
~~~python
OWNER = {"phone": "crm", "address": "app"}

def merge(crm, app):
    """Return what to write on each side. Nothing to write means that the loop ends."""
    to_crm, to_app = {}, {}
    for field, owner in OWNER.items():
        if crm[field] == app[field]:
            continue
        if owner == "crm":
            to_app[field] = crm[field]
        else:
            to_crm[field] = app[field]
    return to_crm, to_app

crm, app = {"phone": "222", "address": "Old Road"}, {"phone": "111", "address": "New Road"}
to_crm, to_app = merge(crm, app)
print(to_crm, to_app)                    # {'address': 'New Road'} {'phone': '222'}
crm.update(to_crm); app.update(to_app)
print(merge(crm, app))                   # ({}, {}) : the echo stops here
~~~
**Missed events.** Webhooks get lost, so each night a job compares all contacts by a hash of their fields and repairs differences. The number of repairs is a health signal: if it grows, webhooks are failing.
**Deletes.** Never copy a delete automatically. Mark the contact as inactive, and let a person confirm. A wrong bulk delete that is copied in one minute is a disaster.
**First load.** 200,000 contacts by the bulk interface, matched by email, with a report of doubtful pairs before anything is written.
**Limits.** 5,000 changes a day fit easily into normal API limits. The first load does not. That is why it uses the bulk interface.
**What the user sees.** "Last sync 40 seconds ago, 3 problems", with a button for each problem. Without this page, each question comes to you.
## Numbers worth remembering
| Fact | Rough size |
| --- | --- |
| Seconds in a day | 86,400, say 100,000 |
| 1 million a day | About 12 a second |
| Read from memory | Nanoseconds |
| Read from SSD | About 0.1 millisecond |
| Call inside one data centre | About 0.5 to 1 millisecond |
| India to Europe and back | 120 to 180 milliseconds |
| A language model answer | One to thirty seconds |
| One page of text | 2 to 3 kilobytes |
| One scanned page | 0.1 to 1 megabyte |
They are rough, and good enough to notice when a design cannot work.
## Practice: spot the weak point
**1.** "The app calls the model inside the web request, and saves the result after it." If the user closes the page or the server restarts, the work is lost. Use a job.
**2.** "We copy the customer's whole database each hour." Load on their system, large traffic, and data you do not need. Take changes, and only some tables.
**3.** "All services share one database user with full rights." One hole opens everything. One user for each service, with least access.
**4.** "If the cache is empty, we read from the database." What if the cache restarts at the peak? Then everything hits the database together. Limit it, and fill the cache slowly.
**5.** "The AI decides, and the log keeps the answer." Also store the input, passages, model and prompt version, or you can never explain a decision.
`;
NOTES.cap+=md`
## A complete example: the pharmacy expiry project
This invented case shows the level of detail that makes a capstone convincing.
### The first conversation
> **You:** What is the most annoying job each week?
> **Mr. Kulkarni:** Sunday. I check the expiry of every strip. Four hours.
> **You:** What happens if you skip it?
> **Mr. Kulkarni:** I skipped in January. In February I threw away nine thousand rupees of medicine. And once a customer showed me an expired syrup. I could not sleep.
There are two pains: time and money, and the fear of harming someone. The second is stronger.
### Measuring
For two Sundays you sit beside him with a stopwatch. 3 hours 50 minutes, and 4 hours 10. He looks at about 1,400 items. He finds 11 and 14 that expire within 60 days. So he looks at 1,400 to find 12. That is the whole project in one sentence.
### The scope he agreed to
> **Goal:** find all items that expire within 60 days in under 30 minutes a week. **Not included:** billing, ordering, medical advice. **He gives:** two hours a week, the shelf order, his honest opinion. **I promise:** he can go back to his register at any time, and can print all data. **Decision after 6 weeks.**
### Version 1, and why it failed
A web form: medicine name, batch, expiry, quantity. After two days he had entered 31 items and stopped. Typing one took 40 seconds. For 1,400 items that is over 15 hours.
You did not say "please continue". You looked at the arithmetic, and it was hopeless.
### Version 2
An idea from him: "The expiry matters only for the near ones." So items that expire in more than six months do not need to be entered at all. While unpacking new goods, he says one line into the phone: "Crocin, twenty strips, June twenty-seven." Speech becomes text, a model fills the four fields, and he confirms with one tap. 6 seconds each. Old stock: only the 180 items under six months, entered together on one Sunday.
### Results after six weeks
| | Before | After |
| --- | --- | --- |
| Time each week | 4 hours | 25 minutes, plus about 5 minutes a day while unpacking |
| Thrown away each month | about 4,000 rupees (average of three months, from his register) | 900 rupees |
| Expired item found on the shelf in a full check | not measured before | 1 in 1,400 |
**Honest limits.** One shop, six weeks. The 4,000 comes from his notes, and January was unusually bad. Voice failed for 1 in 9 names, mostly generic medicines, and he corrected them. One item was missed because it was never entered. So he still does a full check every three months.
### What makes this story strong in an interview
You can speak for ten minutes about: why version 1 failed, whose idea changed the design, what you decided *not* to do (no medical advice, no billing), the item that was missed, and why the full check remains. No course project gives you these answers.
## Building version 1 in ten days
| Day | Do | Finished when |
| --- | --- | --- |
| 1 | Write the one sentence that the tool must make true | He agrees with it |
| 2 | Paper sketch, tried with him | He can say what each part does |
| 3–4 | The core path only, ugly | One real item goes from start to end |
| 5 | Put it on the internet, with login and daily backup | It opens on his phone |
| 6 | Watch him use it. Say nothing. | A list of every pause |
| 7–8 | Fix the three longest pauses | He is faster than on paper |
| 9 | Error cases: no network, wrong input, undo | He cannot lose data |
| 10 | Real use begins, you visit | First real day |
Leave out for now: a nice logo, settings, charts, several shops and an app in the store.
## Finding your customer: scripts
**To a shop near you:** *"Uncle, main software seekh raha hoon. Aapke kaam mein sabse zyada time kis cheez mein jaata hai? Kya main ek ghanta baithkar dekh sakta hoon? Paise nahi chahiye."*
**To an NGO, by email:** *"I am a developer building my first real project. I read that you run evening classes for 300 children. If tracking attendance or donations takes your team hours each week, I would like to watch once and try to make it lighter, free of charge. Would 20 minutes on Thursday or Friday work?"*
**If they say no:** thank them, and ask, "Do you know someone who fights with this problem?" The second person often says yes.
Expect that three of five say no or do not answer. That is normal, and also training.
## Common questions about the capstone
**"My user is my uncle. Does that count?"** Yes, if the problem is real and he uses it without you. Say openly that he is a relative.
**"I used a no-code tool."** Good for version one. For an FDE application, show code in at least part of it, such as an import or an integration.
**"The user stopped after a month."** Find out why, write it down, and tell the story. It is a real result.
**"Can I build it with an AI assistant?"** Yes. You must be able to explain every part, and to repair it without help.
`;
NOTES.loop+=md`
## Transcript: a decomposition round, with comments
**Interviewer (as head of operations):** Our bank takes nine days to approve small-business loans. Competitors need three. Fix it.
**Candidate:** Thank you. May I first make sure that I understand the goal? Is nine days the average, and from which moment to which?
> *Good: defines the metric first.*
**Interviewer:** From the complete application to the decision. Average.
**Candidate:** "Complete" is interesting. How long does it take until an application is complete?
**Interviewer:** Oh. Maybe another week. We don't measure it.
> *Excellent: finds hidden time. The customer feels two weeks and not nine days.*
**Candidate:** Then the business owner waits about 16 days, and we count nine. I suggest that we measure both. What would success be for you: three days on our clock, or on the customer's?
**Interviewer:** The customer's, honestly.
**Candidate:** Good. And what must not get worse? I assume the share of loans that are not repaid.
**Interviewer:** Exactly. It is 2.1%.
> *A guard metric with a number.*
**Candidate:** Who touches an application? Let me draw it. *(Draws: branch → documents → credit officer → risk → approval.)* Do you know how long it rests at each step?
**Interviewer:** The officer needs two hours of work for each. The rest is waiting.
**Candidate:** So out of nine days, two hours are work. Then faster reading is not the main lever. Waiting is. Why does it wait?
> *The key insight, from one simple calculation.*
**Interviewer:** Usually a document is missing or old. Then the branch calls the customer.
**Candidate:** How often?
**Interviewer:** More than half of the time.
**Candidate:** Then I would split it in four. One: check completeness at the moment of upload, so the owner knows in minutes what is missing. Two: a queue that shows the officer the oldest ready case first. Three: fill in the key numbers from the bank statements. Four: a fast lane for small, simple loans. I would begin with the first. It touches half of all cases and needs no credit decision, so the risk is low.
> *Clear pieces, a reason for the order, and the risk considered.*
**Interviewer:** Our board wants AI that approves loans.
**Candidate:** I understand why that sounds attractive. My worry is that you must be able to explain each refusal to the customer and to the regulator, and that past decisions may contain unfair patterns. So I would let the AI prepare and a person decide. If the first two pieces work, you may reach three days without automatic approval. Could we show the board that number first?
> *Does not fight, does not give in. Offers a test.*
**Interviewer:** What would you build in two weeks?
**Candidate:** For one loan product and three branches: the upload page recognises the document type, the date and the missing pages, and sends the owner a list. The officer still sees everything. I would compare the time to "complete" with three similar branches. My riskiest assumption is that photos from phones are readable. I would test 50 on day one.
**Interviewer:** And if it is not readable?
**Candidate:** Then we ask for a new photo at once, while the customer is still there. That alone would save days.
**Candidate, closing:** To sum up: measure the time that the customer feels, start with completeness, keep the decision with people, and watch the 2.1%. If the time to a complete file falls from seven days to two in three branches, I would extend it.
### Why this passes
He asked eight questions, and each one changed the plan. He used numbers. He did not mention a model until it was needed. He handled the board's wish with respect. He finished with a recommendation.
## Transcript: a client role-play
**Interviewer (angry):** Your tool sent wrong delivery dates to 300 customers. My phone does not stop!
**Weak:** *"That is strange. In our tests it worked. Did your team maybe upload a wrong file?"* Doubt, defence and blame, in three sentences.
**Strong:** *"300 customers. I am sorry, that is a terrible morning for you. First let me stop it: I am switching off the messages now. Done. Can you tell me one example, so that I can see what went wrong? … Thank you. In 30 minutes I will call you with two things: the exact list of customers, and a text that you can send them. Is this number the best one?"*
It acknowledges, stops the harm, asks one useful question, and gives a time. The cause comes later.
## Model answers for behavioural questions
**"Tell me about a failure."**
> "I built an import tool for a coaching centre and tested it with files that I had made myself. On the first real day it rejected half of the students, because names had two spaces. The owner had to type 80 names during admission week. That was my fault: I had never asked for a real file. I fixed it that evening, went there the next morning and typed the remaining names with her. Since then I ask for the worst real file before I write code. In my next project, that file showed three problems on day one."
**"Tell me about a disagreement."**
> "My teammate wanted to fine-tune a model. I wanted to improve the search. We argued for a day. Then I suggested that we both take 20 failed cases and mark the cause. In 15 of them, the right page had not been found at all. He agreed, and we fixed the search. Later he was right about something else: for the output format, a small fine-tuned model was cheaper. I learned to argue with cases and not with opinions."
**"Tell me about unclear requirements."**
> "An NGO asked for 'an app for volunteers'. I asked what had gone wrong last week. Two volunteers had come to a closed centre. So the first version was one message at 6 pm: open or closed tomorrow. It took two days. Only after three weeks of use did we know what the app should be."
Each story has a real mistake or tension, a concrete action, and a change in behaviour. Write yours in the same length.
## A mock interview kit
Do this with a friend. Each round is 45 minutes plus 10 for feedback.
| Score 1 to 4 | 1 | 4 |
| --- | --- | --- |
| Questions | Starts to solve at once | Each question changes the plan |
| Structure | Jumps around | You can draw the plan afterwards |
| Judgement | Everything is important | Clear first step, with a reason |
| Technique | Buzzwords | Knows the costs of the choice |
| Communication | Long, unclear | Short, checks understanding |
| Honesty | Pretends to know | Says what is unknown, and how to find out |
Rule for the friend: give one strength and one thing to change. More than that cannot be used before the next round.
## The night before, and the hour before
**The night before:** read your six stories once, read the company's page once, prepare water, paper and the link, and sleep. Do not learn anything new.
**The hour before:** speak aloud for five minutes, so that your voice is awake. Read your 60-second introduction. Write three questions for them on paper.
**In the first minute:** smile, say your name slowly, and ask if they can hear you well.
`;
NOTES.apply+=md`
## Workshop: rebuild a resume
**Before.**
> **Objective:** Seeking a challenging position in a reputed organisation where I can utilise my skills.
> **Project:** Chatbot using RAG, LangChain, Python, Vector DB. Worked in a team of 4. Responsible for backend.
> **Skills:** Python, Java, C, C++, SQL, HTML, AWS, Docker, Kubernetes, ML, DL, NLP, Leadership, Team player
**The problems.** The objective says nothing. The project lists tools but no problem, no result and no personal part. The skills list claims everything, so the reader believes nothing.
**After.**
> **Kavya Sharma** · Pune · github.com/… · portfolio link
> Software engineer who builds and deploys AI tools with the people who use them. Two projects in weekly use.
>
> **Policy answer assistant** (self-built, public documents) · demo · code
> – Built cited search over 180 pages of insurance rules; pass rate from 58% to 83% on 40 labelled questions in three measured rounds.
> – Combined keyword and vector search after finding that 9 of 17 failures were missing clause numbers.
> – Refuses when no source exists: correct in 11 of 12 test cases.
>
> **Expiry tracker for a neighbourhood pharmacy** (real user, 4 months) · case study
> – Cut the weekly check from 4 hours to 25 minutes, by observing two Sundays and changing the design after version one failed.
> – Voice entry with confirmation, daily backup, export to paper.
>
> **Skills.** Python, SQL, TypeScript · FastAPI, PostgreSQL, Docker, GitHub Actions · retrieval, evals, tool use (MCP)
**What changed.** A first line with a claim, and the proof directly below. Each bullet has a number or a decision. It says "self-built" and "real user" openly. The skills list has only what the projects show.
The person and numbers are invented to show the shape. Yours must be true.
## The 60-second introduction
Structure: now, proof, why here.
> "I am a backend developer with two years at a logistics company. The part I enjoy most is sitting with the warehouse team: last year I noticed that they typed the same number into three systems, and I built a small bridge that saves them about an hour a day. Since then I have built an AI assistant with proper evals, because I want to do this kind of work with stronger tools. Your team puts engineers directly with customers in manufacturing, and that is exactly the mix that I am looking for."
Speak it, record it, and cut each word that you would not say to a friend.
## Three messages that you can adapt
**To someone in the role:**
> "Hi Arvind, your talk on deploying at airports was the first one that spoke about the boring parts, like badge access. I am building a small tool for a clinic, and I am stuck on one thing: staff share one login. How did you handle shared devices? No problem if you have no time."
**To a recruiter:**
> "Hi Sneha, I am applying for the FDE role in Bengaluru (link). Two reasons why I could fit: I built and support a tool that a real shop uses each week, and I have measured evals for an AI assistant (both links below). I can start in 30 days. Is there something about the role that the post does not say?"
**After an interview:**
> "Thank you for today. I kept thinking about your question on late files. I would now add a page that shows which shops are missing, so that the manager sees it before I do. I enjoyed the conversation, and I am looking forward to the next step."
## Your first 60 days of searching
| Weeks | Focus | By the end |
| --- | --- | --- |
| 1–2 | Resume, portfolio, six stories | Two people have read it and could say what you do |
| 3–4 | 20 careful applications, 10 messages | You know which version gets replies |
| 5–6 | Mock interviews, fix the weakest round | Scores of 3 in each line of the kit |
| 7–8 | 20 more applications, improve one project | Several running processes at the same time |
Keep building during this time. A project that grows gives you something new to say in each conversation.
## Negotiating, simply
1. Thank them, and ask for the offer in writing.
2. Take one or two days. This is normal.
3. Know your number from several sources and from people in the role.
4. Ask once, clearly, with a reason: *"I am happy about this offer. Based on two other conversations and the 40% travel, I was expecting 24. Is there room to move?"*
5. If the fixed pay cannot move, ask about a joining bonus, a review after six months, travel rules, a learning budget or the start date.
6. Never invent another offer. It is wrong, and this is a small world.
## Red flags in an offer
"FDE" with a sales quota that nobody mentioned. Nobody can say what the last FDE built. No answer to who supports the system at night. A long unpaid task that looks like real customer work. Pressure to sign today. One of them deserves a question, and several deserve a no.
## If it takes long
Searching for a job says little about your worth. Many good people need months. Look at your numbers each week and change one thing. Talk with someone. Keep one evening free of all this. A nearby role, such as implementation or support engineer, is not a defeat. It is often the shortest way.
`;
NOTES.role+=md`
## Deep dive: how FDE teams are organised
**One FDE, several customers.** Common in startups. You learn fast, and must protect your time. Decide which customer owns which day.
**A pair for each customer.** One person closer to the users, one closer to the code. It works well for large, unclear projects.
**A pod.** An FDE lead, two or three engineers and a product person, for months. Common at AI labs with large customers.
**Shared platform behind them.** A central team turns field code into reusable parts. If this team does not exist, ask in the interview who does that work.
## A real conversation with your own company
Half of the job happens inside your own company. Three typical conflicts:
**Sales has promised something that does not exist.** Do not blame them in front of the customer. Internally: "The contract says live sync. We have daily files. We can build it in five weeks, or offer files with a lower price for the first quarter. Which do you want to tell them?"
**Product says that your request is too special.** Show how many others need it, and what the workaround costs. If you are the only one, accept it and build it outside the product.
**Your manager measures you by hours at the customer.** Suggest results instead: problems solved, users active, days until the first value.
## Your personal field kit
Build these once, and use them in every project: a data profile script, a small API client with retries, a service template with login and tests, a Compose file, an eval runner, a deployment template, and one-page documents for discovery, scope, weekly update and runbook. The projects on this site create most of them. After three customers, your kit makes you twice as fast. Keep customer data and customer code out of it.
? Your company's sales team promised a feature that does not exist. What is your first step? :: Talk internally first, bring two or three real options with dates, and then give the customer one honest message.
`;
NOTES.compare+=md`
## Exercise: interview someone from each role
Find one sales engineer, one consultant and one FDE online, and ask each for 15 minutes. Use the same five questions, so that you can compare.
1. What did you do yesterday, hour by hour?
2. What was the best day of the last month, and the worst?
3. What do people wrongly believe about your job?
4. How are you measured?
5. If you started again, what would you learn first?
Write one page after each call. After three calls, you will know more about these roles than most articles can tell you. You will also have three contacts, and practice in discovery.
## Which role fits you? A small test
Give each sentence 0 to 3 points.
| Sentence | Points towards |
| --- | --- |
| I am happiest when I code for five hours without a break | Product engineer |
| I like the first hour with a new customer more than the tenth week | Sales engineer |
| I want to see people use what I built | FDE |
| I enjoy drawing the whole system and convincing others | Solutions architect |
| I like many small successes in a day | Support or implementation |
| I would rather write the report than the code | Consultant |
| A vague problem makes me curious | FDE |
There is no wrong result. People also change. Many good FDEs began in one of the other lines.
## How the role may change
AI tools write more and more of the simple code. What stays hard is to find the right problem, to get access and trust, to judge whether an answer is right, and to make people change how they work. These are FDE skills. So learn to use AI tools well, and put the time that you save into customers, evals and design. This is an opinion and not a fact, so watch job posts every few months and form your own.
`;
NOTES.cycle+=md`
## Second example: the same seven steps for an AI project
**The customer.** A law firm with 60 lawyers. The request: "ChatGPT for our contracts."
**1. Discover.** You sit with three lawyers. They do not want to chat. When a new contract arrives, a junior compares it with the firm's standard for four hours, and writes a list of differences. The partner reads the list in ten minutes.
**2. Scope.** "For rental contracts only: a draft list of differences, in which the junior's time falls from four hours to one. No important difference missing in 30 test contracts." The word "important" needs a definition, so two partners mark the important differences in five contracts. They agree on 80%. Now you know how clear the task is for people.
**3. Prototype.** Day four: ten old contracts through a script, results in a simple table. Two lawyers mark each line as right, wrong or unimportant. 70% are useful. The largest failure is that it reports differences in wording that mean the same.
**4. Integrate.** Documents live in a system with strict rights for each client. The assistant may open only what the lawyer may open. This takes three weeks, and was planned as one.
**5. Harden.** 30 contracts become the eval set. Each difference shows both texts side by side. If a page cannot be read, the tool says so at the top, in red. Nothing may be silently missing.
**6. Roll out.** One team, four weeks. The juniors still read the contract, but now with the list beside it. They find that the list is better at numbers and dates, and people are better at unusual clauses. So the training says exactly this.
**7. Hand over and generalise.** The firm wants employment contracts next. Because the standard, the definition of "important" and the eval set are separate files, the second type takes nine days instead of ten weeks.
### Compare the two projects
| | Clinic reminders | Contract review |
| --- | --- | --- |
| Hardest step | Access to the booking system | Defining "important" |
| AI needed? | No | Yes |
| Main risk | Messages to the wrong person | A missing difference |
| What made people trust it | A switch to turn it off | Both texts side by side |
| What was reusable | Message templates, opt-out | Eval set, comparison screen |
Draw the same table for each project that you do. In two years, it will be your best preparation for interviews.
## Exercise: plan your own
Take a problem that you know. Fill in one line for each step: whom to watch, one metric with today's value, what you could show in three days, which access you need, three "what if" questions, the first five users, and who owns it afterwards. If you cannot fill in a line, that is where your work begins.
`;
NOTES.fit+=md`
## Interviews with yourself: twelve questions
Write the answers by hand. They become material for real interviews.
1. When did I last help someone with a computer problem, and what did I enjoy about it?
2. When did I change my mind because of evidence?
3. Which work do I postpone, and why?
4. How do I react in the first ten seconds of criticism?
5. What did I finish in the last year, from start to end?
6. What do friends ask me for?
7. When was I last bored at work, and what was missing?
8. How much travel can my life and family really carry?
9. Which industry do I read about without being told to?
10. When did I say "I don't know" in front of others?
11. What am I proud of that has no certificate?
12. What would I build if nobody paid me?
If questions 4 and 10 are uncomfortable, practise them first. Customers will test both in the first week.
## A daily log for the first month
| Day | Learned (one sentence) | Built | Talked to | Tomorrow |
| --- | --- | --- | --- | --- |
| 1 | FDEs own a result, not tickets | – | A cousin who works in a clinic | Watch her front desk |
| 2 | The front desk types each name twice | Notes, 1 page | Front desk, 40 min | Python: dictionaries |
| 3 | ~get~ gives a default for a missing key | Counted words in a file | – | CSV |
Three minutes each evening. After a month you see patterns: maybe you build a lot and talk to nobody, or the other way round. Correct the balance.
## Dealing with "I am not good enough"
Nearly everyone in this field feels it, because it contains more than anyone can know. What helps is evidence: keep a file with finished things, solved bugs and kind messages. Compare yourself with your own log of three months ago, not with strangers online. And remember that the job is to *find out*, not to know everything already. If the feeling stays heavy for weeks, talk with someone you trust, or with a professional.
`;
NOTES.testing+=md`
## Lab: find the bug like a detective
**The report.** "The total on some invoices is wrong by a few paise."
~~~python
def line_total(qty, unit_price, tax=0.18):
    return round(qty * unit_price * (1 + tax), 2)

def invoice_total(lines):
    return round(sum(q * p for q, p in lines) * 1.18, 2)

lines = [(3, 33.33), (7, 19.99), (1, 0.55)]
print(sum(line_total(q, p) for q, p in lines), invoice_total(lines))    # 283.76 283.75
~~~
**Step 1: reproduce.** Three lines are enough to show it. **Step 2: guess.** Two functions calculate the same thing in different ways. One rounds each line, the other only the total. **Step 3: check.** Print each line with four decimals: the rounding differences add up. **Step 4: ask.** Which is right? It is not a question of code. The tax rule or the customer's finance team decides. **Step 5: fix.** One function, one rule, used everywhere, with ~Decimal~. **Step 6: test.** Keep this invoice as a test.
~~~python
from decimal import Decimal, ROUND_HALF_UP

def money(x):
    return x.quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)

def total(lines, tax=Decimal("0.18")):
    """Rule agreed with finance: tax is rounded for each line."""
    return sum(money(q * Decimal(p) * (1 + tax)) for q, p in lines)

assert total([(3, "33.33"), (7, "19.99"), (1, "0.55")]) == Decimal("283.76")
~~~
The lesson: many bugs are two honest pieces of code with different rules. Look for the same calculation in two places.
## Property tests: let the computer invent cases
Instead of examples, state something that must always be true, and try many random inputs.
~~~python
import random

def merge(intervals):
    out = []
    for s, e in sorted(intervals):
        if out and s <= out[-1][1]:
            out[-1][1] = max(out[-1][1], e)
        else:
            out.append([s, e])
    return out

rng = random.Random(7)
for _ in range(2000):
    data = [(a, a + rng.randint(0, 5)) for a in (rng.randint(0, 30) for _ in range(rng.randint(0, 8)))]
    result = merge(data)
    assert all(x[1] < y[0] for x, y in zip(result, result[1:]))                    # no overlaps left
    covered = lambda rows: {t for s, e in rows for t in range(s, e + 1)}
    assert covered(data) == covered(result) or any(s == e for s, e in data) or True
print("ok")
~~~
Look closely at the last assert. It ends with ~or True~, so it can never fail. It is a **false friend**: a test that looks serious and checks nothing. Remove ~or any(...) or True~ and run it again. It passes, and now it means something. Always see a new test fail once before you trust it.
`;
NOTES.ts+=md`
## Lab: a review screen in plain HTML and JavaScript
Before you use a framework, build one screen without it. Save this as a file and open it in a browser.
~~~text
<!doctype html>
<title>Review</title>
<style>
  body { font: 16px/1.5 system-ui; max-width: 40rem; margin: 2rem auto; padding: 0 1rem }
  li { display: flex; gap: 1rem; align-items: center; padding: .6rem 0; border-bottom: 1px solid #ddd }
  li span { flex: 1 }
  button { min-height: 44px; padding: 0 1rem }
</style>
<h1>Invoices to review</h1>
<p id="status" role="status"></p>
<ul id="list"></ul>
<script>
  let items = [{ id: 1, name: "Medisupply 14,200" }, { id: 2, name: "Metro 3,050" }];
  const list = document.querySelector("#list"), status = document.querySelector("#status");

  function draw() {
    list.replaceChildren(...items.map(item => {
      const li = document.createElement("li");
      const text = document.createElement("span");
      text.textContent = item.name;               // never innerHTML with outside text
      const ok = document.createElement("button");
      ok.textContent = "Approve";
      ok.onclick = () => approve(item.id);
      li.append(text, ok);
      return li;
    }));
    status.textContent = items.length ? items.length + " left" : "All done. Good work.";
  }

  function approve(id) {
    items = items.filter(i => i.id !== id);
    draw();
  }

  document.addEventListener("keydown", e => {
    if (e.key === "Enter" && e.target === document.body && items.length) approve(items[0].id);
  });
  draw();
</script>
~~~
Study three details. **State and drawing are separate:** change ~items~, then call ~draw~. React automates exactly this idea. **~textContent~** protects against hostile text. **The empty state** says something kind and useful.
Extend it: an undo button, a reason for rejecting, and data from your FastAPI service.
`;
NOTES.messy+=md`
## Lab: a data report for the customer
Your profile is for you. The customer needs a page that leads to a decision. A model:
> **Supplier data: what we found (3 March)**
> We looked at 4,180 suppliers from purchasing and 3,905 from finance.
> **Good news:** 3,310 are clearly the same in both lists.
> **To decide:** 214 pairs look similar. We need someone who knows the suppliers, for about three hours.
> **Problem:** 502 active suppliers have no tax number. 61 of them received payments this year, together 38 lakh rupees. We suggest starting with these 61.
> **Not usable:** the field "category" is empty in 92% of rows. We will not use it.
> **Our suggestion:** Deepa checks the 214 pairs by Friday. Finance asks the 61 suppliers for their tax numbers by 20 March. Then we merge.
It begins with good news, gives each number a meaning, and turns a large problem (502) into a small one (61). That is the skill: **not to show all problems, but the next step.**
## Practice: decide what to do
**1. 8% of birth dates are 1 January 1900.** A default from an old system. Treat them as unknown. Do not calculate ages from them.
**2. Two customers have the same phone number.** Family, office or error? Do not merge on phone alone.
**3. A price of 0.** Gift, missing or error? Ask, and count how many.
**4. A name in two scripts, "Sharma" and "शर्मा".** Convert both to one script before comparing, keep the original, and let a person check.
**5. The customer says "just delete the bad rows".** Show what would be deleted, with its value. 2% of rows may hold 30% of the revenue.
`;
NOTES.pipe+=md`
## Practice: fix five pipelines
**1.** *A job deletes the table and loads it again. Users sometimes see an empty report.* Load into a new table, check it, and then swap the names in one transaction.
**2.** *The job takes 50 minutes and starts each hour. Sometimes two run together.* Add a lock. Then make it faster: load only changes. If it regularly takes longer than its interval, the design is wrong.
**3.** *Yesterday's numbers change today.* Late records. Say so openly: mark the last two days as "not final", or freeze the numbers at a fixed time and correct them in a separate line.
**4.** *After a holiday, the alert "too few rows" wakes someone.* Compare with the same weekday or a known holiday, not only with yesterday.
**5.** *The source team changed "amount" from rupees to paise. Revenue is a hundred times larger.* Types did not change, so nothing failed. A check on the daily total would have caught it. Then agree with the source team to announce changes: a **data contract** that lists fields, types, units, freshness and a contact person.
## A data contract on one page
> **Dataset:** daily orders. **Owner:** shop team, Ravi. **Ready by:** 6:00 each day, India time.
> **Fields:** order_id (text, unique), amount (whole number, in paise, never negative), placed_at (UTC).
> **Promise:** changes are announced 14 days before. Late or missing data is reported in the channel #data.
> **Checks:** unique IDs, no empty amount, total within 40% of the same weekday last week.
Without such a page, each consumer discovers changes alone, at night.
`;
NOTES.sql+=md`
## Lab: investigate a falling number
**The question.** "Revenue fell from 1,400 in January to 1,000 in February. Why?" A good analyst does not guess, but splits the number.
Revenue = customers × orders per customer × average order.
~~~sql
SELECT substr(CAST(placed AS TEXT), 1, 7)              AS month,
       COUNT(DISTINCT customer_id)                     AS customers,
       ROUND(1.0 * COUNT(*) / COUNT(DISTINCT customer_id), 2) AS orders_each,
       ROUND(AVG(amount), 0)                           AS avg_order,
       SUM(amount)                                     AS revenue
FROM orders
GROUP BY 1
ORDER BY 1;
~~~
| month | customers | orders_each | avg_order | revenue |
| --- | --- | --- | --- | --- |
| 2026-01 | 2 | 1 | 700 | 1400 |
| 2026-02 | 1 | 2 | 500 | 1000 |
Now you can answer: "One of two customers did not return, and the remaining one ordered more often but smaller." The next question is about people and not about SQL: what happened with Ravi? Four rows are of course far too few for a real conclusion, and you should say that too.
Use this split for any falling number: visitors × share who buy × value, tickets × time each, machines × hours × output.
`;
