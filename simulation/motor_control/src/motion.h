#pragma once

// Motor control lab. A host simulation of command logic, with no hardware I/O.
// Each call represents one simulated 50 ms tick. All timings and duty values
// are illustrative. The output is a signed request, not a speed measurement.
namespace robotics_hub {
struct Motion {
  int target = 0;
  int output = 0;
  int missing = 0;
  int fault = 0;      // 0 clear, 1 stop, 2 link loss, 3 invalid request
  int lastSign = 0;
  int quiet = 0;      // complete zero-output intervals, capped at 6
};

// The caller discards pending commands on a stop, fault or reset.
// A reset must arrive with a valid link and a neutral request.
// BEGIN SHARED RULES
inline void step(Motion& s, int request, bool heartbeat, bool stop, bool reset) {
  if (heartbeat) s.missing = 0;
  else if (s.missing < 10) s.missing += 1;

  if (stop) s.fault = 1;
  else if (s.fault == 0 && s.missing >= 10) s.fault = 2;
  else if (s.fault == 0 && heartbeat && (request < -100 || request > 100)) s.fault = 3;
  else if (reset && heartbeat && request == 0) s.fault = 0;

  if (s.fault != 0 || reset) {
    s.target = 0;
    s.output = 0;
    s.quiet = 0;
    return;
  }

  if (heartbeat) s.target = request;
  if (s.output == 0 && s.quiet < 6) s.quiet += 1;
  int goal = s.target;
  if (goal * s.lastSign < 0 && (s.output != 0 || s.quiet < 6)) goal = 0;
  // During a missing heartbeat, allow deceleration but never start or speed up.
  if (!heartbeat) {
    if (s.output == 0 || s.output * goal < 0) goal = 0;
    else if (s.output > 0 && goal > s.output) goal = s.output;
    else if (s.output < 0 && goal < s.output) goal = s.output;
  }
  if (goal > s.output + 5) s.output += 5;
  else if (goal < s.output - 5) s.output -= 5;
  else s.output = goal;
  if (s.output != 0) {
    s.lastSign = s.output > 0 ? 1 : -1;
    s.quiet = 0;
  }
}
// END SHARED RULES
}  // namespace robotics_hub
