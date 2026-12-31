// Detailed lesson notes, stages 1-3. Mini-markup: ## heading, - list, 1. list, | table |, > note, ~~~lang code ~~~, ~inline code~, **bold**, ? question :: answer
const NOTES={},md=String.raw;
NOTES.role=md`
## The problem this job solves
Software companies sell a product. Large customers do not want a product; they want a result, such as fewer unpaid claims or faster deliveries. Between the two sits a gap: the customer's data is messy, their systems are old, their security team is careful, and their staff are busy. Many good products fail in that gap.
A forward deployed engineer (FDE) is hired to close it. "Forward deployed" means you work at the customer's side, in person or on calls, and not only inside your own company.
## A normal week
| Day | What you might do |
| --- | --- |
| Monday | Sit with two claims officers and watch them work. Note every wait and copy-paste. |
| Tuesday | Write the connector that pulls claims from their old system. Fix date formats. |
| Wednesday | Meet their security team. Explain what data you read, and where it goes. |
| Thursday | Test the AI step on 60 real cases. Find that 9 fail because of handwritten forms. |
| Friday | Demo to the sponsor. Agree what happens to handwritten forms. Send a short written update. |
Around half of a good FDE week is building. The rest is finding out what to build, and making sure people can use it.
## The four things you are responsible for
1. **Understanding.** You find the real problem, which is often different from the request.
2. **Building.** You write code that runs in production, not only a demo.
3. **Adoption.** You stay until real users depend on it.
4. **Feedback.** You tell the product team what customers repeatedly need.
## A full example
A logistics company asks for "a chatbot for drivers". The FDE rides along for one morning. Drivers do not want to chat; they call the office because delivery addresses are wrong. The FDE counts: 1 address in 12 needs a call, and each call takes 6 minutes.
So the first version is not a chatbot. It checks addresses the night before, and gives a clerk a list of the doubtful ones. Calls drop. Later, a small assistant for drivers is added, because now the data underneath it is right.
Notice the order: watch, count, choose the smallest useful fix, then extend.
## Types of FDE work
- **Data platform FDE:** joins many data sources and builds operational tools. Palantir made this style famous.
- **AI FDE:** builds assistants, agents and evals on top of language models.
- **Infrastructure FDE:** installs and tunes a technical product, such as a database, inside the customer's cloud.
- **Early startup FDE:** does everything, including support and product decisions.
## Common mistakes
- Building exactly what was asked, without checking why.
- Becoming a private developer for one customer, with nothing reusable coming back.
- Treating launch day as the end. Use begins on launch day.
? Why is a demo not enough? :: A demo proves that something is possible. Production proves that it works on real data, with real users, permissions and failures.
? What does "own the outcome" mean? :: You are judged by the customer's result, such as time saved, and not by the number of tasks you closed.
? Why must field lessons go back to the product team? :: Otherwise each customer needs a new custom build, and the company cannot grow.
`;
NOTES.compare=md`
## Compare by responsibility, not by title
Take one situation: a bank wants to detect fake documents. See what each role does.
- **Sales engineer (SE):** before the contract, shows a demo on sample documents and answers technical questions. Success is a signed deal.
- **Solutions architect (SA):** designs how the product would fit the bank's systems. Produces diagrams, guidance and reviews.
- **FDE:** after the contract, or in a paid pilot, connects the bank's systems, writes the code, runs evals, deploys it and supports the rollout. Success is a working system in use.
- **Product engineer:** improves the detection feature that all banks use.
- **Consultant:** may do any of these, usually billed by time, and usually not tied to one product.
- **Customer success manager:** keeps the relationship healthy and tracks renewal. Rarely codes.
## Skills by role
| Skill | Product engineer | FDE | Sales engineer |
| --- | --- | --- | --- |
| Deep work on one codebase | High | Medium | Low |
| Integration and data work | Medium | High | Medium |
| Customer conversations | Low | High | High |
| Working with unclear needs | Medium | High | Medium |
| Sales targets | None | Rare | Common |
## How to read a job post
Look for verbs. "Build, deploy, integrate, own, debug" points to real engineering. "Present, demo, support the sales cycle, respond to RFPs" points to pre-sales. An RFP is a formal request for proposal from a buyer.
Example line: *"Partner with account executives to demonstrate value to prospects."* That is sales engineering, even if the title says FDE.
Example line: *"Own technical delivery from first prototype to stable production."* That is an FDE.
## Questions to ask the recruiter
1. In the last month, what did an FDE on your team ship to production?
2. What share of the week is coding, meetings and travel?
3. Who carries the pager when it breaks at night?
4. Is my bonus linked to sales, usage or delivery?
5. Where have FDEs moved after two years?
## Career paths
FDE experience leads to product management, engineering leadership, solutions leadership or starting a company, because you learn customers and systems together. The risk is shallow technical depth if you only configure tools. Protect it: keep one hard technical area you go deep in.
? A post says "FDE" but lists quotas and demos. What is it really? :: Mostly sales engineering. Ask what share of time goes to production code.
? What is the main difference between an SA and an FDE? :: An SA mainly advises and designs. An FDE builds and stays responsible for the running system.
`;
NOTES.cycle=md`
We will follow one example through all seven steps: a clinic chain where patients miss appointments.
## 1. Discover
Goal: find a problem that is frequent, costly and fixable. Watch the front desk for a morning, and ask for data.
You learn: 18% of patients do not come. Staff call each patient by hand, but only reach half. Doctors sit idle.
**Output:** a one-page note with the current process, the numbers and the pain in the users' own words.
## 2. Scope
Agree on one problem, one metric, one owner and one date.
*"Reduce missed appointments at two clinics from 18% to 12% in six weeks. Owner: Dr. Rao. Not included: billing, new booking app."*
**Output:** a signed-off page. An email saying "agreed" is enough.
## 3. Prototype
Show something real within days. Take tomorrow's appointment list as a file, send reminders by hand through a script, and record replies. No login, no design.
**Output:** evidence that patients do reply, and a list of surprises. For example, many phone numbers belong to a relative.
## 4. Integrate
Replace the file with a live connection to the booking system. Set up staff login, message templates and a place to store replies.
This step takes longer than planned nearly every time, because you wait for access, approvals and test accounts. Ask for them in step 1.
## 5. Harden
Ask "what if?" for each part. What if a message is sent twice? What if the booking system is down? What if a patient replies "stop"? Add tests, monitoring, limits and a way to switch it off.
## 6. Roll out
Start with one friendly clinic for one week. Compare it with a similar clinic without reminders. Fix what annoys staff. Then add the second.
## 7. Hand over and generalise
Train a named owner. Write a runbook: how to restart, whom to call, what each alert means. Then tell your product team: "Three customers needed reminder templates. Here is what was common."
## Where projects fail
| Step | Typical failure | Early sign |
| --- | --- | --- |
| Discover | Solving the wrong problem | Users are polite but bored |
| Scope | No agreed metric | Each person describes success differently |
| Integrate | Access never arrives | "IT is looking into it" for two weeks |
| Harden | Works only on clean data | Nobody has tried last month's worst file |
| Roll out | Nobody uses it | Staff keep their old spreadsheet open |
## Rules of thumb
- Have something visible in the first week.
- Do the riskiest part early, not the easiest.
- Write decisions down on the same day.
? Which step should begin on day one, although it is step 4? :: Access and security approvals. They depend on other people's time.
? Why compare with a clinic that has no reminders? :: Missed visits change with weather and season. A comparison shows whether your work caused the improvement.
`;
NOTES.fit=md`
## What the job feels like
You will often be the least experienced person in the room about their business, and the most experienced about the software. You must be comfortable asking basic questions and still be trusted.
You will also inherit things: old code, broken promises made by someone in sales, and angry users. The work is to stay calm and make the next step clear.
## Test yourself with five situations
1. The requirement changes on day 9 of 14. Do you feel curious or angry?
2. You must present to a director in 20 minutes, with an unfinished tool. Can you say honestly what works?
3. You are stuck, and nobody at your company knows this system either. Do you start experimenting?
4. A user says your screen is confusing. Do you defend it, or watch them use it?
5. You must write a boring but critical data clean-up script. Will you do it properly?
If most answers feel natural, the role suits you. If one feels hard, it is a skill to practise and not a reason to stop.
## Rate your skills honestly
Give yourself 0 to 3 for each. 0 is new to me, 1 is I followed a tutorial, 2 is I built it alone, 3 is I can teach it.
| Area | Junior target | Strong candidate |
| --- | --- | --- |
| Python and Git | 2 | 3 |
| SQL and data cleaning | 2 | 3 |
| APIs and login systems | 1 | 2–3 |
| Docker and cloud | 1 | 2 |
| AI: prompts, RAG, agents, evals | 1–2 | 2–3 |
| Customer discovery | 1 | 3 |
| Clear writing and speaking | 2 | 3 |
Study the lowest areas first, but keep one strength you can show in depth.
## If you are a fresher
Many FDE posts ask for four or more years. You can still move towards the role:
- **Implementation or support engineer** at a software company: you learn customers and real failures.
- **Backend developer:** you learn production code. Volunteer for integration work and client calls.
- **Early AI startup:** small teams let juniors talk to customers.
- **Freelance for local businesses:** one real clinic or shop gives you stories no course can.
Then collect three kinds of proof: something deployed, something measured, and someone who used it.
## Choose an industry
Domain knowledge makes you faster. If your family runs a shop, you already know stock, credit and suppliers. Pick one field, such as health, finance, logistics or manufacturing, and learn its words, main processes and rules.
## Protect yourself
Travel and pressure can lead to burnout. Agree on travel limits, block time for deep work, and never be the only person who understands a customer's system.
? You have no work experience. What is the best substitute? :: A small real project with a real user, a before-and-after number and a clear case study.
? Why pick one industry? :: You learn the vocabulary and common problems once, and then ask better questions with every customer.
`;
NOTES.python=md`
## Set up
Install Python 3 from python.org. For each project, create a **virtual environment**: a private folder of packages, so that projects do not disturb each other.
~~~bash
python3 -m venv .venv
source .venv/bin/activate      # Windows: .venv\Scripts\activate
pip install requests
pip freeze > requirements.txt  # so others can install the same versions
~~~
## Variables and types
A variable is a name for a value. The main types are text, whole numbers, decimals, true/false and "nothing".
~~~python
city = "Pune"            # str
parcels = 40             # int
rate = 180.5             # float
urgent = True            # bool
manager = None           # no value

print(f"{parcels} parcels to {city} cost {parcels * rate:.2f}")
# 40 parcels to Pune cost 7220.00
~~~
For money, use ~Decimal~ or whole paise, because floats are not exact: ~0.1 + 0.2~ gives ~0.30000000000000004~.
## Conditions and loops
~~~python
orders = [120, 0, 75, -5]
for amount in orders:
    if amount < 0:
        print("invalid", amount)
    elif amount == 0:
        continue            # skip this one
    else:
        print("ok", amount)
~~~
Use ~for~ when you have a collection. Use ~while~ when you repeat until something becomes true.
## Lists, tuples, sets and dictionaries
| Type | Use it for | Example |
| --- | --- | --- |
| list | Ordered items that can change | ~[3, 1, 2]~ |
| tuple | A fixed group | ~("Pune", 411001)~ |
| set | Unique items, fast "is it in?" | ~{"a", "b"}~ |
| dict | Look up a value by its key | ~{"id": 7, "city": "Pune"}~ |
The dictionary is the most important. Grouping and counting are the two patterns you will use every week:
~~~python
from collections import Counter, defaultdict

rows = [{"city": "Pune", "kg": 2}, {"city": "Delhi", "kg": 5}, {"city": "Pune", "kg": 1}]

print(Counter(r["city"] for r in rows))   # Counter({'Pune': 2, 'Delhi': 1})

weight = defaultdict(int)
for r in rows:
    weight[r["city"]] += r["kg"]
print(dict(weight))                       # {'Pune': 3, 'Delhi': 5}
~~~
~row["city"]~ fails if the key is missing. ~row.get("city", "unknown")~ gives a default. Choose on purpose: failing is right when the field is required.
A **comprehension** builds a list in one line: ~[r["kg"] for r in rows if r["city"] == "Pune"]~ gives ~[2, 1]~.
## Functions
A function takes inputs, does one job and returns a result.
~~~python
def clean_phone(raw: str, country: str = "91") -> str | None:
    """Return digits with country code, or None if it is not a valid mobile."""
    digits = "".join(ch for ch in raw if ch.isdigit())
    if digits.startswith(country) and len(digits) == 12:
        return digits
    if len(digits) == 10:
        return country + digits
    return None

print(clean_phone("98765 43210"))     # 919876543210
print(clean_phone("+91-9876543210"))  # 919876543210
print(clean_phone("12345"))           # None
~~~
The ~: str~ parts are **type hints**. Python does not enforce them, but editors and tools such as mypy use them to find mistakes.
A classic trap: never use a list as a default value (~def f(items=[])~). The same list is shared between calls. Use ~None~ and create it inside.
## Files, CSV and JSON
~~~python
import csv, json
from pathlib import Path

Path("shops.json").write_text(json.dumps([{"name": "Asha Stores", "pin": "411001"}]))
shops = json.loads(Path("shops.json").read_text())

with open("shops.csv", "w", newline="", encoding="utf-8") as f:
    w = csv.DictWriter(f, fieldnames=["name", "pin"])
    w.writeheader()
    w.writerows(shops)
~~~
~with~ closes the file even if an error happens. Read pincodes and phone numbers as text, or leading zeros disappear.
## Errors
~~~python
class BadRow(Exception):
    """A row that we cannot accept."""

def to_amount(text):
    try:
        value = float(text.replace(",", ""))
    except ValueError as e:
        raise BadRow(f"amount is not a number: {text!r}") from e
    if value <= 0:
        raise BadRow(f"amount must be positive: {value}")
    return value
~~~
Catch only errors you can handle, and close to where they happen. A bare ~except:~ hides real bugs.
## Classes
Use a class when data and behaviour belong together. For plain data, use a dataclass.
~~~python
from dataclasses import dataclass, field

@dataclass
class Shipment:
    id: str
    events: list[str] = field(default_factory=list)

    def add(self, event: str) -> None:
        self.events.append(event)

    @property
    def delivered(self) -> bool:
        return "delivered" in self.events

s = Shipment("P-17")
s.add("picked"); s.add("delivered")
print(s.delivered)   # True
~~~
## Modules and project layout
Each ~.py~ file is a module that you can import. A simple layout:
~~~text
importer/
  README.md
  requirements.txt
  importer/__init__.py
  importer/parse.py
  importer/load.py
  tests/test_parse.py
~~~
Code under ~if __name__ == "__main__":~ runs only when you start the file directly, not when you import it.
## Large files: generators
A generator gives one item at a time, so memory stays small.
~~~python
def big_orders(path, limit):
    with open(path, encoding="utf-8") as f:
        for line in f:                  # one line in memory at a time
            id_, amount = line.rstrip("\n").split(",")
            if float(amount) > limit:
                yield id_
~~~
## Common mistakes
- Changing a list while looping over it. Build a new list instead.
- Comparing with ~== None~. Use ~is None~.
- Using ~datetime.now()~ without a time zone. Use ~datetime.now(timezone.utc)~.
- Printing for debugging in production. Use the ~logging~ module.
## Practice ladder
1. Count the words in a text file and print the top ten.
2. Read a CSV of expenses and print the total per category.
3. Call a public API, save the JSON and convert it into a CSV.
4. Build a command-line tool with ~argparse~ that cleans a CSV and writes a rejects file.
? When should you use a set? :: When you need unique values or many fast "is this present?" checks.
? What does ~with open(...)~ protect you from? :: Leaving the file open when an error happens halfway.
? Why return bad rows with a reason? :: The customer can fix them, and nobody wonders where missing data went.
`;
NOTES.shell=md`
## Moving around
~~~bash
pwd                     # where am I?
ls -lah                 # files with sizes, including hidden ones
cd /var/log             # go to a folder
mkdir -p data/raw       # create nested folders
cp a.csv backup.csv     # copy
mv a.csv data/raw/      # move or rename
rm old.csv              # delete: there is no recycle bin
~~~
## Reading and searching
~~~bash
less app.log                          # scroll; press q to quit, / to search
head -n 5 data.csv                    # first 5 lines
wc -l data.csv                        # how many lines?
grep -i "timeout" app.log | tail -20  # last 20 lines that mention timeout
find . -name "*.csv" -size +10M       # big CSV files
~~~
The ~|~ sign is a **pipe**: the output of one command becomes the input of the next. Small commands join into useful tools. Here are the five most common error lines:
~~~bash
grep ERROR app.log | cut -d' ' -f3- | sort | uniq -c | sort -rn | head -5
~~~
~>~ writes output to a file and replaces it. ~>>~ adds to the end.
## Permissions
Each file has an owner, a group, and rights to read (r), write (w) and run (x). ~-rw-r-----~ means the owner can read and write, the group can read, and others get nothing.
~~~bash
chmod 600 key.pem          # only I can read this key
chmod +x run.sh            # make a script runnable
sudo systemctl restart app # run as administrator: think first
~~~
Never "fix" a problem with ~chmod 777~. It lets everyone change the file.
## Processes, ports and services
~~~bash
ps aux | grep python       # which python programs run?
kill 4312                  # ask process 4312 to stop
kill -9 4312               # force it: last resort, no clean-up
ss -ltnp                   # listening ports and their programs
systemctl status app       # is the service healthy?
journalctl -u app -n 50    # its last 50 log lines
~~~
## Remote servers
~~~bash
ssh -i key.pem ubuntu@10.0.0.5            # log in
scp -i key.pem report.csv ubuntu@10.0.0.5:/tmp/
ssh -L 5433:db.internal:5432 ubuntu@10.0.0.5
~~~
The last line is a **tunnel**. Port 5433 on your laptop now reaches the private database through the server. Use it only with permission.
## Environment variables
Settings and secrets are often passed through the environment, not written in code.
~~~bash
export DATABASE_URL="postgres://localhost/app"
echo "$DATABASE_URL"
env | grep DATABASE
~~~
## Git: the idea
Git stores snapshots called **commits**. A **branch** is a movable label on a line of commits. ~main~ is the shared version. You work on your own branch and then merge it.
There are three places: your **working files**, the **staging area** (what goes into the next commit) and the **repository** (saved history).
~~~bash
git clone <url>
git switch -c feature/phone-check
git status                    # look before every commit
git diff                      # what did I change?
git add parse.py tests/
git commit -m "Reject phone numbers with fewer than 10 digits"
git push -u origin feature/phone-check
~~~
Then open a **pull request** on GitHub so that others can review it.
## Merge conflicts
A conflict happens when two people change the same lines. Git marks the place:
~~~text
<<<<<<< HEAD
limit = 100
=======
limit = 250
>>>>>>> feature/limits
~~~
Decide the correct result, delete all three marker lines, run the tests, then ~git add~ the file and ~git commit~. Do not pick a side without understanding both.
## Undo safely
| Situation | Command |
| --- | --- |
| Discard edits in one file | ~git restore file.py~ |
| Remove from staging, keep the edits | ~git restore --staged file.py~ |
| Fix the last commit, not yet pushed | ~git commit --amend~ |
| Undo a pushed commit | ~git revert <commit>~ |
| Find a "lost" commit | ~git reflog~ |
> If you commit a password or key, deleting it later is not enough: it stays in the history. Cancel the key at once, then clean up.
Add a ~.gitignore~ file with entries such as ~.venv/~, ~.env~ and ~data/~.
? The site is down with "No space left on device". What do you run? :: ~df -h~ to confirm, then ~du -sh /var/log/*~ to find what is large.
? What is the difference between ~git fetch~ and ~git pull~? :: Fetch downloads new commits. Pull downloads them and also merges them into your branch.
? Why use ~revert~ on a shared branch? :: It adds a new commit that undoes the change, so other people's history stays valid.
`;
NOTES.testing=md`
## Why tests matter more in the field
You will change code in front of customers, sometimes on a call. Tests tell you in seconds whether the change broke something else.
## Three levels
- **Unit test:** one function, no network or database. Fast, so write many.
- **Integration test:** your code with a real database or a fake API server. Fewer.
- **End-to-end test:** the full path as a user sees it. Slow, so keep a handful for the most important flows.
## Anatomy of a test: arrange, act, assert
~~~python
def total_with_tax(amount, rate):
    if amount < 0:
        raise ValueError("amount cannot be negative")
    return round(amount * (1 + rate), 2)

def test_adds_tax():
    amount, rate = 200, 0.18                # arrange
    result = total_with_tax(amount, rate)   # act
    assert result == 236.0                  # assert
~~~
Run it with ~pytest -q~. Test names should say what is expected, so a failure reads like a sentence.
## Fixtures: shared set-up
~~~python
import pytest

@pytest.fixture
def csv_file(tmp_path):
    p = tmp_path / "orders.csv"
    p.write_text("id,amount\n1,200\n2,oops\n", encoding="utf-8")
    return p

def test_file_has_two_rows(csv_file):
    assert len(csv_file.read_text().splitlines()) == 3   # header + 2
~~~
~tmp_path~ is a clean temporary folder that pytest gives you for every test.
## Replacing the outside world
Do not call a real payment service in a test. Pass the dependency in, so the test can use a fake one.
~~~python
class FakeSender:
    def __init__(self):
        self.sent = []
    def send(self, phone, text):
        self.sent.append((phone, text))

def remind(patients, sender):
    for p in patients:
        if not p["opted_out"]:
            sender.send(p["phone"], f"Visit tomorrow at {p['time']}")

def test_skips_people_who_opted_out():
    sender = FakeSender()
    remind([{"phone": "1", "time": "10:00", "opted_out": False},
            {"phone": "2", "time": "11:00", "opted_out": True}], sender)
    assert [p for p, _ in sender.sent] == ["1"]
~~~
The same trick works for time: pass in a clock instead of calling ~time.time()~ inside.
## What to test first
1. Money, permissions and anything that sends or deletes.
2. Bad input: empty, missing, very long, wrong type, duplicate, other languages.
3. Edges: zero, one, the last page, month end, leap day.
4. Every bug you have fixed.
## Debugging method
1. **Reproduce** it. Find the smallest input that fails.
2. **Read** the whole error. In Python, the last line names the error, and the lines above show the path.
3. **Guess once.** "I think the date is empty for walk-in patients."
4. **Test the guess** with a log line or debugger. Put ~breakpoint()~ in the code and use ~n~ (next), ~s~ (step in), ~p x~ (print), ~c~ (continue).
5. **Change one thing.** Run again.
6. **Write a test**, then fix.
When you have no idea, cut the problem in half: is the data already wrong at the middle step? ~git bisect~ does the same with commits, to find which one introduced a bug.
## Logging
~~~python
import logging
logging.basicConfig(level=logging.INFO, format="%(asctime)s %(levelname)s %(message)s")
log = logging.getLogger("importer")
log.info("loaded file=%s good=%d bad=%d", "shops.csv", 980, 20)
~~~
Log IDs and counts. Do not log passwords, tokens or personal details.
## Common mistakes
- Testing that a function was called, not that the result is right.
- Tests that depend on each other, or on today's date.
- Chasing 100% coverage while the risky part is untested.
? A test passes alone but fails with others. Likely cause? :: Shared state, such as a global variable, file or database row left by another test.
? Why pass a fake sender instead of using the real one? :: The test is fast, free and repeatable, and no real person receives a message.
`;
NOTES.dsa=md`
## Cost: Big O in plain words
Big O says how the work grows when the input grows.
| Cost | Name | 1,000 items | 1,000,000 items |
| --- | --- | --- | --- |
| O(1) | constant | 1 step | 1 step |
| O(log n) | logarithmic | about 10 | about 20 |
| O(n) | linear | 1,000 | 1 million |
| O(n log n) | sorting | about 10,000 | about 20 million |
| O(n²) | nested loops | 1 million | 1 trillion: too slow |
In practice: if you see a loop inside a loop over the same data, ask whether a dictionary can remove one loop.
## Hashing: the pattern you need most
Find two numbers that add up to a target.
~~~python
def two_sum(nums, target):
    seen = {}                       # value -> position
    for i, n in enumerate(nums):
        if target - n in seen:
            return seen[target - n], i
        seen[n] = i
    return None

print(two_sum([4, 9, 2, 7], 11))    # (1, 2)
~~~
Instead of checking all pairs, remember what you have seen. O(n²) becomes O(n).
## Two pointers
On sorted data, move one pointer from each end. Another use is comparing from both ends, such as a palindrome check.
~~~python
def is_palindrome(s):
    s = [c.lower() for c in s if c.isalnum()]
    i, j = 0, len(s) - 1
    while i < j:
        if s[i] != s[j]:
            return False
        i, j = i + 1, j - 1
    return True
~~~
## Sliding window
For "longest", "shortest" or "most within k", keep a window and move its edges.
~~~python
def longest_unique(s):
    last, start, best = {}, 0, 0
    for i, ch in enumerate(s):
        if ch in last and last[ch] >= start:
            start = last[ch] + 1     # jump past the repeat
        last[ch] = i
        best = max(best, i - start + 1)
    return best

print(longest_unique("abcabcbb"))    # 3
~~~
## Stack and queue
A **stack** is last in, first out: undo, brackets, nested data. A **queue** is first in, first out: jobs and messages. In Python, use a list as a stack and ~collections.deque~ as a queue, because ~list.pop(0)~ is slow.
~~~python
def balanced(text):
    pair, stack = {")": "(", "]": "[", "}": "{"}, []
    for ch in text:
        if ch in "([{":
            stack.append(ch)
        elif ch in pair:
            if not stack or stack.pop() != pair[ch]:
                return False
    return not stack
~~~
## Binary search
On sorted data, halve the range each time. Finding one item among a million takes about 20 steps.
~~~python
def first_at_least(nums, x):
    lo, hi = 0, len(nums)
    while lo < hi:
        mid = (lo + hi) // 2
        if nums[mid] < x:
            lo = mid + 1
        else:
            hi = mid
    return lo      # len(nums) if every value is smaller
~~~
Python has this built in as ~bisect.bisect_left~.
## Linked lists
Each node points to the next one. Learn to reverse a list, find the middle with a slow and a fast pointer, and detect a loop. They are common in interviews and rare in daily work.
## Trees and recursion
A tree is a root with children: folders, company structure, JSON. **Recursion** means a function calls itself on smaller parts, and stops at a base case.
~~~python
def depth(node):
    if node is None:               # base case
        return 0
    return 1 + max(depth(node["left"]), depth(node["right"]))
~~~
## Graphs: BFS and DFS
A graph is things (nodes) with connections (edges): roads, networks, dependencies. **BFS** explores level by level and finds the fewest steps. **DFS** goes deep first, and suits "is there any path?" and dependency order.
~~~python
from collections import deque

def fewest_hops(graph, start, goal):
    queue, seen = deque([(start, 0)]), {start}
    while queue:
        node, hops = queue.popleft()
        if node == goal:
            return hops
        for nxt in graph.get(node, []):
            if nxt not in seen:
                seen.add(nxt)      # mark when added, not when removed
                queue.append((nxt, hops + 1))
    return -1

print(fewest_hops({"Pune": ["Mumbai"], "Mumbai": ["Delhi", "Surat"]}, "Pune", "Delhi"))  # 2
~~~
## Heap
A heap gives you the smallest item quickly. Use it for "top k" and priority jobs: ~heapq.nlargest(10, rows, key=lambda r: r["ms"])~.
## Intervals
Sort by start, then compare neighbours. This covers meeting rooms, bookings and shifts.
~~~python
def merge(intervals):
    out = []
    for start, end in sorted(intervals):
        if out and start <= out[-1][1]:
            out[-1][1] = max(out[-1][1], end)
        else:
            out.append([start, end])
    return out

print(merge([(9, 11), (10, 12), (14, 15)]))   # [[9, 12], [14, 15]]
~~~
## How to solve a problem in an interview
1. **Repeat** it in your own words and give a small example.
2. **Ask** about size, duplicates, empty input, sorted or not.
3. **Say the simple solution** and its cost.
4. **Improve** it. Which pattern fits?
5. **Code** in small steps while talking.
6. **Trace** your example by hand, then an edge case.
7. **State** time and memory.
## Which pattern?
| Clue in the question | Try |
| --- | --- |
| Seen before, count, group | Dictionary or set |
| Sorted array, pairs | Two pointers or binary search |
| Longest or shortest section | Sliding window |
| Nested or matching | Stack |
| Fewest steps | BFS |
| All paths, dependencies | DFS |
| Top k, next most urgent | Heap |
| Overlapping times | Sort and merge |
? Why mark a node as seen when you add it to the queue? :: Otherwise the same node can be added many times before it is processed.
? How do you get the ten largest from a billion numbers? :: Keep a min-heap of size ten and stream through once. Memory stays tiny.
`;
NOTES.ts=md`
## How a web page works
**HTML** is the content, **CSS** is the look, **JavaScript** is the behaviour. **TypeScript** is JavaScript with types that are checked before the code runs.
## JavaScript essentials
~~~js
const rate = 0.18;                    // cannot be reassigned
let total = 0;                        // can change
const orders = [{ id: 1, amount: 200 }, { id: 2, amount: 90 }];

const big = orders.filter(o => o.amount > 100);     // keep some
const ids = orders.map(o => o.id);                  // change each: [1, 2]
const sum = orders.reduce((s, o) => s + o.amount, 0); // combine: 290

const { id, amount } = orders[0];                   // take fields out
const updated = { ...orders[0], amount: 250 };      // copy with a change
const city = orders[0].address?.city ?? "unknown";  // safe when missing
~~~
Use ~===~ and not ~==~, which converts types in surprising ways.
## Async: waiting without freezing
Network calls take time. ~await~ pauses this function while the page stays usable.
~~~js
async function getTickets() {
  const res = await fetch("/api/tickets");
  if (!res.ok) throw new Error("Server said " + res.status);
  return res.json();
}
~~~
Important: ~fetch~ does **not** fail on a 404 or 500. You must check ~res.ok~ yourself.
## TypeScript types
~~~ts
type Status = "open" | "approved" | "rejected";

interface Ticket {
  id: string;
  subject: string;
  status: Status;
  note?: string;          // optional
}

function label(t: Ticket): string {
  return t.subject + " (" + t.status + ")";
}
~~~
If you write ~status: "aproved"~, the editor shows the mistake at once. Avoid ~any~, which switches checking off. Use ~unknown~ and check it.
Types disappear when the code runs, so data from an API can still be wrong. Validate it at the edge, for example with the Zod library.
## React in one page
React builds a page from **components**: functions that return what to show. **State** is data that changes, and changing it redraws the component.
~~~tsx
import { useEffect, useState } from "react";

export function TicketList() {
  const [tickets, setTickets] = useState<Ticket[] | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    getTickets().then(setTickets).catch(e => setError(e.message));
  }, []);                                   // [] = run once, after the first draw

  if (error) return <p role="alert">Could not load tickets. {error}</p>;
  if (!tickets) return <p>Loading…</p>;
  if (tickets.length === 0) return <p>No tickets yet.</p>;
  return (
    <ul>
      {tickets.map(t => <li key={t.id}>{t.subject}</li>)}
    </ul>
  );
}
~~~
Notice all four states: error, loading, empty and success. ~key~ helps React track each row, so use a real ID and not the row number.
Three rules: never change state directly (make a copy), keep state in the lowest shared parent, and calculate what you can instead of storing it twice.
## Quick prototypes in Python
~~~python
import streamlit as st

st.title("Address check")
file = st.file_uploader("Upload a CSV", type="csv")
if file:
    st.write("Rows:", sum(1 for _ in file) - 1)
~~~
Run it with ~streamlit run app.py~. It is excellent for the first week. Move to a real web app when you need roles, fine control or many users.
## Designing a tool people use all day
- Put the next action where the eye already is.
- Support the keyboard: Enter to approve, arrows to move.
- Show the original document beside the extracted data.
- Allow undo instead of asking "are you sure?" every time.
- Use the customer's words, not your database column names.
? Why must you check ~res.ok~? :: ~fetch~ only throws on network failure. A 500 response still counts as a completed request.
? What happens if you store data that could be calculated? :: The two copies can disagree. Keep one source and derive the rest.
`;
NOTES.sql=md`
We use two small tables.
~~~sql
CREATE TABLE customers (id INT PRIMARY KEY, name TEXT, city TEXT);
CREATE TABLE orders (id INT PRIMARY KEY, customer_id INT, amount INT, placed DATE);

INSERT INTO customers VALUES (1,'Asha','Pune'),(2,'Ravi','Delhi'),(3,'Zoya','Pune');
INSERT INTO orders VALUES (10,1,500,'2026-01-05'),(11,1,300,'2026-02-10'),
                          (12,2,900,'2026-01-20'),(13,1,700,'2026-02-15');
~~~
## Select, filter, sort
~~~sql
SELECT id, amount
FROM orders
WHERE amount >= 500 AND placed >= '2026-01-01'
ORDER BY amount DESC
LIMIT 10;
~~~
SQL is **written** in one order and **logically run** in another: FROM and JOIN, WHERE, GROUP BY, HAVING, SELECT, ORDER BY, LIMIT. That is why ~WHERE~ cannot use a name you created in ~SELECT~.
## Joins
| Join | Keeps |
| --- | --- |
| INNER JOIN | Only rows with a match on both sides |
| LEFT JOIN | All rows from the left, with NULL where there is no match |
| FULL JOIN | All rows from both sides |
~~~sql
SELECT c.name, COUNT(o.id) AS orders, COALESCE(SUM(o.amount), 0) AS spent
FROM customers c
LEFT JOIN orders o ON o.customer_id = c.id
GROUP BY c.id, c.name
ORDER BY spent DESC;
~~~
| name | orders | spent |
| --- | --- | --- |
| Asha | 3 | 1500 |
| Ravi | 1 | 900 |
| Zoya | 0 | 0 |
~COUNT(o.id)~ gives Zoya 0. ~COUNT(*)~ would give 1, because her row exists even without an order. This is a favourite interview trap.
**Second trap:** a condition on the right table belongs in ~ON~, not ~WHERE~. ~WHERE o.amount > 100~ removes the NULL rows and turns your left join into an inner join.
## Grouping
~WHERE~ filters rows before grouping. ~HAVING~ filters groups after.
~~~sql
SELECT customer_id, SUM(amount) AS spent
FROM orders
WHERE placed >= '2026-01-01'
GROUP BY customer_id
HAVING SUM(amount) > 1000;
~~~
## CTEs: name your steps
A CTE (common table expression) splits a long query into readable steps.
~~~sql
WITH monthly AS (
  SELECT substr(CAST(placed AS TEXT), 1, 7) AS month, SUM(amount) AS revenue
  FROM orders
  GROUP BY 1
)
SELECT month, revenue,
       revenue - LAG(revenue) OVER (ORDER BY month) AS change
FROM monthly;
~~~
| month | revenue | change |
| --- | --- | --- |
| 2026-01 | 1400 | NULL |
| 2026-02 | 1000 | -400 |
In PostgreSQL you would normally write ~date_trunc('month', placed)~.
## Window functions
~GROUP BY~ squeezes many rows into one. A **window function** calculates across rows but keeps every row.
~~~sql
SELECT customer_id, placed, amount,
       ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY placed DESC) AS newest,
       SUM(amount)  OVER (PARTITION BY customer_id ORDER BY placed)      AS running_total
FROM orders;
~~~
- ~PARTITION BY~ starts again for each customer.
- ~ORDER BY~ inside the window sets the sequence.
- ~ROW_NUMBER~ is always unique. ~RANK~ leaves gaps after ties, and ~DENSE_RANK~ does not.
- ~LAG~ and ~LEAD~ look at the previous and next row.
Use it for: newest record per customer, top three per city, change from last month, running balance.
## NULL
NULL means unknown. ~NULL = NULL~ is not true, so use ~IS NULL~. ~SUM~ and ~AVG~ skip NULLs. ~NOT IN~ returns nothing at all if its list contains a NULL, so prefer ~NOT EXISTS~:
~~~sql
SELECT c.name
FROM customers c
WHERE NOT EXISTS (SELECT 1 FROM orders o WHERE o.customer_id = c.id);   -- Zoya
~~~
## Changing data safely
~~~sql
BEGIN;
UPDATE orders SET amount = 750 WHERE id = 13;
SELECT * FROM orders WHERE id = 13;   -- check first
COMMIT;                               -- or ROLLBACK to undo
~~~
Write the ~WHERE~ first, and run it as a ~SELECT~ to see which rows it touches.
## SQL injection
Never build SQL by joining text from a user. Pass values separately:
~~~python
import sqlite3
con = sqlite3.connect(":memory:")
con.execute("CREATE TABLE users (email TEXT)")
email = "x' OR '1'='1"
rows = con.execute("SELECT * FROM users WHERE email = ?", (email,)).fetchall()
print(rows)    # [] : treated as plain text, so the trick fails
~~~
## Practice set
1. Customers who ordered in January but not in February.
2. The second-highest order for each customer.
3. The share of revenue from each city.
4. Days with no orders. Hint: join from a list of dates.
5. Customers whose spending fell two months in a row.
? Revenue doubled after you added a join. Why? :: One order matched several rows on the other table, so its amount was counted more than once. Aggregate that table first.
? ~WHERE~ or ~HAVING~ for "cities with more than 10 orders"? :: ~HAVING~, because the count exists only after grouping.
`;
NOTES.model=md`
## Start with one sentence per table
Before you create a table, finish this sentence: "One row means one ___." This is called the **grain**.
If a table holds both orders and order items, a sum of order totals will be wrong, because each order appears once per item. Two meanings need two tables.
## Keys
- A **primary key** identifies a row. It is unique and never empty.
- A **foreign key** points to a row in another table. The database then refuses an appointment for a patient who does not exist.
- A **natural key** comes from the business, such as a tax number. A **surrogate key** is one you generate. Use a generated key, and add a unique rule on the natural one, because business values do change.
## Relationships
| Kind | Example | How to store it |
| --- | --- | --- |
| One to many | A doctor has many appointments | ~doctor_id~ in appointments |
| Many to many | Students and courses | A third table, enrolments |
| One to one | User and settings | Same table, or a shared key |
## A worked model
~~~sql
CREATE TABLE patients (
  id          BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  source_id   TEXT NOT NULL UNIQUE,        -- ID in the hospital's old system
  full_name   TEXT NOT NULL,
  phone       TEXT
);
CREATE TABLE appointments (
  id          BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  patient_id  BIGINT NOT NULL REFERENCES patients(id),
  doctor_id   BIGINT NOT NULL,
  starts_at   TIMESTAMPTZ NOT NULL,        -- stored in UTC
  status      TEXT NOT NULL DEFAULT 'booked'
              CHECK (status IN ('booked','arrived','missed','cancelled')),
  UNIQUE (doctor_id, starts_at)            -- no double booking
);
~~~
Look at how much safety is in the table itself: required fields, allowed values, no double booking. Rules in the database hold even when a script skips your app.
## Normalise first
**Normalising** means storing each fact once. If a doctor's phone number sits in 5,000 appointment rows, one change needs 5,000 updates, and some will be missed.
For reports, you may copy data on purpose to make reading fast (**denormalising**). Do it in separate reporting tables that you can rebuild.
A common reporting shape is the **star schema**: a central *fact* table (visits, sales) surrounded by *dimension* tables (date, doctor, clinic).
## History
Ask early: "Do we need to know what it was before?" A price or address changes. Options are to overwrite it, to add rows with ~valid_from~ and ~valid_to~, or to keep an event log. Invoices must keep the price of that day, so copy it onto the invoice line.
## Transactions
A transaction makes several changes succeed or fail together. Moving money needs two updates; half of that is a disaster. The four promises are called **ACID**: atomic (all or nothing), consistent (rules hold), isolated (others do not see half-finished work) and durable (saved means saved).
## Indexes
Without an index, the database reads every row, like looking for a name in an unsorted phone book. An index is a sorted copy of some columns with pointers to the rows.
~~~sql
CREATE INDEX appt_patient_time ON appointments (patient_id, starts_at DESC);

EXPLAIN ANALYZE
SELECT * FROM appointments WHERE patient_id = 42 ORDER BY starts_at DESC LIMIT 5;
~~~
In the output, "Seq Scan" on a large table means that it read everything. "Index Scan" is what you want here.
Rules for indexes:
- Index columns you filter, join and sort by.
- In an index on (a, b), a search on a alone works well. A search on b alone mostly does not.
- A function hides the index: ~WHERE lower(email) = '...'~ needs an index on ~lower(email)~.
- Every index makes writing slower and uses space. Do not index everything.
## Common mistakes
- Storing lists as comma-separated text.
- Local times without a time zone.
- Money as floating point. Use ~NUMERIC~ or whole paise.
- No link back to the source system's ID, which makes errors impossible to trace.
? Why keep raw data untouched? :: If your cleaning rule was wrong, you can run it again from the original.
? A search is slow although the column has an index. Name two causes. :: A function is applied to the column, or the query returns so many rows that reading the whole table is cheaper.
`;
NOTES.messy=md`
## Profile before you promise
Never estimate a project before you have seen the data. Spend one hour on a profile.
~~~python
import pandas as pd

df = pd.DataFrame({
    "name": ["Tata Motors Ltd", "TATA MOTORS LIMITED", None, "Infosys"],
    "pin": ["411001", "411001", "560001", "56001"],
    "joined": ["2026-01-05", "05/01/2026", "2026-02-30", None],
})
report = pd.DataFrame({
    "filled_%": (df.notna().mean() * 100).round(),
    "distinct": df.nunique(),
    "example": df.apply(lambda c: c.dropna().iloc[0]),
})
print(report)
print("bad pins:", df[~df["pin"].str.fullmatch(r"\d{6}")]["pin"].tolist())   # ['56001']
~~~
Check: number of rows, share of blanks, distinct values, smallest and largest, duplicates, odd characters, and whether the totals match a report that the customer trusts.
## The usual suspects
| Problem | Example | Fix |
| --- | --- | --- |
| Dates in mixed order | 03/04/2026 | Ask for the rule for each source. Never guess. |
| Numbers as text | "1,20,000" | Remove separators, then convert |
| Hidden blanks | "N/A", "-", "null", " " | Map them all to empty |
| Wrong encoding | "JosÃ©" | Read the file as UTF-8, or find its real encoding |
| Lost zeros | 01234 became 1234 | Read codes as text |
| Test rows | "TEST TEST", 9999999999 | Agree on a rule and filter |
| Changed meaning | Status 3 meant "closed" until 2024 | Ask the person who was there |
The date problem is the most dangerous, because 03/04 is a valid date both ways. If any value in that source has a first part above 12, you learn the order.
## Clean in clear steps
Keep three layers. **Raw** is exactly what you received. **Clean** has types and names fixed. **Ready** is joined for use. Each step is code, so it can be repeated, and nobody edits by hand.
## Entity resolution, step by step
The question: are "Tata Motors Ltd, 411001" and "TATA MOTORS LIMITED, 411001" the same company?
1. **Normalise.** Lower case, remove punctuation and words such as "Ltd".
2. **Block.** Do not compare every pair: 100,000 records make about 5 billion pairs. Compare only records that share something, such as the same pincode or the same first letters.
3. **Score.** Strong IDs first (tax number, email). Then similar name, plus same address or phone.
4. **Decide.** High score: same. Low: different. Middle: ask a person.
5. **Group.** If A matches B and B matches C, all three form one group. Check large groups, since one bad link can join strangers.
6. **Record.** Save who or what decided, and allow undo.
## Measure it: precision and recall
Label 100 or more pairs by hand, then count.
- **Precision:** of the pairs we called the same, how many really are?
- **Recall:** of the pairs that really are the same, how many did we find?
~~~python
def precision_recall(predicted, actual):
    predicted, actual = set(predicted), set(actual)
    right = len(predicted & actual)
    return right / len(predicted), right / len(actual)

print(precision_recall({(1, 2), (3, 4), (5, 6), (7, 8)}, {(1, 2), (3, 4), (9, 10)}))
# (0.5, 0.6666666666666666)
~~~
Raising the threshold increases precision and lowers recall. Which matters more depends on harm. For patient records, a wrong merge is dangerous, so choose precision and send more pairs to review.
## Telling the customer
Do not say "your data is bad". Say: "12% of supplier records have no tax number. Those will need a manual check. Here are the 40 that carry most of the value." Numbers, effect, next step.
? Why is blocking needed? :: Comparing every record with every other is far too slow. Blocking compares only likely pairs.
? Your matcher has 99% precision and 40% recall. What does that mean? :: Its matches are nearly always right, but it misses more than half of the true duplicates.
`;
NOTES.pipe=md`
## What a pipeline is
A pipeline moves data from a source to a place where it is useful, on a schedule or as events happen. **ETL** transforms data before loading it. **ELT** loads raw data first and transforms it inside the database, which is common today because you keep the raw copy.
## Batch or streaming?
| | Batch | Streaming |
| --- | --- | --- |
| Runs | Every hour or night | All the time |
| Good for | Reports, billing, most business needs | Fraud, live tracking |
| Difficulty | Low | High |
Ask: "What would you do differently if this were one minute fresh instead of one hour?" Often the answer is "nothing", and batch is enough.
## Full or incremental load
A **full load** copies everything every time. It is simple and safe for small tables. An **incremental load** takes only what changed, usually by an ~updated_at~ value called a **watermark**.
~~~python
def sync(fetch_since, upsert, read_mark, save_mark, overlap=300):
    mark = read_mark()                       # seconds, from the last good run
    newest = mark
    for row in fetch_since(mark - overlap):  # look back a little for late rows
        upsert(row)                          # safe to repeat
        newest = max(newest, row["updated_at"])
    save_mark(newest)                        # only after everything worked

store, state = {}, {"mark": 0}
data = [{"id": 1, "updated_at": 100}, {"id": 2, "updated_at": 250}]
for _ in range(2):                           # run it twice
    sync(lambda t: [d for d in data if d["updated_at"] >= t],
         lambda r: store.__setitem__(r["id"], r),
         lambda: state["mark"], lambda m: state.__setitem__("mark", m))
print(len(store), state["mark"])             # 2 250
~~~
Three details make this safe: it looks back a little for late rows, it uses upserts so repeats do no harm, and it saves the mark last. If it crashes halfway, the next run repeats the work.
Incremental loads usually miss **deletes**. Ask the source for a deleted flag, or compare all IDs once a night.
## Idempotency
An operation is idempotent if doing it twice has the same effect as once. "Set status to paid" is idempotent. "Add 500 to balance" is not.
To make a load idempotent: use a stable key from the source, upsert instead of insert, or delete and reload one whole day inside a transaction.
## Backfills
A backfill runs history again, for example after you fix a bug. Make the date a parameter from the start: ~load(day="2026-03-01")~. Then a backfill is a loop, not a new program.
## Data quality checks
Run checks after each load, and stop before bad data reaches users.
~~~python
def check(rows, yesterday_count):
    problems = []
    if len(rows) < 0.5 * yesterday_count:
        problems.append(f"only {len(rows)} rows, yesterday {yesterday_count}")
    ids = [r["id"] for r in rows]
    if len(ids) != len(set(ids)):
        problems.append("duplicate ids")
    blank = sum(1 for r in rows if not r.get("email"))
    if rows and blank / len(rows) > 0.1:
        problems.append(f"{blank} rows without email")
    return problems
~~~
The most useful checks: is it **fresh**, is the **count** normal, are keys **unique**, are required fields **filled**, does the **total** match the source?
## Schema changes
One day the source renames a column. Decide in advance: a new column is logged and ignored, a missing required column stops the load and alerts, and a changed type goes to rejects.
## Scheduling and dependencies
Cron runs a command at a time and is fine for one job. When jobs depend on each other, use an orchestrator such as Airflow, Dagster or Prefect. It handles order, retries, history and alerts.
## Streaming words to know
**Topic:** a named stream. **Consumer:** a reader. **Offset:** how far you have read. **At least once:** you may receive a message twice, so be idempotent. **Dead-letter queue:** where messages go that keep failing, so that one bad message does not block the rest.
? Why save the watermark last? :: If you save it first and then crash, the unprocessed rows are skipped forever.
? The job succeeded but the report shows old data. What check was missing? :: A freshness check on the newest record, not only on whether the job finished.
`;
