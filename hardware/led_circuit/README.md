# Current-limited red LED experiment

Date: December 30, 2026

**Status: physically demonstrated (student-reported illumination).** Reliable measurement and exact wiring verification pending.

## Components

Two nominal 1.2 V rechargeable NiCd cells (nominal 700 mAh each), two-cell holder, breadboard, red LED, nominal 220 Ω resistor and jumper wires.

## Intended circuit

```text
Pack + ─── [220 Ω] ─── Anode |>| Cathode ─── Pack −
```

The resistor and LED are in series. This is the intended schematic, not a reconstruction of verified physical wiring. Consult the [breadboard notes](../../learning/electronics/breadboard_connections/notes.md) before moving connections. Disconnect power when rewiring.

## Observation and limitations

The owner reported that the red LED illuminated. The low-battery multimeter displayed approximately 218 Ω for the resistor; this and cell readings are provisional. No physical current measurement, verified pack voltage, LED forward voltage or photograph of illumination is included here. Original component photographs remain outside the repository.

The [theoretical example](../../learning/electronics/resistor_networks/notes.md) estimates 1.82 mA at assumed 2.4 V supply and 2.0 V forward voltage. It is not a measured result. The 100 Ω, series pair and parallel pair examples were calculations only.

## Pending verification

Replace the multimeter battery, repeat readings and confirm cell polarity, holder wiring, resistor value and breadboard connections. Record a reliable open-circuit pack voltage and visually confirm the intended circuit before any additional powered experiment.
