// Study content. Each lesson: id (never change: progress is saved on it), t title, h hours, b body, k key points, c code, d exercise, r resource ids
const R={
cs50p:['CS50 Python (Harvard, free)','https://cs50.harvard.edu/python/'],
pytut:['Official Python tutorial','https://docs.python.org/3/tutorial/'],
missing:['The Missing Semester (MIT)','https://missing.csail.mit.edu/'],
progit:['Pro Git, free book','https://git-scm.com/book/en/v2'],
gitgame:['Learn Git Branching, interactive','https://learngitbranching.js.org/'],
pytest:['pytest docs','https://docs.pytest.org/'],
neet:['NeetCode roadmap','https://neetcode.io/roadmap'],
ts:['TypeScript handbook','https://www.typescriptlang.org/docs/handbook/intro.html'],
mdn:['MDN guide to HTTP','https://developer.mozilla.org/en-US/docs/Web/HTTP'],
sqlbolt:['SQLBolt, interactive','https://sqlbolt.com/'],
cs50sql:['CS50 SQL (Harvard, free)','https://cs50.harvard.edu/sql/'],
pg:['PostgreSQL tutorial','https://www.postgresql.org/docs/current/tutorial.html'],
luke:['Use The Index, Luke','https://use-the-index-luke.com/'],
duck:['DuckDB docs','https://duckdb.org/docs/'],
pandas:['10 minutes to pandas','https://pandas.pydata.org/docs/user_guide/10min.html'],
ddia:['Designing Data-Intensive Applications (paid book)','https://dataintensive.net/'],
fastapi:['FastAPI tutorial','https://fastapi.tiangolo.com/tutorial/'],
oauth:['OAuth 2.0 Simplified','https://www.oauth.com/'],
stripe:['Stripe: idempotent requests','https://docs.stripe.com/api/idempotent_requests'],
jitter:['AWS: timeouts, retries and backoff','https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/'],
docker:['Docker: get started','https://docs.docker.com/get-started/'],
gha:['GitHub Actions docs','https://docs.github.com/en/actions'],
factor:['The Twelve-Factor App','https://12factor.net/'],
aws:['AWS Skill Builder','https://skillbuilder.aws/'],
tf:['Terraform tutorials','https://developer.hashicorp.com/terraform/tutorials'],
otel:['OpenTelemetry docs','https://opentelemetry.io/docs/'],
sre:['Google SRE books, free online','https://sre.google/books/'],
owasp:['OWASP Top Ten','https://owasp.org/www-project-top-ten/'],
owaspai:['OWASP GenAI security','https://genai.owasp.org/'],
karpathy:['Neural Networks: Zero to Hero','https://karpathy.ai/zero-to-hero.html'],
hfllm:['Hugging Face LLM course, free','https://huggingface.co/learn/llm-course'],
hfagent:['Hugging Face Agents course, free','https://huggingface.co/learn/agents-course'],
skill:['Anthropic courses (API, MCP, agent skills)','https://anthropic.skilljar.com/'],
cook:['OpenAI Cookbook','https://cookbook.openai.com/'],
dlai:['DeepLearning.AI short courses','https://www.deeplearning.ai/short-courses/'],
agents:['Anthropic: Building effective agents','https://www.anthropic.com/engineering/building-effective-agents'],
ctx:['Anthropic: Context engineering for agents','https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents'],
aevals:['Anthropic: Demystifying evals for AI agents','https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents'],
hamel:['Husain and Shankar: AI evals guide','https://hamel.dev/blog/posts/evals-faq/'],
mcp:['Model Context Protocol docs','https://modelcontextprotocol.io/'],
prag:['Pragmatic Engineer: What are FDEs?','https://newsletter.pragmaticengineer.com/p/forward-deployed-engineers'],
palantir:['Palantir: a day in the life of an FDSE','https://blog.palantir.com/a-day-in-the-life-of-a-palantir-forward-deployed-software-engineer-45ef2de257b1'],
posthog:['PostHog: WTF is an FDE?','https://posthog.com/blog/forward-deployed-engineer'],
road:['roadmap.sh: FDE roadmap','https://roadmap.sh/forward-deployed-engineer'],
mom:['The Mom Test (paid book)','https://www.momtestbook.com/'],
gwrite:['Google technical writing courses, free','https://developers.google.com/tech-writing'],
primer:['System Design Primer, free','https://github.com/donnemartin/system-design-primer'],
aced:['FDE interview guide, round by round','https://www.aced.io/blog/forward-deployed-engineer-interview-the-definitive-2026-guide-fde'],
decomp:['How to answer decomposition questions','https://www.tryexponent.com/blog/decomposition-interview']
};
const r=String.raw;
const STAGES=[
{id:'stage-1',n:'Know the job',goal:'Explain what an FDE does, how it differs from nearby roles, and whether you want it.',
lessons:[
{id:'role',t:'What a forward deployed engineer does',h:2,b:`<p>A forward deployed engineer (FDE) is a software engineer who works directly with one customer at a time. You learn how their business runs, decide what to build, write the code, put it into production inside their systems, and stay until people use it.</p><p>Palantir created the role. AI companies now hire for it because a powerful model does not fix a company's workflow on its own: someone has to connect it to messy data, old systems, security rules and real users.</p><p>A core product engineer builds <b>one capability for many customers</b>. An FDE builds <b>many capabilities for one customer</b>.</p>`,
k:['You own an outcome (claims processed in 2 days, not 9), not a list of tickets.','You write production code. This is not a slides job.','You bring field lessons back so the product gets better.'],d:'Read two of the articles below. Then explain the role to a friend in four sentences, with no jargon.',r:['prag','palantir','posthog']},
{id:'compare',t:'FDE compared with nearby roles',h:1.5,b:`<p>Titles vary a lot between companies, so read the duties and ignore the label. Ask two questions: <i>who writes the production code?</i> and <i>who is responsible after the contract is signed?</i></p>`,
tb:[['Role','Main output','When','Codes daily?'],['FDE','Working system in the customer’s production','Mostly after sale','Yes'],['Software engineer','Product features for everyone','Always','Yes'],['Solutions architect','Designs and guidance','Before and after','Sometimes'],['Sales engineer','Demos and proof of concept','Before sale','Some'],['Consultant','Advice, plans, delivery','Per project','Varies']],
k:['Some “FDE” jobs are really pre-sales or support. Ask what share of the week is coding.','Similar titles worth searching: solutions engineer, customer engineer, implementation engineer, field engineer, deployment engineer.'],d:'Find three job posts with different titles. For each, underline the lines about coding, travel and ownership.',r:['prag','road']},
{id:'cycle',t:'The seven steps of a customer project',h:2,b:`<p>Nearly every engagement follows the same path. Learn it now, because every later stage on this site trains one part of it.</p><ol><li><b>Discover.</b> Watch users work. Find the costly, frequent problem.</li><li><b>Scope.</b> Agree on one problem, one metric, one owner, one date.</li><li><b>Prototype.</b> Show something on real data within days.</li><li><b>Integrate.</b> Connect identity, data sources and existing tools.</li><li><b>Harden.</b> Add tests, evals, monitoring, access control, rollback.</li><li><b>Roll out.</b> Start with a few users, measure, then widen.</li><li><b>Hand over and generalise.</b> Train the owners. Turn repeated work into product.</li></ol>`,
k:['Projects usually fail at steps 1, 4 and 6, not at the coding.','A demo on sample data proves little. A demo on their data changes minds.'],d:'Pick any app you use at a bank, clinic or college. Write one line per step for how you would improve it.',r:['palantir']},
{id:'fit',t:'Is this the right job for you?',h:1.5,b:`<p>Good parts: variety, visible impact, fast learning, closeness to customers and decisions. Hard parts: travel, context switching, unclear requirements, inherited systems and pressure when something breaks in front of a client.</p><p>Travel is real. Recent posts from Anthropic and OpenAI list 25–50% and up to 50%.</p>`,
k:['You will like it if vague problems give you energy.','You may not like it if you want long quiet stretches on one codebase.','Many posts ask for 4 or more years of experience. If you are early, aim first for junior FDE, implementation, solutions or backend roles and move across.'],d:'Write one page: why this role, which industry you know best, and which three skills are weakest today.',r:['posthog','prag']}],
quiz:[
{q:'A customer asks for a dashboard. What do you do first?',o:['Build a quick version so they can react to it','Ask what decision the dashboard would help them make','Send the request to the product team'],a:1,x:'The request is a proposed solution. Find the decision and the pain behind it, then choose what to build.'},
{q:'Which phrase best describes an FDE?',o:['One customer, many capabilities','One capability, many customers','Many customers, many demos'],a:0,x:'Core engineers do the reverse: one capability that serves many customers.'},
{q:'What makes a pilot scope strong?',o:['A long feature list the customer has approved','A flexible end date so quality stays high','One problem with a metric, an owner and a date'],a:2,x:'Without a metric and an owner, nobody can say whether the pilot worked.'}]},

{id:'stage-2',n:'Coding base',goal:'Write clean Python, use Git and the terminal without fear, and solve practical coding problems out loud.',
lessons:[
{id:'python',t:'Python, from zero to useful',h:35,b:`<p>Python is the most common language in FDE job posts. Learn in this order: variables and types, conditions and loops, functions, lists and dictionaries, files, errors, classes, modules, virtual environments, type hints.</p><p>FDE coding is mostly <b>reading messy input, reshaping it and handling bad cases</b>. This small program shows the style to aim for: it keeps good rows, records bad ones and never crashes on one broken line.</p>`,
c:r`import csv
from dataclasses import dataclass
from datetime import date

@dataclass
class Order:
    id: str
    amount: float
    placed: date

def load_orders(path):
    good, bad = [], []
    with open(path, newline="", encoding="utf-8-sig") as f:
        for n, row in enumerate(csv.DictReader(f), start=2):
            try:
                amount = float(row["amount"].replace(",", ""))
                good.append(Order(row["id"].strip(), amount,
                                  date.fromisoformat(row["placed"])))
            except (KeyError, TypeError, ValueError, AttributeError) as e:
                bad.append((n, repr(e)))   # keep the line number
    return good, bad`,
k:['Know dictionaries deeply. They solve a large share of practical problems.','Return the bad rows. Silent data loss destroys customer trust.','Use type hints and small functions with clear names.'],d:'Finish CS50 Python. Then write a script that cleans a messy CSV and prints a summary of what it rejected and why.',r:['cs50p','pytut']},
{id:'shell',t:'Terminal, Linux and Git',h:12,b:`<p>On a customer's server you may have only a terminal. Learn to move around, read logs, search text, check processes and ports, and connect with SSH.</p><p>For Git, learn branches, small commits, pull requests, merge conflicts and undoing mistakes safely.</p>`,
c:r`# What is wrong on this server?
df -h                         # is the disk full?
free -h                       # is memory full?
ps aux --sort=-%mem | head    # who is using it?
ss -ltnp                      # what is listening, on which port?
tail -f app.log | grep ERROR  # watch errors live
curl -i localhost:8000/health # does the app answer?

# Git: undo safely
git switch -c fix/date-parse  # work on a branch
git revert <commit>           # undo a shared commit with a new one
git restore <file>            # discards your edits to this file`,
k:['Use revert, not a history rewrite, on shared branches.','A commit message should say why, not only what.'],d:'Put your CSV project on GitHub with a README, five or more small commits and one pull request.',r:['missing','gitgame','progit']},
{id:'testing',t:'Tests and debugging',h:8,b:`<p>Tests let you change code quickly in front of a customer without fear. Write them for the ugly cases: empty input, missing fields, duplicates, wrong dates, very large files.</p><p>Debug as a scientist would: reproduce the bug, make one guess, change one thing, check. Write down what you ruled out.</p>`,
c:r`import pytest
from orders import parse_amount

@pytest.mark.parametrize("raw, expected", [
    ("1,200.50", 1200.50),
    (" 15 ", 15.0),
    ("0", 0.0),
])
def test_parse_amount(raw, expected):
    assert parse_amount(raw) == expected

def test_rejects_text():
    with pytest.raises(ValueError):
        parse_amount("N/A")`,
k:['Every bug you fix gets a test that would have caught it.','Test behaviour, not private details.'],d:'Add at least ten tests to your CSV project. Break the code on purpose and check that they fail.',r:['pytest']},
{id:'dsa',t:'Data structures, just enough',h:20,b:`<p>FDE coding rounds lean to practical tasks such as parsing, small tools and rate limiters, but some companies still ask standard algorithm questions. Aim for comfort with easy and medium problems.</p><p>Cover: arrays and hashing, two pointers, sliding window, stacks, queues, binary search, linked lists, trees, graphs with BFS and DFS, heaps, intervals. Leave hard dynamic programming until last.</p>`,
c:r`from collections import defaultdict, deque

def build_order(deps):
    """deps: {"app": ["db", "auth"], "auth": ["db"]}"""
    need = {n: set(d) for n, d in deps.items()}
    users = defaultdict(set)
    for n, ds in deps.items():
        for d in ds:
            need.setdefault(d, set())
            users[d].add(n)
    ready = deque(sorted(n for n, d in need.items() if not d))
    order = []
    while ready:
        n = ready.popleft()
        order.append(n)
        for u in sorted(users[n]):
            need[u].discard(n)
            if not need[u]:
                ready.append(u)
    if len(order) != len(need):
        raise ValueError("circular dependency")
    return order`,
k:['Say your plan before you type, and keep talking.','State the time and memory cost without being asked.','Ask about input size and bad input first.'],d:'Solve 60 problems: 25 easy, 35 medium. Do the last 20 out loud with a 35-minute timer.',r:['neet']},
{id:'ts',t:'JavaScript, TypeScript and a simple front end',h:15,b:`<p>Customers judge what they can see. Learn enough TypeScript and React to build a clean internal tool: a table, a form, a detail page, plus loading and error states.</p><p>For quick prototypes, Streamlit or Gradio in Python is fine. For anything staff will use daily, build a proper web app.</p>`,
k:['Always design four states: loading, empty, error, success.','Type the data that comes from APIs, and still validate it at run time.'],d:'Build a one-page review tool: it lists records, lets a user approve or reject each one, and saves the choice.',r:['ts','mdn']}],
quiz:[
{q:'One row in a 50,000-row customer file has a broken date. Your loader should…',o:['Stop, so nobody uses bad data','Skip it quietly and continue','Record the row and reason, and continue'],a:2,x:'Report it with its line number. If the share of bad rows passes an agreed limit, then stop.'},
{q:'You need to undo a commit already on the shared main branch. Use…',o:['git revert','git reset --hard and force push','git commit --amend'],a:0,x:'Revert adds a new commit that undoes the old one, so nobody else’s history breaks.'},
{q:'In a coding round, you are stuck for a minute. Best move?',o:['Stay quiet until you have the answer','Say what you have tried and what you are considering','Switch to another language'],a:1,x:'The interviewer scores your thinking. Silence gives them nothing to score.'}]},

{id:'stage-3',n:'Data and SQL',goal:'Take a messy customer dataset, understand it, clean it and load it safely every day.',
lessons:[
{id:'sql',t:'SQL you will use every week',h:18,b:`<p>Learn select, filter, join, group, subqueries, common table expressions (CTEs) and window functions. Window functions separate beginners from people who can do the job.</p><p>The query below answers a very common need: <i>give me the newest record for each customer</i>.</p>`,
c:r`WITH ranked AS (
  SELECT t.*,
         ROW_NUMBER() OVER (
           PARTITION BY customer_id
           ORDER BY updated_at DESC, id DESC
         ) AS rn
  FROM customer_records t
)
SELECT customer_id, email, status, updated_at
FROM ranked
WHERE rn = 1;`,
k:['A join can multiply rows. Count rows before and after every join.','NULL is not equal to anything, even NULL. Use IS NULL.','LEFT JOIN plus a WHERE on the right table quietly becomes an inner join.'],d:'Finish SQLBolt and CS50 SQL weeks 0–3. Then write 15 queries on a public dataset, five with window functions.',r:['sqlbolt','cs50sql','pg']},
{id:'model',t:'Data modelling and indexes',h:8,b:`<p>Before you design tables, ask: <b>what does one row mean?</b> Most reporting errors come from mixing two meanings in one table.</p><p>Learn primary and foreign keys, one-to-many and many-to-many links, transactions, and how indexes speed up reads but slow writes. Use <code>EXPLAIN</code> to see what the database really does.</p>`,
k:['Store raw data untouched, then build clean tables from it.','Keep the source system’s ID next to your own.','Store times in UTC and show them in the user’s zone.'],d:'Model a hospital appointment system: patients, doctors, slots, visits, bills. Explain each table’s “one row means…” sentence.',r:['pg','luke']},
{id:'messy',t:'Messy data and matching records',h:9,b:`<p>Real data has five spellings of one company, three date formats and test records mixed with real ones. Profile it before you promise anything: row counts, share of blanks, distinct values, minimum and maximum, duplicates.</p><p><b>Entity resolution</b> means deciding which records are the same person or company. Go in steps: normalise, match on strong IDs, then on several weak fields with a score, and send uncertain pairs to a human.</p>`,
c:r`import re
from difflib import SequenceMatcher

DROP = {"pvt", "private", "ltd", "limited", "inc", "llc", "co"}

def norm(name):
    words = re.sub(r"[^a-z0-9 ]", " ", name.lower()).split()
    return " ".join(w for w in words if w not in DROP)

def decide(a, b):
    if a.get("tax_id") and a.get("tax_id") == b.get("tax_id"):
        return "same"
    s = SequenceMatcher(None, norm(a["name"]), norm(b["name"])).ratio()
    if s > 0.93 and a.get("pin") == b.get("pin"):
        return "same"
    return "review" if s > 0.80 else "different"`,
k:['Set thresholds from labelled examples, not by feel.','A wrong merge is usually worse than a missed one. Make merges reversible.','Show the customer their own data problems early, kindly, with counts.'],d:'Take two overlapping lists (for example, companies from two sources). Match them and measure precision and recall on 100 hand-labelled pairs.',r:['pandas','duck']},
{id:'pipe',t:'Pipelines that can run twice',h:10,b:`<p>A pipeline will fail halfway one night. The fix is <b>idempotency</b>: running it again gives the same result, with no duplicates.</p><p>Learn batch and streaming, incremental loads, backfills, schema changes and data quality checks. An upsert is the basic tool.</p>`,
c:r`INSERT INTO orders (source_id, amount, status, updated_at)
VALUES (%s, %s, %s, %s)
ON CONFLICT (source_id) DO UPDATE
SET amount     = EXCLUDED.amount,
    status     = EXCLUDED.status,
    updated_at = EXCLUDED.updated_at
WHERE orders.updated_at < EXCLUDED.updated_at;  -- ignore stale data`,
k:['Alert when data is late, not only when a job crashes.','Check row counts and totals against the source on every run.','Late and out-of-order records are normal. Plan for them.'],d:'Build a daily job that pulls a public API into Postgres. Kill it midway, run it again, and prove there are no duplicates.',r:['duck','ddia']}],
quiz:[
{q:'After a join, revenue doubled. Most likely cause?',o:['The database has a rounding bug','A one-to-many match repeated the rows','An index is missing'],a:1,x:'If one order matches two rows on the other side, its amount is counted twice. Aggregate first or fix the key.'},
{q:'What does idempotent mean for a data load?',o:['Running it again leaves the same result','It runs in under a second','It never needs to be retried'],a:0,x:'That is why you can safely retry after a failure.'},
{q:'You are 85% sure two patient records are the same person. You should…',o:['Merge them to clean the list','Ignore the match','Send the pair to a person for review'],a:2,x:'In health data a wrong merge can harm someone. Uncertain pairs go to review.'}]},

{id:'stage-4',n:'APIs and integration',goal:'Connect systems that were never meant to talk to each other, and keep them connected.',
lessons:[
{id:'http',t:'HTTP and good API habits',h:6,b:`<p>Know the methods (GET, POST, PUT, PATCH, DELETE), headers, status codes, JSON, pagination and timeouts.</p><p>Status codes tell you who must act: <b>4xx</b> means fix the request, <b>5xx</b> means the server failed. 401 means “who are you?”, 403 means “I know you, and no”, 429 means “slow down”.</p>`,
k:['Set a timeout on every call. Many libraries wait far too long by default.','Loop until the last page, and test with more than one page.','Log a request ID so both companies can trace the same call.'],d:'Call a public API with curl, then Python. Handle paging, a timeout and a 429.',r:['mdn']},
{id:'fastapi',t:'Build your own service',h:14,b:`<p>FastAPI is a quick way to build a typed Python API. Learn request validation, dependency injection, background jobs, database sessions and automatic docs.</p>`,
c:r`from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, Field

app = FastAPI()
TICKETS = {}   # swap for a database

class TicketIn(BaseModel):
    external_id: str = Field(min_length=1, max_length=64)
    subject: str = Field(min_length=1, max_length=200)
    priority: int = Field(ge=1, le=4)

@app.get("/health")
def health():
    return {"ok": True}

@app.put("/tickets/{external_id}")
def upsert(external_id: str, body: TicketIn):
    if external_id != body.external_id:
        raise HTTPException(422, "ID in path and body differ")
    created = external_id not in TICKETS
    TICKETS[external_id] = body.model_dump()
    return {"created": created}`,
k:['Validate at the edge, then trust your types inside.','Move slow work to a queue and return 202 with a job ID.','Never return raw internal errors to a caller.'],d:'Build a ticket API with Postgres, tests, paging and a generated docs page.',r:['fastapi']},
{id:'auth',t:'Login, SSO and permissions',h:10,b:`<p>Enterprise projects often stall here, so learn it early. <b>Authentication</b> is who you are. <b>Authorisation</b> is what you may do.</p><ul><li><b>API key:</b> simple, one secret, easy to leak.</li><li><b>OAuth 2.0:</b> an app gets limited access without seeing the password.</li><li><b>OpenID Connect and SAML:</b> single sign-on with the company account.</li><li><b>SCIM:</b> creates and removes users automatically.</li><li><b>RBAC:</b> permissions by role.</li></ul>`,
k:['Ask about SSO, data access and security review in week one. Approvals take longer than code.','Give each service the least access it needs.','Keep secrets in a secret manager, never in Git or chat.'],d:'Add “sign in with Google” or another provider to your ticket app, with two roles: viewer and editor.',r:['oauth']},
{id:'resilient',t:'Retries, rate limits and webhooks',h:10,b:`<p>Networks fail. Retry only what is safe to repeat, wait longer each time, add randomness, and stop after a limit.</p><p>Webhooks are calls <i>into</i> your system. Verify the signature, save the event, answer quickly, then process it in the background. Expect duplicates and wrong order.</p>`,
c:r`import random, time, requests

RETRY = {429, 500, 502, 503, 504}

def get_json(url, tries=5, base=0.5, cap=20):
    for i in range(tries):
        wait = random.uniform(0, min(cap, base * 2 ** i))
        try:
            res = requests.get(url, timeout=(3, 15))
        except (requests.ConnectionError, requests.Timeout):
            if i == tries - 1:
                raise
        else:
            if res.status_code not in RETRY or i == tries - 1:
                res.raise_for_status()
                return res.json()
            after = res.headers.get("Retry-After", "")
            if after.isdigit():
                wait = int(after)
        time.sleep(wait)`,
c2:r`import time

class TokenBucket:
    """Allow short bursts, but hold a steady average rate."""
    def __init__(self, rate, capacity, clock=time.monotonic):
        self.rate, self.capacity, self.clock = rate, capacity, clock
        self.tokens, self.last = capacity, clock()

    def allow(self, cost=1):
        now = self.clock()
        self.tokens = min(self.capacity,
                          self.tokens + (now - self.last) * self.rate)
        self.last = now
        if self.tokens >= cost:
            self.tokens -= cost
            return True
        return False`,
k:['Send an idempotency key when a repeat could charge or create twice.','Be ready to write a rate limiter in an interview.','Put failed messages in a dead-letter queue that someone checks.'],d:'Write both programs from memory. Then test the bucket with a fake clock, without sleeping.',r:['jitter','stripe']},
{id:'legacy',t:'Working with enterprise systems',h:8,b:`<p>You will meet Salesforce, SAP, ServiceNow, SharePoint, Snowflake, Oracle, nightly CSV files over SFTP, and one old system only Ramesh understands.</p><p>Choose the calmest route that works, in this order: official API, database replica (read only), change feed, scheduled file export, and screen automation last.</p>`,
k:['Find the person who knows the old system. Treat them very well.','Never run heavy queries on a live production database. Ask for a replica.','Write down each system’s owner, limits, refresh time and test environment.'],d:'Join a free developer account for Salesforce or ServiceNow and sync its records with your ticket app.',r:['ddia']}],
quiz:[
{q:'An API returns 403. What is the best next step?',o:['Retry with backoff','Check what this account is allowed to do','Increase the timeout'],a:1,x:'403 means the server knows who you are and refuses. Repeating the call will not help.'},
{q:'A webhook for the same payment arrives twice. Your system should…',o:['Recognise the event ID and process it once','Process both, then refund one','Reject webhooks from that sender'],a:0,x:'Most senders promise “at least once”, so duplicates are normal.'},
{q:'When should you raise SSO and security review?',o:['After the demo works','Just before launch','In the first week'],a:2,x:'Approvals depend on other people’s calendars. Start them while you build.'}]},

{id:'stage-5',n:'Deploy and operate',goal:'Put a service into a customer’s environment, watch it, and fix it when it breaks.',
lessons:[
{id:'docker',t:'Docker',h:10,b:`<p>A container packs your app with everything it needs, so it runs the same on your laptop and on their server. Learn images, layers, volumes, networks and Compose.</p>`,
c:r`FROM python:3.13-slim
WORKDIR /app

# Dependencies first: this layer is cached between code changes
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY . .
RUN useradd --create-home appuser
USER appuser

EXPOSE 8000
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]`,
k:['Do not run as root. Do not bake secrets into the image.','Pin versions so a rebuild next month gives the same result.','Some customers have no internet on their servers. Learn docker save and docker load.'],d:'Containerise your ticket app and Postgres with one Compose file. A friend should be able to run it with one command.',r:['docker']},
{id:'cloud',t:'Cloud and networking basics',h:16,b:`<p>Learn one cloud well (AWS, Azure or Google Cloud) and the ideas carry over: compute, object storage, managed databases, identity and access, private networks, load balancers, DNS and TLS.</p><p>Know the three places your software may run: <b>your cloud</b> (easiest), <b>the customer's cloud account</b> (common), and <b>on their own servers</b> (hardest, common in banks and government).</p>`,
k:['Many “the app is down” problems are DNS, firewall, certificate or permission problems.','Work from the outside in: DNS, port, TLS, HTTP, app, database.','Set a billing alert before you create anything.'],d:'Deploy your app with a private database, HTTPS and a billing alert. Draw the network on one page.',r:['aws','factor']},
{id:'cicd',t:'Automated releases and infrastructure as code',h:9,b:`<p>Every change should be tested and shipped the same way. Learn GitHub Actions for the pipeline and Terraform for infrastructure, so you can recreate a customer environment instead of remembering it.</p>`,
c:r`name: ci
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-python@v5
        with:
          python-version: "3.13"
      - run: pip install -r requirements.txt
      - run: pytest -q`,
k:['Practise the rollback before launch day.','Use feature flags to release to five users first.','Database changes: add new, move data, switch reads, then remove old.'],d:'Make tests run on each pull request, then deploy automatically when main changes. Roll back once on purpose.',r:['gha','tf']},
{id:'observe',t:'Logs, metrics, traces and incidents',h:8,b:`<p>You need to know about a problem before the customer calls. <b>Logs</b> say what happened, <b>metrics</b> say how often, <b>traces</b> say where the time went.</p><p>In an incident: tell people, stop the harm (roll back or switch off), then find the cause. Afterwards write a short review that blames the system, not a person.</p>`,
k:['Watch four signals: latency, traffic, errors and saturation.','Also watch one business signal, such as “claims processed today”.','Give updates on a fixed rhythm, even when the update is “still investigating”.'],d:'Add structured logs and one dashboard. Break your app, fix it, and write a one-page incident review.',r:['sre','otel']},
{id:'secure',t:'Security, privacy and compliance',h:7,b:`<p>You are a guest in someone's systems. Learn the OWASP Top Ten, encryption in transit and at rest, audit logs, data retention and least access.</p><p>Know the names you will hear: SOC 2 and ISO 27001 (security controls), GDPR (EU privacy), DPDP Act (India privacy), HIPAA (US health data), PCI DSS (card data). You need not be a lawyer, but you must know when to bring one in.</p>`,
k:['Ask where data may be stored and who may see it before you copy one row.','Never put customer data on your laptop or in a public tool without written approval.','Use made-up or masked data for demos.'],d:'Write a one-page security summary of your app: data held, access, encryption, logs, deletion.',r:['owasp']}],
quiz:[
{q:'A release breaks the customer’s app. First technical action?',o:['Find the root cause','Write a hotfix','Roll back to the last good version'],a:2,x:'Stop the harm first. You can investigate calmly once users are working again.'},
{q:'The app works on your laptop but times out in the customer’s network. Check first…',o:['DNS, firewall rules and certificates','The Python version','The size of the database'],a:0,x:'Work from the outside in. Customer networks usually block outgoing traffic by default.'},
{q:'You want real data for a demo at home. You should…',o:['Copy a small sample','Use masked or made-up data','Ask a friendly user to email it'],a:1,x:'Even a small copy can break the contract and the law.'}]},

{id:'stage-6',n:'AI systems',goal:'Build an AI feature that works on real cases, and prove it with numbers.',
lessons:[
{id:'llm',t:'How language models behave',h:10,b:`<p>A language model predicts the next token from everything in its context. From that follow the facts you need at work: it can be confidently wrong, it only knows what it was trained on or given, output varies between runs, and long inputs cost more time and money.</p><p>Explain it to a customer like this: <i>“Treat it like a fast, well-read new colleague. Give it the right documents, clear instructions and someone to check important work.”</i></p>`,
k:['Know these words: token, context window, temperature, embedding, fine-tuning, hallucination.','Try a better prompt first, then better context, then tools. Fine-tuning comes late.','Choose the smallest model that passes your tests.'],d:'Watch the first Zero to Hero video. Then write a half-page explanation for a hospital manager.',r:['karpathy','hfllm']},
{id:'prompt',t:'Prompts and structured output',h:8,b:`<p>A good prompt states the task, gives the needed context, shows a few examples, defines the output format and says what to do when unsure. Keep prompts in version control and test them like code.</p><p>For software, ask for JSON that fits a schema, validate it, and retry once with the error message. Below, <code>call_model</code> stands for any provider's API.</p>`,
c:r`from typing import Literal
from pydantic import BaseModel, ValidationError

class Claim(BaseModel):
    policy_no: str | None
    amount: float | None
    category: Literal["medical", "motor", "travel", "unclear"]
    evidence: str      # exact words copied from the document

PROMPT = """Extract the claim details from the document.
Use null for anything not stated. Do not guess.
Copy the supporting words into "evidence".
Reply with JSON only, matching this schema:
{schema}

<document>
{doc}
</document>"""

def extract(doc, call_model):
    prompt = PROMPT.format(schema=Claim.model_json_schema(), doc=doc)
    for _ in range(2):
        raw = call_model(prompt)
        try:
            claim = Claim.model_validate_json(raw)
            if claim.evidence in doc:
                return claim
            problem = "evidence was not copied exactly"
        except ValidationError as e:
            problem = str(e)
        prompt += f"\n\nYour last reply failed: {problem}. Try again."
    return None        # send to a person`,
k:['Always give the model a way to say “I don’t know”.','Ask for the evidence, then check it with code.','Have a human path for every failure.'],d:'Extract five fields from 50 varied documents. Record accuracy for each field, not one overall number.',r:['skill','cook']},
{id:'rag',t:'Search over company documents (RAG)',h:14,b:`<p>Retrieval-augmented generation finds the right passages first, then asks the model to answer from them with sources. The steps: collect, clean, split, index, retrieve, rerank, answer, cite.</p><p>Most bad answers are <b>bad retrieval</b>. Test search on its own before you touch the prompt. Combining keyword search (good for codes and names) with vector search (good for meaning) is a strong default.</p>`,
c:r`def fuse(rankings, k=60):
    """Reciprocal rank fusion: merge keyword and vector results."""
    score = {}
    for ranking in rankings:
        for pos, doc_id in enumerate(ranking, start=1):
            score[doc_id] = score.get(doc_id, 0) + 1 / (k + pos)
    return sorted(score, key=score.get, reverse=True)

def recall_at_k(found, relevant, k=5):
    """What share of the correct passages did search bring back?"""
    return len(set(found[:k]) & set(relevant)) / len(relevant)`,
k:['Apply the user’s document permissions during search, not after the answer.','Split by headings and tables, not only by length.','Plan for old versions: the 2019 policy must not beat the 2026 one.'],d:'Build a question-answering tool over 100+ pages. Write 40 questions with known sources and report recall at 5.',r:['dlai','hfllm','cook']},
{id:'agents',t:'Tools, agents and MCP',h:14,b:`<p>A model with tools can look things up and take actions. A <b>workflow</b> follows steps you wrote. An <b>agent</b> chooses its own steps. Start with the simplest design that works, and use an agent only when the path truly cannot be known in advance.</p><p>The Model Context Protocol (MCP) is an open standard for giving models access to tools and data. It appears in FDE job posts, so build at least one server.</p>`,
c:r`def run_agent(task, call_model, tools, max_steps=8):
    messages = [{"role": "user", "content": task}]
    for _ in range(max_steps):
        reply = call_model(messages, tools)
        messages.append(reply.as_message())
        if not reply.tool_calls:
            return reply.text
        for call in reply.tool_calls:
            tool = tools.get(call.name)
            if tool is None:
                result = f"Unknown tool: {call.name}"
            elif tool.needs_approval and not ask_human(call):
                result = "A person declined this action."
            else:
                try:
                    result = tool.run(**call.args)
                except Exception as e:
                    result = f"Error: {e}"
            messages.append(tool_result(call.id, result))
    return "Stopped: step limit reached. Handing to a person."`,
k:['Give few tools, with clear names and clear error messages.','Require approval for anything that sends, pays or deletes.','Always set limits on steps, time and cost.'],d:'Build an MCP server for your ticket app with search, read and create. Let a model use it with approval on create.',r:['agents','mcp','hfagent','ctx']},
{id:'evals',t:'Evals: proving that it works',h:16,b:`<p>This is one of the most valued FDE skills. An eval is a test for behaviour that varies. Without it, every change is a guess and every customer conversation is an opinion.</p><ol><li>Collect 50–100 real cases, including ugly ones.</li><li>Read the outputs yourself and write notes on each failure.</li><li>Group the failures and count them. Fix the biggest group.</li><li>Turn each group into a pass or fail check. Use code where a rule works.</li><li>Use a model as judge only for matters of judgement, and compare it with human labels first.</li><li>Run it on every change, and keep sampling live traffic.</li></ol>`,
c:r`def run_eval(cases, system, checks):
    results = []
    for case in cases:
        out = system(case["input"])
        results.append({"id": case["id"],
                        **{n: bool(f(out, case)) for n, f in checks.items()}})
    total = len(results)
    for name in checks:
        ok = sum(r[name] for r in results)
        print(f"{name:20} {ok}/{total}  {ok / total:.0%}")
    return [r for r in results if not all(r[n] for n in checks)]

checks = {
    "right_policy":  lambda out, c: out["policy"] == c["policy"],
    "cites_source":  lambda out, c: out["source"] in c["valid_sources"],
    "refuses_when_due": lambda out, c: out["refused"] == c["should_refuse"],
}`,
k:['Pass or fail beats a 1–5 score. It forces a clear definition.','Agree on “good enough” with the customer before you build.','Compare with how people do today, not with perfection.'],d:'Write an eval for your RAG tool. Improve it in three rounds and keep a table of what changed and what the score did.',r:['hamel','aevals']},
{id:'aiprod',t:'AI in production: cost, speed and safety',h:10,b:`<p>Work out cost per task before launch. Example: 10,000 tasks a day × 5,000 input tokens is 50 million input tokens a day, before output. Reduce it with smaller models, caching, shorter context and batch jobs.</p><p><b>Prompt injection</b> is when text in a document or web page tries to give the model orders. There is no complete fix, so limit what the model can do: least access, approval for risky actions, and no path from untrusted text to private data and an outside channel at once.</p>`,
k:['Stream long answers. Show progress for long jobs.','Log inputs, outputs, model version and prompt version, within the privacy rules.','Test your suite again before moving to a new model.'],d:'Add cost and latency per request to your dashboard. Then plant a malicious instruction in a document and see what happens.',r:['owaspai','ctx']}],
quiz:[
{q:'Your document assistant gives wrong answers. What do you check first?',o:['Whether search returned the right passages','Whether to fine-tune the model','Whether to raise the temperature'],a:0,x:'If the right passage never reached the model, no prompt can fix the answer.'},
{q:'When is an agent the right choice?',o:['Whenever the task uses AI','When the customer asks for one by name','When the steps cannot be known in advance'],a:2,x:'If you can draw the steps, a workflow is cheaper, faster and easier to test.'},
{q:'You use a model to grade answers. What must you do first?',o:['Use the largest model available','Compare its grades with human labels','Ask it for scores from 1 to 10'],a:1,x:'An unchecked judge gives you confident numbers that may mean nothing.'}]},

{id:'stage-7',n:'Customer craft',goal:'Run a discovery meeting, break down a vague problem, and give bad news well.',
lessons:[
{id:'discover',t:'Discovery: find the real problem',h:8,b:`<p>People describe solutions. Your job is to find the problem. Ask about the past and about real events, not opinions about the future.</p><ul><li>“Walk me through the last time this happened.”</li><li>“What did you do next? Who else was involved?”</li><li>“How often? How long does it take? What does a mistake cost?”</li><li>“What have you tried already?”</li><li>“If this worked perfectly, what would you stop doing?”</li></ul><p>Then watch someone do the work. The sticky notes and the private spreadsheet are your real requirements.</p>`,
k:['Talk to the person who does the work, not only the person who pays.','Repeat what you heard and ask “what did I get wrong?”','Avoid “would you use this?” People say yes to be kind.'],d:'Interview three people about a frustrating task at work. Write one page for each: steps, time, pain, workaround.',r:['mom']},
{id:'decompose',t:'Decomposition: break down a vague problem',h:10,b:`<p>This is the core FDE skill and often the deciding interview round. Use this order every time:</p><ol><li><b>Goal.</b> What outcome matters, and how is it measured?</li><li><b>People.</b> Who uses it, who decides, who could block it?</li><li><b>Today.</b> How does the work flow now? Where does it wait or fail?</li><li><b>Data.</b> What exists, where, how fresh, how reliable?</li><li><b>Pieces.</b> Split the work into three to five parts with clear inputs and outputs.</li><li><b>First slice.</b> The smallest version one real user could use in two weeks.</li><li><b>Risks.</b> What would make this fail, and how will you test that early?</li></ol>`,
k:['Do not name a technology in the first ten minutes.','Say your assumptions aloud and mark the riskiest one.','End with a recommendation, not a list of options.'],d:'Do all six cases in the Cases section. Give yourself 45 minutes for each, out loud.',r:['decomp','aced']},
{id:'scope',t:'Scoping, planning and saying no',h:6,b:`<p>A scope document protects both sides. Keep it to a page: problem, metric with today's number, what is in, what is out, who provides what, dates and how you will decide.</p><p>When new requests arrive, do not refuse flatly. Show the trade: <i>“We can add that. It moves the launch from the 12th to the 26th, or we drop the export. Which do you prefer?”</i></p>`,
k:['The “out of scope” list prevents most arguments.','List what you need from the customer, with names and dates.','Give ranges, and say what would change them.'],d:'Fill in the scope template for your capstone project. Ask someone to find three unclear lines.',r:['gwrite']},
{id:'commun',t:'Writing, demos and difficult talks',h:8,b:`<p><b>Writing:</b> start with the conclusion. Busy people read two lines.</p><p><b>Demos:</b> tell one user's story, use their words and data, reach the useful moment in three minutes, and have a recording ready in case the network fails.</p><p><b>Bad news:</b> tell them early and directly: what happened, what it affects, what you are doing, what you need, when they will hear next. No excuses and no blame.</p>`,
k:['Adjust for the listener: risk and money for leaders, steps and time for users, interfaces and failure cases for engineers.','Never promise in a meeting what you have not checked. Say “I’ll confirm by tomorrow at 3.”','When someone is angry, understand first and explain second.'],d:'Record a five-minute demo. Watch it, cut it to three, and record again. Practise telling a “customer” that launch slips two weeks.',r:['gwrite']},
{id:'politics',t:'Stakeholders, adoption and product feedback',h:5,b:`<p>A tool nobody uses has failed, however good the code is. Map four people early: the <b>sponsor</b> (pays), the <b>champion</b> (pushes for you), the <b>user</b> (does the work) and the <b>gatekeeper</b> (security, legal or IT).</p><p>Some users will worry that you are replacing them. Listen, be honest, and involve them in design. Then bring patterns home: after the third customer needs the same thing, it belongs in the product.</p>`,
k:['Plan training, support and a named owner before you leave.','Track weekly active users, not logins created.','Send product feedback with evidence: who, how often, what it cost, your workaround.'],d:'Draw a stakeholder map for a project you know. Write what each person wants and what they fear.',r:['prag']}],
quiz:[
{q:'Which question gives the most reliable answer?',o:['“Would you use a tool like this?”','“Do you think AI could help your team?”','“Walk me through the last time this went wrong.”'],a:2,x:'Past events are facts. Opinions about the future are usually politeness.'},
{q:'Mid-project, the sponsor asks for a large extra feature. You…',o:['Show the effect on date or scope and let them choose','Agree, and work weekends','Say it is not in the contract'],a:0,x:'Make the trade visible. It keeps trust and keeps the decision with the right person.'},
{q:'You will miss the deadline by a week. When do you say so?',o:['When you are fully certain','As soon as it is likely, with a plan','At the next scheduled review'],a:1,x:'Early news leaves the customer with options. Late news leaves only anger.'}]},

{id:'stage-8',n:'Field ready',goal:'Design enterprise systems, finish a capstone, and pass the interview loop.',
lessons:[
{id:'sysdes',t:'System design for a real customer',h:18,b:`<p>FDE design rounds ask you to deploy something for a specific company, not to design a social network. Start with the smallest working version, then harden it.</p><ol><li>Confirm users, volume, speed, data limits and where it must run.</li><li>Draw the path of one request from start to finish.</li><li>Add storage, queues and integrations, with reasons.</li><li>Cover login, permissions and audit.</li><li>For AI: evals, human review, fallback and cost.</li><li>Cover failure, monitoring, rollout and rollback.</li></ol>`,
k:['Do quick sums aloud: 50,000 documents a day is about 0.6 a second on average, with peaks far higher.','Boring technology the customer already runs beats a perfect new one.','Say what you would leave out of version one.'],d:'Design four systems on paper: document intake, support assistant, fraud alerts, data sync. 45 minutes each.',r:['primer','ddia']},
{id:'cap',t:'Capstone: a full deployment for a real user',h:40,b:`<p>Find a real organisation: a clinic, a shop, an NGO, a college office or a small manufacturer. Solve one problem for them, from discovery to daily use. This stands in for the customer experience that most job posts ask for.</p><p>Get written permission for any data, and stay out of anything safety-critical.</p>`,
k:['Proof to collect: before and after numbers, number of weekly users, and a short written comment they agree to share.','Publish a case study: problem, constraints, decisions, result, what you would change.','An honest small result beats a large vague claim.'],d:'Finish it. Use the scope, weekly update and handover templates on this site for real.',r:['gwrite']},
{id:'loop',t:'The interview loop',h:16,b:`<p>One 2026 guide describes five to eight stages over about three to six weeks. Prepare each one separately.</p>`,
tb:[['Round','Typical time','What to show'],['Recruiter','30 min','Why FDE, why this company'],['Hiring manager','45–60 min','Ownership and judgement in one or two projects'],['Practical coding','60 min','Clean code on messy input, thinking aloud'],['System design','60 min','A real deployment, with failure and rollout'],['Decomposition case','45–60 min','Structure, good questions, a small first slice'],['Client role-play','45 min','Calm, honest, no false promises'],['Behavioural','45–60 min','Your own actions, conflicts and failures'],['Take-home, at some','4–8 hours','Working system, evals, clear README']],
k:['Jumping to a solution is the classic way to fail the case round.','Say “I” for your work, not “we”.','Palantir stresses open-ended problems. OpenAI and Anthropic tend to include practical AI tasks.'],d:'Do eight mock interviews: two coding, two design, three cases, one role-play. Record them and note one fix each time.',r:['aced','decomp']},
{id:'apply',t:'Resume, portfolio and applying',h:8,b:`<p>Rewrite each resume line as: <b>problem, what you did, result with a number</b>.</p><p>Weak: “Worked on Python scripts for the data team.”<br>Strong: “Replaced a 3-hour daily spreadsheet task with a checked pipeline, used by 6 staff, errors down from about 12 a week to 1.” (Example only. Use your own true numbers.)</p><p>Your portfolio needs two or three finished projects with live demos and case studies, not fifteen tutorials.</p>`,
k:['Prepare six stories: ambiguity, conflict, failure, tight deadline, unhappy customer, learning fast.','Apply in small batches of ten, each adjusted to the post, and track replies.','Ask for referrals with a specific note and a link to one strong project.'],d:'Finish one resume, one portfolio page, six written stories and your first ten applications.',r:['road','aced']}],
quiz:[
{q:'In a case round you are told: “Reduce delays at an airport.” You start with…',o:['A machine learning model to predict delays','Questions about which delays, for whom, and how they are measured','A list of data sources'],a:1,x:'Define the outcome first. Everything else depends on it.'},
{q:'Which resume line is strongest?',o:['Cut invoice entry from 20 to 4 minutes for 9 staff','Responsible for invoice automation','Expert in Python, AWS, Docker and AI'],a:0,x:'It shows the problem, the result and who benefited.'},
{q:'In a role-play the “customer” demands a feature by Friday that you doubt is possible. You…',o:['Agree, to keep them happy','Refuse and explain why','Ask what Friday is for, and offer a smaller version you can stand behind'],a:2,x:'Find the need behind the date, then commit only to what you can deliver.'}]}
];
