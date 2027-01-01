// DSA subject, part 1. Lessons: id (never change), t title, h hours, b summary, k key points, d exercise, r resource ids, p practice problems [name, leetcode slug, level E/M/H]
Object.assign(R,{
pyviz:['Python Tutor: watch your code run','https://pythontutor.com/'],
visu:['VisuAlgo: algorithm animations','https://visualgo.net/en'],
cp:['cp-algorithms: detailed explanations','https://cp-algorithms.com/'],
pytime:['Python time complexity table','https://wiki.python.org/moin/TimeComplexity']});
const DSA={id:'dsa',n:'DSA',goal:'Understand every core data structure and algorithm, see it move step by step, and solve interview problems with a clear method.',lessons:[
{id:'ds-start',t:'Big O and how to solve any problem',h:4,b:'<p>DSA means choosing a good way to store data (data structure) and a good sequence of steps (algorithm). Big O tells you how the work grows when the input grows.</p>',
k:['Count how work grows, not seconds.','Read the limits in the question: they tell you which speed is needed.','Simple solution first, then improve.'],d:'Write the Big O of ten functions from your own code. Check each one by timing it with n, 2n and 4n.',r:['pytime','pyviz','neet'],
p:[['Contains Duplicate','contains-duplicate','E'],['Fizz Buzz','fizz-buzz','E'],['Running Sum of 1d Array','running-sum-of-1d-array','E'],['Missing Number','missing-number','E']]},
{id:'ds-array',t:'Arrays and strings',h:5,b:'<p>An array keeps items side by side in memory. So you can jump to any position at once, but adding or removing in the middle means moving everything behind it.</p>',
k:['Reading by index is O(1). Inserting in the middle is O(n).','Strings in Python cannot be changed. Collect parts in a list, then join.','Many array problems are solved in place with a write pointer.'],d:'Without built-in functions, write: reverse, rotate by k, remove duplicates from a sorted array.',r:['pytime','visu','neet'],
p:[['Remove Duplicates from Sorted Array','remove-duplicates-from-sorted-array','E'],['Move Zeroes','move-zeroes','E'],['Best Time to Buy and Sell Stock','best-time-to-buy-and-sell-stock','E'],['Rotate Array','rotate-array','M'],['Product of Array Except Self','product-of-array-except-self','M'],['Spiral Matrix','spiral-matrix','M']]},
{id:'ds-hash',t:'Hashing: dictionaries and sets',h:5,b:'<p>A hash table turns a key into a position with a small calculation. So finding, adding and removing take about the same time, whether you have ten items or ten million.</p>',
k:['“Have I seen this before?” means a set or dictionary.','Average O(1), worst case O(n).','Keys must not change: use a tuple, not a list.'],d:'Build your own small hash table with lists as buckets. Then solve Two Sum and Group Anagrams without looking.',r:['pytime','visu','neet'],
p:[['Two Sum','two-sum','E'],['Valid Anagram','valid-anagram','E'],['Group Anagrams','group-anagrams','M'],['Top K Frequent Elements','top-k-frequent-elements','M'],['Longest Consecutive Sequence','longest-consecutive-sequence','M'],['Valid Sudoku','valid-sudoku','M']]},
{id:'ds-two',t:'Two pointers',h:4,b:'<p>Instead of comparing every pair, move two positions through the data by a rule. Each step removes many useless pairs at once, so O(n²) often becomes O(n).</p>',
k:['Opposite ends: for sorted data and pairs.','Slow and fast: for removing in place and finding cycles.','You must be able to say why it is safe to skip.'],d:'Solve 3Sum. Then explain to someone why moving the smaller side is safe in Container With Most Water.',r:['neet','visu'],
p:[['Valid Palindrome','valid-palindrome','E'],['Two Sum II','two-sum-ii-input-array-is-sorted','M'],['3Sum','3sum','M'],['Container With Most Water','container-with-most-water','M'],['Sort Colors','sort-colors','M'],['Trapping Rain Water','trapping-rain-water','H']]},
{id:'ds-window',t:'Sliding window',h:5,b:'<p>For questions on a continuous part of an array or string, keep a window and update it as it moves. You never calculate the whole part again.</p>',
k:['Fixed size: add one on the right, remove one on the left.','Changing size: grow right, shrink left while the rule is broken.','Each item enters once and leaves once, so it is O(n).'],d:'Write the changing-window template from memory three days in a row, and use it on three problems.',r:['neet','visu'],
p:[['Maximum Average Subarray I','maximum-average-subarray-i','E'],['Longest Substring Without Repeating Characters','longest-substring-without-repeating-characters','M'],['Longest Repeating Character Replacement','longest-repeating-character-replacement','M'],['Permutation in String','permutation-in-string','M'],['Minimum Size Subarray Sum','minimum-size-subarray-sum','M'],['Minimum Window Substring','minimum-window-substring','H']]},
{id:'ds-prefix',t:'Prefix sums and Kadane',h:4,b:'<p>Calculate running totals once, and then any range sum is a single subtraction. Kadane’s algorithm finds the best continuous part in one pass.</p>',
k:['Sum from i to j = prefix[j+1] − prefix[i].','Prefix sum plus dictionary counts parts with sum k, even with negative numbers.','Kadane: extend the current part, or start again here.'],d:'Solve Subarray Sum Equals K, and draw the dictionary after each step.',r:['neet','cp'],
p:[['Range Sum Query - Immutable','range-sum-query-immutable','E'],['Find Pivot Index','find-pivot-index','E'],['Maximum Subarray','maximum-subarray','M'],['Subarray Sum Equals K','subarray-sum-equals-k','M'],['Contiguous Array','contiguous-array','M'],['Maximum Product Subarray','maximum-product-subarray','M']]},
{id:'ds-sort',t:'Sorting algorithms',h:6,b:'<p>Sorting puts items in order, and makes many other problems easy. Learn the simple methods to understand the idea, and merge sort and quicksort because their ideas appear everywhere.</p>',
k:['Comparison sorting cannot be faster than O(n log n).','Merge sort: always n log n, needs extra memory. Quicksort: fast in practice, O(n²) in the worst case.','In real work, use the built-in sort with a key.'],d:'Write merge sort and quicksort from an empty file. Count the comparisons on 1,000 random numbers.',r:['visu','neet'],
p:[['Merge Sorted Array','merge-sorted-array','E'],['Sort an Array','sort-an-array','M'],['Kth Largest Element in an Array','kth-largest-element-in-an-array','M'],['Largest Number','largest-number','M'],['Sort List','sort-list','M'],['Merge k Sorted Lists','merge-k-sorted-lists','H']]},
{id:'ds-binary',t:'Binary search',h:5,b:'<p>When the data is sorted, look at the middle and throw half away. One million items need about 20 looks. The same idea works on answers: “what is the smallest speed that is enough?”</p>',
k:['Look for the border between “no” and “yes”.','One safe template prevents endless loops.','If a bigger value can only make it easier, you can search on the answer.'],d:'Solve Koko Eating Bananas. Then write down the yes/no function for two more problems.',r:['visu','neet','cp'],
p:[['Binary Search','binary-search','E'],['First Bad Version','first-bad-version','E'],['Search a 2D Matrix','search-a-2d-matrix','M'],['Koko Eating Bananas','koko-eating-bananas','M'],['Search in Rotated Sorted Array','search-in-rotated-sorted-array','M'],['Find First and Last Position','find-first-and-last-position-of-element-in-sorted-array','M'],['Median of Two Sorted Arrays','median-of-two-sorted-arrays','H']]},
{id:'ds-list',t:'Linked lists',h:5,b:'<p>In a linked list, each item knows where the next one is. Adding or removing at a known place is fast, but to reach item 500 you must walk past 499 others.</p>',
k:['Draw the arrows before you code.','A dummy node at the front removes special cases.','Slow and fast pointers find the middle and detect a loop.'],d:'Reverse a list on paper first, then in code, then with recursion. Say aloud what each pointer holds.',r:['visu','pyviz','neet'],
p:[['Reverse Linked List','reverse-linked-list','E'],['Merge Two Sorted Lists','merge-two-sorted-lists','E'],['Linked List Cycle','linked-list-cycle','E'],['Middle of the Linked List','middle-of-the-linked-list','E'],['Remove Nth Node From End','remove-nth-node-from-end-of-list','M'],['Reorder List','reorder-list','M'],['LRU Cache','lru-cache','M']]},
{id:'ds-stack',t:'Stacks and monotonic stacks',h:5,b:'<p>A stack is a pile: the last item in is the first one out. It fits everything that is nested, and everything that waits for an answer from the right.</p>',
k:['Push, pop and peek are O(1).','Brackets, undo and function calls are stacks.','A monotonic stack finds the next greater or smaller item in O(n).'],d:'Solve Daily Temperatures. Write the stack after each day on paper.',r:['visu','neet'],
p:[['Valid Parentheses','valid-parentheses','E'],['Min Stack','min-stack','M'],['Evaluate Reverse Polish Notation','evaluate-reverse-polish-notation','M'],['Daily Temperatures','daily-temperatures','M'],['Decode String','decode-string','M'],['Largest Rectangle in Histogram','largest-rectangle-in-histogram','H']]},
{id:'ds-queue',t:'Queues and deques',h:3,b:'<p>A queue is a line at a counter: first come, first served. A deque allows both ends, and can keep the maximum of a moving window.</p>',
k:['Use collections.deque. list.pop(0) is O(n).','A queue is the heart of BFS.','A deque gives the window maximum in O(n).'],d:'Build a queue from two stacks, and explain why it is O(1) on average.',r:['visu','pytime','neet'],
p:[['Implement Queue using Stacks','implement-queue-using-stacks','E'],['Number of Recent Calls','number-of-recent-calls','E'],['Design Circular Queue','design-circular-queue','M'],['Sliding Window Maximum','sliding-window-maximum','H']]},
{id:'ds-rec',t:'Recursion and backtracking',h:7,b:'<p>Recursion solves a problem by solving a smaller version of the same problem. Backtracking tries a choice, goes deeper, and takes the choice back if it does not work.</p>',
k:['Base case first, then trust the smaller call.','Backtracking = choose, explore, undo.','Cut off hopeless branches early.'],d:'Draw the tree of calls for subsets of [1, 2, 3]. Then write subsets, permutations and combinations from the same template.',r:['pyviz','visu','neet'],
p:[['Fibonacci Number','fibonacci-number','E'],['Subsets','subsets','M'],['Permutations','permutations','M'],['Combination Sum','combination-sum','M'],['Generate Parentheses','generate-parentheses','M'],['Word Search','word-search','M'],['N-Queens','n-queens','H']]}
]};
Object.assign(HI,{
'ds-start':{s:'Big O batata hai ki data badhne par kaam kitna badhega. Seconds mat gino, badhne ka tareeka dekho.',e:'Phone book mein naam dhoondna: har page palto toh O(n). Beech se kholkar aadha chhodte jao toh O(log n).',g:['stack',[['O(1)','Ek step, data kitna bhi ho'],['O(log n)','Har baar aadha'],['O(n)','Ek baar sab dekho'],['O(n log n)','Achhi sorting'],['O(n²)','Har ek ko har ek se milao'],['O(2ⁿ)','Har combination, bahut slow']]]},
'ds-array':{s:'Array ek line mein lage dabbe hain, har dabbe ka number hai. Number pata ho toh seedha pahunch jao. Beech mein naya daalna ho toh baaki sabko khiskana padta hai.',e:'Cinema hall ki seat 14 par seedha jaa sakte ho. Par beech mein ek nayi kursi lagani ho toh sabko ek seat khiskana padega.',g:['vs',[['Fast, O(1)',['Index se padhna','End mein jodna']],['Slow, O(n)',['Beech mein daalna','Beech se hatana','Bina sort ke dhoondna']]]]},
'ds-hash':{s:'Hash table key se seedha jagah nikaal leta hai, dhoondna nahi padta. “Kya maine yeh pehle dekha hai?” ka jawab turant milta hai.',e:'Coat counter par token number 27 do, aur seedha hook 27 se coat mil jaata hai. Saare coat dekhne nahi padte.',g:['flow',[['Key','“Pune”'],['Hash function','Ek number banao'],['Bucket','Number % size'],['Value','411001 mil gaya']]]},
'ds-two':{s:'Do ungliyan rakho, ek shuru mein aur ek end mein. Rule ke hisaab se ek ko aage badhao. Har step par bahut saare bekaar pair apne aap hat jaate hain.',e:'Sorted prices mein do cheezein 100 ki chahiye. Total zyada hai toh mehngi wali ungli andar lao, kam hai toh sasti wali.',g:['split','Left + Right ka total dekho',[['Target ke barabar','Mil gaya'],['Target se kam','Left ko aage badhao'],['Target se zyada','Right ko peeche lao']]]},
'ds-window':{s:'Ek khidki ko array par khiskao. Jo naya aaya use jodo, jo bahar gaya use hatao. Poora hisaab dobara mat karo.',e:'Pichhle 7 din ka kharcha: aaj ka jodo, 8 din purana hatao. Saaton din phir se jodne ki zaroorat nahi.',g:['flow',[['Right badhao','Naya item andar'],['Rule toota?','Jaise repeat aa gaya'],['Left badhao','Jab tak rule theek na ho'],['Jawab update','Sabse lambi window']],'Right ko end tak aise hi badhate raho']},
'ds-prefix':{s:'Pehle se running total bana lo. Phir kisi bhi hisse ka sum sirf ek minus se mil jaata hai.',e:'Meter reading jaisa: March ki bijli = March end ki reading minus February end ki reading.',g:['flow',[['Array','3, 1, 4, 2'],['Running total','0, 3, 4, 8, 10'],['Range 1 se 2','8 − 3'],['Jawab','5']]]},
'ds-sort':{s:'Sorting matlab line se lagana. Merge sort aadha-aadha karke jodta hai. Quicksort ek pivot chunkar chhote left aur bade right karta hai.',e:'Exam copies roll number se lagani hain. Do teacher aadhi-aadhi laga lein, phir dono dher milana aasan hai. Yahi merge sort hai.',g:['flow',[['Todo','Do hisse karo'],['Sort','Har hisse ko alag'],['Merge','Chhota pehle uthao'],['Sorted','Poora line mein']]]},
'ds-binary':{s:'Sorted data mein beech dekho, aadha phenk do. 10 lakh items mein sirf 20 baar dekhna padta hai.',e:'1 se 100 ke beech number guess karo. 50 bola, “bada hai”, toh 1 se 50 khatam. Zyada se zyada 7 guess.',g:['split','Beech wala dekho',[['Chhota hai','Left wala aadha chhodo'],['Bada ya barabar','Right wala aadha chhodo'],['Ek hi bacha','Yahi border hai']]]},
'ds-list':{s:'Linked list train ke dabbe hain, har dabba agle se juda hai. Beech mein dabba jodna aasan hai, par dabba number 50 tak chalkar jaana padta hai.',e:'Treasure hunt: har parchi par agli parchi ka pata likha hai. Seedha paanchvi parchi par nahi jaa sakte.',g:['flow',[['Head','Pehla node'],['Node 7','next →'],['Node 3','next →'],['None','Yahan khatam']]]},
'ds-stack':{s:'Stack plates ka dher hai: jo sabse upar rakhi, wahi pehle uthegi. Brackets, undo aur “agla bada kaun” jaise sawaal isi se hote hain.',e:'Browser ka back button: aakhri khula page sabse pehle band hota hai.',g:['stack',[['Push C','Sabse upar, pehle niklega'],['B','Beech mein'],['A','Sabse pehle aaya, sabse baad mein niklega']]]},
'ds-queue':{s:'Queue ticket counter ki line hai: pehle aaya, pehle gaya. Deque mein dono taraf se andar-bahar kar sakte ho.',e:'Printer mein 5 log file bhejte hain. Jisne pehle bheji, uski pehle niklegi.',g:['flow',[['Andar (peeche se)','append'],['Line','B, C, D'],['Bahar (aage se)','popleft']]]},
'ds-rec':{s:'Recursion mein function khud ko chhoti problem ke saath bulata hai. Backtracking mein ek raasta try karo, galat ho toh wapas aakar doosra try karo.',e:'Bhool-bhulaiya: ek gali mein jao, band mile toh wapas aao aur agli gali lo.',g:['flow',[['Choose','Ek option lo'],['Explore','Aage jao'],['Dead end ya jawab','Ruko ya save karo'],['Undo','Option wapas lo']],'Agla option try karo']}
});
NOTES['ds-start']=md`
## What DSA is, and why you need it
A **data structure** is a way to keep data so that some actions are fast. An **algorithm** is a list of steps that solves a problem. The two belong together: the right structure often makes the algorithm obvious.
You need it for two reasons. Interviews ask for it. And real work needs it: a matching job over 200,000 customers finishes in two seconds or in two days, depending on one dictionary.
## Big O from zero
Look at three ways to check whether a list contains a duplicate.
~~~python
def dup_slow(a):                       # compare every pair
    for i in range(len(a)):
        for j in range(i + 1, len(a)):
            if a[i] == a[j]:
                return True
    return False

def dup_sorted(a):                     # sort, then compare neighbours
    a = sorted(a)
    return any(x == y for x, y in zip(a, a[1:]))

def dup_fast(a):                       # remember what we have seen
    seen = set()
    for x in a:
        if x in seen:
            return True
        seen.add(x)
    return False

print(dup_slow([3, 1, 3]), dup_sorted([3, 1, 3]), dup_fast([3, 1, 3]))   # True True True
~~~
| Version | n = 1,000 | n = 1,000,000 | Big O |
| --- | --- | --- | --- |
| Every pair | about 500,000 steps | 500 billion | O(n²) |
| Sort first | about 10,000 | 20 million | O(n log n) |
| Set | 1,000 | 1 million | O(n) |
Big O keeps only the part that grows fastest, and drops constants. 3n² + 50n + 7 is O(n²), because for large n the rest does not matter.
## How to find the Big O of code
1. **One loop** over n items: O(n).
2. **A loop inside a loop**: multiply. O(n × m).
3. **Loops one after the other**: add, then keep the larger one.
4. **Halving each time**: O(log n).
5. **A call inside a loop**: look at the cost of that call. ~x in some_list~ is O(n). So inside a loop it is O(n²), although you see only one loop.
~~~python
def example(a, b):
    total = 0
    for x in a:            # n times
        if x in b:         # b is a list of m items: up to m steps
            total += 1
    return total           # O(n * m). Make b a set and it becomes O(n + m).

print(example([1, 2, 3], [2, 3, 4]))    # 2
~~~
## Three kinds of cost
- **Worst case:** the most work for any input. Interviewers usually mean this.
- **Average case:** typical input. A dictionary lookup is O(1) on average.
- **Amortised:** some steps are expensive, but rarely. Adding to the end of a Python list sometimes copies everything to a larger place, and yet over many additions each costs O(1).
## Space also counts
Count the extra memory beyond the input. ~dup_fast~ needs O(n) space for the set. ~dup_slow~ needs O(1). Often you **buy time with memory**. Say this trade aloud in an interview. Recursion also uses memory: one frame for each open call.
## Use the limits to find the target
| Largest n in the question | Speed you can afford | Think of |
| --- | --- | --- |
| 10 to 12 | O(n!) | Permutations, backtracking |
| 20 | O(2ⁿ) | Subsets, bitmask |
| 500 | O(n³) | Three loops, interval DP |
| 5,000 | O(n²) | Pairs, 2D DP |
| 100,000 to 1,000,000 | O(n log n) or O(n) | Sorting, heap, hashing, two pointers |
| 1,000,000,000 | O(log n) or O(1) | Binary search, maths |
This table alone solves half of the question "which method?"
## The seven-step method
1. **Understand.** Say it in your own words. What goes in, what comes out?
2. **Examples.** One normal, one empty, one strange (all equal, negative, one item).
3. **Simple solution.** Say it with its cost, even if it is slow.
4. **Find the waste.** What do you calculate again and again? Which data structure would remember it?
5. **Plan** in three to five sentences before any code.
6. **Code** in small parts with good names.
7. **Test by hand** with your example, and then with the strange one. State time and space.
## Worked example: the missing number
*"An array has n different numbers from 0 to n. One is missing. Find it."*
**Simple:** sort and look for the gap, O(n log n). **Less time:** put all into a set and check 0 to n, O(n) time and O(n) space. **Better:** the sum of 0 to n is n(n+1)/2. Subtract the real sum. O(n) time, O(1) space.
~~~python
def missing(nums):
    n = len(nums)
    return n * (n + 1) // 2 - sum(nums)

print(missing([3, 0, 1]), missing([0]))    # 2 1
~~~
See the path: first correct, then faster, then lighter. Interviewers want to follow this path with you.
## Common mistakes
- Starting to code before the example is clear.
- Saying O(n), but using ~in list~ or slicing inside the loop.
- Learning solutions by heart. Learn the *reason*, and then you can rebuild them.
? What is the Big O of a loop that doubles i until it reaches n? :: O(log n). Doubling reaches n in about log₂ n steps.
? Two loops, one after the other, over the same n items? :: O(n). You add them, and constants disappear.
? n is up to 200,000. Is an O(n²) solution acceptable? :: No. That is 40 billion steps. Look for O(n log n) or O(n).
? What does "amortised O(1)" mean for list.append? :: A single append can be slow, but over many appends the average cost stays constant.
`;
NOTES['ds-array']=md`
## How an array lives in memory
An array is one continuous block. If the first item is at address 1000 and each item takes 8 bytes, then item i is at 1000 + 8 × i. One multiplication and one addition, so reading ~a[i]~ is O(1) for any i.
The price: there is no free space between items. To insert at position 2, everything from position 2 on must move.
| Action on a Python list | Cost | Why |
| --- | --- | --- |
| ~a[i]~, ~a[i] = x~ | O(1) | Address is calculated |
| ~a.append(x)~, ~a.pop()~ | O(1) amortised | Work at the end |
| ~a.insert(0, x)~, ~a.pop(0)~ | O(n) | Everything moves |
| ~x in a~ | O(n) | Must look at each |
| ~a[i:j]~ | O(j − i) | Makes a copy |
| ~a.sort()~ | O(n log n) | |
## Pattern 1: read and write pointers
To remove items in place, do not delete. Walk with a **read** pointer, and keep a **write** pointer that shows where the next good item goes.
~~~python
def move_zeroes(a):
    write = 0
    for read in range(len(a)):
        if a[read] != 0:
            a[write], a[read] = a[read], a[write]
            write += 1
    return a

print(move_zeroes([0, 1, 0, 3, 12]))    # [1, 3, 12, 0, 0]
~~~
**Dry run:**
| read | a[read] | Action | Array | write |
| --- | --- | --- | --- | --- |
| 0 | 0 | skip | 0 1 0 3 12 | 0 |
| 1 | 1 | swap with 0 | 1 0 0 3 12 | 1 |
| 2 | 0 | skip | 1 0 0 3 12 | 1 |
| 3 | 3 | swap with 1 | 1 3 0 0 12 | 2 |
| 4 | 12 | swap with 2 | 1 3 12 0 0 | 3 |
The rule that always holds (the **invariant**): everything before ~write~ is finished and not zero. If you can name the invariant, your code is nearly always right.
## Pattern 2: remember the best so far
*Best time to buy and sell stock:* buy on one day, sell on a later day.
~~~python
def max_profit(prices):
    cheapest, best = float("inf"), 0
    for p in prices:
        cheapest = min(cheapest, p)
        best = max(best, p - cheapest)
    return best

print(max_profit([7, 1, 5, 3, 6, 4]), max_profit([5, 4, 3]))    # 5 0
~~~
For each day, the best buy is the lowest price *before* it. You do not need to look back, because you carried it with you.
## Pattern 3: from the left and from the right
*Product of array except self,* without division. The answer for i is the product of everything on its left times everything on its right.
~~~python
def product_except_self(a):
    out, left = [1] * len(a), 1
    for i in range(len(a)):
        out[i] = left
        left *= a[i]
    right = 1
    for i in reversed(range(len(a))):
        out[i] *= right
        right *= a[i]
    return out

print(product_except_self([1, 2, 3, 4]))    # [24, 12, 8, 6]
~~~
## Pattern 4: three reversals
Rotate right by k: reverse everything, then the first k, then the rest. No extra array.
~~~python
def rotate(a, k):
    def rev(i, j):
        while i < j:
            a[i], a[j] = a[j], a[i]
            i, j = i + 1, j - 1
    if a:
        k %= len(a)
        rev(0, len(a) - 1); rev(0, k - 1); rev(k, len(a) - 1)
    return a

print(rotate([1, 2, 3, 4, 5], 2))    # [4, 5, 1, 2, 3]
~~~
~k %= len(a)~ handles k larger than the array.
## Two-dimensional arrays
A matrix is a list of rows: ~grid[row][col]~. Create it with ~[[0] * cols for _ in range(rows)]~. Never write ~[[0] * cols] * rows~: that is the same row several times, and a change in one appears in all.
~~~python
wrong = [[0] * 2] * 2
wrong[0][0] = 9
print(wrong)                          # [[9, 0], [9, 0]]

def rotate_image(m):                  # 90 degrees clockwise
    return [list(row) for row in zip(*m[::-1])]

print(rotate_image([[1, 2], [3, 4]]))    # [[3, 1], [4, 2]]
~~~
## Strings
A string is an array of characters that cannot be changed. Each ~s += "x"~ may copy the whole string, so building in a loop can become O(n²). Collect in a list and use ~"".join(parts)~.
~~~python
def compress(s):
    parts, i = [], 0
    while i < len(s):
        j = i
        while j < len(s) and s[j] == s[i]:
            j += 1
        parts.append(s[i] + str(j - i))
        i = j
    return "".join(parts)

print(compress("aaabcc"))    # a3b1c2
~~~
Useful: ~ord("c") - ord("a")~ gives 2, so 26 counters can stand for letters. ~s[::-1]~ reverses.
## Common mistakes
- Off by one: valid positions are 0 to n − 1. Test with one item.
- Removing from a list while looping over it.
- Forgetting the empty array.
- Using slices inside a loop and calling it O(n).
## Interview variations
"What if it does not fit in memory?" Stream it in pieces. "What if it is already sorted?" Two pointers or binary search. "In place?" Read and write pointers.
? Why is a[500] as fast as a[0]? :: The address is calculated directly from the index, so no walking is needed.
? What is the invariant in move_zeroes? :: All positions before the write pointer hold the non-zero items found so far, in order.
? Why is building a string with += in a loop risky? :: Strings cannot change, so each step may copy everything that exists already.
? How do you create a 3 by 4 grid of zeros safely? :: [[0] * 4 for _ in range(3)], so each row is its own list.
`;
NOTES['ds-hash']=md`
## How a hash table works
You want to store "Pune" → 411001, and find it without searching.
1. A **hash function** turns the key into a number. The same key always gives the same number.
2. Take the remainder by the table size: that is the **bucket**.
3. Store the key and the value there.
To find it, do the same calculation and look into that one bucket.
Two keys may land in the same bucket. This is a **collision**. One solution is a small list in each bucket. Another is to look for the next free place, which Python does.
~~~python
class HashMap:
    def __init__(self, size=8):
        self.buckets, self.count = [[] for _ in range(size)], 0
    def _bucket(self, key):
        return self.buckets[hash(key) % len(self.buckets)]
    def put(self, key, value):
        b = self._bucket(key)
        for pair in b:
            if pair[0] == key:
                pair[1] = value
                return
        b.append([key, value])
        self.count += 1
        if self.count > 0.75 * len(self.buckets):
            self._grow()
    def get(self, key, default=None):
        for k, v in self._bucket(key):
            if k == key:
                return v
        return default
    def _grow(self):
        old = [p for b in self.buckets for p in b]
        self.buckets, self.count = [[] for _ in range(2 * len(self.buckets))], 0
        for k, v in old:
            self.put(k, v)

m = HashMap()
for i in range(100):
    m.put(f"k{i}", i)
m.put("k7", "new")
print(m.get("k7"), m.get("k99"), m.get("nope"), len(m.buckets))    # new 99 None 256
~~~
When the table gets too full, buckets become long and slow. So it grows and sorts everything again. That single step is O(n), but it happens rarely, so the average stays O(1).
The **worst case** is O(n): all keys in one bucket. It is rare, and worth one sentence in an interview.
## Which keys are allowed?
Keys must be **hashable**: numbers, strings, tuples of such things. Lists, sets and dictionaries are not, because they can change, and then they would be in the wrong bucket. Use ~tuple(my_list)~ or ~frozenset(my_set)~.
## Pattern 1: have I seen the partner?
*Two Sum:* find two positions whose values add up to the target.
~~~python
def two_sum(a, target):
    seen = {}
    for i, x in enumerate(a):
        if target - x in seen:
            return [seen[target - x], i]
        seen[x] = i
    return []

print(two_sum([2, 7, 11, 15], 9), two_sum([3, 3], 6))    # [0, 1] [0, 1]
~~~
Check first, and store afterwards. Otherwise a number could pair with itself.
## Pattern 2: count
~~~python
from collections import Counter

def is_anagram(a, b):
    return Counter(a) == Counter(b)

def top_k(nums, k):
    count = Counter(nums)
    groups = [[] for _ in range(len(nums) + 1)]   # index = how often
    for x, c in count.items():
        groups[c].append(x)
    out = [x for g in reversed(groups) for x in g]
    return out[:k]

print(is_anagram("listen", "silent"), top_k([1, 1, 1, 2, 2, 3], 2))    # True [1, 2]
~~~
~top_k~ uses the fact that no number can appear more than n times. So you can sort into groups by count in O(n), without real sorting.
## Pattern 3: group by a shared signature
Anagrams become equal if you sort their letters. That sorted form is the key.
~~~python
from collections import defaultdict

def group_anagrams(words):
    groups = defaultdict(list)
    for w in words:
        groups["".join(sorted(w))].append(w)
    return list(groups.values())

print(group_anagrams(["eat", "tea", "tan", "ate", "nat", "bat"]))
# [['eat', 'tea', 'ate'], ['tan', 'nat'], ['bat']]
~~~
Ask for every grouping problem: *what is the same for all members of a group?* That is your key.
## Pattern 4: a set to jump
*Longest consecutive sequence* in an unsorted array, in O(n).
~~~python
def longest_run(nums):
    s, best = set(nums), 0
    for x in s:
        if x - 1 not in s:            # only start at the beginning of a run
            y = x
            while y + 1 in s:
                y += 1
            best = max(best, y - x + 1)
    return best

print(longest_run([100, 4, 200, 1, 3, 2]))    # 4
~~~
It has a loop in a loop, but it is O(n). The inner loop only runs from the start of each run, so each number is visited at most twice. Be ready to explain this.
## Set or dictionary?
A set answers "is it there?" A dictionary answers "what belongs to it?" Sets also have fast maths: ~a & b~ (in both), ~a | b~ (in one or both), ~a - b~ (only in a).
## When not to use it
If you need order, ranges ("all between 10 and 20") or the nearest value, a hash table does not help. Use sorting, binary search or a tree. Hash tables also need more memory than arrays.
## In real work
Joining two files by customer number, removing duplicates, caching answers, counting errors by type: all are the same patterns. The join that takes two days with nested loops takes seconds with a dictionary.
? Why can a list not be a dictionary key? :: It can change. Then its hash would change, and the table could not find it again.
? Why do we store after checking in Two Sum? :: So that an item cannot be matched with itself.
? Why is longest_run O(n) although it has nested loops? :: The inner loop starts only at the beginning of a run, so each number is visited at most twice.
? When is a hash table the wrong choice? :: When you need sorted order, ranges or the nearest value.
`;
NOTES['ds-two']=md`
## The idea
Comparing every pair costs O(n²). Two pointers use order in the data to skip whole groups of pairs at once.
## Type 1: from both ends
*Sorted array, find two numbers with sum = target.*
~~~python
def pair_sum(a, target):
    i, j = 0, len(a) - 1
    while i < j:
        s = a[i] + a[j]
        if s == target:
            return i, j
        if s < target:
            i += 1
        else:
            j -= 1
    return None

print(pair_sum([1, 3, 4, 6, 8, 11], 10))    # (2, 3)
~~~
| i | j | Sum | Decision |
| --- | --- | --- | --- |
| 0 (1) | 5 (11) | 12 | Too large, j moves |
| 0 (1) | 4 (8) | 9 | Too small, i moves |
| 1 (3) | 4 (8) | 11 | Too large, j moves |
| 1 (3) | 3 (6) | 9 | Too small, i moves |
| 2 (4) | 3 (6) | 10 | Found |
**Why is skipping safe?** If a[i] + a[j] is too small, then a[i] with anything left of j is even smaller. So a[i] cannot be part of any answer, and you can drop it. This sentence is the proof, and interviewers ask for it.
## 3Sum: fix one, then use two pointers
Find all groups of three with sum 0, without repeats.
~~~python
def three_sum(a):
    a, out = sorted(a), []
    for k in range(len(a) - 2):
        if a[k] > 0:
            break                              # all following are positive too
        if k and a[k] == a[k - 1]:
            continue                           # same first number: same answers
        i, j = k + 1, len(a) - 1
        while i < j:
            s = a[k] + a[i] + a[j]
            if s < 0:
                i += 1
            elif s > 0:
                j -= 1
            else:
                out.append([a[k], a[i], a[j]])
                i += 1
                while i < j and a[i] == a[i - 1]:
                    i += 1
    return out

print(three_sum([-1, 0, 1, 2, -1, -4]))    # [[-1, -1, 2], [-1, 0, 1]]
~~~
O(n²) instead of O(n³). The difficult part is the repeats: skip equal values for the first number, and for the second after a hit.
## Container with most water
Lines of different heights stand in a row. Choose two that hold the most water. The area is width × the lower height.
~~~python
def most_water(h):
    i, j, best = 0, len(h) - 1, 0
    while i < j:
        best = max(best, (j - i) * min(h[i], h[j]))
        if h[i] < h[j]:
            i += 1
        else:
            j -= 1
    return best

print(most_water([1, 8, 6, 2, 5, 4, 8, 3, 7]))    # 49
~~~
Why move the lower one? The width only shrinks. With the lower line kept, the height can never rise above it. So every other pair with this line is worse. Drop it.
## Type 2: slow and fast, same direction
*Remove duplicates from a sorted array in place.*
~~~python
def dedupe(a):
    write = 0
    for x in a:
        if write == 0 or x != a[write - 1]:
            a[write] = x
            write += 1
    return a[:write]

print(dedupe([1, 1, 2, 2, 2, 5]))    # [1, 2, 5]
~~~
To allow each value twice, compare with ~a[write - 2]~. One number changes, and a new problem is solved.
## Type 3: two arrays
Merge two sorted arrays, or find common items: one pointer in each, and move the one with the smaller value.
~~~python
def common(a, b):
    i = j = 0
    out = []
    while i < len(a) and j < len(b):
        if a[i] == b[j]:
            out.append(a[i]); i += 1; j += 1
        elif a[i] < b[j]:
            i += 1
        else:
            j += 1
    return out

print(common([1, 3, 5, 7], [3, 4, 5, 9]))    # [3, 5]
~~~
## Three groups: the Dutch flag
Sort an array of 0, 1 and 2 in one pass. Three borders: before ~low~ all 0, before ~mid~ all 1, after ~high~ all 2.
~~~python
def sort_colors(a):
    low = mid = 0
    high = len(a) - 1
    while mid <= high:
        if a[mid] == 0:
            a[low], a[mid] = a[mid], a[low]
            low += 1; mid += 1
        elif a[mid] == 1:
            mid += 1
        else:
            a[mid], a[high] = a[high], a[mid]
            high -= 1                  # do not move mid: the new item is unknown
    return a

print(sort_colors([2, 0, 2, 1, 1, 0]))    # [0, 0, 1, 1, 2, 2]
~~~
## Trapping rain water
Water above position i = min(highest on the left, highest on the right) − height. With two pointers, you always know the side with the lower maximum, and that side decides.
~~~python
def trap(h):
    i, j, left, right, water = 0, len(h) - 1, 0, 0, 0
    while i < j:
        if h[i] < h[j]:
            left = max(left, h[i])
            water += left - h[i]
            i += 1
        else:
            right = max(right, h[j])
            water += right - h[j]
            j -= 1
    return water

print(trap([0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1]))    # 6
~~~
## When does it work?
The data is sorted, or you may sort it, or there is a clear rule which side can be dropped. If you must return original positions, remember that sorting changes them: sort pairs of (value, position).
? Why may we drop a[i] when the sum is too small? :: Every other partner for a[i] is smaller than a[j], so the sum would be even smaller.
? Why does mid not move after a swap with high in the Dutch flag? :: The item that came from the right has not been checked yet.
? What is the cost of 3Sum, and why? :: O(n²): n choices for the first number, and O(n) two-pointer work for each.
`;
NOTES['ds-window']=md`
## When to think of it
The question speaks of a **continuous** part (subarray or substring), and asks for the longest, the shortest, the largest sum or the number of such parts.
## Fixed size
*Largest sum of k neighbours.*
~~~python
def best_k(a, k):
    s = best = sum(a[:k])
    for i in range(k, len(a)):
        s += a[i] - a[i - k]          # one comes in, one goes out
        best = max(best, s)
    return best

print(best_k([2, 1, 5, 1, 3, 2], 3))    # 9
~~~
Calculating each window fresh costs O(n × k). Sliding costs O(n).
## Changing size: the template
~~~text
left = 0
for right in range(n):
    add a[right] to the window
    while the window breaks the rule:
        remove a[left]; left += 1
    the window is valid now: update the answer (longest)
~~~
For the **longest** valid window, update after the while loop. For the **shortest**, update inside the while loop, as long as it is still valid.
## Longest: no repeated characters
~~~python
def longest_unique(s):
    inside, left, best = set(), 0, 0
    for right, ch in enumerate(s):
        while ch in inside:
            inside.remove(s[left])
            left += 1
        inside.add(ch)
        best = max(best, right - left + 1)
    return best

print(longest_unique("abcabcbb"), longest_unique("pwwkew"))    # 3 3
~~~
| right | char | Window after | Length |
| --- | --- | --- | --- |
| 0 | p | p | 1 |
| 1 | w | pw | 2 |
| 2 | w | w | 1 |
| 3 | k | wk | 2 |
| 4 | e | wke | 3 |
| 5 | w | kew | 3 |
**Why O(n)?** There is a while in a for, but ~left~ only moves forward and at most n times in total. So there are at most 2n steps.
## Shortest: sum of at least target
~~~python
def min_len(target, a):
    left = total = 0
    best = float("inf")
    for right, x in enumerate(a):
        total += x
        while total >= target:
            best = min(best, right - left + 1)
            total -= a[left]
            left += 1
    return 0 if best == float("inf") else best

print(min_len(7, [2, 3, 1, 2, 4, 3]))    # 2
~~~
**Important:** this needs positive numbers. With negative numbers, a larger window may have a smaller sum, and the rule "shrink when too large" is no longer right. Then use prefix sums.
## With counting: at most k changes
*Longest part that becomes one single letter if you may change k letters.* A window is valid if its length − its most frequent letter ≤ k.
~~~python
from collections import defaultdict

def longest_with_changes(s, k):
    count, left, best, top = defaultdict(int), 0, 0, 0
    for right, ch in enumerate(s):
        count[ch] += 1
        top = max(top, count[ch])
        if right - left + 1 - top > k:
            count[s[left]] -= 1
            left += 1
        best = max(best, right - left + 1)
    return best

print(longest_with_changes("AABABBA", 1))    # 4
~~~
~top~ is never lowered. That is fine: only a higher ~top~ can lead to a longer window, so an old value cannot make the answer wrong. This is a good point to discuss with an interviewer.
## The hard classic: minimum window substring
Find the shortest part of s that contains all letters of t.
~~~python
from collections import Counter

def min_window(s, t):
    need, missing = Counter(t), len(t)
    left, best = 0, (0, float("inf"))
    for right, ch in enumerate(s):
        if need[ch] > 0:
            missing -= 1
        need[ch] -= 1                         # negative means more than enough
        while missing == 0:
            if right - left < best[1] - best[0]:
                best = (left, right)
            need[s[left]] += 1
            if need[s[left]] > 0:
                missing += 1
            left += 1
    return "" if best[1] == float("inf") else s[best[0]:best[1] + 1]

print(min_window("ADOBECODEBANC", "ABC"))    # BANC
~~~
Read it slowly: ~missing~ counts how many letters are still needed. When it reaches 0, shrink as far as possible. When an important letter leaves, grow again.
## Counting windows: "exactly k" trick
The number of parts with *exactly* k different values is hard directly. But **exactly(k) = atMost(k) − atMost(k − 1)**, and "at most" is an easy window. For each right end, ~right - left + 1~ parts end there.
~~~python
def at_most(a, k):
    count, left, total = Counter(), 0, 0
    for right, x in enumerate(a):
        count[x] += 1
        while len(count) > k:
            count[a[left]] -= 1
            if count[a[left]] == 0:
                del count[a[left]]
            left += 1
        total += right - left + 1
    return total

print(at_most([1, 2, 1, 2, 3], 2) - at_most([1, 2, 1, 2, 3], 1))    # 7
~~~
## Window or two pointers?
A window cares about **everything between** the pointers. Two pointers usually care only about the **two items**.
## In real work
Requests in the last 60 seconds, average of the last seven days, longest period without an error: all are windows.
? When do you update the answer for the shortest window? :: Inside the while loop, while the window is still valid and before you remove from the left.
? Why does the sum window need positive numbers? :: Only then does growing always increase the sum and shrinking always lower it.
? How do you count parts with exactly k different values? :: atMost(k) minus atMost(k − 1).
`;
NOTES['ds-prefix']=md`
## Running totals
Build an array where ~p[i]~ is the sum of the first i items. Begin with 0.
~~~python
def build(a):
    p = [0]
    for x in a:
        p.append(p[-1] + x)
    return p

def range_sum(p, i, j):            # items i to j, both included
    return p[j + 1] - p[i]

p = build([3, 1, 4, 2])
print(p, range_sum(p, 1, 2))       # [0, 3, 4, 8, 10] 5
~~~
Building is O(n) once. Each question is O(1). With 100,000 questions on 100,000 items, this changes 10 billion steps into 200,000.
The leading 0 is important. It makes ranges that begin at 0 work without a special case.
## Prefix sum with a dictionary
*How many continuous parts have the sum k?* Numbers may be negative, so a window fails.
If the running total now is ~s~, and it was ~s − k~ at some earlier point, then the part between has the sum k. So count how often each total has appeared.
~~~python
from collections import defaultdict

def count_sum_k(a, k):
    seen, s, total = defaultdict(int), 0, 0
    seen[0] = 1                        # the empty beginning
    for x in a:
        s += x
        total += seen[s - k]
        seen[s] += 1
    return total

print(count_sum_k([1, 2, 3, -3, 3], 3))    # 5
~~~
| x | s | s − 3 | Found | Total |
| --- | --- | --- | --- | --- |
| 1 | 1 | −2 | 0 | 0 |
| 2 | 3 | 0 | 1 | 1 |
| 3 | 6 | 3 | 1 | 2 |
| −3 | 3 | 0 | 1 | 3 |
| 3 | 6 | 3 | 2 | 5 |
The five parts: [1,2], [3], [1,2,3,−3], [3,−3,3] and the last [3].
Why ~seen[0] = 1~? For parts that begin at position 0. Without it, [1, 2] would be missed.
## The same trick in other clothes
**Equal number of 0 and 1:** count 0 as −1. Then you look for the longest part with the sum 0. Store the *first* position of each total.
~~~python
def equal_zeros_ones(a):
    first, s, best = {0: -1}, 0, 0
    for i, x in enumerate(a):
        s += 1 if x else -1
        if s in first:
            best = max(best, i - first[s])
        else:
            first[s] = i
    return best

print(equal_zeros_ones([0, 1, 1, 0, 1, 1, 1]))    # 4
~~~
**Sum divisible by k:** two equal remainders mean that the part between is divisible. Store ~s % k~.
## Difference array: many range updates
The reverse idea. *Add 5 to all positions from 1 to 3*, a thousand times. Only mark the borders, and do one running total at the end.
~~~python
def apply_updates(n, updates):
    d = [0] * (n + 1)
    for i, j, v in updates:
        d[i] += v
        d[j + 1] -= v
    out, s = [], 0
    for x in d[:n]:
        s += x
        out.append(s)
    return out

print(apply_updates(5, [(1, 3, 5), (2, 4, 2)]))    # [0, 5, 7, 7, 2]
~~~
Real use: how many guests are in the hotel on each day, from a list of arrivals and departures.
## Two dimensions
~P[r][c]~ is the sum of the rectangle from the corner (0,0). Any rectangle = large − top − left + corner, because the corner was removed twice.
~~~python
def build2(m):
    R, C = len(m), len(m[0])
    P = [[0] * (C + 1) for _ in range(R + 1)]
    for r in range(R):
        for c in range(C):
            P[r + 1][c + 1] = m[r][c] + P[r][c + 1] + P[r + 1][c] - P[r][c]
    return P

def rect(P, r1, c1, r2, c2):
    return P[r2 + 1][c2 + 1] - P[r1][c2 + 1] - P[r2 + 1][c1] + P[r1][c1]

print(rect(build2([[1, 2, 3], [4, 5, 6], [7, 8, 9]]), 1, 1, 2, 2))    # 28
~~~
## Kadane: the best continuous part
*Largest sum of a continuous part, with negative numbers.* At each item there are only two choices: extend the part before, or start new here. If the part before has a negative sum, it only pulls you down.
~~~python
def kadane(a):
    best = cur = a[0]
    start = s = e = 0
    for i in range(1, len(a)):
        if cur < 0:
            cur, start = a[i], i
        else:
            cur += a[i]
        if cur > best:
            best, s, e = cur, start, i
    return best, a[s:e + 1]

print(kadane([-2, 1, -3, 4, -1, 2, 1, -5, 4]))    # (6, [4, -1, 2, 1])
~~~
Begin with ~a[0]~ and not with 0. Otherwise [−3, −1] gives 0, although the right answer is −1.
**Product instead of sum:** keep the largest *and* the smallest, because two negative numbers make a large positive one.
~~~python
def max_product(a):
    best = hi = lo = a[0]
    for x in a[1:]:
        hi, lo = max(x, hi * x, lo * x), min(x, hi * x, lo * x)
        best = max(best, hi)
    return best

print(max_product([2, 3, -2, 4, -1]))    # 48
~~~
Kadane is your first dynamic programming: the answer for "ending here" comes from the answer for "ending one before".
## Which tool?
| Question | Tool |
| --- | --- |
| Many range sums, no changes | Prefix sum |
| Count or longest part with exact sum | Prefix sum and dictionary |
| Many range updates, read at the end | Difference array |
| Best part of any length | Kadane |
| Longest part with a limit, positive numbers | Sliding window |
| Range sums *with* changes in between | Fenwick tree or segment tree |
? Why does the dictionary start with {0: 1}? :: For parts that begin at the first item: their sum equals the running total itself.
? Why does Kadane start again when the current sum is negative? :: A negative beginning makes every continuation smaller than starting fresh.
? What does a difference array store? :: Only where a change begins and ends. One running total at the end gives the values.
`;
NOTES['ds-sort']=md`
## Why learn sorting if it is built in?
Because its ideas return everywhere: splitting, merging, partitioning. And because "can I sort first?" is one of the most useful questions in problem solving.
Two words to know. **Stable:** equal items keep their original order. **In place:** needs hardly any extra memory.
## The simple ones: O(n²)
**Insertion sort** works like sorting cards in your hand: take the next card, and push it to its place on the left.
~~~python
def insertion_sort(a):
    for i in range(1, len(a)):
        x, j = a[i], i - 1
        while j >= 0 and a[j] > x:
            a[j + 1] = a[j]
            j -= 1
        a[j + 1] = x
    return a

print(insertion_sort([5, 2, 4, 1]))    # [1, 2, 4, 5]
~~~
| Step | Array |
| --- | --- |
| Start | 5 2 4 1 |
| Insert 2 | 2 5 4 1 |
| Insert 4 | 2 4 5 1 |
| Insert 1 | 1 2 4 5 |
It is excellent for small or nearly sorted data, O(n) in the best case. **Selection sort** looks for the smallest and puts it in front. **Bubble sort** swaps neighbours until nothing changes. Know the names, and use neither.
## Merge sort: divide, then combine
Split in the middle, sort both halves the same way, and merge two sorted halves with two pointers.
~~~python
def merge_sort(a):
    if len(a) <= 1:
        return a
    mid = len(a) // 2
    left, right = merge_sort(a[:mid]), merge_sort(a[mid:])
    out, i, j = [], 0, 0
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:            # <= keeps it stable
            out.append(left[i]); i += 1
        else:
            out.append(right[j]); j += 1
    return out + left[i:] + right[j:]

print(merge_sort([38, 27, 43, 3, 9, 82, 10]))    # [3, 9, 10, 27, 38, 43, 82]
~~~
**Why O(n log n)?** Halving n items takes log n levels. On each level, all n items are merged once. n × log n, always. It needs O(n) extra memory.
Merge sort is right for linked lists, for data that does not fit into memory (sort pieces, save, merge), and when you need stability.
## Quicksort: partition, then recurse
Choose a **pivot**. Put smaller items on its left and larger ones on its right. Now the pivot is in its final place. Repeat on both sides.
~~~python
import random

def quick_sort(a, lo=0, hi=None):
    hi = len(a) - 1 if hi is None else hi
    if lo >= hi:
        return a
    k = random.randint(lo, hi)
    a[k], a[hi] = a[hi], a[k]
    pivot, border = a[hi], lo
    for i in range(lo, hi):
        if a[i] < pivot:
            a[i], a[border] = a[border], a[i]
            border += 1
    a[border], a[hi] = a[hi], a[border]
    quick_sort(a, lo, border - 1)
    quick_sort(a, border + 1, hi)
    return a

print(quick_sort([7, 2, 9, 4, 1, 5]))    # [1, 2, 4, 5, 7, 9]
~~~
On average O(n log n), and fast in practice, because it works in place. The worst case O(n²) comes when the pivot is always the smallest or largest, for example in a sorted array with the last item as pivot. A random pivot makes this very unlikely. Many equal values are also a problem for this version. Three-way partition (the Dutch flag) solves it.
## Quickselect: the k-th largest without full sorting
After one partition you know on which side the answer is. Follow only that side.
~~~python
def kth_largest(nums, k):
    target = k
    while True:
        pivot = random.choice(nums)
        big = [x for x in nums if x > pivot]
        same = nums.count(pivot)
        if target <= len(big):
            nums = big
        elif target <= len(big) + same:
            return pivot
        else:
            target -= len(big) + same
            nums = [x for x in nums if x < pivot]

print(kth_largest([3, 2, 1, 5, 6, 4], 2))    # 5
~~~
On average O(n): n + n/2 + n/4 + … is less than 2n.
## Faster than n log n: counting
If values are small whole numbers, do not compare. Count them.
~~~python
def counting_sort(a, top):
    count = [0] * (top + 1)
    for x in a:
        count[x] += 1
    return [v for v, c in enumerate(count) for _ in range(c)]

print(counting_sort([4, 2, 2, 8, 3, 3, 1], 8))    # [1, 2, 2, 3, 3, 4, 8]
~~~
O(n + range). Perfect for marks from 0 to 100, useless for phone numbers. **Radix sort** applies it digit by digit.
## Comparison
| Algorithm | Best | Average | Worst | Memory | Stable |
| --- | --- | --- | --- | --- | --- |
| Insertion | n | n² | n² | 1 | Yes |
| Selection | n² | n² | n² | 1 | No |
| Merge | n log n | n log n | n log n | n | Yes |
| Quick | n log n | n log n | n² | log n | No |
| Heap | n log n | n log n | n log n | 1 | No |
| Counting | n + k | n + k | n + k | k | Yes |
Python's ~sort~ uses a mix of merge and insertion ideas. It is stable and very fast on partly sorted data.
## Sorting in daily Python
~~~python
people = [("Asha", 30), ("Ravi", 25), ("Zoya", 30)]
print(sorted(people, key=lambda p: (-p[1], p[0])))
# [('Asha', 30), ('Zoya', 30), ('Ravi', 25)]

from functools import cmp_to_key
def largest_number(nums):
    s = sorted(map(str, nums), key=cmp_to_key(lambda a, b: -1 if a + b > b + a else 1))
    return str(int("".join(s)))

print(largest_number([3, 30, 34, 5, 9]))    # 9534330
~~~
The first sorts by age downwards, then by name. The second needs a comparison rule: which order of two numbers makes the larger text?
## Stability in practice
Sort by name first, then by city with a stable sort: within each city, names stay in order. Excel users rely on this every day without knowing the word.
? Why is merge sort always O(n log n)? :: There are always log n levels, and each level handles all n items once.
? When does quicksort become O(n²)? :: When the pivot is always near the edge, so that one side is empty. A random pivot avoids it.
? Exam marks of 2 million students from 0 to 100: which sort? :: Counting sort. One pass and 101 counters.
? What does stable mean? :: Items with equal keys keep their original order.
`;
NOTES['ds-binary']=md`
## Halving
In a sorted list, one look at the middle tells you which half cannot contain the answer. 1,000,000 → 500,000 → 250,000 … After 20 steps one item is left.
## One template for everything
Many versions exist, and mixing them creates endless loops. Learn one: **find the first position where a condition becomes true.** The data must look like this: no, no, no, yes, yes, yes.
~~~python
def first_true(lo, hi, ok):
    """Smallest x in [lo, hi) with ok(x) true. Returns hi if there is none."""
    while lo < hi:
        mid = (lo + hi) // 2
        if ok(mid):
            hi = mid             # mid may be the answer: keep it
        else:
            lo = mid + 1         # mid is surely wrong: drop it
    return lo

a = [2, 4, 4, 4, 7, 9]
first = first_true(0, len(a), lambda i: a[i] >= 4)
after = first_true(0, len(a), lambda i: a[i] > 4)
print(first, after - 1, after - first)    # 1 3 3 : first place, last place, how many
~~~
**Why it ends:** each round makes the range smaller, because mid is always less than hi. **Why it is right:** everything left of lo is "no", and everything from hi on is "yes". When they meet, that is the border.
**Dry run** for the first 4 in [2, 4, 4, 4, 7, 9]:
| lo | hi | mid | a[mid] | Decision |
| --- | --- | --- | --- | --- |
| 0 | 6 | 3 | 4 | yes, hi = 3 |
| 0 | 3 | 1 | 4 | yes, hi = 1 |
| 0 | 1 | 0 | 2 | no, lo = 1 |
Result 1. Is the value there at all? Check ~first < len(a) and a[first] == 4~.
In Python, ~bisect_left~ and ~bisect_right~ do exactly these two. In other languages, write ~lo + (hi - lo) // 2~, so that the sum cannot overflow.
## Searching for the answer
This is the most powerful use. *Koko eats k bananas an hour, one pile each hour at most. What is the smallest k with which she finishes in h hours?*
There is no sorted array. But the answers are sorted by feasibility: if speed 6 is enough, 7 is too. So: no, no, yes, yes.
~~~python
def min_speed(piles, h):
    def enough(k):
        return sum((p + k - 1) // k for p in piles) <= h
    return first_true(1, max(piles) + 1, enough)

print(min_speed([3, 6, 7, 11], 8))    # 4
~~~
~(p + k - 1) // k~ rounds up. Cost: O(n log max).
The recipe:
1. What is the answer: a speed, a capacity, a time?
2. What are the smallest and largest possible values?
3. Write ~enough(x)~. Is it true for all larger values once it is true?
4. Use the template.
It fits "minimise the largest…" and "maximise the smallest…". Examples: the smallest ship capacity to send all packages in d days, splitting an array into k parts with the smallest largest sum.
~~~python
def ship_capacity(weights, days):
    def enough(cap):
        need, load = 1, 0
        for w in weights:
            if load + w > cap:
                need, load = need + 1, 0
            load += w
        return need <= days
    return first_true(max(weights), sum(weights) + 1, enough)

print(ship_capacity([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 5))    # 15
~~~
Why does the range begin at ~max(weights)~? A smaller ship could not carry the heaviest package.
## Rotated array
[4, 5, 6, 7, 0, 1, 2] was sorted and then rotated. At least one half around the middle is always properly sorted. Check whether the target lies inside that half.
~~~python
def search_rotated(a, x):
    lo, hi = 0, len(a) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if a[mid] == x:
            return mid
        if a[lo] <= a[mid]:                  # left half is sorted
            if a[lo] <= x < a[mid]:
                hi = mid - 1
            else:
                lo = mid + 1
        else:                                # right half is sorted
            if a[mid] < x <= a[hi]:
                lo = mid + 1
            else:
                hi = mid - 1
    return -1

print(search_rotated([4, 5, 6, 7, 0, 1, 2], 0), search_rotated([4, 5, 6, 7, 0, 1, 2], 3))    # 4 -1
~~~
The smallest item of a rotated array is the border where ~a[i] <= a[-1]~ becomes true. Use the template again.
~~~python
def rotated_min(a):
    return a[first_true(0, len(a), lambda i: a[i] <= a[-1])]

print(rotated_min([4, 5, 6, 7, 0, 1, 2]))    # 0
~~~
## A matrix, and real numbers
If each row continues the one before, treat the matrix as one long list: position m is row ~m // cols~, column ~m % cols~. For real numbers, such as a square root, repeat about 60 to 100 halvings instead of waiting for lo == hi.
## Common mistakes
- Using it on unsorted data.
- ~lo = mid~ in a loop with ~lo < hi~: endless when two items are left.
- Returning the position without checking that the value is really there.
- A condition that changes back and forth. Then there is no single border.
## In real work
Finding the commit that introduced a bug (~git bisect~), the largest batch size that a server can handle, the time in a log at which errors began.
? What must be true for binary search on an answer? :: Once a value is enough, every larger value must be enough too. There is exactly one border.
? How many steps for one billion items? :: About 30, since 2³⁰ is about one billion.
? In the template, why hi = mid but lo = mid + 1? :: mid is "yes" and may itself be the first one, so it stays. If mid is "no", it cannot be the answer.
`;
NOTES['ds-list']=md`
## Nodes and arrows
A node holds a value and a reference to the next node. The last one points to ~None~. You keep only the **head**.
~~~python
class Node:
    def __init__(self, val, next=None):
        self.val, self.next = val, next

def build(values):
    head = None
    for v in reversed(values):
        head = Node(v, head)
    return head

def show(head):
    out = []
    while head:
        out.append(head.val)
        head = head.next
    return out

print(show(build([1, 2, 3])))    # [1, 2, 3]
~~~
| Action | Array | Linked list |
| --- | --- | --- |
| Read item i | O(1) | O(n) |
| Insert at the front | O(n) | O(1) |
| Insert after a known node | O(n) | O(1) |
| Extra memory | Little | One reference for each item |
In a **doubly linked list**, each node also knows the one before, so a known node can remove itself in O(1).
In daily Python you rarely build lists yourself. In interviews they test whether you can keep track of references.
## Reverse: the most important one
Walk through, and turn each arrow round. You need three names, because once you turn the arrow, the rest would be lost.
~~~python
def reverse(head):
    prev = None
    while head:
        nxt = head.next       # 1. remember the rest
        head.next = prev      # 2. turn the arrow
        prev = head           # 3. move both forward
        head = nxt
    return prev

print(show(reverse(build([1, 2, 3]))))    # [3, 2, 1]
~~~
| Step | prev | head | Picture |
| --- | --- | --- | --- |
| Start | None | 1 | 1 → 2 → 3 |
| 1 | 1 | 2 | None ← 1, 2 → 3 |
| 2 | 2 | 3 | None ← 1 ← 2, 3 |
| 3 | 3 | None | None ← 1 ← 2 ← 3 |
With recursion: reverse the rest, then let the next node point back to me.
~~~python
def reverse_rec(head):
    if not head or not head.next:
        return head
    new_head = reverse_rec(head.next)
    head.next.next = head
    head.next = None
    return new_head

print(show(reverse_rec(build([1, 2, 3]))))    # [3, 2, 1]
~~~
## The dummy node
Removing the first node is a special case, because the head changes. Put a **dummy** node in front, and the special case disappears.
~~~python
def remove_value(head, x):
    dummy = Node(0, head)
    cur = dummy
    while cur.next:
        if cur.next.val == x:
            cur.next = cur.next.next
        else:
            cur = cur.next
    return dummy.next

def merge_two(a, b):
    dummy = tail = Node(0)
    while a and b:
        if a.val <= b.val:
            tail.next, a = a, a.next
        else:
            tail.next, b = b, b.next
        tail = tail.next
    tail.next = a or b
    return dummy.next

print(show(remove_value(build([6, 1, 6, 2]), 6)), show(merge_two(build([1, 4]), build([2, 3, 9]))))
# [1, 2] [1, 2, 3, 4, 9]
~~~
## Slow and fast
Fast moves two steps, slow moves one. When fast reaches the end, slow is in the middle.
~~~python
def middle(head):
    slow = fast = head
    while fast and fast.next:
        slow, fast = slow.next, fast.next.next
    return slow.val

def cycle_start(head):
    slow = fast = head
    while fast and fast.next:
        slow, fast = slow.next, fast.next.next
        if slow is fast:                 # a loop exists
            slow = head
            while slow is not fast:
                slow, fast = slow.next, fast.next
            return slow.val
    return None

h = build([1, 2, 3, 4, 5])
print(middle(h))                         # 3
h.next.next.next.next.next = h.next      # 5 points back to 2
print(cycle_start(h))                    # 2
~~~
**Why do they meet?** Inside the loop, fast comes one step closer in each round, so it cannot jump over slow. **Why does the second part find the start?** Let the way to the loop be a, and the meeting point b steps into the loop of length c. Slow walked a + b, fast twice as much. The difference, a + b, is a multiple of c. So from the meeting point, a more steps lead exactly to the start of the loop, and a steps from the head lead there as well.
## A gap between two pointers
*Remove the n-th node from the end, in one pass.* Send one pointer n steps ahead, then move both. When the first is at the end, the second is at the right place.
~~~python
def remove_nth_from_end(head, n):
    dummy = Node(0, head)
    lead = lag = dummy
    for _ in range(n):
        lead = lead.next
    while lead.next:
        lead, lag = lead.next, lag.next
    lag.next = lag.next.next
    return dummy.next

print(show(remove_nth_from_end(build([1, 2, 3, 4, 5]), 2)))    # [1, 2, 3, 5]
~~~
## Combine the parts
*Reorder 1 2 3 4 5 to 1 5 2 4 3:* find the middle, reverse the second half, merge in turns. *Palindrome?* Find the middle, reverse the second half, compare. Hard list problems are often three easy ones.
## LRU cache: list and dictionary together
Forget the item that was not used for the longest time. The dictionary finds the node in O(1). The doubly linked list keeps the order, and moves a node to the end in O(1).
~~~python
class LRU:
    def __init__(self, cap):
        self.cap, self.map = cap, {}
        self.old, self.new = [0, 0, None, None], [0, 0, None, None]    # key, value, prev, next
        self.old[3], self.new[2] = self.new, self.old
    def _cut(self, n):
        n[2][3], n[3][2] = n[3], n[2]
    def _add(self, n):
        p = self.new[2]
        p[3] = n; n[2] = p; n[3] = self.new; self.new[2] = n
    def get(self, key):
        if key not in self.map:
            return -1
        n = self.map[key]
        self._cut(n); self._add(n)
        return n[1]
    def put(self, key, value):
        if key in self.map:
            self._cut(self.map[key])
        n = self.map[key] = [key, value, None, None]
        self._add(n)
        if len(self.map) > self.cap:
            first = self.old[3]
            self._cut(first)
            del self.map[first[0]]

c = LRU(2)
c.put(1, 1); c.put(2, 2); c.get(1); c.put(3, 3)
print(c.get(2), c.get(1), c.get(3))    # -1 1 3
~~~
## Common mistakes
- Losing the rest of the list by changing ~next~ too early.
- Using ~head.next.val~ without checking that ~head.next~ exists.
- Returning the old head after the list has changed.
- Forgetting lists with zero or one node.
? Why do you need three names to reverse a list? :: The previous node for the new arrow, the current node, and the next one, because turning the arrow loses it.
? What does a dummy node solve? :: The head is no longer a special case when nodes are added or removed at the front.
? Why do slow and fast always meet in a loop? :: The distance shrinks by exactly one in each round, so fast cannot jump over slow.
`;
NOTES['ds-stack']=md`
## Last in, first out
A stack has three actions, all O(1): **push** (put on top), **pop** (take from the top) and **peek** (look at the top). A Python list does it: ~append~, ~pop~, ~s[-1]~.
Stacks are everywhere: undo, the back button, and the **call stack**, in which each function waits for the one that it has called.
## Nested things: brackets
~~~python
def valid(s):
    pair, st = {")": "(", "]": "[", "}": "{"}, []
    for ch in s:
        if ch in pair:
            if not st or st.pop() != pair[ch]:
                return False
        else:
            st.append(ch)
    return not st

print(valid("{[()]}"), valid("([)]"), valid("(("))    # True False False
~~~
Three ways to fail: wrong partner, nothing to close, something left open. Most wrong solutions forget the last one.
## Min stack: carry extra information
*A stack that also returns its smallest value in O(1).* Store with each item the minimum up to that moment.
~~~python
class MinStack:
    def __init__(self):
        self.s = []
    def push(self, x):
        self.s.append((x, min(x, self.s[-1][1]) if self.s else x))
    def pop(self):
        return self.s.pop()[0]
    def min(self):
        return self.s[-1][1]

m = MinStack()
for x in (5, 2, 7):
    m.push(x)
m.pop(); a = m.min(); m.pop()
print(a, m.min())    # 2 5
~~~
## Expressions
In **reverse Polish notation**, operators come after the numbers: 2 1 + 3 * means (2 + 1) × 3. Numbers go on the stack. An operator takes the top two and puts the result back.
~~~python
def rpn(tokens):
    ops = {"+": lambda a, b: a + b, "-": lambda a, b: a - b,
           "*": lambda a, b: a * b, "/": lambda a, b: int(a / b)}
    st = []
    for t in tokens:
        if t in ops:
            b, a = st.pop(), st.pop()      # the order matters for - and /
            st.append(ops[t](a, b))
        else:
            st.append(int(t))
    return st[0]

print(rpn(["4", "13", "5", "/", "+"]))    # 6
~~~
Nested text such as ~3[a2[c]]~ works the same way: at ~[~, save the current state on the stack. At ~]~, take it back.
~~~python
def decode(s):
    st, cur, num = [], "", 0
    for ch in s:
        if ch.isdigit():
            num = num * 10 + int(ch)
        elif ch == "[":
            st.append((cur, num)); cur, num = "", 0
        elif ch == "]":
            before, times = st.pop()
            cur = before + cur * times
        else:
            cur += ch
    return cur

print(decode("3[a2[c]]"))    # accaccacc
~~~
## Monotonic stack: who is waiting?
*For each day, after how many days does it get warmer?* Comparing each day with all later ones is O(n²).
The idea: keep a stack of days that are **still waiting** for a warmer day. When a warm day comes, it answers all colder days on top.
~~~python
def warmer(t):
    out, waiting = [0] * len(t), []
    for i, x in enumerate(t):
        while waiting and t[waiting[-1]] < x:
            j = waiting.pop()
            out[j] = i - j
        waiting.append(i)
    return out

print(warmer([73, 74, 75, 71, 69, 72, 76, 73]))    # [1, 1, 4, 2, 1, 1, 0, 0]
~~~
| Day | Temp | Answers | Waiting after (temps) |
| --- | --- | --- | --- |
| 0 | 73 | – | 73 |
| 1 | 74 | day 0 | 74 |
| 2 | 75 | day 1 | 75 |
| 3 | 71 | – | 75 71 |
| 4 | 69 | – | 75 71 69 |
| 5 | 72 | days 4, 3 | 75 72 |
| 6 | 76 | days 5, 2 | 76 |
| 7 | 73 | – | 76 73 |
From bottom to top, the temperatures always fall. That is why it is called monotonic. Each day is pushed once and popped at most once, so it is O(n).
| You want | Keep the stack | Pop while top is |
| --- | --- | --- |
| Next greater | Falling | smaller than x |
| Next smaller | Rising | greater than x |
## Largest rectangle in a histogram
Each bar can spread left and right until a lower bar stops it. A rising stack gives both borders: when a lower bar comes, the top bar is finished. Its right border is the current position, its left border is the new top.
~~~python
def largest_rectangle(h):
    st, best = [], 0
    for i, x in enumerate(h + [0]):          # the 0 at the end empties the stack
        while st and h[st[-1]] >= x:
            height = h[st.pop()]
            left = st[-1] if st else -1
            best = max(best, height * (i - left - 1))
        st.append(i)
    return best

print(largest_rectangle([2, 1, 5, 6, 2, 3]))    # 10
~~~
It is hard at first sight. Draw it with six bars, and follow the stack by hand. Once it is clear, several hard problems are solved.
## How to recognise a stack problem
Nested or matching parts. "Cancel the last one." "Next greater or smaller." "Remove digits to get the smallest number." Recursion that you want to write without recursion.
? Why must the stack be empty at the end of the bracket check? :: Otherwise there are opening brackets that were never closed.
? What do the items on a monotonic stack have in common? :: They are still waiting for their answer.
? Why is a monotonic stack O(n) although it has a while loop? :: Each item is pushed once and popped at most once.
`;
NOTES['ds-queue']=md`
## First in, first out
Add at the back, take from the front. In Python, always use ~deque~. With a list, ~pop(0)~ moves everything, and is O(n).
~~~python
from collections import deque

q = deque(["Asha", "Ravi"])
q.append("Zoya")
print(q.popleft(), list(q))    # Asha ['Ravi', 'Zoya']
~~~
Use a queue when order of arrival matters: jobs, messages, printers, and BFS in graphs.
## Two stacks make a queue
A classic question that teaches amortised cost. One stack receives, the other gives out. When the second is empty, pour everything over, which reverses the order.
~~~python
class Queue2:
    def __init__(self):
        self.inbox, self.outbox = [], []
    def push(self, x):
        self.inbox.append(x)
    def pop(self):
        if not self.outbox:
            while self.inbox:
                self.outbox.append(self.inbox.pop())
        return self.outbox.pop()

q = Queue2()
q.push(1); q.push(2); a = q.pop(); q.push(3)
print(a, q.pop(), q.pop())    # 1 2 3
~~~
One pop may be O(n). But each item moves at most once from one stack to the other, so on average it is O(1).
## Circular queue
A fixed array in which the end connects to the beginning. ~(i + 1) % size~ makes the jump. Used for logs, sound, and network buffers, because memory never grows.
~~~python
class Ring:
    def __init__(self, size):
        self.a, self.head, self.n = [None] * size, 0, 0
    def push(self, x):
        if self.n == len(self.a):
            return False
        self.a[(self.head + self.n) % len(self.a)] = x
        self.n += 1
        return True
    def pop(self):
        if not self.n:
            return None
        x = self.a[self.head]
        self.head = (self.head + 1) % len(self.a)
        self.n -= 1
        return x

r = Ring(2)
print(r.push("a"), r.push("b"), r.push("c"), r.pop(), r.push("c"), r.pop())    # True True False a True b
~~~
## Recent calls: a queue as a time window
*How many requests in the last 3,000 milliseconds?*
~~~python
class Recent:
    def __init__(self):
        self.q = deque()
    def ping(self, t):
        self.q.append(t)
        while self.q[0] < t - 3000:
            self.q.popleft()
        return len(self.q)

r = Recent()
print([r.ping(t) for t in (1, 100, 3001, 3002)])    # [1, 2, 3, 3]
~~~
That is a complete sliding-window rate limiter with one more line: refuse if the length is above the limit.
## Monotonic deque: maximum of a moving window
*The largest value in each window of size k.* Looking through each window is O(n × k). A heap gives O(n log n). A deque gives O(n).
The idea: if a new value is larger than older ones, the older ones can never be the maximum again. They are smaller *and* leave earlier. Throw them away.
~~~python
def window_max(a, k):
    dq, out = deque(), []                 # positions, values fall from front to back
    for i, x in enumerate(a):
        while dq and a[dq[-1]] <= x:
            dq.pop()
        dq.append(i)
        if dq[0] == i - k:                # the front has left the window
            dq.popleft()
        if i >= k - 1:
            out.append(a[dq[0]])
    return out

print(window_max([1, 3, -1, -3, 5, 3, 6, 7], 3))    # [3, 3, 5, 5, 6, 7]
~~~
| i | x | Deque values | Window max |
| --- | --- | --- | --- |
| 0 | 1 | 1 | |
| 1 | 3 | 3 | |
| 2 | −1 | 3 −1 | 3 |
| 3 | −3 | 3 −1 −3 | 3 |
| 4 | 5 | 5 | 5 |
| 5 | 3 | 5 3 | 5 |
| 6 | 6 | 6 | 6 |
| 7 | 7 | 7 | 7 |
Store positions and not values, or you cannot know when something leaves the window.
## Which one?
| Need | Use |
| --- | --- |
| Order of arrival | Queue |
| Last one first | Stack |
| Both ends | Deque |
| Most important first | Heap (priority queue) |
| Max or min of a moving window | Monotonic deque |
? Why not use a list as a queue in Python? :: list.pop(0) moves all remaining items, so it costs O(n). deque.popleft is O(1).
? Why may older, smaller values be thrown away in window_max? :: They leave the window earlier and are smaller, so they can never be the maximum again.
? Why is a queue from two stacks O(1) on average? :: Each item is moved from the inbox to the outbox only once.
`;
NOTES['ds-rec']=md`
## Recursion: trust the smaller call
A recursive function needs two things: a **base case** that stops, and a step that makes the problem **smaller**.
~~~python
def total(a):
    if not a:                    # base case
        return 0
    return a[0] + total(a[1:])   # smaller problem

print(total([4, 1, 7]))    # 12
~~~
What happens: total([4,1,7]) waits for total([1,7]), which waits for total([7]), which waits for total([]) = 0. Then the answers come back: 7, 8, 12. Each waiting call uses memory on the call stack. Python stops at about 1,000 open calls by default.
**How to think:** do not follow all calls in your head. Assume that the smaller call is right, and only ask: how do I build my answer from it?
~~~python
def power(x, n):                 # O(log n)
    if n == 0:
        return 1
    half = power(x, n // 2)
    return half * half * (x if n % 2 else 1)

def hanoi(n, a="A", b="B", c="C"):
    return [] if n == 0 else hanoi(n - 1, a, c, b) + [a + c] + hanoi(n - 1, b, a, c)

print(power(2, 10), len(hanoi(3)), hanoi(2))    # 1024 7 ['AB', 'AC', 'BC']
~~~
## The cost of recursion
Draw the tree of calls: cost = number of calls × work in each. Simple Fibonacci calls itself twice, and grows like 2ⁿ, because it solves the same small problems again and again. Remembering the answers (**memoisation**) makes it O(n).
~~~python
from functools import lru_cache

calls = 0
def fib(n):
    global calls
    calls += 1
    return n if n < 2 else fib(n - 1) + fib(n - 2)

@lru_cache(None)
def fast(n):
    return n if n < 2 else fast(n - 1) + fast(n - 2)

print(fib(20), calls, fast(90))    # 6765 21891 2880067194370816120
~~~
## Backtracking: choose, explore, undo
Backtracking builds an answer step by step. At each step it tries every choice. If a choice leads nowhere, it takes it back.
~~~text
def go(state):
    if finished: save a copy; return
    for choice in choices:
        if not allowed: continue      # prune early
        make the choice
        go(next state)
        undo the choice
~~~
## Subsets: take it or leave it
~~~python
def subsets(a):
    out, cur = [], []
    def go(i):
        out.append(cur[:])              # save a copy, not the same list
        for j in range(i, len(a)):
            cur.append(a[j])            # choose
            go(j + 1)                   # explore
            cur.pop()                   # undo
    go(0)
    return out

print(subsets([1, 2, 3]))    # [[], [1], [1, 2], [1, 2, 3], [1, 3], [2], [2, 3], [3]]
~~~
n items give 2ⁿ subsets. ~range(i, …)~ makes sure that [1, 2] appears, but not [2, 1] as well.
**Forgetting the copy** is the most common mistake. ~out.append(cur)~ saves the same list many times, and at the end all entries are empty.
## Permutations: order matters
~~~python
def permutations(a):
    out, cur, used = [], [], [False] * len(a)
    def go():
        if len(cur) == len(a):
            out.append(cur[:])
            return
        for i, x in enumerate(a):
            if used[i]:
                continue
            used[i] = True; cur.append(x)
            go()
            cur.pop(); used[i] = False
    go()
    return out

print(len(permutations([1, 2, 3, 4])), permutations([1, 2, 3])[:3])
# 24 [[1, 2, 3], [1, 3, 2], [2, 1, 3]]
~~~
## Combination sum: with a target
~~~python
def combination_sum(nums, target):
    nums, out, cur = sorted(nums), [], []
    def go(i, left):
        if left == 0:
            out.append(cur[:])
            return
        for j in range(i, len(nums)):
            if nums[j] > left:
                break                       # sorted: all later ones are too large
            cur.append(nums[j])
            go(j, left - nums[j])           # j again: a number may repeat
            cur.pop()
    go(0, target)
    return out

print(combination_sum([2, 3, 6, 7], 7))    # [[2, 2, 3], [7]]
~~~
| Change in the question | Change in the code |
| --- | --- |
| Each number only once | ~go(j + 1, …)~ |
| Equal numbers in the input, no repeated answers | Sort, and skip if ~j > i and nums[j] == nums[j-1]~ |
| Order matters | Loop from 0, with ~used~ |
## Valid brackets: only allowed moves
~~~python
def brackets(n):
    out = []
    def go(s, open_, close):
        if len(s) == 2 * n:
            out.append(s)
            return
        if open_ < n:
            go(s + "(", open_ + 1, close)
        if close < open_:
            go(s + ")", open_, close + 1)
    go("", 0, 0)
    return out

print(brackets(3))    # ['((()))', '(()())', '(())()', '()(())', '()()()']
~~~
It never builds a wrong text. That is much faster than building all 64 and checking them.
## N queens: pruning with sets
Put n queens on a board so that none attacks another. One queen in each row. A column, a diagonal (row − col) and an anti-diagonal (row + col) may be used only once.
~~~python
def queens(n):
    out, cols, d1, d2, place = [], set(), set(), set(), []
    def go(r):
        if r == n:
            out.append(place[:])
            return
        for c in range(n):
            if c in cols or r - c in d1 or r + c in d2:
                continue
            cols.add(c); d1.add(r - c); d2.add(r + c); place.append(c)
            go(r + 1)
            cols.remove(c); d1.remove(r - c); d2.remove(r + c); place.pop()
    go(0)
    return out

print(len(queens(8)), queens(4))    # 92 [[1, 3, 0, 2], [2, 0, 3, 1]]
~~~
## Word search: backtracking on a grid
Walk in four directions, mark the cell while it is part of the path, and restore it afterwards.
~~~python
def exists(grid, word):
    R, C = len(grid), len(grid[0])
    def go(r, c, k):
        if k == len(word):
            return True
        if not (0 <= r < R and 0 <= c < C) or grid[r][c] != word[k]:
            return False
        grid[r][c] = "#"
        found = any(go(r + a, c + b, k + 1) for a, b in ((1, 0), (-1, 0), (0, 1), (0, -1)))
        grid[r][c] = word[k]
        return found
    return any(go(r, c, 0) for r in range(R) for c in range(C))

print(exists([list("ABCE"), list("SFCS"), list("ADEE")], "ABCCED"))    # True
~~~
## How to recognise it
"All possible…", "every combination", "is there a way", and n is small (up to about 20). If only the *number* or the *best* is asked, think of dynamic programming.
? What two things does each recursive function need? :: A base case that stops, and a step that makes the problem smaller.
? Why save cur[:] and not cur? :: cur changes later. Without a copy, all saved answers would be the same list.
? How do you avoid [2, 1] when [1, 2] exists? :: Pass a start position, so that later choices only come from the right.
? What is pruning? :: Stopping a branch as soon as it cannot lead to an answer.
`;
