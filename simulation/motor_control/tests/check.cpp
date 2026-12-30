#include "../src/motion.h"
#include <cassert>
#include <iostream>
#include <cstdlib>
using robotics_hub::Motion;
using robotics_hub::step;
static void run(Motion& s, int r, int n=1, bool link=true) {
  for(int i=0;i<n;++i) step(s,r,link,false,false);
}
static void ok(const char* name) { std::cout << "PASS  " << name << "\n"; }
int main(int argc, char**) {
  if (argc > 1) {
    Motion s;
    int r; bool link,stop,reset;
    while(std::cin >> r >> link >> stop >> reset) {
      step(s,r,link,stop,reset);
      std::cout<<s.target<<" "<<s.output<<" "<<s.missing<<" "<<s.fault<<" "<<s.lastSign<<" "<<s.quiet<<"\n";
    }
    return 0;
  }
#ifdef NDEBUG
#error Run the test suite with assertions enabled
#endif
  Motion s;
  run(s,0,25);
  assert(s.target==0 && s.output==0 && !s.fault); ok("Neutral start");
  run(s,58,11); assert(s.output==55); run(s,58,10); assert(s.output==58); ok("Bounded ramp and precise target");
  run(s,0,12); assert(s.output==0); ok("Normal ramp to zero");
  s=Motion{}; run(s,60,12); run(s,-60,12); assert(s.output==0 && s.quiet==0);
  for(int i=1;i<6;++i) {run(s,-60); assert(s.output==0 && s.quiet==i);}
  run(s,-60); assert(s.output==-5); run(s,-60,11); assert(s.output==-60); ok("Reversal waits 300 simulated ms at zero");
  run(s,100,12); assert(s.output==0); run(s,0,2); run(s,100,3); assert(s.output==0);
  run(s,100); assert(s.output==5); ok("Neutral command cannot bypass reverse hold");
  run(s,100,9,false); assert(s.output==5 && !s.fault); ok("No acceleration during brief signal loss");
  run(s,100,1,false); assert(s.output==0 && s.fault==2 && s.target==0); ok("Tenth missing heartbeat cuts output");
  run(s,100,60); assert(s.fault==2 && s.output==0); ok("Restoring link cannot restart motion");
  step(s,0,false,false,true); assert(s.fault==2);
  step(s,50,true,false,true); assert(s.fault==2);
  step(s,0,true,false,true); assert(s.fault==0 && s.output==0);
  run(s,0,8); assert(!s.output); run(s,10); assert(s.output==5); ok("Reset requires connection and neutral input");
  step(s,0,true,true,true); assert(s.fault==1 && s.output==0);
  run(s,50,25); assert(s.output==0 && s.fault==1); ok("Stop takes priority and latches");
  for(int bad : {-101,101,-99999,99999}) {
    s=Motion{}; run(s,20,6); run(s,bad); assert(!s.output && !s.target && s.fault==3);
  } ok("Invalid commands latch a fault");
  s=Motion{}; run(s,100,9,false); assert(!s.output && !s.fault);
  run(s,0); assert(!s.output && !s.missing); ok("Missing signal cannot initiate motion");
  s=Motion{};run(s,100,20);step(s,0,true,true,false);step(s,0,true,false,true);
  run(s,-100,5);assert(s.output==0);run(s,-100);assert(s.output==-5);ok("Stop and reset retain reverse protection");
  for(int a=-100;a<=100;a++) for(int b=-100;b<=100;b++) {
    s=Motion{}; run(s,a,22);
    assert(s.output==a);
    int last=a, zero=0;
    for(int t=0;t<48;t++) {
      int before=s.output;
      run(s,b);
      assert(std::abs(s.output-before)<=5 && std::abs(s.output)<=100 && !s.fault);
      if(s.output==0) ++zero;
      else {if(last*s.output<0) assert(zero>=6); zero=0; last=s.output;}
    }
    assert(s.output==b);
  } ok("All 40,401 integer target transitions converge within limits");
}
