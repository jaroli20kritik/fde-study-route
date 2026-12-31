// Deep-dive sections added to the lesson notes, stages 1-3. Appended before the self-test questions are shown.
NOTES.role+=md`
## Deep dive: where the role came from
In the 2000s, Palantir sold software to government agencies. Those customers could not describe their needs in a normal requirements document, and could not send their data outside. So the company sent engineers to sit with analysts, watch their work and build on site. Two kinds of people worked together: one closer to the users and the problem, one closer to the code.
The idea spread for a simple reason. When a product is new and powerful but hard to apply, someone must connect it to real work. In the 2010s that was true for data platforms. Since 2023 it has been true for AI. A company can buy access to a model in five minutes, and still have no idea how to use it safely in claims processing.
The role has critics as well. If every customer needs custom work, the company becomes a consultancy with low profit. Good FDE teams answer this by turning repeated work into product.
## Deep dive: business words you will hear
| Word | Plain meaning | Why you care |
| --- | --- | --- |
| Pilot or proof of concept | A short trial before a full contract | Your work decides if it converts |
| Statement of work (SOW) | The document of what will be delivered | Your scope lives here |
| ARR | Yearly income from subscriptions | How your company measures growth |
| Expansion | The customer buys more | Often comes from your successful rollout |
| Churn | The customer leaves | Often comes from low adoption |
| Gross margin | Income minus the cost to serve | Too much custom work lowers it |
| Procurement | The department that buys | Slow, with fixed steps |
| Champion | A person inside who wants you to succeed | Your most important relationship |
| Renewal | The yearly decision to continue | The real exam of your work |
You do not need a business degree. You need to know which of these your current project affects.
## Case study: twelve weeks at a hospital
This story is invented, but each event is typical.
**Week 1.** A hospital wants "AI to predict bed availability". The FDE, Nikhil, spends three days in the wards. Patients who are medically ready at 10 am leave at about 4 pm. Six hours of waiting, each day, for perhaps forty beds.
**Week 2.** He follows ten patients with a notebook. The steps are: doctor's decision, discharge summary, pharmacy, billing, insurance approval, transport. The biggest waits are the summary (2 hours) and insurance approval (2.5 hours). Nobody had measured this. Each department believed that another one was slow.
**Week 3.** He shows one chart to the operations head. The conversation changes from "predict beds" to "start the paperwork earlier". They agree on one metric: median time from decision to departure, from 6 hours to 4, in two wards.
**Week 4.** First version: a shared list of tomorrow's likely discharges, made by the ward nurse at 5 pm in a simple web page. No AI at all. Billing and pharmacy begin on the evening before. The time drops to 5 hours.
**Week 5.** The security team stops the project for six days. The page was on a server that they had not approved. Nikhil had asked about data, but not about hosting. He apologises, moves it and adds the question to his checklist.
**Weeks 6–8.** Now AI helps: it drafts the discharge summary from the patient's notes, and the doctor edits and signs. He tests it on 80 old cases with two doctors. In 6 drafts, a changed medicine dose is missing. That is dangerous, so doses are now copied from the pharmacy system by code, and the model may not write them.
**Week 9.** Doctors in one ward do not use it. He watches. The page needs a second login, and they are standing with one free hand. He adds single sign-on and a phone layout. Use rises from 3 to 11 doctors.
**Week 10.** The median is 3 hours 50 minutes in the first ward and 4 hours 30 in the second. The second ward has more insured patients. He reports both numbers.
**Weeks 11–12.** Handover to the hospital's IT team, with a runbook and training. Nikhil writes to his product team: "Three of our hospitals need values copied from a trusted system, never written by the model. We should make this a standard feature."
### What to learn from it
- The request (prediction) was not the need (earlier paperwork).
- The first useful version had no AI.
- His mistake was small, but it cost six days. He admitted it.
- Evals found a danger that a demo would have hidden.
- Adoption was blocked by a login and not by the model.
- He reported the weaker result too.
## Practice: spot the FDE behaviour
For each situation, write your answer before you read on.
**1. The customer sends a 14-page requirements document on day one.** Do not begin building page 1. Read it, mark the three points with the highest value, and ask to watch the work behind them. Then propose a first slice.
**2. Your code is ready, but the customer's IT has not given access for two weeks.** Do not only wait. Ask who can approve it and what worries them. Offer a smaller access, such as a read-only export. Tell the sponsor clearly: "Each day of delay moves the launch by a day."
**3. A user asks you to fix their printer.** Help if it takes two minutes, since kindness builds trust. If it becomes regular, connect them with their support desk.
**4. The product team says "we will not build that feature".** Ask why. Give evidence from customers. If the answer stays no, build a small outside solution, and tell the customer honestly that it is custom and who will maintain it.
**5. Your manager wants you to say that the pilot was a success, but the metric was missed.** Report the true number, what was learned and what could be done next. Your reputation is worth more than one contract.
## Your first 30 days in an FDE job
| Days | Goal | Signs that you are doing well |
| --- | --- | --- |
| 1–5 | Install the product, use it as a customer would, read three old project reports | You can demo it without notes |
| 6–15 | Join another FDE on calls, fix two small bugs, write down every word that you do not know | You ask good questions |
| 16–25 | Own a small integration from start to end | It is in production with a test |
| 26–30 | Present what you learned, and one improvement to the onboarding | Someone uses your improvement |
`;
NOTES.compare+=md`
## Deep dive: the same week, five roles
A retailer has bought a stock forecasting product. See who does what in one week.
| Role | Their week |
| --- | --- |
| Sales engineer | Demos to two other retailers. Answers a security form for a third. Hands the new customer over with notes. |
| Solutions architect | Reviews how forecasts will reach the ordering system. Recommends daily files and not live calls. |
| FDE | Writes the connector to the sales database. Finds that returns are counted as sales, fixes it with the finance team, and shows the first forecast for ten shops. |
| Product engineer | Makes forecasting faster for all customers. Adds a setting for holidays after the FDE's report. |
| Customer success manager | Plans training with the shop managers. Checks who used the tool. |
Notice the handovers. Most failures happen there: sales promised live updates, the architect planned daily files, and nobody told the customer. A good FDE reads the sales notes and confirms each promise in the first week.
## Practice: decode four job posts
These lines are written for practice. Decide what each job really is.
**Post A.** *"Partner with account executives on enterprise deals. Deliver compelling demos. Respond to RFPs. Carry a team quota. Python is a plus."*
This is sales engineering. "Quota", "deals" and "Python is a plus" are the signs.
**Post B.** *"Embed with strategic customers. Design, build and deploy LLM applications in production. Write evals. Travel up to 40%. Feed patterns back into our platform."*
This is a true FDE. Every verb is about building and owning, and it names feedback to the product.
**Post C.** *"Configure our platform for new clients. Import data using our templates. Train users. Manage 15 accounts at a time. SQL required."*
This is implementation. It is a good entry job for customers and data. Fifteen accounts at once means that you cannot go deep.
**Post D.** *"Forward Deployed Engineer. Resolve customer tickets within SLA. Rotating night shifts. Escalate bugs to engineering."*
This is technical support with a new title. It can still be useful if it lets you fix bugs yourself. Ask directly.
## Deep dive: how pay is built
- **Fixed pay:** the part you can plan with.
- **Bonus:** linked to company, project or sales results. Ask what was really paid last year.
- **Variable or commission:** common in sales engineering. Ask for the target and what share of the team reaches it.
- **Shares or options:** may be worth a lot or nothing. Ask about vesting (when they become yours), the price to buy them, and what happens if you leave.
- **Travel:** who books, who pays first, and is weekend travel compensated?
Two offers with the same total can be very different. Compare the fixed part first.
## Moving between roles
**From backend developer to FDE.** You have the code. Missing: discovery, speaking and comfort with unclear work. Volunteer for customer calls, take the integration tasks that others avoid, and write the update that goes to the client.
**From support engineer to FDE.** You know customers and failures. Missing: building larger systems. Automate your own support work, and publish two deployed projects.
**From data analyst to FDE.** You know SQL and business questions. Missing: APIs, deployment and testing. Turn one of your reports into a running service.
**From consultant to FDE.** You have structure and presence. Missing: production code. This is the hardest gap, so give it six months and show code publicly.
**From fresher.** You have time and energy. Missing: evidence. The capstone and one internship with customer contact will do more than five certificates.
## Common interview question: "Why not a normal software role?"
A weak answer: *"I like talking to people and also coding."* Everyone says this.
A stronger shape has a moment, a preference and an honest cost:
> "In my college project I built an attendance app that nobody used. Then I sat with the office clerk for a day and learned that she needed a list of absent students by 9:30, and nothing else. I rebuilt it in two evenings, and she still uses it. I want that loop, from seeing the work to seeing it change. I know the cost is travel, switching context and less time on one codebase, and I would choose it anyway."
Write your own version now, with your own true moment. If you do not have one, that is your first task: go and create one.
`;
NOTES.cycle+=md`
## Deep dive: every document of one project
Good projects leave a small trail of clear pages. Here is a complete set for the clinic reminder project. Use them as models.
### Document 1: discovery note
> **Clinics:** Shanti Nagar and Station Road. **Met:** Dr. Rao (owner), Pooja (front desk), Imran (front desk), three patients.
> **Today:** Pooja calls each patient for the next day, from a printed list, between 4 and 6 pm. She reaches about half. She marks ticks on paper.
> **Numbers:** 60 bookings a day per clinic. 18% did not come in March (counted from the register for 20 days). Each empty slot is about 500 rupees.
> **Surprises:** a third of the numbers belong to a son or daughter. Older patients prefer a call. The booking software can export a file, and nobody knew.
> **Not sure:** do reminders already sent by the lab confuse people? Is the 18% higher on Mondays?
> **Next:** test 40 reminders by hand on Thursday.
### Document 2: the riskiest assumptions
| Assumption | If wrong | Cheap test |
| --- | --- | --- |
| Patients read messages | The project fails | Send 40 by hand, count replies |
| The export has correct phone numbers | Messages reach strangers | Call 20 numbers from the file |
| Staff will act on replies | Freed slots stay empty | Watch one afternoon |
Test in this order. Two days of testing protects six weeks of building.
### Document 3: result of the hand test
> 40 sent. 31 read. 22 confirmed, 5 cancelled, 4 asked a question. 2 numbers were wrong. 3 of the 5 freed slots were filled the same evening.
> **Decision:** go on. **Change to the plan:** questions need a person, so replies go to the front desk screen.
### Document 4: weekly update, week 3
> **Status: at risk.** The booking software company has not given us API access. We asked on 2 April and again on 9 April.
> **This week:** reminders run from the daily file, 112 sent. **Next week:** opt-out and the reply screen.
> **Need:** Dr. Rao, please call the software company's account manager by Friday. If we have no access by the 20th, we stay with the file for the pilot. It works, but new bookings after 5 pm get no reminder.
Look at the last sentence. The customer sees the choice and its effect, and nothing is hidden.
### Document 5: launch checklist
- Messages tested with 10 staff phones
- "Stop" works, and is checked before each send
- No message after 8 pm
- Same patient, same visit: never two messages
- If the file is missing by 5 pm, Pooja gets an alert and calls by hand
- One switch turns everything off, and Pooja knows where it is
- Dr. Rao has approved the exact text
### Document 6: result
> **Six weeks, two clinics.** Shanti Nagar (with reminders): missed visits 18% → 11%. Station Road (without, for the first three weeks): 17% → 16%. After it also started: 12%.
> **Honest limits:** April had two holidays. The sample is about 3,600 bookings.
> **Unexpected:** front desk calls dropped by about 90 minutes a day.
> **Not solved:** patients above 70 still need calls. Pooja has a filtered list for them.
### Document 7: runbook (part)
> **Alert "file missing":** open the booking software, menu Reports → Export, save it to the shared folder. If the software is down, print the list and call. Tell Imran.
> **Alert "send failed over 5%":** check the provider's status page. Do not resend by hand. The system tries again at 6 pm.
> **Who to call:** first Imran. Then our support line, until 30 June.
## How long does each step take?
For a six-week pilot, a typical split is: discovery 4 days, scope 2, prototype 4, integration 9, hardening 5, rollout 5, handover 1. If you plan two days for integration because the API "looks simple", you will be late.
## Practice: which step is broken?
1. *"It works well, but only when Rahul runs it."* → Hand over. No runbook, no second person.
2. *"The director loves it. The staff use the old sheet."* → Discovery or rollout. Staff were not part of it.
3. *"We are 90% done"*, for three weeks. → Scope and hardening. "Done" was never defined.
4. *"The numbers look great, but finance does not believe them."* → Scope. Finance did not agree on how to measure.
5. *"Each new customer takes three months."* → Generalise. Nothing is reused.
`;
NOTES.fit+=md`
## Deep dive: how to learn this much without forgetting it
Reading feels like learning, but most of it is gone in a week. Four habits change that.
1. **Recall.** Close the page and write what you remember. The struggle is what makes memory. Use the self-tests on this site aloud, before you open the answer.
2. **Spacing.** Look at a topic again after 1 day, 3 days, 7 days and 21 days. Five minutes each time is enough.
3. **Building.** Change the example. Break it. Rebuild it from an empty file. You understand code when you can write it without looking.
4. **Teaching.** Explain it to a friend or into your phone. Where you stop and say "something like that", you have found your gap.
### A two-hour study block
| Minutes | Do |
| --- | --- |
| 0–10 | Recall yesterday's topic on paper |
| 10–45 | Read one part, and type the code yourself |
| 45–55 | Break: walk, no phone |
| 55–105 | Exercise or project work |
| 105–115 | Explain it aloud for two minutes, note the gaps |
| 115–120 | Write one line: what is next |
### When you are stuck
Try alone for 25 minutes. Write exactly what you expected, what happened and what you tried. Then ask an AI, a friend or a forum. Writing the question often solves it. If you use an AI, ask for a hint first and for the answer second.
## Industry primers
Learn one well. Here is a start for four.
### Healthcare
**People:** patients, doctors, nurses, front desk, billing, insurers. **Main flow:** booking → visit → tests → treatment → bill → insurance claim. **Words:** triage (deciding who is urgent), discharge, prior authorisation (the insurer's permission before treatment), EHR (electronic health record). **Typical pains:** waiting, repeated data entry, claim rejections. **Care:** privacy laws, and patient safety above everything.
### Banking and lending
**People:** customers, branch staff, credit officers, risk, compliance, auditors. **Main flow:** application → identity check (KYC) → credit check → approval → payout → repayment. **Words:** underwriting (deciding on a loan), NPA (a loan that is not being repaid), AML (rules against money laundering), reconciliation (checking that two records agree). **Typical pains:** document checks, fraud, slow approvals. **Care:** each decision must be explainable and recorded.
### Logistics
**People:** sender, warehouse, driver, hub, receiver. **Main flow:** order → pick → pack → sort → transport → last mile → proof of delivery. **Words:** SKU (one kind of item), manifest (list of what is in a vehicle), RTO (returned to origin), dwell time (waiting time). **Typical pains:** wrong addresses, failed deliveries, empty trucks. **Care:** poor internet, busy hands, many languages.
### Manufacturing
**People:** plant head, operators, maintenance, quality, purchasing. **Main flow:** raw material → production steps → inspection → stock → dispatch. **Words:** OEE (how well a machine is used), downtime, scrap, BOM (list of parts), MES (the software that runs the shop floor). **Typical pains:** sudden stops, defects found late, paper records. **Care:** machine safety, and networks that are kept separate on purpose.
### How to learn an industry in ten days
Days 1–2: read how money flows, and who pays whom. Days 3–4: talk with two people who work in it. Days 5–6: list its ten main processes and choose one. Days 7–8: watch or read about that process in detail. Days 9–10: write one page on where it waits, where errors happen and what each one costs. Ask someone from the field to correct it.
## Your skill gap plan
Copy this table and fill it in honestly. An example:
| Skill | Now | Need | Evidence I will create | By |
| --- | --- | --- | --- | --- |
| SQL | 1 | 3 | 30 solved queries and the importer project | 28 Feb |
| Docker | 0 | 2 | Project that runs with one command | 31 Mar |
| Evals | 0 | 2 | Document assistant with 40 questions | 31 May |
| Discovery | 1 | 3 | Five interviews, written up | 15 Feb |
"Evidence" is the important column. "Learn SQL" can never be finished. "30 solved queries" can.
## Signs that you are ready to apply
- You can take a messy file and load it safely in an afternoon.
- You can deploy an app, and explain each part of the network.
- You can show an AI feature with a measured pass rate, and say where it fails.
- You can turn "make deliveries faster" into a plan in 30 minutes.
- One person outside your family uses something that you built.
You do not need all five to begin applying. Three are enough to start, and interviews will show you the rest.
`;
NOTES.python+=md`
## Deep dive: dates, text patterns and speed
### Dates and time zones
~~~python
from datetime import datetime, timedelta, timezone
from zoneinfo import ZoneInfo

INDIA = ZoneInfo("Asia/Kolkata")
visit = datetime(2026, 3, 5, 10, 30, tzinfo=INDIA)
stored = visit.astimezone(timezone.utc)
print(stored.isoformat())                            # 2026-03-05T05:00:00+00:00
print((visit + timedelta(days=1)).strftime("%d %b")) # 06 Mar
print(datetime.strptime("05/03/2026", "%d/%m/%Y").date())  # 2026-03-05
~~~
Store in UTC, show in the user's zone, and always say the format when you read text.
### Regular expressions
A regex describes a text pattern. Useful pieces: ~\d~ a digit, ~\w~ a letter, digit or underscore, ~\s~ a space, ~+~ one or more, ~*~ zero or more, ~{6}~ exactly six, ~?~ optional, ~^~ start, ~$~ end, ~(...)~ capture.
~~~python
import re

line = "2026-03-05 10:31:07 ERROR order=812 took 5400ms"
m = re.search(r"^(\S+ \S+) (\w+) order=(\d+) took (\d+)ms$", line)
print(m.groups())     # ('2026-03-05 10:31:07', 'ERROR', '812', '5400')

print(re.findall(r"\b\d{6}\b", "Pune 411001, Delhi 110001, code 77"))   # ['411001', '110001']
~~~
Use a regex for small patterns. For HTML, JSON or CSV, use a real parser.
### Doing many slow calls at once
Waiting for a network does not use the processor, so threads help.
~~~python
from concurrent.futures import ThreadPoolExecutor
import time

def fetch(i):
    time.sleep(0.1)          # stands for a network call
    return i * i

start = time.perf_counter()
with ThreadPoolExecutor(max_workers=10) as pool:
    results = list(pool.map(fetch, range(20)))
print(results[:4], round(time.perf_counter() - start, 1))   # [0, 1, 4, 9] 0.2
~~~
One by one it would take 2 seconds. Limit the workers, so that you do not overload the other side. For heavy calculation, use processes instead of threads.
### Decorators
A decorator wraps a function to add behaviour, such as timing, retry or login checks.
~~~python
import functools, time

def timed(fn):
    @functools.wraps(fn)
    def wrapper(*args, **kwargs):
        start = time.perf_counter()
        try:
            return fn(*args, **kwargs)
        finally:
            print(f"{fn.__name__} took {time.perf_counter() - start:.3f}s")
    return wrapper

@timed
def add(a, b):
    return a + b

add(2, 3)
~~~
## Lab: a complete expense cleaner
**Goal.** Read a messy expense file, clean it, save good rows and rejected rows, and print totals. Try it for an hour before you read the solution.
Rules: the date may be ~2026-03-05~ or ~05/03/2026~. The amount may contain commas and a currency sign. Category names differ in case. Exact duplicates are dropped.
~~~python
import argparse, csv
from collections import defaultdict
from datetime import datetime
from pathlib import Path

ALIASES = {"travel": "travel", "taxi": "travel", "food": "food", "meals": "food"}

def parse_date(text):
    for fmt in ("%Y-%m-%d", "%d/%m/%Y"):
        try:
            return datetime.strptime(text.strip(), fmt).date()
        except ValueError:
            pass
    raise ValueError(f"unknown date {text!r}")

def parse_amount(text):
    value = float(text.replace(",", "").replace("₹", "").strip())
    if value <= 0:
        raise ValueError(f"amount must be positive, got {value}")
    return round(value, 2)

def parse_category(text):
    key = text.strip().lower()
    if key not in ALIASES:
        raise ValueError(f"unknown category {text!r}")
    return ALIASES[key]

def clean(rows):
    good, bad, seen = [], [], set()
    for number, row in enumerate(rows, start=2):
        try:
            item = (parse_date(row["date"]), parse_category(row["category"]), parse_amount(row["amount"]))
        except (KeyError, ValueError, AttributeError) as e:
            bad.append({"line": number, "reason": str(e)})
            continue
        if item in seen:
            bad.append({"line": number, "reason": "duplicate"})
            continue
        seen.add(item)
        good.append(item)
    return good, bad

def totals(good):
    out = defaultdict(float)
    for _, category, amount in good:
        out[category] += amount
    return dict(out)

def main(argv=None):
    ap = argparse.ArgumentParser(description="Clean an expense CSV")
    ap.add_argument("file", type=Path)
    args = ap.parse_args(argv)
    with args.file.open(newline="", encoding="utf-8-sig") as f:
        good, bad = clean(csv.DictReader(f))
    with args.file.with_suffix(".rejects.csv").open("w", newline="", encoding="utf-8") as f:
        w = csv.DictWriter(f, fieldnames=["line", "reason"])
        w.writeheader()
        w.writerows(bad)
    print(f"good {len(good)}, rejected {len(bad)}")
    for category, total in sorted(totals(good).items()):
        print(f"{category:10} {total:10.2f}")

if __name__ == "__main__" and Path("expenses.csv").exists():
    main(["expenses.csv"])
~~~
### Why it is built this way
- Each parser does one thing, so each can be tested alone.
- ~clean~ knows nothing about files. You can test it with a plain list of dictionaries.
- Line numbers begin at 2 because line 1 is the header. The customer can open the file and find the row.
- ~main~ accepts arguments, so a test can call it too.
### Make it better
1. Two people may really spend the same amount on the same day. Is dropping "duplicates" right? Ask the customer, and mark them instead of deleting.
2. Use ~Decimal~ for money.
3. Stop with an error if more than 20% of rows are bad.
4. Read a 2 GB file without filling memory: write each good row as you go.
`;
NOTES.dsa+=md`
## Solved problems that FDE interviews like
### 1. Slowest endpoints from a log
~~~python
import heapq
from collections import defaultdict

def slowest(lines, k=2):
    total, count, bad = defaultdict(int), defaultdict(int), 0
    for line in lines:
        try:
            path, ms = line.split()
            total[path] += int(ms); count[path] += 1
        except ValueError:
            bad += 1
    avg = {p: total[p] / count[p] for p in total}
    return heapq.nlargest(k, avg.items(), key=lambda x: x[1]), bad

print(slowest(["/a 100", "/b 900", "/a 300", "oops", "/c 50"]))
# ([('/b', 900.0), ('/a', 200.0)], 1)
~~~
Say in the interview: "I report the broken lines. I would ask if average or 95th percentile matters more. Memory depends on the number of paths, not on the number of lines."
### 2. A cache that forgets the least recently used item
~~~python
from collections import OrderedDict

class LRU:
    def __init__(self, size):
        self.size, self.data = size, OrderedDict()
    def get(self, key):
        if key not in self.data:
            return None
        self.data.move_to_end(key)          # now the most recent
        return self.data[key]
    def put(self, key, value):
        self.data[key] = value
        self.data.move_to_end(key)
        if len(self.data) > self.size:
            self.data.popitem(last=False)   # drop the oldest

c = LRU(2); c.put("a", 1); c.put("b", 2); c.get("a"); c.put("c", 3)
print(list(c.data))      # ['a', 'c']
~~~
Both operations are O(1). Without ~OrderedDict~, you would combine a dictionary with a doubly linked list.
### 3. Flatten nested JSON
~~~python
def flatten(obj, prefix=""):
    if isinstance(obj, dict):
        items = obj.items()
    elif isinstance(obj, list):
        items = enumerate(obj)
    else:
        return {prefix: obj}
    out = {}
    for key, value in items:
        out.update(flatten(value, f"{prefix}.{key}" if prefix else str(key)))
    return out

print(flatten({"id": 7, "items": [{"sku": "A"}, {"sku": "B"}]}))
# {'id': 7, 'items.0.sku': 'A', 'items.1.sku': 'B'}
~~~
Ask: what should happen with empty lists? Here they disappear. Say so aloud.
### 4. Employees and managers
Given pairs (person, manager), find everyone who reports to a person, directly or not. This is a tree walk.
~~~python
from collections import defaultdict

def all_reports(pairs, boss):
    under = defaultdict(list)
    for person, manager in pairs:
        under[manager].append(person)
    out, stack, seen = [], [boss], {boss}
    while stack:
        for p in under[stack.pop()]:
            if p not in seen:            # protects against a loop in bad data
                seen.add(p); out.append(p); stack.append(p)
    return out

print(sorted(all_reports([("b", "a"), ("c", "b"), ("d", "x")], "a")))   # ['b', 'c']
~~~
### 5. How many rooms are needed?
~~~python
def rooms(meetings):
    events = sorted([(s, 1) for s, _ in meetings] + [(e, -1) for _, e in meetings])
    now = best = 0
    for _, change in events:
        now += change
        best = max(best, now)
    return best

print(rooms([(9, 11), (10, 12), (11, 13)]))    # 2
~~~
At time 11, the ending (-1) sorts before the starting (+1), so one room is reused. If your customer needs cleaning time, that rule changes. Mention it.
### 6. Coin change: a first dynamic programming problem
Dynamic programming means: solve small versions, store the answers and build up.
~~~python
def fewest_coins(coins, amount):
    best = [0] + [None] * amount
    for a in range(1, amount + 1):
        options = [best[a - c] for c in coins if c <= a and best[a - c] is not None]
        best[a] = min(options) + 1 if options else None
    return best[amount]

print(fewest_coins([1, 5, 7], 10))   # 2  (5 + 5; taking 7 first would need 4)
~~~
## A 30-day problem plan
| Days | Pattern | Problems |
| --- | --- | --- |
| 1–5 | Arrays, dictionaries | 12 |
| 6–9 | Two pointers, sliding window | 8 |
| 10–12 | Stack, queue | 6 |
| 13–15 | Binary search | 5 |
| 16–19 | Trees, recursion | 8 |
| 20–23 | Graphs | 7 |
| 24–25 | Heap, intervals | 6 |
| 26–27 | Simple dynamic programming | 4 |
| 28–30 | Mixed, timed, spoken aloud | 6 |
Keep a mistake log: the problem, what you missed, the clue you should have seen. Read it before every interview.
`;
NOTES.sql+=md`
## Practice set: full solutions
These use the two small tables from above. If you ran the ~UPDATE~ example and saved it, first set order 13 back to 700, or your numbers will differ slightly.
### 1. Ordered in January, but not in February
~~~sql
SELECT c.name
FROM customers c
WHERE EXISTS (SELECT 1 FROM orders o WHERE o.customer_id = c.id
              AND o.placed >= '2026-01-01' AND o.placed < '2026-02-01')
  AND NOT EXISTS (SELECT 1 FROM orders o WHERE o.customer_id = c.id
              AND o.placed >= '2026-02-01' AND o.placed < '2026-03-01');
~~~
Answer: Ravi. Always use "from the start, up to but not including the next start". ~BETWEEN '2026-01-01' AND '2026-01-31'~ loses everything on 31 January after midnight when the column also has a time.
### 2. Second-highest order for each customer
~~~sql
WITH ranked AS (
  SELECT customer_id, amount,
         DENSE_RANK() OVER (PARTITION BY customer_id ORDER BY amount DESC) AS r
  FROM orders
)
SELECT customer_id, amount FROM ranked WHERE r = 2;
~~~
Answer: customer 1, amount 500. ~DENSE_RANK~ handles ties: if the two highest are equal, the next different amount is second. Ask which meaning is wanted.
### 3. Share of revenue from each city
~~~sql
SELECT c.city,
       SUM(o.amount) AS revenue,
       ROUND(100.0 * SUM(o.amount) / SUM(SUM(o.amount)) OVER (), 1) AS pct
FROM orders o
JOIN customers c ON c.id = o.customer_id
GROUP BY c.city
ORDER BY revenue DESC;
~~~
Answer: Pune 1500 (62.5%), Delhi 900 (37.5%). ~SUM(SUM(...)) OVER ()~ is the total of the group totals. ~100.0~ avoids whole-number division, which would give 0 in many databases.
### 4. Days with no orders
A database cannot show rows that do not exist, so first make a list of dates.
~~~sql
WITH RECURSIVE days(d) AS (
  SELECT '2026-01-04'
  UNION ALL
  SELECT date(d, '+1 day') FROM days WHERE d < '2026-01-07'
)
SELECT days.d
FROM days
LEFT JOIN orders o ON o.placed = days.d
WHERE o.id IS NULL;
~~~
Answer: 4, 6 and 7 January. This is SQLite. In PostgreSQL, use ~generate_series~. Large companies keep a ready calendar table with holidays.
### 5. Spending fell two months in a row
~~~sql
WITH monthly AS (
  SELECT customer_id, substr(CAST(placed AS TEXT), 1, 7) AS m, SUM(amount) AS total
  FROM orders GROUP BY 1, 2
), compared AS (
  SELECT customer_id, m, total,
         LAG(total, 1) OVER w AS prev1,
         LAG(total, 2) OVER w AS prev2
  FROM monthly
  WINDOW w AS (PARTITION BY customer_id ORDER BY m)
)
SELECT customer_id, m FROM compared WHERE total < prev1 AND prev1 < prev2;
~~~
With our tiny data, the answer is empty. A hidden trap: a month without orders has no row, so "the previous row" may not be the previous month. Fix it with the calendar idea from question 4.
## Cookbook: patterns to keep
### Remove duplicates, keep the newest
~~~text
DELETE FROM contacts WHERE id IN (
  SELECT id FROM (
    SELECT id, ROW_NUMBER() OVER (PARTITION BY lower(email) ORDER BY updated_at DESC) AS rn
    FROM contacts) x
  WHERE rn > 1);
~~~
Run the inner part as a SELECT first. Save the rows you delete.
### Turn rows into columns
~~~sql
SELECT customer_id,
       SUM(CASE WHEN placed <  '2026-02-01' THEN amount ELSE 0 END) AS jan,
       SUM(CASE WHEN placed >= '2026-02-01' THEN amount ELSE 0 END) AS feb
FROM orders
GROUP BY customer_id;
~~~
### Find gaps and islands
To find runs of consecutive days, subtract the row number from the date. Days in the same run give the same result, so you can group by it. It appears in questions such as "longest streak of daily logins".
### Check whether two tables agree
~~~text
SELECT 'missing in target' AS problem, id FROM source EXCEPT SELECT 'missing in target', id FROM target
UNION ALL
SELECT 'extra in target', id FROM target EXCEPT SELECT 'extra in target', id FROM source;
~~~
Test such a query with a known difference, because databases differ in how they order ~UNION~ and ~EXCEPT~. Use brackets where they are supported.
## Deep dive: reading a query plan
Ask three questions of every plan.
1. **Where is most of the time?** Look at the actual time of each step.
2. **Are the guesses right?** If it expected 10 rows and got 900,000, the statistics are old. Run ~ANALYZE~.
3. **Is a loop repeated many times?** A nested loop is fast for 10 rows and terrible for a million.
Fixes, in the order to try them: return fewer columns and rows, filter earlier, add the right index, rewrite the query, keep a precomputed table. Measure before and after with the real data size. A query on 100 test rows is always fast.
## How to approach an SQL interview question
1. Say what one row of the result means.
2. Ask about ties, NULLs, duplicates and date limits.
3. Name the tables and the join, and say whether it can multiply rows.
4. Write it in steps with CTEs.
5. Check it by hand with three sample rows.
`;
NOTES.model+=md`
## Lab: design the tables for an online shop
**Requirements from the customer.** Customers place orders with several products. A product has a price that changes. Customers can have several addresses. Payments may fail and be tried again. Goods can be returned in part. The owner wants revenue by month.
Try it on paper for 30 minutes first.
### Step 1: nouns and grain
| Table | One row means |
| --- | --- |
| customers | One person with an account |
| addresses | One address of one customer |
| products | One item we sell |
| orders | One checkout by one customer |
| order_items | One product inside one order |
| payments | One attempt to pay for an order |
| return_items | One returned quantity of one order item |
### Step 2: write it
~~~sql
CREATE TABLE shop_products (
  id INTEGER PRIMARY KEY, sku TEXT NOT NULL UNIQUE, name TEXT NOT NULL,
  price_paise INTEGER NOT NULL CHECK (price_paise >= 0)
);
CREATE TABLE shop_orders (
  id INTEGER PRIMARY KEY, customer_id INTEGER NOT NULL,
  ship_to TEXT NOT NULL,                -- copied from the address on that day
  status TEXT NOT NULL CHECK (status IN ('new','paid','sent','cancelled')),
  created_at TEXT NOT NULL
);
CREATE TABLE shop_order_items (
  order_id INTEGER NOT NULL REFERENCES shop_orders(id),
  product_id INTEGER NOT NULL REFERENCES shop_products(id),
  qty INTEGER NOT NULL CHECK (qty > 0),
  unit_price_paise INTEGER NOT NULL,    -- the price at that moment
  PRIMARY KEY (order_id, product_id)
);
CREATE TABLE shop_payments (
  id INTEGER PRIMARY KEY, order_id INTEGER NOT NULL REFERENCES shop_orders(id),
  provider_ref TEXT UNIQUE,             -- stops the same payment being saved twice
  status TEXT NOT NULL CHECK (status IN ('started','failed','succeeded'))
);
~~~
### Step 3: explain the decisions
- **The price is copied** into the item. If the product price changes tomorrow, old invoices must not change.
- **The address is copied** too, for the same reason.
- **Several payment rows** for each order show failed attempts. A single "paid" column would lose that history.
- **Money in paise** as whole numbers avoids rounding errors.
- **Revenue** has a definition: sum of items for orders with status paid or sent, minus returns, by the date of payment. Write it down, and get the owner's yes.
### Step 4: test the model with questions
"Which orders failed to pay twice and then succeeded?" "What did product A cost on 3 March?" "How much did we refund in April?" If a question cannot be answered, the model is missing something. The second one can only be answered for days with sales. If the owner needs every day, add a price history table.
## Deep dive: isolation problems
Two things happen at the same time. What can go wrong?
**Lost update.** Two clerks open an order with quantity 5. One saves 6, the other saves 4. The first change disappears. Fix: add a version number, and update only if the version has not changed.
~~~python
def save(row, new_qty, version_seen):
    if row["version"] != version_seen:
        return "Someone changed this. Please look again."
    row["qty"], row["version"] = new_qty, row["version"] + 1
    return "saved"

row = {"qty": 5, "version": 1}
print(save(row, 6, 1), "|", save(row, 4, 1))
# saved | Someone changed this. Please look again.
~~~
In SQL it is one statement: ~UPDATE ... SET qty = 6, version = 2 WHERE id = 7 AND version = 1~. Then check that one row was changed.
**Overselling.** One item is left and two people buy it. Reading "stock = 1" and then writing "stock = 0" lets both succeed. Do it in one step: ~UPDATE stock SET qty = qty - 1 WHERE sku = 'A' AND qty > 0~. If no row changed, it is sold out.
**Deadlock.** Transaction 1 locks A and wants B. Transaction 2 locks B and wants A. The database stops one of them. Always lock in the same order, keep transactions short, and retry the one that was stopped.
## SQL or NoSQL?
| Type | Example | Good for | Watch out |
| --- | --- | --- | --- |
| Relational | PostgreSQL, MySQL | Almost everything | Changing tables needs care |
| Document | MongoDB | Records with varied fields | Rules move into your code |
| Key-value | Redis, DynamoDB | Fast lookup by key, cache | Weak at searching by other fields |
| Columnar | BigQuery, Snowflake, DuckDB | Reports over huge data | Slow for single-row changes |
| Graph | Neo4j | Many-step connections | Smaller community |
| Vector | pgvector and others | Search by meaning | Combine with normal filters |
If you are unsure, choose PostgreSQL. It also stores JSON documents, text search and vectors.
`;
NOTES.messy+=md`
## Lab: match suppliers from two systems
**The situation.** Purchasing and finance keep separate supplier lists. The customer wants one list. You get two exports. Here is a full, small solution to study and extend.
~~~python
import re
from collections import defaultdict
from difflib import SequenceMatcher
from itertools import product

purchasing = [
    {"id": "P1", "name": "Shree Ganesh Traders Pvt. Ltd.", "pin": "411001", "gst": None},
    {"id": "P2", "name": "Metro Steel Works", "pin": "400001", "gst": "27AAA"},
    {"id": "P3", "name": "Royal Packers", "pin": "560001", "gst": None},
]
finance = [
    {"id": "F1", "name": "SHRI GANESH TRADERS", "pin": "411001", "gst": None},
    {"id": "F2", "name": "Metro Steels", "pin": "400002", "gst": "27AAA"},
    {"id": "F3", "name": "Royal Printers", "pin": "560001", "gst": None},
]
DROP = {"pvt", "private", "ltd", "limited", "co", "company", "the"}
SAME = {"shri": "shree", "sri": "shree"}

def norm(name):
    words = re.sub(r"[^a-z0-9 ]", " ", name.lower()).split()
    return " ".join(SAME.get(w, w) for w in words if w not in DROP)

def keys(row):
    """Blocking: compare only rows that share at least one key."""
    yield "pin:" + row["pin"]
    if row["gst"]:
        yield "gst:" + row["gst"]

def score(a, b):
    if a["gst"] and a["gst"] == b["gst"]:
        return 1.0, "same GST number"
    s = SequenceMatcher(None, norm(a["name"]), norm(b["name"])).ratio()
    return round(s, 2), "name similarity"

blocks = defaultdict(lambda: ([], []))
for side, rows in enumerate((purchasing, finance)):
    for row in rows:
        for k in keys(row):
            blocks[k][side].append(row)

best = {}
for left, right in blocks.values():
    for a, b in product(left, right):
        best[(a["id"], b["id"])] = score(a, b)

for pair, (s, why) in sorted(best.items()):
    decision = "same" if s >= 0.92 else "review" if s >= 0.7 else "different"
    print(pair, s, why, "->", decision)
# ('P1', 'F1') 1.0 name similarity -> same
# ('P2', 'F2') 1.0 same GST number -> same
# ('P3', 'F3') 0.74 name similarity -> review
~~~
### Read the results like an engineer
- **P1 and F1** match only because we know that "Shri" and "Shree" are the same word. That rule came from a person and not from an algorithm. Ask local staff for such rules.
- **P2 and F2** have different names and different pincodes. The GST number decided it. Without blocking on GST, this pair would never have been compared, because the pincodes differ. **A pair missed in blocking can never be found later.** So use several blocking keys.
- **P3 and F3** look similar, but a packer and a printer are different businesses. The word that differs is the important one. A person must decide.
### Improve it
1. Give rare words more weight. "Royal" is common, and "packers" carries meaning.
2. Add phone, email and bank account as strong evidence.
3. Label 100 pairs and choose the thresholds from the results.
4. Save each decision with who, when and why.
## Deep dive: choosing the threshold with money
Suppose each wrong merge costs 5,000 rupees to repair, each missed match costs 300, and each human review costs 40. Then you can calculate instead of arguing.
~~~python
def cost(wrong_merges, missed, reviewed):
    return wrong_merges * 5000 + missed * 300 + reviewed * 40

print("strict", cost(1, 60, 400))    # 39000
print("loose ", cost(12, 10, 150))   # 69000
~~~
The strict setting is cheaper here, although it misses more. Show the customer this table. They can correct the costs, and then the decision is theirs.
## Case study: the date that moved the revenue
A retailer's report showed high sales in future months. The cause: one branch exported dates as month/day, and the others as day/month. ~04/03~ from that branch was 3 April, read as 4 March. Days above 12 failed and landed in rejects, and the rest were silently wrong.
How it was found: a chart of sales by branch and day. That branch had sales only on days 1 to 12. How it was fixed: a rule for each source, a reload from the raw files, and a check that each file covers the expected date range.
The lesson: **data that fails is easy. Data that is wrong and looks right is the danger.** Compare totals and shapes with something you trust.
## Checklist before you say "the data is clean"
- Row counts match the source, or the difference is explained
- Totals match a report that the business already trusts
- Unique keys really are unique
- Each date falls in a sensible range
- Each category value is known
- Twenty random rows were compared by eye with the original
- A business person has looked at the ten largest values
`;
NOTES.pipe+=md`
## Lab: a complete small pipeline
Here is a pipeline that you can run on your laptop. It keeps the raw copy, cleans, loads safely, checks, records each run, and can be repeated. It uses SQLite, which comes with Python.
~~~python
import json, sqlite3
from datetime import datetime, timezone

db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE raw_orders (run_id INTEGER, body TEXT);
CREATE TABLE clean_orders (source_id TEXT PRIMARY KEY, amount INTEGER, updated_at INTEGER);
CREATE TABLE rejects (run_id INTEGER, body TEXT, reason TEXT);
CREATE TABLE runs (id INTEGER PRIMARY KEY, started TEXT, status TEXT, good INTEGER, bad INTEGER);
""")

def transform(rec):
    if not rec.get("id"):
        raise ValueError("missing id")
    return str(rec["id"]), int(rec["amount"]), int(rec["updated_at"])

def run(records, max_bad_share=0.3):
    now = datetime.now(timezone.utc).isoformat()
    run_id = db.execute("INSERT INTO runs(started, status) VALUES (?, 'running')", (now,)).lastrowid
    db.commit()
    good = bad = 0
    try:
        with db:                                   # one transaction: all or nothing
            for rec in records:
                body = json.dumps(rec)
                db.execute("INSERT INTO raw_orders VALUES (?, ?)", (run_id, body))
                try:
                    row = transform(rec)
                except (KeyError, TypeError, ValueError) as e:
                    db.execute("INSERT INTO rejects VALUES (?, ?, ?)", (run_id, body, str(e)))
                    bad += 1
                    continue
                db.execute("""
                    INSERT INTO clean_orders VALUES (?, ?, ?)
                    ON CONFLICT(source_id) DO UPDATE
                    SET amount = excluded.amount, updated_at = excluded.updated_at
                    WHERE excluded.updated_at > clean_orders.updated_at""", row)
                good += 1
            if records and bad / len(records) > max_bad_share:
                raise RuntimeError(f"too many bad rows: {bad} of {len(records)}")
        status = "ok"
    except RuntimeError as e:
        status = f"failed: {e}"
    db.execute("UPDATE runs SET status=?, good=?, bad=? WHERE id=?", (status, good, bad, run_id))
    db.commit()
    return status

day1 = [{"id": 1, "amount": 500, "updated_at": 10}, {"id": 2, "amount": 300, "updated_at": 11},
        {"id": 3, "amount": 80, "updated_at": 11}, {"amount": 9, "updated_at": 12}]
print(run(day1), run(day1))                                          # ok ok
print(run([{"id": 1, "amount": 999, "updated_at": 5}]))              # ok, but older: ignored
print(run([{"id": 9}, {"id": 8}]))                                   # failed: too many bad rows: 2 of 2
print(db.execute("SELECT * FROM clean_orders ORDER BY 1").fetchall())
# [('1', 500, 10), ('2', 300, 11), ('3', 80, 11)]
~~~
### Study these five decisions
1. **Raw first.** If ~transform~ has a bug, you can fix it and run again from ~raw_orders~.
2. **One transaction.** A crash in the middle leaves nothing half-loaded.
3. **Stale rows are ignored.** The third run brings an older version of order 1, and the ~WHERE~ protects the newer one.
4. **A limit on bad rows.** One bad row is normal. If all are bad, the file format has probably changed, so stop.
5. **A record of runs.** When someone asks "did Tuesday load?", you answer in one query.
One weakness to notice: when a run fails, its raw rows and rejects are rolled back too, so you lose the evidence. In real work, save the raw file outside this transaction, before you begin.
### Extend it
1. Read from a real API with a watermark.
2. Add the quality checks from above after each run.
3. Send an alert when the status is not ok, or when no run has started by 7 am.
4. Add a command ~backfill --from 2026-01-01 --to 2026-01-31~.
5. Move it to PostgreSQL and schedule it.
## Deep dive: three failure stories
**The silent empty file.** The source had a problem and sent a file with only a header. The job "succeeded" with zero rows, and replaced yesterday's data with nothing. Protection: a check on the row count against yesterday, *before* replacing.
**The clock problem.** The watermark used the pipeline's own clock, and the source's clock was four minutes behind. Records from those four minutes were skipped each night. Protection: use the source's timestamps, and look back a little.
**The double run.** Someone started the job by hand while the scheduled one was running. Both read the same watermark. With inserts, there would have been duplicates. Protection: a lock so that only one runs, and upserts in case the lock fails.
## Designing for one million rows a day
A million rows a day is about 12 a second on average. This is small for a database. The usual problems are loading row by row, missing indexes and reloading everything.
- Load in batches of 1,000 to 10,000, or with the database's bulk load command.
- Split very large tables by date (**partitioning**), so that old data can be dropped quickly.
- Load to a staging table first, then merge with one statement.
- Do the heavy work inside the database, and not in Python loops.
## Interview question: "Design a daily sales pipeline for 300 shops"
A good answer in order: who uses it and by when (managers, 7 am), the sources (300 shop systems, some offline at night), landing (each shop uploads a file with a control total), raw storage by shop and date, cleaning, upsert by shop and receipt number, late shops (the report shows "287 of 300 shops received"), checks, alerts, backfill for one shop and one day, access, cost. The sentence about late shops is what separates people who have done it.
`;
