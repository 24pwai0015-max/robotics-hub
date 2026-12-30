"""Build the offline lab from the portable header and HTML template. Python 3.9+."""
from pathlib import Path
import json, re

root=Path(__file__).resolve().parents[1]
source=(root/'src/motion.h').read_text(encoding='utf-8')
rules=source.split('// BEGIN SHARED RULES\n')[1].split('// END SHARED RULES')[0]
sig='inline void step(Motion& s, int request, bool heartbeat, bool stop, bool reset)'
assert rules.startswith(sig)
# The shared body deliberately uses just integers, booleans and conditionals.
# No general-purpose C++ translation is attempted.
rules=rules.replace(sig, 'function step(s,request,heartbeat,stop,reset)').replace('int goal =','let goal =')
initial={key:int(val) for key,val in re.findall(r'int (\w+) = (-?\d+);',source.split('};')[0])}
assert len(initial)==6
html=(root/'tools/lab.template').read_text(encoding='utf-8')
html=html.replace('@@RULES@@',rules).replace('@@INITIAL@@',json.dumps(initial)).replace('@@SOURCE@@',json.dumps(source).replace('</','<\\/'))
(root/'motor_control_lab.html').write_text(html,encoding='utf-8')
