const drills=`Find two different receipt indices totalling T. [5,2,4] T=6 → 1,2.|Look up T−x before recording x to prevent reusing one receipt.
Best single trade gain allowing no trade. [9,2,7,1] → 5.|Remember minimum earlier price; update best selling profit.
Detect a repeated ticket in an unsorted stream.|Insert IDs into a set and stop on first existing ID.
Return product excluding each index without division. [0,2,3] → [6,0,0].|Write prefix products then multiply by a running suffix.
Find maximum sum of a nonempty contiguous run. [−5,3,−1,4] → 6.|Keep max(x,previous+x). Start from first element.
Find largest contiguous product with signed inputs.|Carry both min and max ending here since negative factors swap roles.
Recover smallest value in a rotated increasing array of unique timestamps.|Compare middle to right; discard sorted left when middle is larger.
Locate a key in a rotated sorted array of distinct integers.|Identify the sorted half; check if it contains target.
List unique value triples summing to zero.|Sort, fix first value, shrink two pointers and skip duplicate values.
Pick two vertical posts maximizing separation times shorter height.|Start at both ends; discarding the shorter cannot lose a better pair with that endpoint.
Move all zeros to end preserving other order in place.|Compact nonzeros with a write index and fill remaining slots.
Shift list right k places in place.|Reduce k modulo length, reverse all then reverse first k and rest. Handle empty.
Find a guaranteed strict majority in constant space.|Cancel equal numbers of candidate and opposition using Boyer–Moore.
One number missing from 0 through n in n distinct entries. Recover it.|XOR indices, n and entries; paired terms vanish.
One unpaired integer, all others paired. Recover it.|XOR all entries once.
Group labels 0,1,2 in one scan.|Maintain low, current and high. After swapping a 2 recheck current.
Generate next lexicographic arrangement, wrapping to first.|Rightmost ascent, swap pivot with smallest greater on right, reverse suffix.
Zero every row and column originally containing a zero.|Use first row and column as flags after saving their original states.
Read rectangular grid clockwise from outside in.|Shrink four boundaries and guard single remaining row or column.
Rotate square image clockwise 90 degrees in place.|Transpose then reverse each row.
Are two labels permutations including duplicates?|Compare character counts after agreeing on normalization.
Cluster strings by anagram class.|Use sorted characters or frequency tuples as dictionary keys.
Check palindrome ignoring punctuation and case.|Move pointers past nonalphanumerics, compare lowercase characters.
Find common starting text of a list of strings.|Compare lexical min and max until first mismatch. Handle empty input.
Decode canonical Roman numerals such as XIV.|Subtract a symbol if the next symbol is larger; otherwise add.
Reverse word order, collapse whitespace.|Split on whitespace, reverse list and join with one space.
Can characters in one string map bijectively to another?|Check length and maintain forward and inverse maps.
Does each pattern symbol match exactly one unique word consistently?|Compare token count first, then enforce two-way mapping.
Find first exact substring match, returning −1 if absent.|Build KMP prefix lengths; fall back on mismatch without rewinding text.
Parse leading whitespace, sign and decimal digits into signed 32-bit integer.|Stop at first nondigit after sign; clamp overflow and return 0 if no digits.
Longest symmetric contiguous string, including even lengths.|Expand both odd and even centers. Track endpoints.
Count all palindromic occurrences, including overlaps.|Each successful center expansion contributes one.
Longest substring with no repeated symbol.|Track last position; advance left to max(left,last+1).
Shortest text segment covering all letters of a query with multiplicity.|Track unmet counts, expand until covered then shrink while valid.
Longest window made uniform with at most k replacements.|Shrink when length minus largest frequency exceeds k.
Count contiguous intervals summing to a target with signed data.|Count seen prefix−target before recording current prefix. Seed zero once.
Longest consecutive integer run in unsorted data.|Start only where predecessor absent in set. Walk forward once per run.
Return k most common values with any tie order.|Count then bucket by frequency or keep a min heap of size k.
Does repeated sum of digit squares reach 1?|Track seen states or use slow and fast iterates.
Return distinct keys present in both lists.|Intersect sets or remove each matched key from a lookup set.
Return first nonrepeated character position.|Count first, then scan in input order.
Can available letter tiles spell a message once?|Decrement supply per needed letter and reject negative counts.
Find a pair with given sum in sorted prices.|Move cheaper end on deficit and dearer end on excess.
List unique quadruples adding to a target.|Sort, fix first two, use two pointers and deduplicate at every level.
Longest interval with equal ones and zeros.|Map zero to −1. Store earliest occurrence of each prefix sum.
Find index where left and right sums agree excluding it.|Maintain total and prefix. Compare prefix with total−prefix−current.
All starts of windows that rearrange pattern.|Slide a fixed-size counter; compare frequency differences.
Does any permutation of pattern occur contiguously?|Maintain fixed window with equal counts. Stop at first match.
Shortest positive-integer window reaching a threshold.|Expand sum and shrink while still sufficient; record before removing.
Longest subarray containing at most two fruit types.|Maintain counts and shrink on third distinct key.
Longest ones run after flipping up to k zeros.|Track zeros in current window and shrink until feasible.
Report max for every k-wide window.|Keep decreasing deque of indices. Remove expired indices and dominated tails.
Calculate water held between terrain bars after rain.|Advance side with lower boundary and accumulate deficit to running maximum.
Compact a sorted list to its unique prefix.|Write only when value differs from last written value.
Find index of target in increasing data or −1.|Maintain closed range and discard checked midpoint.
First insertion position preserving sorted order.|Binary search first element ≥ key with high initially n.
Locate earliest failing software version under monotonic failure.|Binary search first true. Handle no failure explicitly.
Return first and final positions of a repeated sorted key.|Use lower bound and upper bound minus one; verify existence.
Search globally row-major sorted rectangular grid.|Binary search flat positions then divide and mod by column count.
Slowest integer processing rate to finish piles within h slots, one pile per slot.|Search speed 1..max. Sum ceiling divisions to test feasibility.
Smallest capacity to deliver ordered packages in d days.|Search max weight..sum, greedy pack each day in order.
Find any strict peak with unequal adjacent values.|Compare middle to next; uphill implies a peak on right.
Integer floor square root without floating point.|Binary search largest m with m²≤x.
Median of two sorted arrays in logarithmic time.|Partition shorter array. Adjust until both left maxima ≤ opposite right minima.
Membership in rotated sorted list with ties.|If endpoints equal middle and not target, shrink both; worst linear.
Find singleton in sorted adjacent pairs.|Round mid down to even, check pair alignment to locate disruption.
Store timestamped strings and retrieve most recent value by time t.|Append sorted versions per key and use upper bound minus one.
For each positive strength count factors meeting a minimum product.|Sort factors. Lower bound the ceiling of threshold divided by strength.
Partition nonnegative array into k nonempty ranges minimizing largest sum.|Search bound and greedily count needed groups. Split further if necessary.
Reverse a singly linked chain in place.|Save next before rewiring, then advance previous and current.
Determine whether a linked list loops.|Advance slow once and fast twice; check null before jumps.
Find entry of a cycle or return null.|After meeting, move one pointer to head then advance both by one.
Merge two sorted chains by reusing nodes.|Dummy tail takes smaller head until one chain empties. Attach rest.
Reorder first,last,second,second-last in place.|Split after first half, reverse remaining chain and weave.
Remove nth node from end for valid n.|Dummy predecessor; move fast n ahead, then walk until fast.next absent.
Return middle node, second on even length.|Start both at head. Advance fast twice until unable.
Add two reversed digit chains as numbers.|Process both digits and carry until exhausted; new digit modulo 10.
Is a singly linked list symmetric in constant extra space?|Reverse second half, compare values then restore.
Return first shared node by identity between acyclic lists.|Switch each cursor to opposite head on reaching null, equalizing walks.
Clone a list with arbitrary internal random links.|Allocate old-to-new map, then translate next and random pointers.
Reverse complete groups of k nodes. Leave short tail untouched.|Probe kth first, reverse segment toward saved successor and reconnect.
Sort a linked chain in O(n log n).|Split by slow and fast pointers then recursively merge sorted halves.
Exchange adjacent node pairs without swapping values.|Use dummy predecessor and reconnect three links at a time.
Capacity-limited cache with constant expected get and put, evict least recently used.|Hash map to doubly linked nodes. Move hits to front and evict tail.
Validate nested brackets with three bracket types.|Push openings; closer must match popped top. Require empty at end.
Stack with constant-time minimum even with duplicates.|Store minimum-so-far alongside each pushed value.
Evaluate postfix integer expression with division toward zero.|Pop right operand first, then left. Use sign and absolute integer division.
Days until strictly warmer weather for each day.|Maintain unresolved decreasing stack of indices. Pop on warmer day.
Next larger value for queries in a distinct reference list.|Precompute with monotone stack, then look up each query.
Next greater in circular data allowing one wrap.|Scan virtual double length; push each original index only once.
Signed moving objects of size abs(x) collide, smaller disappears.|Positive stack tail meets negative incoming. Resolve until stable, remove both on ties.
Largest rectangular area under a histogram.|Use increasing stack. At pop extend to previous smaller and current position. Flush with zero.
FIFO queue using two stacks.|Transfer input to output only when output is empty. Amortized constant cost.
LIFO stack using FIFO queue.|After enqueue rotate older entries behind the new one.
Kth largest including repeats.|Keep k greatest in min heap. Root is answer.
Maintain kth largest for streaming integers.|Push and trim to k after each arrival. Report only when at least k values seen.
Incremental median with duplicates.|Balanced max heap below and min heap above. Rebalance sizes and average tops for even count.
Merge k sorted linked chains.|Heap contains one head per active chain, plus unique tie-break index.
Closest k planar points to origin.|Compare squared distances and keep k smallest.
Repeatedly remove two largest stones and return difference if positive.|Max heap via negative priorities. Empty result weighs zero.
Minimum slots for unit tasks with same-label cooldown c.|Take max of total tasks and (maxFreq−1)(c+1)+countAtMax.
Design a following feed with latest 10 posts.|Merge per-author timelines by timestamp using heap. Include self and deduplicate follows.
Rearrange characters so neighbors differ.|Hold previous character outside max heap for one turn. Reject when max count exceeds ceiling n/2.
K most frequent words, alphabetical ties.|Sort count keys by negative frequency then word.
Tree depth in nodes, empty zero.|Postorder returns one plus larger child depth.
Are two trees identical in shape and labels?|Compare paired nulls first, then values and corresponding children.
Mirror a binary tree.|Swap children of each visited node once.
Longest path length in edges between any two tree nodes.|At each node combine both child heights in nodes; return one branch upward.
Does every node have child heights differing by at most one?|Return −1 sentinel on imbalance and propagate immediately.
Does a complete matching rooted subtree exist?|At each matching root compare full structures; naive O(nm).
Shared lowest ancestor of two keys in a BST.|Descend while both keys lie on one side, else return split node.
Shared lowest ancestor in general tree with both targets present.|Postorder return target or nonnull child; both children matching implies current node.
Return node values grouped by depth.|Process a snapshot of queue length per layer.
Which nodes can be seen from the right?|Take last node in each left-to-right BFS level.
Check strict BST ordering globally.|Pass exclusive ancestor bounds into each subtree.
Kth smallest key in a BST.|Iterative inorder and count visits until k.
Reconstruct distinct tree from preorder and inorder.|Consume preorder roots and split inorder by precomputed index.
Highest node sum along any nonempty tree path.|Track through-root gain using both positive branches. Return only one branch upward.
Encode and reconstruct a tree including missing children.|Preorder with null markers. Read one token per recursive call.
Visit binary tree left, root, right iteratively.|Push left spine, pop and output, then advance right.
Does a root-to-leaf path have given sum?|Subtract current value. Accept remaining zero only at a leaf.
Is a tree its own mirror?|Compare left-left to right-right and left-right to right-left.
Implement word insertion, exact match and prefix search.|Trie children by character, end marker distinct from prefix.
Dictionary lookup where dot matches one letter.|Trie DFS branches across children for dot, require terminal at end.
Enumerate subsets of distinct items.|Take and skip each item. Copy completed path.
Enumerate unique subsets of possibly repeated items.|Sort and skip equal siblings at same recursion depth.
Positive candidates reusable to reach exact sum, unique combinations.|Recurse from current index, limit remaining target and keep nondecreasing order.
Reach target with each positive entry at most once, no repeated combinations.|Sort, skip siblings with same value, recurse from next index.
Enumerate orders of distinct items.|Choose each unused item, recurse, undo and clear used flag.
Unique orders with duplicates.|Use remaining frequency counts keyed by value.
Can a word follow orthogonal moves without cell reuse?|DFS from matching starts, mark current path then restore.
Split text into all possible palindromic pieces.|Precompute palindrome table then recurse through valid cut positions.
Enumerate letters for phone digits 2–9.|Build Cartesian product recursively using keypad map.
Place n nonattacking queens on an n×n board.|Place one per row, track occupied columns and both diagonal indices.
Generate all balanced sequences of n bracket pairs.|Open if fewer than n used, close only if closers trail opens.
Choose k numbers from 1..n with no repetition.|Recurse in increasing order. Prune when remaining options insufficient.
Insert three dots to make valid IPv4 strings.|Try segments length 1–3, ≤255 and no leading zeros except 0.
Fill a valid 9×9 sudoku board.|Track used values per row, column and box. Branch on most constrained cell.
Find all dictionary words in a letter grid.|Use trie prefixes to prune DFS. Do not reuse a cell in a path.
Count disconnected land regions under four-way adjacency.|Flood-fill each unseen land cell, increment once per component.
Largest four-connected land area.|Count visited cells per flood fill, retain maximum.
Deep-copy an undirected graph including cycles.|Memoize each cloned vertex before exploring neighbors.
Minutes for contamination from multiple sources across adjacent occupied cells.|Seed queue with every source, BFS by layer. Return −1 if fresh cells remain.
Which cells can drain downhill to two opposite border pairs?|Reverse BFS from each border pair to equal or higher terrain. Intersect reachability.
Capture enclosed O cells on an X board.|Mark boundary-connected O components safe; flip only unmarked O.
Can all course prerequisites be completed?|Kahn traversal visits every node iff directed graph has no cycle.
Produce one valid course order or empty on cycle.|Append zero indegree removals. Check final count.
Which extra edge creates a cycle in a tree plus one edge?|Process in order. First endpoints with same DSU root identify cycle.
Fewest single-letter word changes through a dictionary.|BFS using wildcard pattern adjacency. Remove visited words.
How long until weighted signal reaches all nodes with positive costs?|Dijkstra from source. Return max shortest distance or −1 for unreachable.
Minimum total Manhattan wiring connecting points.|Prim over implicit complete graph, updating nearest cost per unvisited vertex.
Cheapest flight using at most k stops.|Run k+1 relaxations on copied distances, never chaining within a round.
Minimum water level enabling grid crossing.|Dijkstra with candidate=max(path level,next height).
Count connected communities from friendship matrix.|DFS from each unvisited row or union each connected pair.
Can all neighbors be assigned opposite colors?|Two-color BFS on each component, reject same-color edge.
Merge accounts sharing email IDs.|Union emails in each record; group, sort and attach owner.
Recolor connected pixels of same starting color.|Stop early if color unchanged. BFS matching original region.
Answer ratio queries given consistent equations such as a/b=2.|Weighted graph with reciprocal arcs. Multiply ratios along path. Unknown → −1.
Shortest open path across square grid with diagonals, measured in cells.|Eight-direction BFS, starting distance one. Reject blocked endpoints.
Merge overlapping closed time ranges.|Sort by start. Extend tail while next start ≤ current end.
Add one interval to sorted disjoint ranges.|Copy earlier, coalesce overlaps, append later.
Fewest deletions for non-overlapping meetings, touching allowed.|Keep earliest finishing compatible meetings. Subtract kept count.
Fewest points hitting all closed ranges.|Sort by right endpoint. Place next point only if last point is left of current range.
Can you reach last index using nonnegative max jumps?|Track farthest reachable index, fail on first gap.
Minimum jumps to final reachable position.|Treat farthest next boundary as BFS layer and increment jumps at current boundary.
Find a starting station completing a fuel circuit.|If total negative fail. Reset start just after each negative running subtotal.
Split text into most parts with each symbol in one part.|Record last occurrence. Extend current end to latest needed index.
Partition card values into consecutive groups of length k.|Consume frequencies from smallest remaining value; fail on missing successor.
Minimum sweets with every child getting one and higher ratings beating neighbors.|Combine left and right increasing-run counts by maximum.
Return popcounts from zero through n.|dp[i]=dp[i>>1]+(i&1).
Count set bits of a nonnegative integer.|Repeatedly clear lowest set bit with n & (n−1).
Reverse exactly 32 bits.|Shift result left and append low bit 32 times.
Test positive power of two.|Check n>0 and n & (n−1) equals zero.
Add two signed 32-bit numbers with bit operations.|XOR partial sum, shift AND carry, mask to 32 bits each step then convert signed.
Count ways to climb n stairs by one or two.|ways[0]=ways[1]=1. Roll previous two totals.
Minimum fee to pass last stair starting at 0 or 1.|Cost to reach i is min of fees plus prior costs one or two back.
Largest sum of nonadjacent nonnegative entries.|Choose larger of skip and take plus best two positions back.
Nonadjacent sum when first and last touch.|Solve excluding first and excluding last. Handle singleton.
Fewest coins for a target with unlimited positive coins.|Initialize zero cost for zero, infinity elsewhere. Relax each possible last coin.
Number of unordered combinations for target with unlimited denominations.|Loop unique coins outside and totals increasing inside; dp[0]=1.
Longest strictly increasing subsequence length.|Maintain smallest tail per length with lower bound replacements.
Longest ordered subsequence shared by two strings.|Matching ends use diagonal+1. Otherwise maximum of skipping either end.
Can text split completely into dictionary words?|Mark reachable prefix ends from earlier reachable starts with dictionary match.
How many ordered positive sequences sum to target?|Loop totals outside and possible last value inside. dp[0]=1.
Count right/down paths on rectangle.|Each cell receives ways from above and left, start with one.
Right/down paths avoiding obstacles.|Set blocked states to zero before moving forward.
Cheapest right/down path on a cost grid.|Each cost plus lesser predecessor. Treat outside grid as infinity.
Can positive array split into equal sums?|Reject odd sum. Descending subset DP toward half total.
Fewest insertions, deletions and substitutions between strings.|Use prefix distance table. Initialize empty borders, then minimum of three edits.
Count sign assignments producing target sum.|Map running totals to counts. Branch plus and minus for each input including zero.
Count decodings into letters 1–26.|One digit must be nonzero. Pair must be 10..26. Add valid previous counts.
How many subsequences of source equal target?|Initialize empty target count one; update matching target lengths backward.
Is text an interleaving of two strings preserving both orders?|Validate total length, then prefix grid consuming one matching next character.
Max reward removing balloons where reward multiplies current adjacent values.|Pad ones, choose last popped per open interval, combine left and right optima.
Lowest path cost from top to base of a triangle.|Fold bottom up adding smaller adjacent child.
Minimum number of positive squares summing to n.|dp[0]=0. Try each square as last contribution.
Best stock profit with a one-day cooldown after each sale.|Track hold, sold and rest from prior day. Buy only from rest.
Longest contiguous segment shared by two arrays.|Equal pair extends diagonal length, unequal resets to zero. Track maximum.
Full text match with dot wildcard and star repeating previous atom zero or more times.|Memoize text and pattern indices. Star branches skip pair or consume matching character while staying.`.split('\n').map(x=>x.split('|'))
drills.push(...`From items(id,eco,low_sugar) select IDs where both flags are 1.|Use AND for independent requirements.
Users(id,referrer) include everyone except referrals from 7, even missing referrers.|Use IS NULL OR referrer<>7.
Cities(name,area,pop) return names with area≥500 or pop≥1M.|Use OR and test equality boundaries.
Views(author,viewer) list distinct authors opening their own post.|Filter equality, DISTINCT then order.
Posts(id,body) list IDs exceeding 120 characters.|SQLite length(body)>120.
Staff(id,name), badges(id,code). Show all staff with optional badge.|LEFT JOIN staff to badges on id.
Sales(sku,qty), catalog(sku,title). List sold titles and units per sale.|Join on unique catalog SKU without grouping.
Visits(id,uid), payments(visit). Count unpaid visits per user with at least one.|Use NOT EXISTS then group by uid.
Readings(day,temp) return dates warmer than previous calendar date.|Self-join on date(day,'-1 day') rather than previous available row.
Runs(machine,job,start,end) find mean duration per machine in numeric seconds.|AVG(end−start), exclude incomplete jobs.
Staff(id), awards(id,value). Return missing or below 500 awards.|LEFT JOIN then filter value<500 OR value IS NULL.
Pupils(id), courses(code), attempts(id,code). Count attempts for every pair.|CROSS JOIN first two, left join attempts on both then count matched ID.
Staff(id,boss) find manager IDs with ≥4 reports.|Group by nonnull boss and HAVING count(*)≥4.
Members(id), messages(uid,ok). Fraction successful per member including zeros.|Left join and COALESCE(AVG(1.0*ok),0).
Films(id,rating,genre). Find odd IDs excluding horror sorted by rating.|Modulo, inequality, descending rating with ID tie-break.
Lines(sku,units,price). Weighted realised price per SKU.|SUM(units*price)*1.0/NULLIF(SUM(units),0).
Team(project,uid), staff(uid,years). Mean experience by project.|Join on uid, AVG per project. Check duplicate assignments.
Users(id), signups(contest,uid). Percent of users per contest.|Count distinct uid divided by global user count times 100.0.
Search(term,position,score). Mean score/position and percent below 3 per term.|AVG(1.0*score/position) plus 100*AVG(CASE...). Require positive positions.
Orders(day,city,status,value). Paid and overall revenue per city-month.|Group by substr(day,1,7),city with conditional SUM.
Orders(id,uid,placed,requested). Percent with same-day request on first order.|Rank per user by placed,id. Filter rank 1 before averaging indicator.
Logins(uid,day). Fraction of users returning next day after first login.|Min date per user then correlated EXISTS on first day +1.
Teaching(teacher,subject,term). Number of different subjects per teacher.|COUNT(DISTINCT subject) grouped by teacher.
Events(day,uid). Daily unique users in 30 days ending 2026-04-30.|Filter Apr 1–30 inclusive then count distinct uid.
Sales(sku,yr,qty). Return all records in each SKU’s earliest year.|Compare year to partition minimum. Do not discard tied records.
Enrollment(course,uid). Courses reaching 10 unique learners.|HAVING COUNT(DISTINCT uid)>=10.
Follows(target,follower). Unique followers for each followed account.|Group by target and count distinct follower.
Readings(x). Greatest value occurring exactly once or NULL.|Use MAX over grouped singleton subquery.
Buyers(uid,sku), catalog(sku). Find users buying every catalog product with nonempty catalog.|Join catalog, compare distinct purchased count to catalog size.
Staff(id,boss,age). Return boss, direct report count and mean age.|Remove null bosses then group by boss.
Teams(uid,dept,primary_flag). Choose flagged department or sole department.|Window count by uid, filter flag=1 or count=1.
Sides(a,b,c). Label nondegenerate triangles.|Require all three strict pair-sum inequalities.
Logs(id,val). Values appearing in at least three adjacent records by ID order.|LAG 1 and 2 then compare both to current. DISTINCT outside.
Price(sku,day,price) one price per day. Price on Jan 31 with 99 default for future-only SKUs.|Distinct SKU list plus correlated latest eligible row and COALESCE.
Queue(pos,name,kg). Last person in consecutive boarding order within 600 kg.|Running sum ordered by position then filter and take greatest eligible pos.
Accounts(income). Count <20k, 20–50k and >50k including empty groups.|Use three COUNT(CASE WHEN ... THEN 1 END) expressions.
Staff(id,boss,pay). Find pay<40k with nonnull manager missing in staff.|Use correlated NOT EXISTS on boss ID.
Seats(id,name), consecutive from 1. Swap adjacent names, keep last odd.|CASE parity picks LEAD or LAG, default last to original.
Ratings(uid,movie,stars,day). Most active user and top average movie for May 2026, smallest IDs break ties.|Two ordered LIMIT 1 queries, use separate time filters.
Sales(day,amount) has rows every day. Seven-day rolling revenue after full first week.|Aggregate daily then use 6 PRECEDING through current and filter row number ≥7 outside.
Friends(a,b) undirected unique pairs. Highest degree user, smaller ID on tie.|UNION ALL both endpoint columns then count and order.
Policies(id,old,new,lat,lon). Sum new premiums with shared old value and unique location.|Two COUNT windows, partition separately by old and by lat,lon.
Staff(dept,name,pay). All employees in top three distinct pay levels per department.|DENSE_RANK descending by pay within department ≤3.
People(name). Standardize ASCII names to initial uppercase and rest lowercase.|Concatenate upper(substr(name,1,1)) and lower(substr(name,2)).
Patients(id,codes) space-delimited. Find any token starting DX1.|Prepend a space and test for a space followed by DX1 prefix.
Emails(id,address). Preview duplicate IDs for removal, preserving smallest ID.|ROW_NUMBER partition by address then select rn>1. Do not delete.
Payroll(pay). Return second distinct pay or NULL.|MAX(pay) below overall maximum.
Sales(day,item). Daily distinct count and ordered comma list.|Deduplicate and sort day,item upstream then group_concat by day in SQLite.
Orders(sku,day,qty). SKUs reaching 50 units in March 2026.|Filter half-open March dates then HAVING SUM(qty)>=50.
Accounts(email). Validate ASCII local part starting with letter then alphanumerics or dots and ending @class.in.|Use anchored regex ^[A-Za-z][A-Za-z0-9.]*@class[.]in$ in a regex-capable engine.
People(id), address(id,city). Show everyone including missing addresses.|Left join on person ID, inspect multiple addresses.
Payroll(pay). Nth distinct highest pay for positive N or NULL.|Rank distinct pay DESC and aggregate filtered result with MAX.
Scores(player,score). Rank without gaps preserving tied players.|DENSE_RANK over score descending.
Staff(id,boss,pay). Find workers earning above their own manager.|Self join employee.boss = manager.id then compare pay.
Users(email). Nonnull repeated addresses.|Filter nulls, group by email having count >1.
Clients(id), orders(cid). Return client IDs that never ordered.|NOT EXISTS with correlated client key.
Staff(dept,name,pay). Highest paid per department including ties.|Partition MAX then compare to original pay.
Trips(day,rider,driver,cancelled), users(id,banned). Cancellation fraction excluding either banned party.|Join users twice then filter both flags before averaging.
Traffic(id,visits). Return all rows in runs of ≥3 consecutive IDs each with ≥100 visits.|Filter first, group on id−row_number. Window count per island and retain whole runs.
Activity(uid,day). First day per active user.|MIN(day) GROUP BY uid.
Can positive integer weight split into two positive even parts?|Even and strictly greater than two. Test 2,4,5.
Compress a word longer than ten characters to endpoints and internal length.|Use first, str(len−2), last. Leave exactly ten unchanged.
Count projects receiving at least two yes votes among three voters.|Sum each binary row and count totals ≥2.
Given descending scores, count positive entries reaching kth score.|Use max(1,scores[k−1]) as cutoff.
How many disjoint 1×2 tiles fit a rectangle?|Floor area divided by two; snake traversal pairs adjacent cells.
Evaluate increment and decrement instructions from zero.|Each instruction adds 1 if it contains + and −1 otherwise.
Moves to center a unique token on 5×5 board by adjacent row or column swaps?|Manhattan distance from (2,2) zero-based.
Compare equal-length ASCII labels ignoring case and return −1,0,1.|Lowercase then subtract boolean comparisons.
Reorder plus-separated single digits numerically preserving plus signs.|Split, sort, join with +.
Uppercase first character without touching remaining text.|Uppercase first slice and append unchanged suffix.
Return EVEN or ODD for parity of distinct characters.|Size of set modulo two.
Minimum removals from adjacent same-color runs to leave no equal neighbors?|Sum length−1 for each run, or count equal adjacent pairs.
Small value triples and larger doubles each year. When does smaller strictly exceed larger?|Iterate until a>b. Assume positive starts.
Fewest moves to cover positive distance with steps 1–5.|Ceiling division (n+4)//5.
Cost of k items priced at multiples 1..k of base price. How much borrowing after savings?|max(0,base*k*(k+1)//2−savings).
Drop vowels including y, lowercase consonants and prefix each with dot.|Filter using a lowercase vowel set then join.
Fewest coins whose value strictly exceeds remaining pile?|Sort descending, stop when twice prefix exceeds total.
Can a hero defeat every opponent with strictly smaller requirement than current strength and nonnegative bonuses?|Sort by requirement and accumulate after each win.
Longest contiguous nondecreasing price streak?|Extend current count on ≥ previous else reset to one.
For each budget count affordable prices.|Sort once and use upper bound per budget.`.split('\n').map(x=>x.split('|')))
drills.splice(46,0,['Answer inclusive range sums for a fixed array after linear preprocessing.','Set P[0]=0 and P[i+1]=P[i]+a[i]. Query P[r+1]−P[l] in constant time.'])
