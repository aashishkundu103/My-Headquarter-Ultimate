"""Only run answers you wrote yourself. Usage: python check.py 1 answer.py"""
from pathlib import Path
import sys, runpy, json,copy
tasks=json.loads(Path(__file__).with_name('python-tests.json').read_text(encoding='utf8'))
if len(sys.argv)<2:
    for i,t in enumerate(tasks,1):print(i,t[0])
    sys.exit()
task=tasks[int(sys.argv[1])-1]
print(task[0],task[1])
if len(sys.argv)>2:
    solve=runpy.run_path(sys.argv[2])['solve']
    for x,y in task[4]:
        z=solve(copy.deepcopy(x))
        print('OK' if z==y else 'FAIL',x,'got',z,'expected',y)
        if z!=y:sys.exit(1)
