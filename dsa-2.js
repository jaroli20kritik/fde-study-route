// DSA subject, part 2
DSA.lessons.push(
{id:'ds-tree',t:'Binary trees and traversals',h:7,b:'<p>A tree starts at a root, and each node has children. Most tree problems have the same solution shape: ask the left side, ask the right side, and combine the answers.</p>',
k:['Preorder, inorder and postorder are depth first. Level order uses a queue.','Ask: what should each node return to its parent?','Time is O(n), memory O(height).'],d:'Write all four traversals from memory. Then solve depth, diameter and lowest common ancestor.',r:['visu','pyviz','neet'],
p:[['Maximum Depth of Binary Tree','maximum-depth-of-binary-tree','E'],['Invert Binary Tree','invert-binary-tree','E'],['Same Tree','same-tree','E'],['Diameter of Binary Tree','diameter-of-binary-tree','E'],['Binary Tree Level Order Traversal','binary-tree-level-order-traversal','M'],['Lowest Common Ancestor','lowest-common-ancestor-of-a-binary-tree','M'],['Binary Tree Maximum Path Sum','binary-tree-maximum-path-sum','H']]},
{id:'ds-bst',t:'Binary search trees',h:4,b:'<p>In a binary search tree, everything on the left is smaller and everything on the right is larger. So each step throws away one side, like binary search.</p>',
k:['Inorder gives sorted order.','Balanced: O(log n). Like a chain: O(n).','Check a whole range, not only parent and child.'],d:'Write insert, search, delete and validate. Then insert 1 to 10 in order and look at the height.',r:['visu','neet'],
p:[['Search in a Binary Search Tree','search-in-a-binary-search-tree','E'],['Validate Binary Search Tree','validate-binary-search-tree','M'],['Kth Smallest Element in a BST','kth-smallest-element-in-a-bst','M'],['Insert into a Binary Search Tree','insert-into-a-binary-search-tree','M'],['Delete Node in a BST','delete-node-in-a-bst','M']]},
{id:'ds-heap',t:'Heaps and priority queues',h:5,b:'<p>A heap always gives you the smallest (or largest) item at once, without keeping everything sorted. It is the right tool for “top k” and “what is most urgent now?”</p>',
k:['Look at the top: O(1). Add or remove: O(log n).','Top k largest: keep a min-heap of size k.','Python has a min-heap. Use negative numbers for a max-heap.'],d:'Build your own heap with push and pop. Then solve the running median.',r:['visu','pytime','neet'],
p:[['Last Stone Weight','last-stone-weight','E'],['K Closest Points to Origin','k-closest-points-to-origin','M'],['Task Scheduler','task-scheduler','M'],['Reorganize String','reorganize-string','M'],['Find Median from Data Stream','find-median-from-data-stream','H'],['Merge k Sorted Lists','merge-k-sorted-lists','H']]},
{id:'ds-trie',t:'Tries',h:3,b:'<p>A trie stores words letter by letter, and shares common beginnings. So “all words that begin with app” is quick, no matter how many words you have.</p>',
k:['Each step follows one letter.','Search costs the length of the word, not the number of words.','Mark where a word ends.'],d:'Build an autocomplete for 1,000 city names that returns the five most frequent.',r:['visu','neet'],
p:[['Implement Trie (Prefix Tree)','implement-trie-prefix-tree','M'],['Design Add and Search Words','design-add-and-search-words-data-structure','M'],['Replace Words','replace-words','M'],['Word Search II','word-search-ii','H']]},
{id:'ds-graph',t:'Graphs: BFS and DFS',h:8,b:'<p>A graph is things with connections: cities and roads, people and friendships, pages and links. BFS explores in circles around the start. DFS goes deep along one path first.</p>',
k:['Always keep a visited set.','BFS finds the fewest steps when all edges cost the same.','A grid is a graph: each cell has up to four neighbours.'],d:'Solve Number of Islands with BFS, with DFS and with an explicit stack.',r:['visu','cp','neet'],
p:[['Flood Fill','flood-fill','E'],['Number of Islands','number-of-islands','M'],['Clone Graph','clone-graph','M'],['Rotting Oranges','rotting-oranges','M'],['Pacific Atlantic Water Flow','pacific-atlantic-water-flow','M'],['Is Graph Bipartite?','is-graph-bipartite','M'],['Word Ladder','word-ladder','H']]},
{id:'ds-topo',t:'Topological sort and union-find',h:5,b:'<p>Topological sort puts tasks in an order that respects “A before B”. Union-find keeps groups, and tells you quickly if two things belong together.</p>',
k:['A topological order exists only without a cycle.','Kahn: always take a task with no open requirements.','Union-find is nearly O(1) for each action.'],d:'Write both from memory. Then decide for five graph problems which one fits.',r:['visu','cp','neet'],
p:[['Course Schedule','course-schedule','M'],['Course Schedule II','course-schedule-ii','M'],['Number of Provinces','number-of-provinces','M'],['Redundant Connection','redundant-connection','M'],['Accounts Merge','accounts-merge','M'],['Alien Dictionary','alien-dictionary','H',1]]},
{id:'ds-path',t:'Shortest paths and spanning trees',h:6,b:'<p>When roads have different lengths, BFS is not enough. Dijkstra always continues from the nearest open place. Spanning trees connect everything at the lowest total cost.</p>',
k:['Same cost: BFS. Different, not negative: Dijkstra. Negative: Bellman-Ford.','Dijkstra uses a heap: O((V + E) log V).','Kruskal: cheapest edges first, skip those that close a circle.'],d:'Calculate Dijkstra on paper for a map of six cities. Then compare with your code.',r:['visu','cp','neet'],
p:[['Network Delay Time','network-delay-time','M'],['Path With Minimum Effort','path-with-minimum-effort','M'],['Cheapest Flights Within K Stops','cheapest-flights-within-k-stops','M'],['Min Cost to Connect All Points','min-cost-to-connect-all-points','M'],['Swim in Rising Water','swim-in-rising-water','H']]},
{id:'ds-greedy',t:'Greedy and intervals',h:5,b:'<p>A greedy algorithm takes what looks best now and never looks back. It is short and fast, but only right if you can explain why the local choice never harms the total.</p>',
k:['Sorting usually comes first.','Most meetings without overlap: take the one that ends first.','Look for a counterexample before you trust it.'],d:'For coin change, find coins for which greedy fails. Then prove why “ends first” works for meetings.',r:['visu','neet','cp'],
p:[['Assign Cookies','assign-cookies','E'],['Merge Intervals','merge-intervals','M'],['Insert Interval','insert-interval','M'],['Non-overlapping Intervals','non-overlapping-intervals','M'],['Jump Game','jump-game','M'],['Gas Station','gas-station','M'],['Partition Labels','partition-labels','M']]},
{id:'ds-dp1',t:'Dynamic programming: one dimension',h:8,b:'<p>Dynamic programming solves small problems once, remembers the answers, and builds the large answer from them. It is recursion without repeated work.</p>',
k:['Define in words: dp[i] means …','Find the last decision. It gives you the formula.','Start with recursion and memory, then turn it into a table.'],d:'For five problems, write only three lines each: meaning, formula, start values. Code afterwards.',r:['visu','cp','neet'],
p:[['Climbing Stairs','climbing-stairs','E'],['Min Cost Climbing Stairs','min-cost-climbing-stairs','E'],['House Robber','house-robber','M'],['Coin Change','coin-change','M'],['Longest Increasing Subsequence','longest-increasing-subsequence','M'],['Word Break','word-break','M'],['Decode Ways','decode-ways','M']]},
{id:'ds-dp2',t:'Dynamic programming: grids, knapsack, strings',h:9,b:'<p>When one number does not describe the situation, use two: row and column, item and capacity, position in text A and in text B. The thinking stays the same.</p>',
k:['Two dimensions when two things change.','Knapsack: take it or leave it.','Two texts: compare the last letters.'],d:'Fill the table for LCS of “ACDB” and “ADB” by hand, and then for edit distance.',r:['visu','cp','neet'],
p:[['Unique Paths','unique-paths','M'],['Minimum Path Sum','minimum-path-sum','M'],['Partition Equal Subset Sum','partition-equal-subset-sum','M'],['Coin Change II','coin-change-ii','M'],['Longest Common Subsequence','longest-common-subsequence','M'],['Edit Distance','edit-distance','M'],['Longest Palindromic Substring','longest-palindromic-substring','M'],['Burst Balloons','burst-balloons','H']]},
{id:'ds-bits',t:'Bit manipulation and maths',h:4,b:'<p>Computers keep numbers as zeros and ones. A few tricks with bits, and some basic number maths, solve certain questions in a surprisingly short way.</p>',
k:['x ^ x = 0, so pairs disappear.','n & (n − 1) removes the lowest 1.','Learn gcd, primes with a sieve, and fast power.'],d:'Write the numbers 0 to 15 in binary by hand. Then solve Single Number and Counting Bits.',r:['cp','visu','neet'],
p:[['Single Number','single-number','E'],['Number of 1 Bits','number-of-1-bits','E'],['Counting Bits','counting-bits','E'],['Reverse Bits','reverse-bits','E'],['Sum of Two Integers','sum-of-two-integers','M'],['Count Primes','count-primes','M'],['Pow(x, n)','powx-n','M']]},
{id:'ds-plan',t:'DSA interview plan and pattern guide',h:6,b:'<p>Knowing the topics is half of it. The other half is recognising the pattern in a new question, and explaining your thinking under time pressure.</p>',
k:['Read the clue, choose the pattern, and check with the limits.','Repeat problems after 1, 3, 7 and 21 days.','Speak aloud from the first day.'],d:'Do a mock interview: two unknown medium problems in 60 minutes, recorded. Write down one thing to improve.',r:['neet','pyviz','aced'],
p:[['LRU Cache','lru-cache','M'],['Insert Delete GetRandom O(1)','insert-delete-getrandom-o1','M'],['Design Hit Counter','design-hit-counter','M',1],['Time Based Key-Value Store','time-based-key-value-store','M'],['Meeting Rooms II','meeting-rooms-ii','M',1],['Serialize and Deserialize Binary Tree','serialize-and-deserialize-binary-tree','H']]}
);
Object.assign(HI,{
'ds-tree':{s:'Tree ulta ped hai: root upar, bachche neeche. Zyada tar sawaalon ka tareeka same hai: left se poochho, right se poochho, phir apna jawab banao.',e:'Company mein total log ginne hain: manager apne dono team leads se ginti maangta hai, apna 1 jodta hai aur upar bhej deta hai.',g:['split','Har node kya karta hai?',[['Left se poochho','Chhota tree, same sawaal'],['Right se poochho','Chhota tree, same sawaal'],['Jodo','Dono jawab + apna hissa'],['Parent ko do','Return']]]},
'ds-bst':{s:'BST mein left side sab chhote, right side sab bade. Har step par ek side chhod dete ho, binary search ki tarah.',e:'Dictionary mein “mango” dhoondna: beech mein “king” mila, toh mango aage hai. Pehle wale saare page chhod do.',g:['split','Node ki value se compare karo',[['Barabar','Mil gaya'],['Chhota chahiye','Left jao'],['Bada chahiye','Right jao'],['Kuch nahi bacha','Value tree mein nahi hai']]]},
'ds-heap':{s:'Heap mein sabse chhota (ya bada) item hamesha upar hota hai. Poori sorting ki zaroorat nahi, bas “abhi sabse zaroori kaun?” turant milta hai.',e:'Hospital emergency: jo pehle aaya woh nahi, jo sabse serious hai woh pehle. Naya patient aaye toh apni jagah par lag jaata hai.',g:['flow',[['Naya item','Sabse neeche rakho'],['Parent se compare','Chhota hai toh swap'],['Upar chadho','Sahi jagah tak'],['Top','Hamesha sabse chhota']]]},
'ds-trie':{s:'Trie mein words letter by letter rakhe jaate hain, aur same shuruaat wale words ek hi raasta share karte hain.',e:'Phone mein “kri” type karte hi Krishna aur Kritika dikhte hain. K → r → i tak raasta same hai, phir alag hota hai.',g:['flow',[['k','Root se pehla letter'],['r','Same raasta'],['i','“kri” wale saare yahan se'],['t ya s','Kritika ya Krishna']]]},
'ds-graph':{s:'Graph matlab cheezein aur unke connections. BFS paani mein pathar ki lehron jaisa failta hai. DFS ek raaste par end tak jaata hai, phir wapas aata hai.',e:'LinkedIn par “2nd connection”: pehle aapke dost (1 step), phir unke dost (2 steps). Yeh BFS hai.',g:['vs',[['BFS',['Queue use karta hai','Paas wale pehle','Sabse kam steps milte hain']],['DFS',['Stack ya recursion','Ek raasta end tak','Sab raaste, groups, cycles']]]]},
'ds-topo':{s:'Topological sort kaam ko sahi order mein lagata hai: jo pehle zaroori hai woh pehle. Union-find batata hai ki do log ek hi group mein hain ya nahi.',e:'Pehle moze, phir joote. Pehle shirt, phir coat. Agar A ke liye B chahiye aur B ke liye A, toh kaam kabhi shuru nahi hoga.',g:['flow',[['Free kaam dhoondo','Kisi ka intezaar nahi'],['Use karo','List mein daalo'],['Arrow hatao','Agle kaam ki ginti −1'],['Sab ho gaya?','Nahi toh cycle hai']],'Jab tak free kaam milte rahein']},
'ds-path':{s:'Raaston ki lambai alag ho toh Dijkstra: hamesha abhi tak ki sabse paas wali jagah se aage badho.',e:'Maan lo A se B seedha 150 km hai, aur C hokar 65 + 83 = 148 km. Map chhota total chunta hai, kam stops nahi.',g:['split','Edges ka kharcha kaisa hai?',[['Sab barabar','BFS'],['Alag, par negative nahi','Dijkstra'],['Negative bhi hai','Bellman-Ford'],['Sabko saste mein jodna hai','Kruskal ya Prim']]]},
'ds-greedy':{s:'Greedy har step par abhi ka sabse achha option leta hai aur peeche nahi dekhta. Tez hai, par pehle samjhao ki yeh kyun sahi hai.',e:'Ek din mein zyada se zyada meetings karni hain: hamesha woh lo jo sabse pehle khatam ho, taaki baaki din khaali rahe.',g:['flow',[['Sort karo','End time se'],['Pehli lo','Jo pehle khatam ho'],['Takrati hai?','Chhod do'],['Nahi takrati?','Le lo']],'Agli meeting dekho']},
'ds-dp1':{s:'DP matlab chhoti problem ek baar solve karo, jawab likh lo, aur badi problem usi se banao. Dobara mehnat nahi.',e:'Seedhi 5 tak kitne tareeke? 5 par aap 4 se aaye ya 3 se. Toh tareeke(5) = tareeke(4) + tareeke(3) = 5 + 3 = 8.',g:['flow',[['Matlab likho','dp[i] kya hai?'],['Formula','Aakhri step kya tha?'],['Start','dp[0], dp[1]'],['Order','Chhote se bada'],['Jawab','dp[n]']]]},
'ds-dp2':{s:'Jab do cheezein badalti hain toh table do dimension ka hota hai: item aur bag ki jagah, ya do words ki position.',e:'Travel bag 7 kg ka hai. Har cheez ke liye do option: lo ya chhodo. Table batata hai har kg limit par best value kya hai.',g:['split','Item i aur jagah w',[['Chhodo','dp[i−1][w]'],['Lo, agar fit ho','value + dp[i−1][w − weight]'],['Best','Dono mein se bada']]]},
'ds-bits':{s:'Number andar se 0 aur 1 hote hain. XOR mein same numbers kat jaate hain, isliye akela number bach jaata hai.',e:'Light switch: do baar dabao toh wapas wahi halat. XOR bhi aisa hi hai, a ^ a = 0.',g:['flow',[['4 ^ 1','= 5'],['5 ^ 2','= 7'],['7 ^ 1','= 6, 1 kat gaya'],['6 ^ 2','= 4, 2 kat gaya']]]},
'ds-plan':{s:'Question mein clue dhoondo, pattern chuno, limits se check karo, phir bolte hue code likho. Roz thoda, aur purane problems dobara.',e:'“Sorted array” likha hai toh two pointers ya binary search. “Top 10” toh heap. “Kitne tareeke” toh DP.',g:['split','Question mein kya likha hai?',[['Sorted','Binary search, two pointers'],['Longest ya shortest hissa','Sliding window'],['Top k','Heap'],['Sabse kam steps','BFS'],['Kitne tareeke, best value','DP'],['Saare combinations','Backtracking']]]}
});
NOTES['ds-tree']=md`
## Words you need
**Root:** the top node. **Leaf:** a node without children. **Height:** the longest way down. **Depth:** the distance from the root. **Balanced:** left and right are nearly equally high, so the height is about log n. In a **binary** tree each node has at most two children.
~~~python
class T:
    def __init__(self, val, left=None, right=None):
        self.val, self.left, self.right = val, left, right

#        4
#      /   \
#     2     6
#    / \   / \
#   1   3 5   7
root = T(4, T(2, T(1), T(3)), T(6, T(5), T(7)))
~~~
## Four ways to walk
~~~python
from collections import deque

def pre(n):  return [n.val] + pre(n.left) + pre(n.right) if n else []
def ino(n):  return ino(n.left) + [n.val] + ino(n.right) if n else []
def post(n): return post(n.left) + post(n.right) + [n.val] if n else []

def levels(root):
    out, q = [], deque([root] if root else [])
    while q:
        out.append([])
        for _ in range(len(q)):            # exactly one level
            n = q.popleft()
            out[-1].append(n.val)
            q.extend(c for c in (n.left, n.right) if c)
    return out

print(pre(root), ino(root), post(root))    # [4, 2, 1, 3, 6, 5, 7] [1, 2, 3, 4, 5, 6, 7] [1, 3, 2, 5, 7, 6, 4]
print(levels(root))                        # [[4], [2, 6], [1, 3, 5, 7]]
~~~
| Walk | Order | Use it for |
| --- | --- | --- |
| Preorder | Me, left, right | Copying, saving a tree |
| Inorder | Left, me, right | Sorted order in a search tree |
| Postorder | Left, right, me | When I need my children's results: sizes, deleting |
| Level order | Row by row | Nearest, shortest, by level |
The line ~for _ in range(len(q))~ is the trick that separates levels. Remember it.
## Inorder without recursion
Interviewers like this. Go left as far as possible, and remember the way on a stack.
~~~python
def ino_iter(n):
    out, st = [], []
    while n or st:
        while n:
            st.append(n)
            n = n.left
        n = st.pop()
        out.append(n.val)
        n = n.right
    return out

print(ino_iter(root))    # [1, 2, 3, 4, 5, 6, 7]
~~~
## The one question: what do I return to my parent?
~~~python
def depth(n):
    return 1 + max(depth(n.left), depth(n.right)) if n else 0

def invert(n):
    if n:
        n.left, n.right = invert(n.right), invert(n.left)
    return n

def same(a, b):
    if not a or not b:
        return a is b
    return a.val == b.val and same(a.left, b.left) and same(a.right, b.right)

print(depth(root), levels(invert(T(1, T(2), T(3)))), same(T(1, T(2)), T(1, None, T(2))))    # 3 [[1], [3, 2]] False
~~~
## When the answer is not what you return
*Diameter: the longest way between any two nodes.* At each node, the longest way *through* it is left height + right height. But to the parent you can offer only one side. So two values: a global best, and a returned height.
~~~python
def diameter(root):
    best = 0
    def height(n):
        nonlocal best
        if not n:
            return 0
        l, r = height(n.left), height(n.right)
        best = max(best, l + r)
        return 1 + max(l, r)
    height(root)
    return best

def max_path(root):
    best = float("-inf")
    def gain(n):
        nonlocal best
        if not n:
            return 0
        l, r = max(gain(n.left), 0), max(gain(n.right), 0)   # leave out negative sides
        best = max(best, n.val + l + r)
        return n.val + max(l, r)
    gain(root)
    return best

print(diameter(root), max_path(T(-10, T(9), T(20, T(15), T(7)))))    # 4 42
~~~
Balanced check, diameter and maximum path sum all use this same shape.
## Lowest common ancestor
*The deepest node that has both p and q below it.* If the left side finds one and the right side finds the other, then it is me.
~~~python
def lca(n, p, q):
    if not n or n.val in (p, q):
        return n
    l, r = lca(n.left, p, q), lca(n.right, p, q)
    return n if l and r else l or r

print(lca(root, 1, 3).val, lca(root, 1, 7).val, lca(root, 2, 3).val)    # 2 4 2
~~~
## Passing information downwards
Some questions need facts from above: "does a path from the root to a leaf have the sum 7?" Then pass it as an argument.
~~~python
def has_path(n, left):
    if not n:
        return False
    left -= n.val
    if not n.left and not n.right:
        return left == 0
    return has_path(n.left, left) or has_path(n.right, left)

print(has_path(root, 7), has_path(root, 8))    # True False
~~~
**Downwards** = arguments. **Upwards** = return values. Decide which one you need before you code.
## Rebuilding a tree
From preorder and inorder you can rebuild a tree without repeated values. The first in preorder is the root. Its position in inorder divides left and right.
~~~python
def rebuild(pre_, ino_):
    pos, it = {v: i for i, v in enumerate(ino_)}, iter(pre_)
    def go(lo, hi):
        if lo > hi:
            return None
        v = next(it)
        return T(v, go(lo, pos[v] - 1), go(pos[v] + 1, hi))
    return go(0, len(ino_) - 1)

print(levels(rebuild([3, 9, 20, 15, 7], [9, 3, 15, 20, 7])))    # [[3], [9, 20], [15, 7]]
~~~
## Cost
Each node is visited once: O(n). Memory is the height: O(log n) for balanced trees, O(n) for a chain.
## Common mistakes
- Forgetting ~None~. Nearly every tree function begins with that check.
- Mixing "the best way through me" with "what my parent can use".
- Calling ~depth~ again at each node: O(n²). Return both facts together.
? When is postorder the right choice? :: When a node needs the results of its children first, for example sizes, heights or deleting.
? Why does the diameter function return the height and not the diameter? :: The parent can extend only one side. The full way through a node is saved separately as the best.
? How do you separate levels in BFS? :: Take the length of the queue at the start of each round, and remove exactly that many.
`;
NOTES['ds-bst']=md`
## The rule
For **every** node: all values in the left subtree are smaller, all values in the right subtree are larger. Not only the direct children, but everything below.
~~~python
class T:
    def __init__(self, val, left=None, right=None):
        self.val, self.left, self.right = val, left, right

def insert(n, x):
    if not n:
        return T(x)
    if x < n.val:
        n.left = insert(n.left, x)
    elif x > n.val:
        n.right = insert(n.right, x)
    return n

def search(n, x):
    while n and n.val != x:
        n = n.left if x < n.val else n.right
    return n is not None

def inorder(n):
    return inorder(n.left) + [n.val] + inorder(n.right) if n else []

def height(n):
    return 1 + max(height(n.left), height(n.right)) if n else 0

root = None
for x in [8, 3, 10, 1, 6, 14]:
    root = insert(root, x)
print(inorder(root), search(root, 6), search(root, 7))    # [1, 3, 6, 8, 10, 14] True False
~~~
Searching 6: 8 is larger → left. 3 is smaller → right. 6, found. Three looks instead of six.
## Validate: the famous trap
Comparing only with the children is wrong. In the tree below, 5 has the right child 7, and 7 has the left child 4. 4 < 7 is fine, but 4 must also be larger than 5. So carry the allowed range.
~~~python
def valid(n, lo=float("-inf"), hi=float("inf")):
    if not n:
        return True
    return lo < n.val < hi and valid(n.left, lo, n.val) and valid(n.right, n.val, hi)

bad = T(5, T(3), T(7, T(4), T(8)))
print(valid(root), valid(bad))    # True False
~~~
Another way: walk inorder, and check that each value is larger than the one before.
## The k-th smallest
Inorder is sorted, so stop after k steps.
~~~python
def kth_smallest(n, k):
    st = []
    while True:
        while n:
            st.append(n)
            n = n.left
        n = st.pop()
        k -= 1
        if k == 0:
            return n.val
        n = n.right

print(kth_smallest(root, 3))    # 6
~~~
If this question is asked very often, store in each node how many nodes are below it. Then it takes O(height).
## Deleting: three cases
1. **No child:** remove it.
2. **One child:** the child takes its place.
3. **Two children:** take the smallest value on the right side (the **successor**), put it here, and delete it there. The successor is larger than everything on the left and smaller than the rest on the right, so the rule holds.
~~~python
def delete(n, x):
    if not n:
        return None
    if x < n.val:
        n.left = delete(n.left, x)
    elif x > n.val:
        n.right = delete(n.right, x)
    elif not n.left or not n.right:
        return n.left or n.right
    else:
        s = n.right
        while s.left:
            s = s.left
        n.val = s.val
        n.right = delete(n.right, s.val)
    return n

root = delete(root, 8)
print(inorder(root), root.val)    # [1, 3, 6, 10, 14] 10
~~~
## Lowest common ancestor is easier here
Begin at the root. If both values are smaller, go left. If both are larger, go right. Otherwise the ways separate here: this is the answer. O(height), no recursion needed.
## Balance decides everything
Insert 1, 2, 3, … in order: each goes to the right, and the tree becomes a chain.
~~~python
import random, sys
sys.setrecursionlimit(5000)

chain = mixed = None
nums = list(range(1, 501))
for x in nums:
    chain = insert(chain, x)
random.seed(1); random.shuffle(nums)
for x in nums:
    mixed = insert(mixed, x)
print(height(chain), height(mixed) < 30)    # 500 True
~~~
Height 500 against less than 30. That is O(n) against O(log n).
**Self-balancing trees** repair themselves after each change with small **rotations**. Know the names: AVL trees (strictly balanced), red-black trees (used in many standard libraries), B-trees (wide nodes, used in database indexes, because each disk read brings many keys). You rarely have to code them in interviews.
## A sorted array to a balanced tree
~~~python
def from_sorted(a):
    if not a:
        return None
    m = len(a) // 2
    return T(a[m], from_sorted(a[:m]), from_sorted(a[m + 1:]))

print(height(from_sorted(list(range(1000)))))    # 10
~~~
## BST or hash table?
| Need | Hash table | Balanced BST |
| --- | --- | --- |
| Find one key | O(1) average | O(log n) |
| Smallest, largest, next larger | O(n) | O(log n) |
| All between 10 and 50 | O(n) | O(log n + results) |
| In sorted order | Must sort | Ready |
Python has no built-in balanced tree. Use ~bisect~ on a sorted list for small data, or the package ~sortedcontainers~.
? Why is comparing with the two children not enough to validate? :: A value deep below may break the rule for a node further up. Each node needs an allowed range.
? What does inorder give for a BST, and why? :: Sorted order, because everything smaller comes before the node and everything larger after it.
? Which value replaces a deleted node with two children? :: The smallest of the right side, or the largest of the left side.
? Why do databases use B-trees? :: Each node holds many keys, so the tree is very flat and needs few slow disk reads.
`;
NOTES['ds-heap']=md`
## The structure
A heap is a full binary tree with one rule: **each parent is smaller than or equal to its children** (min-heap). Left and right have no order between them. So the top is the smallest, and the rest is only half sorted. That is why it is cheap.
It is stored in an array without any references. For position i:
- parent: ~(i - 1) // 2~
- children: ~2*i + 1~ and ~2*i + 2~
~~~python
class MinHeap:
    def __init__(self):
        self.a = []
    def push(self, x):
        a = self.a
        a.append(x)
        i = len(a) - 1
        while i and a[(i - 1) // 2] > a[i]:            # climb up
            p = (i - 1) // 2
            a[i], a[p] = a[p], a[i]
            i = p
    def pop(self):
        a = self.a
        a[0], a[-1] = a[-1], a[0]
        top, i = a.pop(), 0
        while True:                                     # sink down
            s = i
            for c in (2 * i + 1, 2 * i + 2):
                if c < len(a) and a[c] < a[s]:
                    s = c
            if s == i:
                return top
            a[i], a[s] = a[s], a[i]
            i = s

h = MinHeap()
for x in [5, 3, 8, 1, 9]:
    h.push(x)
print(h.a[:], [h.pop() for _ in range(5)])    # [1, 3, 8, 5, 9] [1, 3, 5, 8, 9]
~~~
| Push | Array afterwards | What happened |
| --- | --- | --- |
| 5 | 5 | |
| 3 | 3 5 | 3 climbs above 5 |
| 8 | 3 5 8 | stays |
| 1 | 1 3 8 5 | climbs above 5, then 3 |
| 9 | 1 3 8 5 9 | stays |
A full tree with n nodes has height log n. So push and pop cost O(log n). Looking at the top is O(1). Building from a whole list with ~heapify~ is O(n), cheaper than n pushes.
## In Python
~~~python
import heapq

jobs = []
heapq.heappush(jobs, (2, "email"))
heapq.heappush(jobs, (1, "payment"))
print(heapq.heappop(jobs))                 # (1, 'payment')

nums = [5, 1, 8]
biggest = [-x for x in nums]               # max-heap: store negative values
heapq.heapify(biggest)
print(-biggest[0])                         # 8
~~~
If two priorities are equal, Python compares the next field. If that cannot be compared, you get an error. So add a counter: ~(priority, counter, job)~.
## Top k: the surprising direction
For the k **largest**, keep a **min**-heap with k items. Its top is the weakest of your best. A new item must beat it.
~~~python
def k_largest(nums, k):
    heap = []
    for x in nums:
        if len(heap) < k:
            heapq.heappush(heap, x)
        elif x > heap[0]:
            heapq.heapreplace(heap, x)
    return sorted(heap, reverse=True)

print(k_largest([3, 1, 9, 7, 5, 8], 3))    # [9, 8, 7]
~~~
O(n log k) time and only O(k) memory. It works on a stream that never ends, where sorting is impossible.
## Merging k sorted lists
Keep the first item of each list in a heap. Take the smallest, and put in the next one from the same list.
~~~python
def merge_k(lists):
    heap = [(a[0], i, 0) for i, a in enumerate(lists) if a]
    heapq.heapify(heap)
    out = []
    while heap:
        x, i, j = heapq.heappop(heap)
        out.append(x)
        if j + 1 < len(lists[i]):
            heapq.heappush(heap, (lists[i][j + 1], i, j + 1))
    return out

print(merge_k([[1, 4, 5], [1, 3, 4], [2, 6]]))    # [1, 1, 2, 3, 4, 4, 5, 6]
~~~
O(N log k). This is how huge files are sorted that do not fit into memory.
## Running median: two heaps
Keep the smaller half in a max-heap, and the larger half in a min-heap. The median is at the two tops.
~~~python
class Median:
    def __init__(self):
        self.low, self.high = [], []           # low holds negative values
    def add(self, x):
        heapq.heappush(self.low, -x)
        heapq.heappush(self.high, -heapq.heappop(self.low))
        if len(self.high) > len(self.low):
            heapq.heappush(self.low, -heapq.heappop(self.high))
    def get(self):
        if len(self.low) > len(self.high):
            return -self.low[0]
        return (-self.low[0] + self.high[0]) / 2

m, out = Median(), []
for x in [5, 2, 8, 1]:
    m.add(x); out.append(m.get())
print(out)    # [5, 3.5, 5, 3.5]
~~~
Each new value first passes through the low side, so that the largest of the small ones moves over. Then the sizes are balanced.
## Scheduling with a pause
*Tasks A A A B B B, and the same task needs a pause of 2. How long does it take?* Always do the most frequent task that is allowed now.
~~~python
from collections import Counter, deque

def schedule(tasks, pause):
    heap = [-c for c in Counter(tasks).values()]
    heapq.heapify(heap)
    resting, time = deque(), 0
    while heap or resting:
        time += 1
        if heap:
            c = heapq.heappop(heap) + 1
            if c:
                resting.append((time + pause, c))
        if resting and resting[0][0] == time:
            heapq.heappush(heap, resting.popleft()[1])
    return time

print(schedule("AAABBB", 2))    # 8
~~~
The order is A B idle A B idle A B.
## When not to use a heap
Searching for any value is O(n). To remove an item in the middle, use **lazy deletion**: mark it as cancelled, and skip it when it comes to the top.
## In real work
Job queues with priority, "the ten slowest requests", events by time in a simulation, and Dijkstra.
? Why a min-heap for the k largest? :: The top is the smallest of the current best, and exactly this one must be replaced by a better item.
? Is the array of a heap sorted? :: No. Only each parent is smaller than its children. The second smallest is one of the two children of the top.
? How do two heaps give the median? :: One holds the smaller half with its largest on top, the other the larger half with its smallest on top.
`;
NOTES['ds-trie']=md`
## The idea
Store "car", "cart" and "cat". A list of words repeats "ca" three times. A trie stores it once: c → a → r, and from r on to t, and from a also to t. Each node is a dictionary from a letter to the next node. A mark says "a word ends here".
~~~python
class Trie:
    def __init__(self):
        self.root = {}
    def insert(self, word):
        node = self.root
        for ch in word:
            node = node.setdefault(ch, {})
        node["$"] = True                       # end of a word
    def _walk(self, text):
        node = self.root
        for ch in text:
            if ch not in node:
                return None
            node = node[ch]
        return node
    def search(self, word):
        node = self._walk(word)
        return bool(node) and "$" in node
    def starts(self, prefix):
        return self._walk(prefix) is not None

t = Trie()
for w in ("car", "cart", "cat", "dog"):
    t.insert(w)
print(t.search("car"), t.search("ca"), t.starts("ca"), t.search("cow"))    # True False True False
~~~
"ca" is a beginning, but not a word. Without the mark, you could not tell the difference.
## Cost
| Action | Trie | Set of words |
| --- | --- | --- |
| Is the word there? | O(length) | O(length) |
| All words that begin with p | O(length + results) | O(all words) |
| Memory | Higher, many nodes | Lower |
For simple lookup, a set is better. A trie wins when **beginnings** matter.
## Autocomplete
~~~python
def suggest(trie, prefix, limit=3):
    node, out = trie._walk(prefix), []
    def go(n, path):
        if len(out) == limit:
            return
        if "$" in n:
            out.append(prefix + path)
        for ch in sorted(k for k in n if k != "$"):
            go(n[ch], path + ch)
    if node is not None:
        go(node, "")
    return out

print(suggest(t, "ca"))    # ['car', 'cart', 'cat']
~~~
For real suggestions, sort by popularity. Save the best five directly in each node, and the answer is ready in O(length of prefix). You pay with more work when something changes.
## Wildcards
*Search "c.t", where the dot stands for any letter.* At a dot, try all branches.
~~~python
def match(node, word, i=0):
    if i == len(word):
        return "$" in node
    if word[i] == ".":
        return any(match(n, word, i + 1) for k, n in node.items() if k != "$")
    return word[i] in node and match(node[word[i]], word, i + 1)

print(match(t.root, "c.t"), match(t.root, "c.."), match(t.root, ".o"))    # True True False
~~~
## Many words in one grid
*Find all words of a list in a letter grid.* Searching each word alone repeats the same paths thousands of times. Put all words into a trie, and walk the grid once from each cell, as long as the path exists in the trie.
~~~python
def find_words(grid, words):
    trie, found = Trie(), set()
    for w in words:
        trie.insert(w)
    R, C = len(grid), len(grid[0])
    def go(r, c, node, path):
        ch = grid[r][c]
        if ch not in node:
            return                              # no word goes this way: stop at once
        node, path = node[ch], path + ch
        if "$" in node:
            found.add(path)
        grid[r][c] = "#"
        for a, b in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            if 0 <= r + a < R and 0 <= c + b < C:
                go(r + a, c + b, node, path)
        grid[r][c] = ch
    for r in range(R):
        for c in range(C):
            go(r, c, trie.root, "")
    return sorted(found)

print(find_words([list("oat"), list("nce"), list("ags")], ["oat", "ace", "cat", "sea"]))    # ['ace', 'cat', 'oat']
~~~
The trie is the pruning: as soon as no word begins like the path, the search ends.
## Tries with numbers
Store numbers as bits from the highest to the lowest. Then "which number gives the largest XOR with x?" means: at each step, take the opposite bit if it exists.
## In real work
Autocomplete, spelling suggestions, routing of IP addresses (longest matching beginning), phone codes, and filters for forbidden words.
? Why does a trie need an end mark? :: Otherwise you cannot tell a complete word from the beginning of a longer one.
? When is a set better than a trie? :: When you only ask whether complete words exist. It is simpler and uses less memory.
? Why is the trie so useful for Word Search II? :: All words are searched together, and a path ends as soon as no word begins that way.
`;
NOTES['ds-graph']=md`
## Words and ways to store it
**Node** (or vertex) and **edge**. **Directed:** one-way, like "follows". **Undirected:** both ways, like "friends". **Weighted:** edges have a cost. **Cycle:** a way that returns to its start. V is the number of nodes, E the number of edges.
| | Adjacency list | Adjacency matrix |
| --- | --- | --- |
| Memory | V + E | V² |
| Is there an edge a–b? | Looks through the neighbours | O(1) |
| All neighbours | Fast | O(V) |
| Good for | Nearly always | Small or very dense graphs |
~~~python
from collections import defaultdict, deque

def build(edges, directed=False):
    g = defaultdict(list)
    for a, b in edges:
        g[a].append(b)
        if not directed:
            g[b].append(a)
    return g

g = build([("A", "B"), ("A", "C"), ("B", "D"), ("C", "D"), ("D", "E")])
print(g["D"])    # ['B', 'C', 'E']
~~~
## BFS: in rings
~~~python
def bfs(g, start):
    dist, q = {start: 0}, deque([start])
    while q:
        u = q.popleft()
        for v in g[u]:
            if v not in dist:              # not visited yet
                dist[v] = dist[u] + 1
                q.append(v)
    return dist

print(bfs(g, "A"))    # {'A': 0, 'B': 1, 'C': 1, 'D': 2, 'E': 3}
~~~
| Taken | Queue afterwards | New distances |
| --- | --- | --- |
| A | B C | B 1, C 1 |
| B | C D | D 2 |
| C | D | – |
| D | E | E 3 |
| E | – | – |
All nodes at distance 1 come before those at distance 2. That is why BFS finds the **fewest edges**. To return the way itself, save for each node where you came from, and go back from the goal.
~~~python
def path(g, start, goal):
    came, q = {start: None}, deque([start])
    while q:
        u = q.popleft()
        if u == goal:
            out = []
            while u is not None:
                out.append(u)
                u = came[u]
            return out[::-1]
        for v in g[u]:
            if v not in came:
                came[v] = u
                q.append(v)
    return None

print(path(g, "A", "E"))    # ['A', 'B', 'D', 'E']
~~~
## DFS: deep first
~~~python
def dfs(g, u, seen=None):
    seen = seen if seen is not None else []
    seen.append(u)
    for v in g[u]:
        if v not in seen:
            dfs(g, v, seen)
    return seen

def dfs_stack(g, start):
    seen, st = set(), [start]
    while st:
        u = st.pop()
        if u not in seen:
            seen.add(u)
            st.extend(g[u])
    return seen

print(dfs(g, "A"), len(dfs_stack(g, "A")))    # ['A', 'B', 'D', 'C', 'E'] 5
~~~
For large graphs, use a set for ~seen~. The list here only shows the order. Both walks cost O(V + E): each node once, each edge once or twice. For very deep graphs, the version with a stack avoids the recursion limit.
## A grid is a graph
*Count the islands.* Each land cell is a node, connected with its neighbours. Begin at each unvisited land cell, sink the whole island, and count one.
~~~python
def islands(grid):
    R, C, count = len(grid), len(grid[0]), 0
    for r in range(R):
        for c in range(C):
            if grid[r][c] != "1":
                continue
            count += 1
            grid[r][c] = "0"
            q = deque([(r, c)])
            while q:
                x, y = q.popleft()
                for a, b in ((x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)):
                    if 0 <= a < R and 0 <= b < C and grid[a][b] == "1":
                        grid[a][b] = "0"           # mark when adding, not when taking
                        q.append((a, b))
    return count

print(islands([list("11000"), list("11000"), list("00100"), list("00011")]))    # 3
~~~
## Many starts at once
*Rotten oranges infect their neighbours each minute. When are all rotten?* Put **all** rotten ones into the queue at the beginning. This is **multi-source BFS**.
~~~python
def rot(grid):
    R, C = len(grid), len(grid[0])
    q = deque((r, c, 0) for r in range(R) for c in range(C) if grid[r][c] == 2)
    fresh = sum(row.count(1) for row in grid)
    time = 0
    while q:
        r, c, time = q.popleft()
        for a, b in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
            if 0 <= a < R and 0 <= b < C and grid[a][b] == 1:
                grid[a][b] = 2
                fresh -= 1
                q.append((a, b, time + 1))
    return -1 if fresh else time

print(rot([[2, 1, 1], [1, 1, 0], [0, 1, 1]]))    # 4
~~~
Use the same for "distance of each house to the nearest hospital": start from all hospitals.
## Two colours: bipartite
*Can people be divided into two teams so that no two enemies are together?* Colour each neighbour in the other colour. A conflict means no.
~~~python
def two_teams(g):
    color = {}
    for s in list(g):
        if s in color:
            continue
        color[s], q = 0, deque([s])
        while q:
            u = q.popleft()
            for v in g[u]:
                if v not in color:
                    color[v] = 1 - color[u]
                    q.append(v)
                elif color[v] == color[u]:
                    return False
    return True

print(two_teams(build([(1, 2), (2, 3), (3, 4), (4, 1)])), two_teams(build([(1, 2), (2, 3), (3, 1)])))    # True False
~~~
## Hidden graphs
Words that differ in one letter, positions of a lock, states of a puzzle: each state is a node, each move an edge. "Fewest moves" means BFS.
## Common mistakes
- Marking a node as visited only when it is taken. Then it enters the queue many times.
- Forgetting that the graph may have several separate parts. Loop over all nodes.
- Going back to the parent in an undirected graph, and believing that it is a cycle.
? Why does BFS give the fewest steps? :: It visits all nodes at distance d before any node at distance d + 1.
? When do you mark a node as visited? :: When it is added to the queue, so that it cannot be added twice.
? What is multi-source BFS? :: All starting points enter the queue together, and you get the distance to the nearest one.
? BFS or DFS for "fewest moves to solve the puzzle"? :: BFS, as long as every move costs the same.
`;
NOTES['ds-topo']=md`
## Order with requirements
*Course B needs course A. In which order can I take everything?* Draw an arrow A → B. A **topological order** is a list in which each arrow points forward. It exists only if there is no cycle. A directed graph without a cycle is called a **DAG**.
Uses: build systems, package installation, spreadsheet formulas, data pipelines.
## Kahn's method: take what is free
Count for each node how many arrows point to it (**indegree**). Nodes with 0 are free. Take one, remove its arrows, and perhaps new ones become free.
~~~python
from collections import deque, defaultdict

def topo(n, needs):
    """needs: (course, requirement)"""
    after, indeg = defaultdict(list), [0] * n
    for course, req in needs:
        after[req].append(course)
        indeg[course] += 1
    q, order = deque(i for i in range(n) if indeg[i] == 0), []
    while q:
        u = q.popleft()
        order.append(u)
        for v in after[u]:
            indeg[v] -= 1
            if indeg[v] == 0:
                q.append(v)
    return order if len(order) == n else []          # empty: there is a cycle

print(topo(4, [(1, 0), (2, 0), (3, 1), (3, 2)]), topo(2, [(0, 1), (1, 0)]))    # [0, 1, 2, 3] []
~~~
| Taken | Open counts (0 1 2 3) | Free now |
| --- | --- | --- |
| – | 0 1 1 2 | 0 |
| 0 | – 0 0 2 | 1, 2 |
| 1 | – – 0 1 | 2 |
| 2 | – – – 0 | 3 |
| 3 | done | |
If the list is shorter than n, the rest waits for each other in a circle. So this is also a **cycle check** for directed graphs.
**How many terms do I need** if I can take everything that is free at once? Work level by level, as in BFS, and count the levels.
## With DFS and three colours
White: not visited. Grey: in progress. Black: finished. An arrow to a **grey** node is a cycle, because you are still on that path. When a node is finished, add it to a list. The reversed list is a topological order.
~~~python
def has_cycle(g, nodes):
    state = {}
    def go(u):
        state[u] = "grey"
        for v in g.get(u, []):
            if state.get(v) == "grey" or (v not in state and go(v)):
                return True
        state[u] = "black"
        return False
    return any(go(u) for u in nodes if u not in state)

print(has_cycle({"a": ["b"], "b": ["c"]}, "abc"), has_cycle({"a": ["b"], "b": ["a"]}, "ab"))    # False True
~~~
## Union-find: who belongs together?
You receive connections one after another, and questions in between: are x and y connected? BFS for each question is slow.
**The idea:** each group has a **leader**. Each item points to a parent, and following the parents leads to the leader. To join two groups, one leader points to the other.
~~~python
class DSU:
    def __init__(self, n):
        self.parent, self.size, self.groups = list(range(n)), [1] * n, n
    def find(self, x):
        while self.parent[x] != x:
            self.parent[x] = self.parent[self.parent[x]]     # shorten the way
            x = self.parent[x]
        return x
    def union(self, a, b):
        a, b = self.find(a), self.find(b)
        if a == b:
            return False                                      # already together
        if self.size[a] < self.size[b]:
            a, b = b, a
        self.parent[b] = a                                    # small under large
        self.size[a] += self.size[b]
        self.groups -= 1
        return True

d = DSU(5)
print(d.union(0, 1), d.union(1, 2), d.union(0, 2), d.find(0) == d.find(2), d.groups)    # True True False True 3
~~~
Two improvements make it nearly O(1): **path compression** (shorten the way while searching) and **union by size** (attach the small group to the large one). Without them, long chains can appear.
## Where union-find shines
**The extra connection.** In a network, one cable makes a circle. Which one? The first one whose ends already belong together.
~~~python
def redundant(edges):
    d = DSU(len(edges) + 1)
    for a, b in edges:
        if not d.union(a, b):
            return [a, b]

print(redundant([[1, 2], [1, 3], [2, 3]]))    # [2, 3]
~~~
**Merging accounts.** Two accounts with a common email belong to one person. This is the entity resolution from stage 3 of this site.
~~~python
def merge_accounts(accounts):
    d, owner = DSU(len(accounts)), {}
    for i, (_, *mails) in enumerate(accounts):
        for m in mails:
            if m in owner:
                d.union(i, owner[m])
            else:
                owner[m] = i
    groups = defaultdict(list)
    for m, i in owner.items():
        groups[d.find(i)].append(m)
    return sorted([accounts[i][0]] + sorted(ms) for i, ms in groups.items())

print(merge_accounts([["Asha", "a@x", "b@x"], ["Asha", "b@x", "c@x"], ["Ravi", "r@x"]]))
# [['Asha', 'a@x', 'b@x', 'c@x'], ['Ravi', 'r@x']]
~~~
## Which one?
| Question | Tool |
| --- | --- |
| Order with "before" rules | Topological sort |
| Cycle in a directed graph | Kahn, or DFS with colours |
| Cycle in an undirected graph | Union-find, or DFS with parent |
| Groups, and connections come one by one | Union-find |
| Connections are also removed | Not simple union-find. Try it backwards in time. |
? What does it mean if Kahn's order has fewer nodes than the graph? :: The remaining nodes wait for each other: there is a cycle.
? Why is an arrow to a grey node a cycle, and to a black node not? :: Grey nodes are on the current path. Black ones are finished, so you only meet them by another way.
? What two improvements make union-find fast? :: Path compression while searching, and attaching the smaller group to the larger one.
`;
NOTES['ds-path']=md`
## Why BFS is not enough
BFS counts edges. But two short roads may be better than one long one. When edges have different costs, you need an algorithm that compares **totals**.
## Dijkstra: always from the nearest
Keep the best known distance to each node. Again and again, take the open node with the smallest distance, and see whether its neighbours become cheaper through it (**relaxing**).
~~~python
import heapq

def dijkstra(g, start):
    dist, heap, came = {start: 0}, [(0, start)], {}
    while heap:
        d, u = heapq.heappop(heap)
        if d > dist[u]:
            continue                          # an old, worse entry
        for v, w in g.get(u, []):
            nd = d + w
            if nd < dist.get(v, float("inf")):
                dist[v], came[v] = nd, u
                heapq.heappush(heap, (nd, v))
    return dist, came

g = {"A": [("B", 4), ("C", 1)], "C": [("B", 2), ("D", 7)], "B": [("D", 1)]}
dist, came = dijkstra(g, "A")
print(dist)                                   # {'A': 0, 'B': 3, 'C': 1, 'D': 4}
way, x = [], "D"
while x:
    way.append(x); x = came.get(x)
print(way[::-1])                              # ['A', 'C', 'B', 'D']
~~~
| Taken | Change | Known distances |
| --- | --- | --- |
| A (0) | B 4, C 1 | A 0, B 4, C 1 |
| C (1) | B 3 (better), D 8 | B 3, D 8 |
| B (3) | D 4 (better) | D 4 |
| B (4) | old entry, skip | |
| D (4) | finished | |
**Why is it right?** When a node is taken, its distance is the smallest of all open ones. Every other way would go through a node that is already farther away, and edges cannot reduce the total. So nothing can become better later.
**Why no negative edges?** Then "cannot reduce the total" is false, and a finished node could become cheaper.
Cost: O((V + E) log V) with a heap.
## Different meanings of "distance"
The same algorithm works with other rules, as long as a way never becomes better by being longer.
*A hiker wants the way whose largest single step in height is as small as possible.* Instead of the sum, use the maximum.
~~~python
def min_effort(h):
    R, C = len(h), len(h[0])
    best, heap = {(0, 0): 0}, [(0, 0, 0)]
    while heap:
        e, r, c = heapq.heappop(heap)
        if (r, c) == (R - 1, C - 1):
            return e
        for a, b in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
            if 0 <= a < R and 0 <= b < C:
                ne = max(e, abs(h[a][b] - h[r][c]))
                if ne < best.get((a, b), float("inf")):
                    best[(a, b)] = ne
                    heapq.heappush(heap, (ne, a, b))

print(min_effort([[1, 2, 2], [3, 8, 2], [5, 3, 5]]))    # 2
~~~
## Bellman-Ford: negative edges and limited stops
Relax **all** edges, V − 1 times. After round i, all ways with at most i edges are right. If something still improves after V − 1 rounds, there is a negative cycle: you could go round for ever and become cheaper.
~~~python
def bellman_ford(n, edges, start):
    dist = [float("inf")] * n
    dist[start] = 0
    for _ in range(n - 1):
        for a, b, w in edges:
            if dist[a] + w < dist[b]:
                dist[b] = dist[a] + w
    if any(dist[a] + w < dist[b] for a, b, w in edges):
        return "negative cycle"
    return dist

print(bellman_ford(3, [(0, 1, 4), (0, 2, 5), (2, 1, -3)], 0))           # [0, 2, 5]
print(bellman_ford(3, [(0, 1, 1), (1, 2, -2), (2, 1, 1)], 0))           # negative cycle
~~~
O(V × E), slower than Dijkstra. *Cheapest flight with at most k stops* is k + 1 rounds. Use a copy of the last round, so that one round adds only one flight.
~~~python
def cheapest(n, flights, src, dst, k):
    dist = [float("inf")] * n
    dist[src] = 0
    for _ in range(k + 1):
        new = dist[:]
        for a, b, w in flights:
            new[b] = min(new[b], dist[a] + w)
        dist = new
    return dist[dst]

print(cheapest(3, [(0, 1, 100), (1, 2, 100), (0, 2, 500)], 0, 2, 1),
      cheapest(3, [(0, 1, 100), (1, 2, 100), (0, 2, 500)], 0, 2, 0))    # 200 500
~~~
## All pairs: Floyd-Warshall
For small graphs (up to about 400 nodes): three loops. "Is it shorter to go from i to j through k?" O(V³).
~~~python
def floyd(d):
    n = len(d)
    for k in range(n):                     # k must be the outer loop
        for i in range(n):
            for j in range(n):
                d[i][j] = min(d[i][j], d[i][k] + d[k][j])
    return d

X = float("inf")
print(floyd([[0, 3, X], [X, 0, 1], [2, X, 0]]))    # [[0, 3, 4], [3, 0, 1], [2, 5, 0]]
~~~
## Minimum spanning tree: connect all cheaply
*Connect all villages with cable, with the smallest total length.* This is not a shortest path: nobody cares how long the way between two villages is, only about the sum of all cables.
**Kruskal:** sort all edges. Take the cheapest, unless it closes a circle. Union-find tells you.
~~~python
def kruskal(n, edges):
    parent = list(range(n))
    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x
    total, used = 0, []
    for w, a, b in sorted(edges):
        if find(a) != find(b):
            parent[find(a)] = find(b)
            total += w
            used.append((a, b))
    return total, used

print(kruskal(4, [(1, 0, 1), (4, 0, 2), (2, 1, 2), (7, 1, 3), (3, 2, 3)]))    # (6, [(0, 1), (1, 2), (2, 3)])
~~~
**Prim** grows one tree from a start: always add the cheapest edge that leads outside. It looks like Dijkstra, but compares the single edge and not the total.
## Choosing
| Situation | Algorithm | Cost |
| --- | --- | --- |
| All edges equal | BFS | V + E |
| Edges 0 or 1 | BFS with a deque: 0 to the front, 1 to the back | V + E |
| Positive costs | Dijkstra | (V + E) log V |
| Negative costs, or limited edges | Bellman-Ford | V × E |
| All pairs, small graph | Floyd-Warshall | V³ |
| Connect everything | Kruskal or Prim | E log E |
| Map with a known goal | A*: Dijkstra plus an estimate of the remaining way | Often much less |
? Why does Dijkstra fail with negative edges? :: A node that is already finished could become cheaper later through a negative edge.
? What does "if d > dist[u]: continue" do? :: It skips old heap entries, because a better way to that node was found in the meantime.
? What is the difference between Prim and Dijkstra? :: Prim compares the cost of the single next edge. Dijkstra compares the total distance from the start.
`;
NOTES['ds-greedy']=md`
## What greedy means
At each step, take the choice that looks best now, and never change it. It is simple and fast. The danger: it may be wrong.
*Coins 1, 3 and 4. Pay 6.* Greedy takes 4, then 1, 1: three coins. Better is 3 + 3: two coins. So greedy is wrong here. With the coins 1, 2, 5, 10 it is right. The same algorithm, other numbers.
## How to check it
1. **Look for a counterexample** with small numbers, for two minutes.
2. **Exchange argument:** take any best solution. Show that you can replace its first choice with the greedy one without making it worse. Then greedy is as good as the best.
3. If neither works, think of dynamic programming.
## Most meetings in one room
Which rule? Shortest first? [1–5], [4–7], [6–10]: the shortest, 4–7, blocks the other two. Earliest start? [1–100] blocks everything. **Earliest end** is right.
~~~python
def most_meetings(m):
    count, free = 0, float("-inf")
    for s, e in sorted(m, key=lambda x: x[1]):
        if s >= free:
            count += 1
            free = e
    return count

print(most_meetings([(1, 5), (4, 7), (6, 10)]), most_meetings([(1, 100), (2, 3), (4, 5)]))    # 2 2
~~~
**Proof by exchange:** let x be the meeting that ends first. Take any best plan. Replace its first meeting with x. Since x ends no later, nothing after it is disturbed. The number stays the same. So there is always a best plan that begins with x.
*Non-overlapping intervals* (how many must be removed?) = all − most_meetings.
## Merge and insert intervals
Sort by **start**. Two intervals overlap if the next start is not after the current end.
~~~python
def merge(iv):
    out = []
    for s, e in sorted(iv):
        if out and s <= out[-1][1]:
            out[-1][1] = max(out[-1][1], e)
        else:
            out.append([s, e])
    return out

def insert(iv, new):
    out, (s, e) = [], new
    for i, (a, b) in enumerate(iv):
        if b < s:
            out.append([a, b])                     # completely before
        elif a > e:
            return out + [[s, e]] + [list(x) for x in iv[i:]]
        else:
            s, e = min(s, a), max(e, b)            # overlap: grow
    return out + [[s, e]]

print(merge([[1, 3], [8, 10], [2, 6]]), insert([[1, 3], [6, 9]], [2, 5]))    # [[1, 6], [8, 10]] [[1, 5], [6, 9]]
~~~
~max~ is needed: [1, 10] and [2, 3] must become [1, 10], and not [1, 3].
## How many rooms?
Count what is open at the same time. Take all starts and ends in order.
~~~python
import heapq

def rooms(m):
    ends = []
    for s, e in sorted(m):
        if ends and ends[0] <= s:
            heapq.heapreplace(ends, e)             # a room becomes free
        else:
            heapq.heappush(ends, e)
    return len(ends)

print(rooms([(0, 30), (5, 10), (15, 20)]))    # 2
~~~
## Jump game: how far can I reach?
~~~python
def can_reach(a):
    far = 0
    for i, jump in enumerate(a):
        if i > far:
            return False
        far = max(far, i + jump)
    return True

def fewest_jumps(a):
    jumps = end = far = 0
    for i in range(len(a) - 1):
        far = max(far, i + a[i])
        if i == end:                               # this jump is used up
            jumps, end = jumps + 1, far
    return jumps

print(can_reach([2, 3, 1, 1, 4]), can_reach([3, 2, 1, 0, 4]), fewest_jumps([2, 3, 1, 1, 4]))    # True False 2
~~~
~fewest_jumps~ is really BFS: ~end~ is the border of the current ring.
## Gas station
Drive in a circle. At each station you get gas[i], and the next road costs cost[i]. Where can you start?
~~~python
def start_station(gas, cost):
    if sum(gas) < sum(cost):
        return -1
    tank = start = 0
    for i in range(len(gas)):
        tank += gas[i] - cost[i]
        if tank < 0:
            tank, start = 0, i + 1
    return start

print(start_station([1, 2, 3, 4, 5], [3, 4, 5, 1, 2]))    # 3
~~~
If you fail between ~start~ and i, then every station between them fails as well: you arrived there with a tank that was not negative, and it was still not enough. So continue directly after i.
## Partition labels
Cut a text into as many pieces as possible, so that each letter appears in only one piece. Note the last position of each letter. A piece ends when you reach the farthest last position so far.
~~~python
def partition(s):
    last = {c: i for i, c in enumerate(s)}
    out, start, end = [], 0, 0
    for i, c in enumerate(s):
        end = max(end, last[c])
        if i == end:
            out.append(i - start + 1)
            start = i + 1
    return out

print(partition("ababcbacadefegdehijhklij"))    # [9, 7, 8]
~~~
## Huffman: a famous greedy
To compress text, frequent letters get short codes. Always join the two rarest groups. ZIP and JPEG use this idea.
~~~python
def huffman_bits(freq):
    heap, bits = list(freq), 0
    heapq.heapify(heap)
    while len(heap) > 1:
        s = heapq.heappop(heap) + heapq.heappop(heap)
        bits += s
        heapq.heappush(heap, s)
    return bits

print(huffman_bits([45, 13, 12, 16, 9, 5]))    # 224
~~~
100 letters with fixed 3-bit codes need 300 bits. This needs 224.
## Greedy, DP or backtracking?
One choice is clearly best → greedy. The best choice depends on what follows, and only the best value is asked → DP. All solutions are asked → backtracking.
? Why choose the meeting that ends first? :: It leaves the most time for the rest. Any best plan can begin with it without losing a meeting.
? What is an exchange argument? :: You show that the first step of any best solution can be replaced by the greedy step without loss.
? Why max() when merging intervals? :: The earlier interval may end later than the new one, if the new one lies inside it.
`;
NOTES['ds-dp1']=md`
## Where it comes from
Take the recursive solution. If it solves the same small problem many times, save the answers. That is dynamic programming (DP). You need two properties:
1. **Overlapping subproblems:** the same small questions come back.
2. **Optimal substructure:** the best large answer is built from best small ones.
## Five steps, with climbing stairs
*You take 1 or 2 steps. In how many ways do you reach step n?*
1. **Meaning:** dp[i] = number of ways to reach step i.
2. **Last decision:** I came from i − 1 or from i − 2.
3. **Formula:** dp[i] = dp[i−1] + dp[i−2].
4. **Start:** dp[0] = 1 (one way to do nothing), dp[1] = 1.
5. **Order and answer:** from small to large, dp[n].
Three ways to write it:
~~~python
from functools import lru_cache

@lru_cache(None)
def top_down(n):                         # recursion with memory
    return 1 if n < 2 else top_down(n - 1) + top_down(n - 2)

def table(n):                            # fill a table
    dp = [1] * (n + 1)
    for i in range(2, n + 1):
        dp[i] = dp[i - 1] + dp[i - 2]
    return dp[n]

def small(n):                            # only the last two are needed
    a = b = 1
    for _ in range(n - 1):
        a, b = b, a + b
    return b

print(top_down(5), table(5), small(5))    # 8 8 8
~~~
In an interview: say the formula first, write top-down, and then improve it if there is time.
## House robber: take or skip
*Neighbouring houses cannot both be robbed. What is the largest total?*
At house i: skip it (best up to i − 1), or take it (its money + best up to i − 2).
~~~python
def rob(a):
    before, now = 0, 0
    for x in a:
        before, now = now, max(now, before + x)
    return now

print(rob([2, 7, 9, 3, 1]))    # 12
~~~
| House | Money | Skip | Take | Best |
| --- | --- | --- | --- | --- |
| 0 | 2 | 0 | 2 | 2 |
| 1 | 7 | 2 | 7 | 7 |
| 2 | 9 | 7 | 2 + 9 | 11 |
| 3 | 3 | 11 | 7 + 3 | 11 |
| 4 | 1 | 11 | 11 + 1 | 12 |
**In a circle** (first and last are neighbours): solve it without the first, then without the last, and take the larger result. Turning a new problem into a known one is a skill of its own.
## Coin change: fewest coins
dp[a] = fewest coins for the amount a. The last coin was some c. So dp[a] = 1 + min(dp[a − c]).
~~~python
def coins(cs, amount):
    dp = [0] + [float("inf")] * amount
    for a in range(1, amount + 1):
        for c in cs:
            if c <= a:
                dp[a] = min(dp[a], dp[a - c] + 1)
    return dp[amount] if dp[amount] < float("inf") else -1

print(coins([1, 3, 4], 6), coins([2], 3))    # 2 -1
~~~
| Amount | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Fewest | 0 | 1 | 2 | 1 | 1 | 2 | 2 |
O(amount × coins). Greedy gave 3 for this case, and DP gives 2.
## Longest increasing subsequence
*The longest rising selection, gaps allowed.* dp[i] = longest one that **ends** at i. Look back at all smaller values.
~~~python
from bisect import bisect_left

def lis(a):                              # O(n^2)
    dp = [1] * len(a)
    for i in range(len(a)):
        for j in range(i):
            if a[j] < a[i]:
                dp[i] = max(dp[i], dp[j] + 1)
    return max(dp, default=0)

def lis_fast(a):                         # O(n log n)
    tails = []
    for x in a:
        i = bisect_left(tails, x)
        tails[i:i + 1] = [x]
    return len(tails)

print(lis([10, 9, 2, 5, 3, 7, 101, 18]), lis_fast([10, 9, 2, 5, 3, 7, 101, 18]))    # 4 4
~~~
In the fast version, ~tails[k]~ is the smallest possible end of a rising selection of length k + 1. Smaller ends leave more room for what follows. ~tails~ itself is not necessarily a real selection, only its length is right.
Notice the phrase "ending at i". When "up to i" gives you no formula, try "ending at i". Then the answer is the maximum of all.
## Word break
*Can "leetcode" be cut into words of the dictionary?* dp[i] = the first i letters can be cut. True if some j exists with dp[j] and the word from j to i.
~~~python
def word_break(s, words):
    words, dp = set(words), [True] + [False] * len(s)
    for i in range(1, len(s) + 1):
        dp[i] = any(dp[j] and s[j:i] in words for j in range(i))
    return dp[-1]

print(word_break("leetcode", ["leet", "code"]), word_break("catsandog", ["cats", "dog", "sand", "and", "cat"]))    # True False
~~~
## Decode ways: counting with conditions
*1 = A … 26 = Z. How many readings has "226"?* One digit (not 0), or two digits from 10 to 26.
~~~python
def decode(s):
    before, now = 0, 1
    for i, ch in enumerate(s):
        ways = now if ch != "0" else 0
        if i and 10 <= int(s[i - 1:i + 1]) <= 26:
            ways += before
        before, now = now, ways
    return now

print(decode("226"), decode("06"), decode("10"))    # 3 0 1
~~~
## Finding the solution, not only its value
Save for each state which choice was best, and walk back.
~~~python
def which_coins(cs, amount):
    dp, last = [0] + [float("inf")] * amount, [0] * (amount + 1)
    for a in range(1, amount + 1):
        for c in cs:
            if c <= a and dp[a - c] + 1 < dp[a]:
                dp[a], last[a] = dp[a - c] + 1, c
    out = []
    while amount and last[amount]:
        out.append(last[amount])
        amount -= last[amount]
    return out

print(which_coins([1, 3, 4], 6))    # [3, 3]
~~~
## When you are stuck
- Solve it for n = 1, 2, 3 by hand, and look at how 3 uses 2.
- Ask only about the *last* step.
- If the formula needs more information, add it to the state. For example, "day i **and** whether I hold a share".
~~~python
def stock_with_rest(prices):
    hold, sold, rest = float("-inf"), 0, 0        # best money in each state
    for p in prices:
        hold, sold, rest = max(hold, rest - p), hold + p, max(rest, sold)
    return max(sold, rest)

print(stock_with_rest([1, 2, 3, 0, 2]))    # 3
~~~
After selling, you must rest one day. Three states, three formulas.
? What are the two properties for DP? :: The same subproblems come back, and the best answer is built from best smaller answers.
? What should you always write before the code? :: What dp[i] means in words, the formula, and the start values.
? Why "ending at i" for LIS and not "up to i"? :: To extend a selection you must know its last value. That is only clear if it ends exactly at i.
? How do you get the actual coins, and not only their number? :: Save the best choice for each amount, and walk back from the end.
`;
NOTES['ds-dp2']=md`
## Two things change
If one index does not describe the situation, use two. The five steps stay the same: meaning, last decision, formula, start, order.
## Grids
*From the top left to the bottom right, only right and down. How many ways? What is the cheapest?* You reach each cell from above or from the left.
~~~python
def unique_paths(R, C):
    row = [1] * C
    for _ in range(R - 1):
        for c in range(1, C):
            row[c] += row[c - 1]           # above (old value) + left (new value)
    return row[-1]

def min_path(g):
    R, C = len(g), len(g[0])
    dp = [[float("inf")] * (C + 1) for _ in range(R + 1)]
    dp[0][1] = 0
    for r in range(R):
        for c in range(C):
            dp[r + 1][c + 1] = g[r][c] + min(dp[r][c + 1], dp[r + 1][c])
    return dp[R][C]

print(unique_paths(3, 7), min_path([[1, 3, 1], [1, 5, 1], [4, 2, 1]]))    # 28 7
~~~
One extra row and column at the edge saves you all special cases.
## 0/1 knapsack: take it or leave it
*A bag holds 7 kg. Each item has a weight and a value, and exists once. What is the best value?*
Meaning: dp[i][w] = best value with the first i items and capacity w. Last decision: item i is not taken, or it is taken.
~~~python
def knapsack(items, cap):
    dp = [[0] * (cap + 1) for _ in range(len(items) + 1)]
    for i, (wt, val) in enumerate(items, 1):
        for w in range(cap + 1):
            dp[i][w] = dp[i - 1][w]
            if wt <= w:
                dp[i][w] = max(dp[i][w], val + dp[i - 1][w - wt])
    return dp[-1][cap], dp

best, dp = knapsack([(1, 1), (3, 4), (4, 5), (5, 7)], 7)
print(best)    # 9
~~~
| Items up to | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| none | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 1 kg, value 1 | 0 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| 3 kg, value 4 | 0 | 1 | 1 | 4 | 5 | 5 | 5 | 5 |
| 4 kg, value 5 | 0 | 1 | 1 | 4 | 5 | 6 | 6 | 9 |
| 5 kg, value 7 | 0 | 1 | 1 | 4 | 5 | 7 | 8 | 9 |
Each row needs only the row above. So one row is enough, if you go through the capacities **backwards**. Forwards, an item could be used twice.
~~~python
def knapsack_small(items, cap):
    dp = [0] * (cap + 1)
    for wt, val in items:
        for w in range(cap, wt - 1, -1):       # backwards: each item once
            dp[w] = max(dp[w], val + dp[w - wt])
    return dp[cap]

def can_split(nums):                            # two parts with equal sums?
    total = sum(nums)
    if total % 2:
        return False
    reach = {0}
    for x in nums:
        reach |= {r + x for r in reach}
    return total // 2 in reach

print(knapsack_small([(1, 1), (3, 4), (4, 5), (5, 7)], 7), can_split([1, 5, 11, 5]), can_split([1, 2, 3, 5]))    # 9 True False
~~~
## Unlimited use: forwards
*In how many ways can I pay 5 with the coins 1, 2, 5?* Each coin may repeat, so go forwards. The coins are the **outer** loop, so that 1+2 and 2+1 count as one way.
~~~python
def ways(coins, amount):
    dp = [1] + [0] * amount
    for c in coins:
        for a in range(c, amount + 1):
            dp[a] += dp[a - c]
    return dp[amount]

print(ways([1, 2, 5], 5))    # 4
~~~
| Loops | Counts |
| --- | --- |
| Coins outside, amount inside | Combinations: order does not matter |
| Amount outside, coins inside | Sequences: order matters |
| Capacity backwards | Each item once |
| Capacity forwards | Items may repeat |
## Two texts: longest common subsequence
Meaning: dp[i][j] = answer for the first i letters of a and the first j of b. Look at the last letters. Equal: both are used, diagonal + 1. Different: leave out one of them.
~~~python
def lcs(a, b):
    dp = [[0] * (len(b) + 1) for _ in range(len(a) + 1)]
    for i in range(1, len(a) + 1):
        for j in range(1, len(b) + 1):
            if a[i - 1] == b[j - 1]:
                dp[i][j] = dp[i - 1][j - 1] + 1
            else:
                dp[i][j] = max(dp[i - 1][j], dp[i][j - 1])
    out, i, j = [], len(a), len(b)
    while i and j:                              # walk back to find the letters
        if a[i - 1] == b[j - 1]:
            out.append(a[i - 1]); i -= 1; j -= 1
        elif dp[i - 1][j] >= dp[i][j - 1]:
            i -= 1
        else:
            j -= 1
    return dp[-1][-1], "".join(reversed(out))

print(lcs("ACDB", "ADB"))    # (3, 'ADB')
~~~
| | – | A | D | B |
| --- | --- | --- | --- | --- |
| – | 0 | 0 | 0 | 0 |
| A | 0 | 1 | 1 | 1 |
| C | 0 | 1 | 1 | 1 |
| D | 0 | 1 | 2 | 2 |
| B | 0 | 1 | 2 | 3 |
~git diff~ is built on this idea.
## Edit distance
*Fewest changes from "horse" to "ros": insert, delete, replace.* Last letters equal: nothing to do, diagonal. Otherwise 1 + the cheapest of the three.
~~~python
def edit(a, b):
    prev = list(range(len(b) + 1))              # from nothing: insert j letters
    for i, x in enumerate(a, 1):
        cur = [i]
        for j, y in enumerate(b, 1):
            cur.append(prev[j - 1] if x == y else 1 + min(prev[j - 1], prev[j], cur[j - 1]))
        prev = cur
    return prev[-1]

print(edit("horse", "ros"), edit("shree", "shri"))    # 3 2
~~~
Replace = diagonal, delete = above, insert = left. It finds similar names in messy data.
## Palindromes: expand or use intervals
For the longest palindromic **substring**, each position (and each gap) is a centre. Expand while both sides are equal. O(n²), no table needed.
~~~python
def longest_pal(s):
    best = ""
    for i in range(len(s)):
        for l, r in ((i, i), (i, i + 1)):
            while l >= 0 and r < len(s) and s[l] == s[r]:
                l, r = l - 1, r + 1
            best = max(best, s[l + 1:r], key=len)
    return best

print(longest_pal("babad"), longest_pal("cbbd"))    # bab bb
~~~
For **interval DP**, dp[i][j] is the answer for the part from i to j, and you go from short parts to long ones. *Burst balloons:* ask which balloon in the part bursts **last**. Then left and right are independent.
~~~python
from functools import lru_cache

def balloons(nums):
    a = [1] + nums + [1]
    @lru_cache(None)
    def go(l, r):                               # everything strictly between l and r
        return max((a[l] * a[k] * a[r] + go(l, k) + go(k, r) for k in range(l + 1, r)), default=0)
    return go(0, len(a) - 1)

print(balloons([3, 1, 5, 8]))    # 167
~~~
## Families of DP
| Family | State | Examples |
| --- | --- | --- |
| Line | i | Stairs, robber, LIS |
| Grid | row, column | Paths, cheapest way |
| Knapsack | item, capacity | Bag, equal parts, coins |
| Two texts | i, j | LCS, edit distance |
| Interval | left, right | Balloons, palindromes |
| State machine | i, state | Shares with rules |
| Tree | node, taken or not | Robber on a tree |
| Bitmask | set of visited | Round trip with up to 20 cities |
When you meet a new problem, first ask which family it belongs to.
? Why go backwards over the capacity in 0/1 knapsack with one row? :: Forwards, the value at w − weight may already contain the same item, so it would be used twice.
? Coins outside or amount outside for the number of combinations? :: Coins outside. Then each combination appears in only one order.
? In edit distance, what do above, left and diagonal mean? :: Delete, insert, and replace or keep.
? In burst balloons, why ask for the last one? :: After that choice, the left and the right part no longer influence each other.
`;
NOTES['ds-bits']=md`
## Binary in five minutes
13 = 8 + 4 + 1 = 1101. Each place is worth twice the one on its right. n needs about log₂ n bits.
| Operator | Meaning | 12 (1100) with 10 (1010) |
| --- | --- | --- |
| ~a & b~ | 1 if both are 1 | 1000 = 8 |
| a OR b | 1 if at least one is 1 | 1110 = 14 |
| ~a ^ b~ | 1 if different (XOR) | 0110 = 6 |
| ~a << 1~ | Shift left: × 2 | 11000 = 24 |
| ~a >> 1~ | Shift right: ÷ 2 | 110 = 6 |
(OR is written with a vertical bar in code.)
~~~python
print(12 & 10, 12 | 10, 12 ^ 10, 12 << 1, 12 >> 1, bin(13))    # 8 14 6 24 6 0b1101
~~~
## Working with single bits
~~~python
def get(x, i):    return (x >> i) & 1
def set_(x, i):   return x | (1 << i)
def clear(x, i):  return x & ~(1 << i)
def toggle(x, i): return x ^ (1 << i)

print(get(13, 1), set_(13, 1), clear(13, 0), toggle(13, 3))    # 0 15 12 5
~~~
Permissions are often stored this way: read = 4, write = 2, run = 1. So 6 means read and write. That is the 6 in ~chmod 600~.
## Three famous tricks
**XOR cancels pairs.** a ^ a = 0, a ^ 0 = a, and the order does not matter. Every number appears twice, only one appears once:
~~~python
def single(nums):
    x = 0
    for n in nums:
        x ^= n
    return x

print(single([4, 1, 2, 1, 2]))    # 4
~~~
**n & (n − 1) removes the lowest 1.** 12 = 1100, 11 = 1011, together 1000. So you can count ones, or test for a power of two.
~~~python
def ones(n):
    c = 0
    while n:
        n &= n - 1
        c += 1
    return c

def is_power_of_two(n):
    return n > 0 and n & (n - 1) == 0

print(ones(13), is_power_of_two(64), is_power_of_two(12))    # 3 True False
~~~
**n & −n keeps only the lowest 1.** Used in Fenwick trees and in the next problem.
*Two numbers appear once, all others twice.* XOR of all gives a ^ b. A 1 in it is a place where a and b differ. Divide all numbers by that bit, and each group has one single number.
~~~python
def two_singles(nums):
    x = single(nums)
    low = x & -x
    a = single([n for n in nums if n & low])
    return sorted((a, a ^ x))

print(two_singles([1, 2, 1, 3, 2, 5]))    # [3, 5]
~~~
## Counting bits for all numbers
i has as many ones as i // 2, plus one if i is odd. That is DP with bits.
~~~python
def count_bits(n):
    dp = [0] * (n + 1)
    for i in range(1, n + 1):
        dp[i] = dp[i >> 1] + (i & 1)
    return dp

print(count_bits(5))    # [0, 1, 1, 2, 1, 2]
~~~
## A number as a set
With n items, each number from 0 to 2ⁿ − 1 describes one subset: bit i says whether item i is in it.
~~~python
def subsets(a):
    return [[x for i, x in enumerate(a) if m >> i & 1] for m in range(1 << len(a))]

print(subsets("ab"))    # [[], ['a'], ['b'], ['a', 'b']]
~~~
In **bitmask DP** the set of finished tasks is a single number. It works up to about 20 items.
## Maths you need
**Greatest common divisor** (Euclid): gcd(a, b) = gcd(b, a mod b). **Least common multiple:** a × b / gcd.
**Primes up to n** (sieve of Eratosthenes): cross out the multiples. Begin at p², because smaller ones are already crossed out. O(n log log n).
**Fast power:** halve the exponent, O(log n). With very large numbers, calculate the remainder after each step.
~~~python
def gcd(a, b):
    while b:
        a, b = b, a % b
    return a

def primes(n):
    ok = [False, False] + [True] * (n - 1)
    for p in range(2, int(n ** 0.5) + 1):
        if ok[p]:
            for m in range(p * p, n + 1, p):
                ok[m] = False
    return [i for i, v in enumerate(ok) if v]

def power(x, n, mod=None):
    out = 1
    while n:
        if n & 1:
            out = out * x % mod if mod else out * x
        x = x * x % mod if mod else x * x
        n >>= 1
    return out

print(gcd(48, 18), 48 * 18 // gcd(48, 18), primes(30), power(3, 13), power(2, 100, 1_000_000_007))
# 6 144 [2, 3, 5, 7, 11, 13, 17, 19, 23, 29] 1594323 976371285
~~~
## Counting choices
n! ways to order n things. n × (n−1) × … (k factors) for the first k places. "n choose k" = n! / (k! (n−k)!) if the order does not matter. Sum from 1 to n = n(n+1)/2.
~~~python
from math import comb, factorial, perm
print(factorial(5), perm(5, 2), comb(5, 2), sum(range(1, 101)))    # 120 20 10 5050
~~~
## Negative numbers and overflow
Most languages store −1 as all ones (**two's complement**): flip all bits and add one. In Java or C++, a number that is too large silently becomes wrong. Python numbers grow without limit, so for 32-bit questions you must limit them yourself with ~& 0xFFFFFFFF~.
## Common mistakes
- ~n & 1 == 0~ means ~n & (1 == 0)~ in Java or C. In Python it is fine, but write brackets anyway.
- Forgetting 0 and negative numbers.
- Using bit tricks where simple code is just as fast. Readability wins at work.
? Why does XOR of all numbers find the single one? :: Equal numbers cancel to 0, and the order does not matter, so only the single one remains.
? How do you check for a power of two? :: n > 0 and n & (n − 1) == 0, because such a number has exactly one 1.
? Why does the sieve begin crossing out at p × p? :: Smaller multiples have a smaller prime factor, and are crossed out already.
`;
NOTES['ds-plan']=md`
## The pattern guide
Read the question, and look for these clues.
| Clue | First idea | Lesson |
| --- | --- | --- |
| Sorted input | Binary search, two pointers | Binary search, Two pointers |
| Pair or group with a sum | Dictionary, or sort and two pointers | Hashing, Two pointers |
| Longest or shortest continuous part | Sliding window | Sliding window |
| Sum of ranges, or parts with sum k | Prefix sum and dictionary | Prefix sums |
| Next greater or smaller, nested | Stack | Stacks |
| Top k, k-th, most urgent | Heap | Heaps |
| Beginning of words | Trie | Tries |
| Fewest steps | BFS | Graphs |
| Groups, connected | DFS, BFS, union-find | Graphs, Union-find |
| Before and after, requirements | Topological sort | Topological sort |
| Cheapest way with costs | Dijkstra | Shortest paths |
| All combinations | Backtracking | Recursion |
| Number of ways, best value | DP | Dynamic programming |
| "Smallest value that is enough" | Binary search on the answer | Binary search |
| Overlapping times | Sort intervals | Greedy |
| Every number twice, one once | XOR | Bits |
Two clues may fit. Then let the limits decide: with n = 100,000, no O(n²).
## Worked example: from question to answer
*"A factory log shows when each machine started and stopped. What is the largest number of machines that ran at the same time?"*
**Repeat:** a list of (start, stop). I want the maximum overlap. **Questions:** does a machine that stops at 10 overlap with one that starts at 10? Let us say no. Can it be empty? Yes, then 0.
**Simple:** for each start, count all machines that are running: O(n²). **Clue:** overlapping times → sort. **Idea:** +1 at each start, −1 at each stop, in order of time, stops first if equal. The running total is the number of machines.
~~~python
def busiest(log):
    events = sorted([(s, 1) for s, _ in log] + [(e, -1) for _, e in log])
    now = best = 0
    for _, change in events:
        now += change
        best = max(best, now)
    return best

print(busiest([(9, 12), (10, 11), (11, 13), (12, 14)]), busiest([]))    # 2 0
~~~
**Test by hand:** 9:+1 (1), 10:+1 (2), 11:−1 (1), 11:+1 (2), 12:−1 (1), 12:+1 (2), 13:−1, 14:−1. Maximum 2. **Cost:** O(n log n) time, O(n) memory. **If asked for more:** to say *when* it was busiest, save the time when best changes.
This is how a good interview answer sounds: repeat, ask, simple, clue, idea, code, test, cost.
## 12-week plan, one hour a day
| Week | Lessons | New problems |
| --- | --- | --- |
| 1 | Big O, arrays | 8 |
| 2 | Hashing, two pointers | 10 |
| 3 | Sliding window, prefix sums | 10 |
| 4 | Sorting, binary search | 10 |
| 5 | Linked lists, stacks, queues | 12 |
| 6 | Recursion and backtracking | 8 |
| 7 | Trees, search trees | 11 |
| 8 | Heaps, tries | 8 |
| 9 | Graphs, topological sort, union-find | 11 |
| 10 | Shortest paths, greedy | 10 |
| 11 | Dynamic programming, both lessons | 12 |
| 12 | Bits, mixed problems, mock interviews | 10 |
That is about 120 problems. 120 that you can explain are worth more than 500 that you have copied.
## How to practise one problem
1. Try alone for 25 minutes. Write at least the simple solution.
2. Stuck? Read only the **idea**, not the code. Try for 15 more minutes.
3. Still stuck? Read the solution, understand each line, close it, and write it yourself.
4. Write one line in your log: *what was the clue that I missed?*
5. Solve it again after 1, 3, 7 and 21 days, from an empty file.
Step 5 is the one that nearly everyone skips, and the one that makes the difference.
## Mistake log: an example
| Problem | What I missed | Clue for next time |
| --- | --- | --- |
| 3Sum | Repeated answers | Sort, then skip equal neighbours |
| Koko | That one can search on the answer | "Smallest … that is enough" |
| Islands | Marked too late, queue exploded | Mark when adding |
Read it before every interview. It is the best textbook for you, since it contains only your gaps.
## In the interview: sentences that help
- *"Let me make sure that I understand. For this input, the output would be … right?"*
- *"The simple solution is O(n²). I think we can do better, because …"*
- *"I am choosing between a heap and sorting. With a stream, the heap is better."*
- *"Let me test this with an empty list and with one item."*
- *"I am stuck at this point. I know that I need …, and I am looking for …"*
If you get a hint, take it gladly and think aloud about it. Using a hint well is a good sign and not a defeat.
## Ten bugs to check before you say "done"
1. Empty input. 2. One item. 3. All equal. 4. Negative numbers and zero. 5. Off by one at the end. 6. Changing the input by accident. 7. Forgetting to return. 8. A copy needed (~cur[:]~). 9. Visited marked too late. 10. ~None~ not checked.
## How much DSA does an FDE need?
Practical coding is usually more important for FDE roles: parsing, cleaning, APIs, small tools. Some companies still ask classic questions, mostly easy and medium. Be safe in arrays, hashing, windows, sorting, binary search, stacks, trees, graphs and heaps. Learn basic DP. Leave hard DP and rare algorithms for the end, or for companies that are known for them.
The thinking helps at work in any case: matching customers is hashing, job order is topological sort, duplicates are union-find, "ten slowest requests" is a heap.
? You read "smallest capacity that is enough". What do you think of? :: Binary search on the answer, with a function that checks whether a capacity is enough.
? When should you read a solution? :: After about 40 honest minutes: first the idea, then the code. Then write it yourself from an empty file.
? Which problems do you repeat, and when? :: All that you could not solve alone, after 1, 3, 7 and 21 days.
`;
