"""Run host-only C++ tests, check the generated JS, and replay the demo."""
from pathlib import Path
import csv, io, json, random, shutil, subprocess, sys, tempfile
root = Path(__file__).resolve().parents[1]

def run(cmd, data=None):
    return subprocess.run(cmd, input=data, capture_output=True, text=True,
                          cwd=root, check=True).stdout

def compare():
    for command in ('g++', 'node'):
        if not shutil.which(command):
            sys.exit('For developer tests please install ' + command + ' or use the prebuilt HTML demo.')
    page = (root/'motor_control_lab.html').read_text(encoding='utf-8')
    js = page.split('<script>')[1].split('</script>')[0]
    assert '@@' not in page
    # Check program syntax. Test only the pure command rules without any browser.
    run(['node','--check'], js)
    rules = js[js.index('const fresh='):js.index('let s=fresh()')]
    demo = js[js.index('function demoAction('):js.index('function sample(')]
    test_js = rules + demo + """
const input = JSON.parse(require('node:fs').readFileSync(0,'utf8'));
const state = fresh();
let trace=[];
for(const [t,cmd] of input.entries()){
  if(t<94) {
    const a=demoAction(t+1);
    if(cmd[0]!==60*a.dir ||cmd[1]!==Number(a.linked)) throw Error('timeline changed');
  }
  step(state,cmd[0],!!cmd[1],!!cmd[2],!!cmd[3]);
  trace.push([state.target,state.output,state.missing,state.fault,state.lastSign,state.quiet]);
}
process.stdout.write(JSON.stringify(trace));
"""
    trial = [[60 if n<35 else -60,int(n<85),0,0] for n in range(1,95)]
    trial += [[0,1,0,0],[0,1,0,1]]
    rng=random.Random(442)
    for i in range(10000):
        k=i%200
        if k==0: v=[0,1,0,1]
        elif 10<=k<36: v=[90,1,0,0]
        elif 36<=k<79: v=[-85,1,0,0]
        elif 85<=k<98: v=[50,0,0,0]
        elif k==100: v=[0,1,0,1]
        else: v=[rng.randint(-101,101), int(rng.random()>.08),int(rng.random()<.013),int(rng.random()<.02)]
        trial.append(v)
    js_result=json.loads(run(['node','-e',test_js],json.dumps(trial)))
    with tempfile.TemporaryDirectory() as tmp:
        out=Path(tmp)/('check.exe' if sys.platform=='win32' else 'check')
        run(['g++','-std=c++11','-Wall','-Wextra','-pedantic','-Werror','-O2','tests/check.cpp','-o',str(out)])
        print(run([str(out)]),end='')
        inputs=''.join(' '.join(map(str,row))+'\n' for row in trial)
        native=[list(map(int,x.split())) for x in run([str(out),'replay'],inputs).splitlines()]
    assert native == js_result
    print('PASS  JavaScript and C++ states agree at all',len(trial),'steps')
    assert native[11][1]==60 and native[45][1]==0
    assert all(not v[1] for v in native[45:51]) and native[51][1]==-5
    assert native[83][1]==-60 and native[92][1]==-60
    assert native[93][1:4]==[0,10,2] and native[94][3]==2 and native[95][3]==0
    print('PASS  Forward, reversal delay, timeout, recovery and neutral reset')
    trace=io.StringIO()
    w=csv.writer(trace,lineterminator='\n')
    w.writerow('sim_ms,request_pct,accepted_pct,output_pct,link,missing_ticks,stop,reset,fault'.split(','))
    for n,(cmd,state) in enumerate(zip(trial[:94],native),1):
        w.writerow([50*n,cmd[0],state[0],state[1],cmd[1],state[2],cmd[2],cmd[3],state[3]])
    if '--export' in sys.argv:
        (root/'demo.csv').write_text(trace.getvalue(),encoding='utf-8')
    elif (root/'demo.csv').exists():
        assert trace.getvalue()==(root/'demo.csv').read_text(encoding='utf-8')
        print('PASS  Saved CSV matches a fresh simulation')
if __name__=='__main__':
    compare()
