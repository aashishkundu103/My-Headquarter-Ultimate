// Source additions and curriculum routing. Links open the external public source.
const studyOrder=masterChapters.slice().sort((a,b)=>a.module-b.module||a.id-b.id).map(c=>c.id)
const topicVideos={
 "Arrays":["pkYVOmU3MgA","DSA in Python — arrays and fundamentals"],
 "Strings":["T0u5nwSA0w0","NeetCode 150 — strings and sliding window"],
 "Hash & prefix":["RBSGKlAvoiM","Data Structures Easy to Advanced — hashing"],
 "Binary search":["_a6_BIFEwxM","NeetCode — binary search from scratch"],
 "Linked lists":["B31LgI4Y4DQ","C/C++ Data Structures — linked lists"],
 "Stacks & heaps":["RBSGKlAvoiM","Data Structures Easy to Advanced — stacks, queues & heaps"],
 "Trees":["B31LgI4Y4DQ","Data Structures — binary trees / BST"],
 "Backtracking":["REOH22Xwdkk","NeetCode — subsets and recursive backtracking"],
 "Graphs":["pkYVOmU3MgA","DSA in Python — graph data structures"],
 "Greedy & bits":["T0u5nwSA0w0","NeetCode 150 — greedy and bit manipulation"],
 "Dynamic programming":["oBt53YbR9Kk","Dynamic Programming — full course"],
 "Codeforces":["8jLOx1hD3_o","C++ Programming — beginner fundamentals"],
 "SQL":["HXV3zeQKqGY","SQL Tutorial — Full Database Course"]
}
const courseVideos=[
 ["GPVsHOlRBBI","Python, NumPy, Pandas and EDA (full course)"],
 ["26ls5lNiijk","Relational Database Design (full course)"],
 ["PSNXoAs2FtQ","Data Analyst Bootcamp (SQL, Excel, Power BI, Python)"],
 ["xxpc-HPKN28","Statistics — full university course"],
 ["pkYVOmU3MgA","DSA in Python (full course)"],
 ["RBSGKlAvoiM","Data Structures Easy to Advanced (full course)"],
 ["yK1uBHPdp30","Operating Systems Course for Beginners"],
 ["nk2CQITm_eo","StatQuest — Linear Regression"],
 ["PHsC_t0j1dU","Data Engineering Course"],
 ["V_xro1bcAuA","PyTorch for Deep Learning"],
 ["uHNOqKdqQas","Jenkins CI/CD in Production"],
 ["PSNXoAs2FtQ","Data Analyst Bootcamp — practical projects"]
]
const courseMap=[
 ["Semester 1","MCA102","Database Management System",[8,9,10,11,12,13,14,64,65,66]],
 ["Semester 1","MCA103","Operating Systems",[35,36,69,70]],
 ["Semester 1","MCA105","Data Structures",[24,25,26,27,28,29,67]],
 ["Semester 1","MCA302","Object Oriented Programming",[2,7,63]],
 ["Semester 1","MCA109","Data Science Foundation",[0,1,2,3,4,5,6,17,19,20,21,22,23]],
 ["Semester 1","MCA207","Machine Learning",[40,41,42,43,44,45,46,47]],
 ["Semester 1 · bridge","MCA107","Computer Programming",[0,1,2,3,4,7,63]],
 ["Semester 2","MCA201","Theory of Computation",[38,71]],
 ["Semester 2","MCA202","Software Engineering",[39,74,61]],
 ["Semester 2","MCA204","Artificial Intelligence",[32,38,72,53,56]],
 ["Semester 2","MCA205","Design and Analysis of Algorithms",[24,26,30,31,32,33,34,67,68]],
 ["Semester 2","MCA108","Computer Networks",[37,73]],
 ["Elective I","MCA212","Deep Learning",[53,54,55,78]],
 ["Elective I","MCA208","Cryptography & Network Security",[73,81]],
 ["Elective I","MCA209","Source Code Management",[39,59,82]],
 ["Elective I","MCA213","Cloud Computing",[48,49,50,51,52,75,80]],
 ["Semester 3","MCA203","Big Data Analytics and Business Intelligence",[15,16,17,18,48,49,50,51,52,75]],
 ["Semester 3","MCA303","IT Project Management",[39,74,76]],
 ["Semester 3","MCA312","Image & Video Processing",[54,77]],
 ["Semester 3","MCA391","Capstone Project",[17,46,57,58,59,62,76]],
 ["Elective II","MCA214","NLP and Language Models",[55,56,57,79]],
 ["Elective II","MCA305","Secure Coding",[61,81,85]],
 ["Elective II","MCA306","Build & Release Management",[59,82]],
 ["Elective II","MCA215","GPU Computing",[53,78,83]],
 ["Semester 4","MCA492","Industry Project Semester",[58,59,60,61,62,76]],
 ["Alternate Semester","MCA405","Ethical Hacking (authorized study only)",[81,85]],
 ["Alternate Semester","MCA406","Social Network Analysis",[31,84]],
 ["Alternate Semester","MCA493","Project",[58,62,76]]
]
function youtube(v,label){return link('▶ '+esc(label||v[1]),'https://www.youtube.com/watch?v='+v[0]+(v[2]?'&t='+v[2]+'s':''))}
function chapterVideos(c){
 let v=c.video||videos[c.old],b=courseVideos[c.module]
 let more=c.id===72?[["STjW3eH0Cik","MIT — Minimax and Alpha-Beta"]]:c.id===70?[["yK1uBHPdp30","Memory & file management",51629]]:c.id===67?[["B31LgI4Y4DQ","BST and data structures"]]:c.id===81?[["aFfeYlz90vw","Secure coding and web security"]]:c.id===79?[["ea2W8IogX80","RAG fundamentals"]]:[]
 return '<div class="resource-links">'+youtube(v)+(v[0]!==b[0]?youtube(b,'Full course · '+b[1]):'')+more.map(x=>youtube(x)).join('')+'</div>'
}
function bankDone(i){
 return !!D['b'+i]||(i>=200&&i<260?!!D['s'+(i-140)]:extraIndex[i]!==undefined&&!!D['p'+extraIndex[i]])
}
function labVideo(k,i){
 let t=k&&i>=18?bank[extraLabs[i-18][0]][1]:null
 return youtube(k?(topicVideos[t]||courseVideos[labStage(k,i)]):topicVideos.SQL)
}
function syllabusMap(){
 let semesters=[...new Set(courseMap.map(x=>x[0]))]
 return '<details class="card syllabus-map"><summary>Thapar MCA syllabus map • 28 course paths</summary><p>Mapped from the 2025-onwards scheme shared in this conversation. Elective availability and exam teaching may vary. Chapters cover major listed concepts; use the official detailed course outline for exam-specific depth.</p>'+semesters.map(s=>'<h3>'+esc(s)+'</h3>'+courseMap.filter(r=>r[0]===s).map(([_,code,name,ids])=>'<details class="inner card"><summary>'+esc(code+' · '+name)+' <small>'+ids.filter(i=>D['master'+i]).length+'/'+ids.length+'</small></summary>'+ids.map(i=>line(btn(esc(masterChapters[i].title),'masterOpen('+i+')','plain'),'Chapter '+(i+1),D['master'+i]?pill('Studied'):pill('Open'))).join('')+'</details>').join('')).join('')+'</details>'
}
function campusUpdate(){
 return card('<h3>2027 internship and campus evidence</h3><p>TIET CILP describes final-year campus recruitment and an MCA 16-week system-development project. It does not publish the complete 2028 MCA company/eligibility calendar here. Ask CILP directly about July 2027 internship NOC, attendance, MCA batches, CGPA and project timing. Do not assume every visiting company opens MCA.</p>'+link('TIET CILP official description','https://thapar.edu/academics/centerspages/introduction5')+'<details><summary>Application checklist</summary><p>10th, 12th, BCA and MCA marksheets, current CGPA, active backlog, batch year, degree/branch eligibility, registration deadlines, internship duration, joining window and college approval. Keep your own verified notice log below.</p></details>')
}
// These source links resolve to candidate reports; the exercises are independently worded.
let newReports=[
 ["TCS","Prime interview cycle · Digital result","2026","https://www.geeksforgeeks.org/interview-experiences/tcs-prime-interview-experience-april-2026/"],
 ["Infosys","Specialist Programmer · off-campus account","2026","https://www.geeksforgeeks.org/interview-experiences/infosys-specialist-programmer-interview-experience-9-lpa-off-campus/"],
 ["Virtusa","Junior Data Scientist · campus account","2026","https://www.geeksforgeeks.org/interview-experiences/virtusa-interview-experience-for-jr-data-scientist/"],
 ["Tredence","Data Analyst · campus account","2025","https://www.geeksforgeeks.org/interview-experiences/tredence-analytics-interview-experience-for-data-analyst/"],
 ["ION","Data Scientist · campus account","2025","https://www.geeksforgeeks.org/interview-experiences/ion-group-interview-experience-for-data-scientist-on-campus/"],
 ["Axtria","Data Analyst · experienced off-campus account","2025","https://www.geeksforgeeks.org/interview-experiences/axtria-interview-experience-off-campus/"]
]
for(let [a,b,c,d] of newReports){reports.push([a,b,c]);reportLinks.push(d)}
const sourceAdded=[
 [11,7,"Determine maximum value in a rectangular matrix; explain edge handling.","Track best from first value, nested iteration over rows and columns; O(mn), O(1). Negative-only input needs proper initialization; empty matrix state an explicit contract."],
 [11,3,"Find the most frequent character in a string. Define ties.","Build Counter, maintain max count, select lexicographically smallest tied character if required. O(n) expected; O(u) memory."],
 [11,5,"Parse a formatted timestamp string into a Python datetime.","from datetime import datetime; datetime.strptime('2026-04-01 00:00:00','%Y-%m-%d %H:%M:%S'). Use %Y for 4-digit year; decide timezone explicitly."],
 [11,50,"How do you inspect a particular Git commit?","Use git log --oneline to find hash and git show <hash>. For files at older revision use git show <hash>:path. git switch --detach <hash> to inspect working tree only if appropriate."],
 [11,64,"Explain EC2 compared with Lambda.","EC2 virtual servers with OS and service lifetime under your control; Lambda managed function execution per invocation with resource, duration and runtime limits. Choose by workload, latency, persistence and cost."],
 [12,3,"Compare dictionaries and sets with practical use cases.","Dict associates unique hashable keys to values; set stores unique hashable items. Expected O(1) membership on normal hash distribution. Set dedupes IDs; dict maps SKU to count."],
 [12,37,"How do stacks and queues differ? Give concrete applications.","Stack LIFO for undo/DFS/parentheses. Queue FIFO for BFS or job dispatch. deque supports efficient append/popleft; priority queue ordered by priority, not arrival."],
 [12,34,"Contrast linear and binary search and derive merge-sort complexity.","Linear O(n) no ordering needed. Binary O(log n) requires monotonic search predicate. Merge sort splits halves, merge Θ(n), T=2T(n/2)+n = Θ(n log n), O(n) extra array."],
 [13,69,"Reported RAG theme: explain retrieval-augmented generation. (Exact wording unavailable.)","Retrieve authorized relevant passages, rerank, construct bounded evidence context, generate grounded answer and cite. Evaluate recall@k, grounded accuracy, abstention and latency."],
 [13,23,"Reported probability theme: explain Bayes using a rare-positive classifier. (Practice variant.)","With 1% prevalence, 90% sensitivity and 5% false-positive rate, precision=.009/(.009+.0495)=15.38%. Base rate matters."],
 [13,31,"Reported string-DSA topic: design longest nonrepeating substring. (Practice variant, exact problem not given.)","Map character→last index, move left=max(left,last+1), track maximum width. Test repeated characters. O(n), O(alphabet)."],
 [14,32,"Largest amount held by two vertical boundaries (reported pattern).","Two pointers on endpoints; area=min(height[l],height[r])*(r-l). Dropping shorter endpoint preserves possibility of better capacity. O(n), O(1)."],
 [14,18,"Reported Power BI / SQL theme: build and reconcile business metrics. (Practice variant.)","Define fact grain, calendar dimension, explicit SUM measure, count distinct orders, check total against SQL. Validate filters, cancellations and time zone."],
 [14,21,"Estimate car count in Delhi using explicit assumptions (reported case theme).","Choose registered vs active cars; households × car-owning share × mean cars + commercial/nonresident segment if relevant. Show ranges and validate using official registration data, not invented exact count."],
 [15,39,"Implement a Sudoku solver for a given board, explaining backtracking.","Track rows, columns and 3×3 boxes; fill one empty cell with legal digit; undo on failure. MRV improves search; worst-case exponential. See graded Sudoku lab."],
 [15,7,"Reported pandas / matplotlib topic: clean and plot sales by category. (Practice variant.)","Parse numeric data, quarantine invalid rows, check grain and duplicate IDs, groupby category sum, plot sorted bars with units. Reconcile totals."],
 [15,20,"How would you decide whether a proposed cafe is viable? (Reported case theme.)","Define footfall × conversion × average bill × days; subtract variable and fixed costs; break-even covers fixed costs/(price−variable unit cost). Assess demand sensitivity, capacity and evidence."],
 [15,62,"Reported overstocking case: what data and actions are needed?","SKU-level demand, lead time, inventory age, promotions, service level; compute weeks of supply and sell-through. Test ordering policy against time splits; consider transfer, discount and supplier adjustment."],
 [16,10,"Reported SQL joins/grouping theme: count distinct purchasers by segment. (Practice variant.)","JOIN customer/order on key, filter paid, GROUP BY segment, COUNT(DISTINCT customer_id). Verify one-to-many dimensions, preserve zero groups with LEFT JOIN if needed."],
 [16,3,"What differences matter among list, tuple, set and dictionary?","List mutable ordered, tuple immutable ordered, set unique hashable elements, dict maps keys to values. Lists/tuples indexed, hashing requires hashability. Dict/set typical constant-time lookup; list membership linear."],
 [16,4,"Explain Python lambda with a sorting example.","lambda is an anonymous single-expression function. sorted(rows,key=lambda row:(-row['revenue'],row['id'])) orders descending revenue then ID. Prefer def for multi-step logic."],
 [16,50,"Reported Agile / DevOps topic: how do source control and iteration support delivery?","Small prioritized backlog, pull request with tests and review, CI pipeline, acceptance criteria, demo/feedback, monitor deployed version; rollback plan for regressions."]
]
for(const row of sourceAdded)reported.push(row.map(String))
exactReport[9]=34+11 // Tredence reported boundary-water pattern
exactReport[138]=34+14 // ION reported Sudoku
// Additional role evidence (not assumed to be open to MCA 2028).
employers.push(
 ["Google Intern","Intern","Customer and Partner Solutions Engineering Intern · Summer 2027","Bengaluru; penultimate-year bachelor’s/master’s in CS, software engineering, information systems or related technical field; coding and English. SQL/NoSQL and frontend are preferred. 10–12 weeks May–Aug 2027. MCA not explicitly named; confirm equivalence and college approval. Check immediately if still open.","https://www.google.com/about/careers/applications/jobs/results/139460656104383174-customer-and-partner-solutions-engineering-intern-bsms-summer-2027-english"],
 ["ION","Entry","Technical Product Analyst · 2027 Leadership Development Program","Official 2027 graduate product role in India: data analysis, metrics, dashboards, automation and product collaboration. The listing is a skill benchmark for a 2028 student; graduation-batch and MCA eligibility must be confirmed. The reported past campus criterion is not transferable.","https://iongroup.com/jobs/technical-product-analyst-2027-leadership-development-program-ion-group-india-83539ab9-431f-43e3-9179-f891eeb16db9/"],
 ["ZS Associates","Entry","Business Technology Solutions Associate · India","Official India associate role across Pune, Gurgaon, Noida, Bengaluru, Chennai. Prepare SQL, ETL, business cases and communication. Current listing degree, experience and batch requirements must be checked; not verified for MCA 2028.","https://jobs.zs.com/jobs/21994?lang=en-us"],
 ["Virtusa","Growth","Data Scientist · Chennai · July 2026 listing","Experienced DS role used as a long-term skill benchmark: data cleaning, modelling, forecasting, features and cross-functional delivery. Separate 2026 junior DS candidate report restricted that campus drive to CSE/AI; not evidence of MCA eligibility.","https://virtusapolaris.referrals.selectminds.com/jobs/data-scientist-79167"]
)
roleCases.push(
 ["Debug an ads dashboard that has delayed SQL metrics. Provide a customer-facing incident update.","Check timestamp lag, source completeness, timezone, query grain and cache age; reproduce with sample. Communicate impact, ETA, workaround and verification metrics without overclaiming."],
 ["Product feature usage fell despite more new users. How would you diagnose?","Define active/activation denominator, cohorts, instrumentation, segment by release/platform; verify missing events, compare exposure; design experiment, show impact ranges."],
 ["A KPI table is inconsistent after a dimension join. How do you fix it?","Verify grain, check dimension key duplication, enforce many-to-one join, reconcile paid revenue and counts, document exceptions and retest."],
 ["A classifier's recent performance has deteriorated. Explain the next steps.","Check delayed labels, data schema and distribution, cohort splits, baseline and score calibration. Identify drift vs feature bug, choose targeted retraining/rollback with validation."]
)
for(let m of [0,1,4,6,10])stages[m][2]+=",Google Intern"
for(let m of [1,2,3,7,11])stages[m][2]+=",ION,ZS Associates"
for(let m of [3,7,9,10])stages[m][2]+=",Virtusa"
