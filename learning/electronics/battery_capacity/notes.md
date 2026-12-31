# Battery voltage and capacity

Session: December 30, 2026. Status: studied.

Voltage (V) is electrical potential difference. Current (A or mA) is charge flow per unit time. Capacity is the charge a battery can deliver under specified conditions, often in mAh; it is not the current that a battery always supplies.

700 mAh = 0.7 Ah. An ideal estimate at a constant 700 mA is 1 hour, or 2 hours at 350 mA. Real runtime depends on discharge rate, temperature, cell age and condition, cutoff voltage and circuit losses.

## Matching cells

Two identical nominal 1.2 V NiCd cells, each rated 700 mAh:

| Arrangement | Nominal voltage | Nominal capacity |
| --- | ---: | ---: |
| One cell | 1.2 V | 700 mAh |
| Series | 2.4 V | 700 mAh |
| Parallel (theoretical) | 1.2 V | 1400 mAh |

```text
Series:   (- A +)──(- B +)       outer terminals = total voltage
Parallel: A+ and B+ together; A- and B- together (conceptual)
```

Series combines voltage; the same current passes through both cells. Parallel combines capacity in a theoretical matched-cell case. Do not directly parallel unknown, mismatched or differently charged cells. Do not mix rechargeable and disposable cells, charge unknown cells, or short terminals. The 9 V battery is designated for the multimeter replacement, not the LED or unknown motor.

Actual pack voltage and usable capacity remain unverified. Check intact cell labels and holder wiring with a reliable meter before use.

[Meter procedure](../multimeter_operation/notes.md) · [Inventory](../../../hardware/hardware_inventory.md)
