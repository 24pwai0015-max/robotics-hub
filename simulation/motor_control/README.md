# Single-motor control lab
Software only

**First run.** Open motor_control_lab.html in a browser and choose **Run demo**. No account, API key, motor or development tools are required. The demo starts a fresh simulated session. Save a previous CSV first if you want to keep it.

**Try a prediction.** After the link drops, will the last reverse command return when you restore the link? Test it with **Restore link**, then **Reset**. A new direction command is required to move again.

## What AI did

AI helped design the controller, write the tests and build a model you can inspect. The model follows explicit rules offline. The **AI handoff** button prepares a brief you can paste into ChatGPT or your coding assistant. It sends nothing automatically. The program has no network or motor interface.

## How the controller works

The model accepts a signed request between −100% and +100%. The sign sets direction. Each 50 ms step changes the output by up to five percentage points during ordinary motion. A reversal passes through zero and holds it for 300 ms before the sign can change. The brief hold is a design choice for this simulation. A spinning motor could keep moving after the output has reached zero.

A missing update prevents acceleration. Ten consecutive missing updates latch a timeout. A stop request or invalid command also forces output to zero. Only a connected reset with a zero request clears the fault. The caller clears old commands and requires a fresh direction request. The clock pauses when idle or latched. Buttons can trigger an additional step.

These are provisional software choices. Timing, power, pin assignments, currents, inertia, driver behavior, physical stopping and motor speed remain unverified. This project contains no firmware for flashing to a board.

## Reproduce the demo

| Simulated time | Observation from demo.csv |
| --- | --- |
| 0.60 s | Output reaches +60%. |
| 1.75 s | A reverse command arrives. |
| 2.30 s | Output reaches zero. |
| 2.60 s | The first reverse output is −5%. |
| 3.15 s | Output reaches −60%. |
| 4.20 s | Last valid update arrives. |
| 4.70 s | Tenth missed update. Output drops to zero and fault 2 latches. |

The shaft marker illustrates direction. Its speed has no calibrated relationship to RPM. The chart compares request and output. **Save CSV** exports up to 6,000 recent samples. The demo file records 94 simulation steps. Empty time before the run is drawn at zero.

- **request_pct** is the requested command at the source. **accepted_pct** is the latest accepted target. **output_pct** is the controller's current signed command.
- **link**, **stop** and **reset** use 0 for false and 1 for true. **missing_ticks** counts consecutive missed updates up to 10.
- **fault** uses 0 for clear, 1 for stop, 2 for timeout and 3 for invalid input. **sim_ms** counts simulated milliseconds.

## Check the evidence with Pandas

Run the following from this folder if you already have Pandas.

```python
import pandas as pd

df = pd.read_csv("demo.csv")
last_good = df.loc[df.link == 1, "sim_ms"].max()
cut = df.loc[df.fault == 2].iloc[0]
print("Milliseconds since last valid update", cut.sim_ms - last_good)
assert cut.sim_ms - last_good == 500
assert cut.output_pct == 0
```

## Develop the controller

The hardware-independent core lives in src/motion.h. The browser version is generated from the same small function. The generator only handles the intentionally shared C++ and JavaScript subset in that file. Check both versions after edits.

For the developer checks, use Python 3.9+, Node and a C++11 compiler named g++ available on PATH. From this folder run the following commands. On Windows, use py in place of python if that is your configured launcher.

```sh
python tools/build.py
python tests/verify.py
```

The tests compile a temporary executable, check all 40,401 pairs of integer targets, compare the C++ and JavaScript state on 10,096 steps, then compare the demo with the saved CSV. The results are reproducible using these commands. Use the optional --export switch only to regenerate demo.csv after an intentional change. The browser layout, physical circuitry and on-board behavior are outside these tests.

## Next milestone

Collect the exact controller board and driver module markings, the motor model and ratings, and the intended power source. See the [hardware inventory](../../hardware/hardware_inventory.md) for current evidence. With those details, the next deliverable is a component compatibility review followed by a board-specific implementation plan.
