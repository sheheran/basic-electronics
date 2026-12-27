# Chapter 2 — Foundations of DC Electronics

**Course:** Practical Electronics for Technicians and Installers<br>
**Duration:** 5 hours (300 minutes)<br>
**Prerequisite:** Chapter 1 — Basic Mathematics and Digital Logic<br>
**Status:** Teaching material for instructor review; web and PDF implementation to follow.

## Learning outcomes

At the end of this chapter, students should be able to:

- Explain voltage, current, resistance, charge flow and reference potential.
- Interpret DC circuit diagrams and identify nodes, branches and loops.
- Calculate current, voltage, resistance, power and energy.
- Analyse series, parallel and combined resistive networks.
- Design a basic voltage divider and calculate the effect of an attached load.
- Apply Kirchhoff's current and voltage laws to simple networks.
- Distinguish open circuits, short circuits, overloads and excessive voltage drops using expected measurements.
- Compare calculated and measured results in a supervised low-voltage circuit.

## Teaching schedule

| Section | Topic | Minutes |
|---|---|---:|
| 2.1 | Atomic structure and electric charge | 5 |
| 2.2 | Conventional current and electron flow | 10 |
| 2.3 | Voltage, current, resistance and electrical potential | 20 |
| 2.4 | Circuit structure and schematic symbols | 10 |
| 2.5 | Ohm's Law | 20 |
| 2.6 | Electrical energy and power | 20 |
| 2.7 | Series circuits | 15 |
| 2.8 | Parallel circuits | 15 |
| 2.9 | Series-parallel circuits | 20 |
| 2.10 | Voltage and current dividers | 25 |
| 2.11 | Kirchhoff's Current Law | 20 |
| 2.12 | Kirchhoff's Voltage Law | 25 |
| 2.13 | Open circuits, short circuits and overloads | 15 |
| 2.14 | Unintentional voltage drops | 15 |
| | Supervised practical exercises | 30 |
| | Assessment and discussion | 35 |
| | **Total** | **300** |

**Scope:** Unless otherwise stated, circuits are steady-state DC, sources and conductors are ideal, and resistors are linear. All worked examples are original. The schematic sketches specify topology and labels for the later web/PDF diagrams; rectangular resistor symbols are used. The 0 V node is a circuit reference, not necessarily protective earth. Numerical industrial examples are calculations, not laboratory instructions.

---

## 2.1 Atomic structure and electric charge

Electrical conduction in metals results from the net drift of mobile electrons under an applied electric field. Protons and neutrons are located in the atomic nucleus; electrons carry negative charge.

- **Conductors:** Relatively high conductivity, e.g. copper and aluminium.
- **Insulators:** Very low conductivity, e.g. PVC and glass.
- **Semiconductors:** Conductivity can be controlled, e.g. silicon.

Electric charge is measured in coulombs (C). For constant current:

$$
Q=It
$$

One ampere corresponds to one coulomb of charge passing a cross-section per second. Material properties, resistivity and temperature effects are covered in Chapter 4.

**References:** R1 §§1.1–1.2, printed p. 2; R2 Chapter 12 review, pp. 287–288.

## 2.2 Conventional current and electron flow

Direct current (DC) maintains a single direction, although its magnitude need not be constant. A battery or regulated DC supply establishes a potential difference between its terminals.

Conventional current is defined in the direction positive charge would move. In the metallic external circuit supplying a passive load, conventional current flows from positive to negative, while electrons drift in the opposite direction.

```text
              Conventional current I →
      ┌────────────────[ R ]─────────────────┐
      │         ← Electron drift             │
      │                                      │
      +                                      │
    ( DC source )                            │
      −                                      │
      └──────────────────────────────────────┘
```

*Figure 2.1 — Conventional current and electron flow along the top conductor of a DC circuit. Conventional current circulates clockwise; electron drift in the metallic external path is counterclockwise.*

For circuit calculations, use conventional current throughout. Electrons are not consumed by the resistor; energy is transferred to the resistor.

**References:** R1 §§1.1–1.3, pp. 2–3; R2 Chapter 12 review, pp. 287–288.

## 2.3 Voltage, current, resistance and electrical potential

| Quantity | Definition | Symbol | SI unit |
|---|---|---|---|
| Charge | Quantity of electric charge | Q | Coulomb (C) |
| Current | Rate of charge transfer | I | Ampere (A) |
| Voltage | Electric potential difference between two points | V | Volt (V) |
| Resistance | Opposition to conduction, quantified by voltage/current for a linear resistor | R | Ohm (Ω) |
| Energy | Energy transferred or converted | E | Joule (J) |

For constant current and a fixed potential difference:

$$
I=\frac{Q}{t},\qquad V=\frac{E}{Q},\qquad R=\frac{V}{I}
$$

Voltage exists between two points. A node voltage is expressed relative to a chosen reference node.

$$
V_{AB}=V_A-V_B
$$

**Worked example:** A node A is at 12 V and node B at 4 V relative to 0 V.

$$
V_{AB}=12-4=8\ \mathrm{V},\qquad V_{BA}=-8\ \mathrm{V}
$$

A current of 0.5 A passing for 20 s transfers:

$$
Q=0.5\times20=10\ \mathrm{C}
$$

A source's electromotive force (EMF) represents energy supplied per unit charge. A real source's terminal voltage can fall under load because of internal resistance.

**References:** R1 §§1.1, 1.3–1.5, pp. 2–5; R2 Chapter 12 review, pp. 287–288.

## 2.4 Basic circuit structure and schematic symbols

A circuit consists of a source, conducting paths and a load. Switches and protective devices control or interrupt current.

- **Node:** Electrically connected points treated as one potential in an ideal conductor.
- **Branch:** A path between two nodes, containing one or more elements.
- **Loop:** A closed path through the circuit.
- **Polarity:** Reference orientation for a voltage measurement.
- **Reference node:** The node assigned 0 V.

```text
                         S1 closed
         ┌───────────o──o──────────[ R1 ]──────┐
         │                          Load      │
         +                                    │
       ( Vₛ )                                 │
         −                                    │
         └─────────────────●──────────────────┘
                           0 V
```

*Figure 2.2 — Complete source-switch-load circuit.*

| Symbol to illustrate in the web/PDF | Function |
|---|---|
| DC cell/battery (long and short plates) | DC source |
| Resistor (rectangle) | Load or current limiting |
| Open/closed switch | Interrupts/completes a path |
| Fuse (label F1) | Overcurrent protective element |
| Wire and filled junction dot | Electrical connection |
| Crossing wires without a junction | No electrical connection |
| 0 V reference | Circuit potential reference |
| Voltmeter, ammeter (circle V or A) | Measurement |

A voltmeter is connected across two nodes. An ammeter is inserted in series with the intended current path. Resistance is measured with the circuit de-energized, and components isolated where parallel paths would affect the result. See supervised practical section for precautions.

**References:** R1 §2.1, p. 52; R2 Chapter 12 review, pp. 287–288.

## 2.5 Ohm's Law

For an ohmic element at substantially constant physical conditions (particularly temperature), voltage is directly proportional to current:

$$
\boxed{V=IR}
$$

$$
I=\frac{V}{R},\qquad R=\frac{V}{I}
$$

The voltage-current characteristic of a linear resistor is a straight line through the origin. Resistance is the slope when voltage is plotted vertically against current.

| I (mA) | 0 | 2 | 4 | 6 | 8 | 10 |
|---|---:|---:|---:|---:|---:|---:|
| V (V), R = 1 kΩ | 0 | 2 | 4 | 6 | 8 | 10 |

```text
 V (V)
 10 │                         ●
  8 │                    ●
  6 │               ●
  4 │          ●
  2 │     ●
  0 ●─────┴────┴────┴────┴────┴── I (mA)
    0     2    4    6    8   10
```

*Figure 2.3 — V–I characteristic of a 1 kΩ resistor. In the implementation use correctly spaced axes and a continuous straight line.*

**Example A — Calculate current.** A 2.2 kΩ resistor is connected to 24 V.

$$
I=\frac{24}{2200}=0.01091\ \mathrm{A}=10.91\ \mathrm{mA}
$$

**Example B — Calculate resistance.** A resistive test load must draw 50 mA at 12 V.

$$
R=\frac{12}{0.05}=240\ \Omega
$$

The resistor's power rating must then be checked (Section 2.6); the calculated resistance alone is not sufficient.

**Application:** Checking expected relay-coil DC resistance behaviour, current drawn by a resistive load and excessive wiring resistance. Motors, diodes and transistors are not generally modelled as constant resistors.

**Interactive demonstration:** Adjust V and R with positive R; display I and power, and update the V–I line. Compare a calculated value with a measured value. Do not label a linear resistor model as a semiconductor simulator.

**References:** R1 §1.13, p. 18; R2 Chapter 12 review, p. 287.

## 2.6 Electrical energy, power and Watt's Law

Electrical power is the rate of energy transfer. For constant DC voltage and current:

$$
\boxed{P=VI}
$$

Using Ohm's Law for a resistor:

$$
P=I^2R=\frac{V^2}{R}
$$

Electrical energy over a constant-power operating interval:

$$
E=Pt=VIt
$$

| Unit | Conversion |
|---|---|
| Watt (W) | 1 J/s |
| Kilowatt (kW) | 1000 W |
| Watt-hour (Wh) | 3600 J |
| Kilowatt-hour (kWh) | 1000 Wh = 3.6 MJ |

### Example A — DC power and energy

A 24 V control device draws 0.75 A for 8 hours.

$$
P=24\times0.75=18\ \mathrm{W}
$$

$$
E=18\times8=144\ \mathrm{Wh}=0.144\ \mathrm{kWh}
$$

### Example B — Resistor power rating

For the 240 Ω load calculated in Section 2.5:

$$
P=\frac{12^2}{240}=0.6\ \mathrm{W}
$$

A 0.25 W resistor is unsuitable. A 1 W nominal resistor is a candidate, subject to its datasheet, ambient temperature, mounting and derating; a higher rating may be appropriate.

### Example C — Supply loading

A 24 V DC supply powers three loads drawing 0.8 A, 0.4 A and 0.3 A simultaneously.

$$
I_T=1.5\ \mathrm{A},\qquad P_T=24\times1.5=36\ \mathrm{W}
$$

The supply must support normal load, starting/transient demand and specified environmental derating. A 24 V, 2 A supply has 48 W nominal capacity, but suitability depends on those conditions.

Power absorbed by resistors appears principally as heat. This is why undesired resistance in terminals and wiring matters. Power delivered and power absorbed should balance in an ideal steady-state circuit.

**References:** R1 §§3.1–3.2, p. 176, and §3.4, p. 178; R2 §13.1, p. 292, and §13.1.2, p. 293.

## 2.7 Series circuits

In a series connection the same current passes through every component. Voltage drops are proportional to resistance.

```text
                     I →
      ┌─────[ R1 = 1 kΩ ]─────[ R2 = 2 kΩ ]─────┐
      │         + V1 −             + V2 −       │
      +                                         │
    ( 12 V )                                    │
      −                                         │
      └────────────────────●────────────────────┘
                           0 V
```

*Figure 2.4 — Two series resistors.*

$$
R_T=R_1+R_2+\cdots+R_n
$$

$$
I_T=I_1=I_2=\cdots=I_n
$$

$$
V_S=V_1+V_2+\cdots+V_n,\qquad V_n=IR_n
$$

### Worked example

$$
R_T=1000+2000=3000\ \Omega
$$

$$
I=\frac{12}{3000}=4\ \mathrm{mA}
$$

$$
V_1=0.004\times1000=4\ \mathrm{V},\qquad
V_2=0.004\times2000=8\ \mathrm{V}
$$

Check: 4 V + 8 V = 12 V. Power: 16 mW + 32 mW = 48 mW, equal to source power.

If either resistor becomes open, the entire series current stops. The voltage across the open point may still be nonzero.

**References:** R1 §1.14, pp. 18–19; R2 Chapter 12 review, p. 287.

## 2.8 Parallel circuits

Parallel branches share the same pair of nodes and therefore the same voltage. Total current is the sum of the branch currents.

```text
          I_T →
      ┌───────────●─────────────────●
      │           │                 │
      +        I1 ↓              I2 ↓
    ( 12 V ) [ R1 = 1 kΩ ]      [ R2 = 2 kΩ ]
      −           │                 │
      └───────────●─────────────────●
                  0 V
```

*Figure 2.5 — Two parallel resistors.*

$$
V_S=V_1=V_2=\cdots=V_n
$$

$$
I_T=I_1+I_2+\cdots+I_n
$$

$$
\frac{1}{R_T}=\frac{1}{R_1}+\frac{1}{R_2}+\cdots+\frac{1}{R_n}
$$

For exactly two resistors:

$$
R_T=\frac{R_1R_2}{R_1+R_2}
$$

### Worked example

$$
R_T=\frac{1000\times2000}{1000+2000}=666.67\ \Omega
$$

$$
I_1=12\ \mathrm{mA},\qquad I_2=6\ \mathrm{mA}
$$

$$
I_T=18\ \mathrm{mA}
$$

The equivalent resistance is less than the smallest positive branch resistance. Adding a parallel load increases total current for a fixed ideal supply voltage. An open branch does not interrupt the remaining branches.

**Application:** Sensors, controllers and indicators on a shared 24 V supply (provided their ratings and supply capacity are appropriate).

**Interactive demonstration:** Switch between series and parallel using the same resistor values. Show total resistance, voltage and current for each branch.

**References:** R1 §1.16, pp. 19–20; R2 Chapter 12 review, pp. 287–288.

## 2.9 Series-parallel circuits

Reduce the network in stages, calculate total current and work backwards to obtain individual voltage drops and currents.

```text
             R1 = 1 kΩ
      ┌────────[ R1 ]────────● A────────────●
      │                      │              │
      +                 [ R2 = 2 kΩ ]  [ R3 = 2 kΩ ]
    ( 12 V )                 │              │
      −                      │              │
      └──────────────────────●──────────────●
                             0 V
```

*Figure 2.6 — R1 in series with the parallel combination of R2 and R3.*

### Worked example

1. Reduce the parallel portion:

$$
R_{23}=\frac{2000\times2000}{2000+2000}=1000\ \Omega
$$

2. Calculate total resistance and current:

$$
R_T=R_1+R_{23}=2000\ \Omega
$$

$$
I_T=\frac{12}{2000}=6\ \mathrm{mA}
$$

3. Calculate the voltage at A:

$$
V_{R1}=0.006\times1000=6\ \mathrm{V}
$$

$$
V_A=12-6=6\ \mathrm{V}
$$

4. Find branch currents:

$$
I_2=I_3=\frac{6}{2000}=3\ \mathrm{mA}
$$

5. Check: the branch currents sum to 6 mA; each complete loop has a 12 V supply and 12 V of drops.

### Analysis method

```mermaid
flowchart TD
  A[Identify nodes and branches] --> B[Reduce series or parallel groups]
  B --> C[Calculate equivalent resistance]
  C --> D[Calculate source current]
  D --> E[Work backwards to branch currents and voltages]
  E --> F[Check KCL, KVL and power balance]
```

**References:** R1 §§1.14–1.16 and combined-network examples, pp. 18–22.

## 2.10 Voltage and current divider circuits

### A. Voltage divider

A resistive voltage divider produces a fraction of an input voltage. The output is measured across the lower resistor relative to the reference node.

```text
           +12 V input
                │
           [ R1 = 3 kΩ ]
                │
                ●────────── Vout
                │
           [ R2 = 1 kΩ ]
                │
               0 V
```

*Figure 2.7 — Unloaded voltage divider.*

For negligible output load:

$$
I=\frac{V_{in}}{R_1+R_2}
$$

$$
\boxed{V_{out}=V_{in}\frac{R_2}{R_1+R_2}}
$$

**Example — 12 V to 3 V signal scaling.**

$$
V_{out}=12\frac{1000}{3000+1000}=3\ \mathrm{V}
$$

The divider current is 3 mA. R1 dissipates 27 mW and R2 dissipates 9 mW.

### Loaded voltage divider

```text
           Vin
            │
          [ R1 ]
            │
            ●─────────●──── Vout
            │         │
          [ R2 ]    [ RL ]
            │         │
            ●─────────●──── 0 V
```

*Figure 2.8 — An attached load is in parallel with R2.*

$$
R_{eq}=R_2\parallel R_L=\frac{R_2R_L}{R_2+R_L}
$$

$$
V_{out}=V_{in}\frac{R_{eq}}{R_1+R_{eq}}
$$

Attach a 1 kΩ load to the previous example.

$$
R_{eq}=1000\parallel1000=500\ \Omega
$$

$$
V_{out}=12\frac{500}{3000+500}=1.714\ \mathrm{V}
$$

The output has fallen from 3 V to 1.714 V. Divider output resistance (with the ideal input source set to zero) is R1 ∥ R2 = 750 Ω. This explains why a low-impedance load changes the divider voltage.

**Application:** Signal attenuation and voltage sensing. A simple divider is not a regulated power supply. For actual ADC interfacing, verify input range, reference, impedance, source impedance requirements, tolerances, transients and protection.

### B. Current divider

In a parallel network, current preferentially flows through the lower-resistance branch.

For two branches with total current I_T:

$$
I_1=I_T\frac{R_2}{R_1+R_2},\qquad
I_2=I_T\frac{R_1}{R_1+R_2}
$$

These follow by combining the parallel equivalent resistance with Ohm's Law. For any number of positive resistive branches:

$$
I_k=I_T\frac{1/R_k}{\sum_j 1/R_j}
$$

**Example:** 30 mA enters a 1 kΩ and 2 kΩ parallel network.

$$
I_1=30\frac{2000}{3000}=20\ \mathrm{mA}
$$

$$
I_2=30\frac{1000}{3000}=10\ \mathrm{mA}
$$

The common voltage is 20 V. The lower resistance carries twice the current.

**Interactive demonstration:** Adjust R1, R2 and a switchable load RL; display unloaded and loaded output, branch currents and resistor power. Use positive finite resistance values and label the unloaded state distinctly.

**References:** R1 §1.15, p. 19; §1.16, pp. 19–20 (parallel relationships used to derive current division). The loaded-divider example is original.

## 2.11 Kirchhoff's Current Law (KCL)

Conservation of charge requires that the total current entering an ordinary DC junction equals the total leaving it.

$$
\boxed{\sum I=0}
$$

Choose a sign convention: entering currents positive, leaving currents negative.

```text
                       I1 = 2.4 A
                            ↓
                            │
          I2 = 0.6 A →──────●──────→ I3 = 1.8 A
                            │
                            ↓
                           I4
```

*Figure 2.9 — Current balance at a junction.*

### Worked example A — Unknown branch current

$$
2.4+0.6-1.8-I_4=0
$$

$$
I_4=1.2\ \mathrm{A}
$$

### Worked example B — Node voltage using KCL

```text
    +12 V ───[ R1=2 kΩ ]───● A───[ R3=1 kΩ ]─── 0 V
                           │
                       [ R2=2 kΩ ]
                           │
                          +6 V
```

*Figure 2.10 — Node A connected to two fixed voltage rails and a reference node.*

Take currents leaving A as positive.

$$
\frac{V_A-12}{2000}+\frac{V_A-6}{2000}+\frac{V_A}{1000}=0
$$

Multiply by 2000:

$$
V_A-12+V_A-6+2V_A=0
$$

$$
4V_A=18,\qquad \boxed{V_A=4.5\ \mathrm{V}}
$$

Currents from the 12 V and 6 V rails into A are 3.75 mA and 0.75 mA respectively. Current from A to the reference node is 4.5 mA. Both sides balance. A negative result under the assumed direction means actual conventional current flows in the opposite direction.

**Application:** Determine missing branch current, check shared supply loading and locate deviations in a known resistive network.

**References:** R1 §2.2, p. 53; §2.4, p. 55.

## 2.12 Kirchhoff's Voltage Law (KVL)

For the lumped steady-state DC circuits considered here, the signed sum of voltage changes around a closed loop is zero.

$$
\boxed{\sum V=0}
$$

For a source feeding resistive loads:

$$
+V_S-IR_1-IR_2-\cdots-IR_n=0
$$

| Traversal | Contribution |
|---|---|
| Source from − to + | +V_S |
| Source from + to − | −V_S |
| Resistor in direction of conventional current | −IR |
| Resistor opposite conventional current | +IR |

### Worked example A — Single loop

```text
                     I →
      ┌────────[ R1 = 2 kΩ ]───[ R2 = 4 kΩ ]────┐
      │                                         │
      +                                         │
    ( 18 V )                                    │
      −                                         │
      └─────────────────────────────────────────┘
```

*Figure 2.11 — Traverse clockwise through the supply and resistors.*

$$
18-2000I-4000I=0
$$

$$
I=3\ \mathrm{mA},\quad V_1=6\ \mathrm{V},\quad V_2=12\ \mathrm{V}
$$

Check: 18 − 6 − 12 = 0.

### Worked example B — Two-loop network

```text
           R1 = 1 kΩ           R2 = 1 kΩ
      ┌──────[ R1 ]──────●──────[ R2 ]──────┐
      │                  │                  │
      +                  │                  +
    ( 12 V )        [ R3 = 2 kΩ ]        ( 6 V )
      −              ↓ (I1−I2)              −
      │                  │                  │
      └──────────────────●──────────────────┘
                         0 V

           I1 clockwise        I2 clockwise
```

*Figure 2.12 — Shared resistor R3 carries the algebraic difference of the clockwise mesh currents.*

Left loop:

$$
12-1000I_1-2000(I_1-I_2)=0
$$

Right loop (traverse R2 left to right and 6 V source from + to −):

$$
-6-1000I_2-2000(I_2-I_1)=0
$$

Using mesh currents in mA and resistances in kΩ:

$$
3I_1-2I_2=12
$$

$$
-2I_1+3I_2=-6
$$

Solving the simultaneous equations:

$$
I_1=4.8\ \mathrm{mA},\qquad I_2=1.2\ \mathrm{mA}
$$

$$
I_{R3}=I_1-I_2=3.6\ \mathrm{mA}
$$

The common node voltage is 7.2 V. Check both loops: 12 − 4.8 − 7.2 = 0 and 7.2 − 1.2 − 6 = 0.

This example is for circuit analysis or an ideal mathematical demonstration only. It is not an instruction to connect two bench supplies; a real source may not accept reverse current.

**Interactive demonstration:** Step through one clockwise loop using labels and highlight voltage rises/drops. Optionally reveal the two-loop equations step by step. No general-purpose solver is necessary.

**References:** R1 §2.2, pp. 53–54; §2.3, p. 54; §2.4, p. 55.

## 2.13 Open circuits, short circuits and overloads

| Condition | Electrical behaviour | Typical symptom |
|---|---|---|
| Normal | Intended current and voltage | Correct operation |
| Open circuit | Interrupted path; no steady-state current through that path | Inoperative load; voltage can remain across the break |
| Short circuit | Unintended very low-resistance path | Excessive current, current limiting or protective-device operation |
| Overload | Load demand exceeds rated current or thermal capacity without necessarily forming a short | Heating, voltage sag or shutdown |

```text
 Normal               Open                 Shorted load
 + ──[ R ]── −        + ──o  o──[R]── −    + ──●──[R]──●── −
                                              │       │
                                              └───────┘
```

*Figure 2.13 — Circuit fault models. The + and − signs are source terminals; the short is a conceptual schematic, not a laboratory connection.*

### Worked example — Comparing circuit states

A hypothetical 12 V source is represented by an ideal 12 V source in series with 0.5 Ω internal resistance. A 12 Ω load draws:

$$
I_{normal}=\frac{12}{0.5+12}=0.96\ \mathrm{A}
$$

With the load path open, current becomes 0 A. With an ideal short replacing the load, the same simplified source model predicts:

$$
I_{short}=\frac{12}{0.5}=24\ \mathrm{A}
$$

This is only a theoretical fault-current estimate, not a test. Real supplies can limit or disconnect current, fuse operation depends on time-current characteristics, and batteries can be especially hazardous if shorted.

For an illustrative overload, a 24 V supply rated at 1 A is asked to serve a load requiring 1.5 A at nominal voltage. The requested load exceeds the 24 W nominal rating; actual voltage and current depend on the supply response.

**Troubleshooting approach:**

1. Identify the expected supply voltage and load current from ratings or a known-good circuit.
2. On the approved training circuit, compare supply and load-terminal voltages.
3. De-energize before continuity or resistance checks.
4. Identify whether the problem is an interrupted path, excessive current demand or unwanted series/shunt resistance.

Do not intentionally short a supply or defeat protection. Circuit protection devices are addressed in Chapter 4; detailed fault diagnosis is in Chapter 12.

**References:** R2 Chapter 12 review, p. 287; Chapter 13 contents lists §§13.3.1, 13.3.3 and 13.3.5. Those full subsections are not included in the uploaded extract. R1 §§1.13–1.16 support the underlying resistive calculations.

## 2.14 Unintentional voltage drops

A real cable, connector or contact has resistance. When current passes through it, an unwanted voltage drop occurs, reducing the voltage available to the load.

$$
V_{drop}=IR_{path},\qquad P_{loss}=I^2R_{path}
$$

For a two-wire DC circuit, include both supply and return conductors. Assuming equal lengths, cross sections and uniform conductor resistivity:

$$
R_{cable}=\frac{2\rho L}{A}
$$

L is the one-way length, A is the conductor cross-sectional area and ρ is resistivity, with consistent units. Detailed material calculations belong to Chapter 4. Add contact and other series resistances as applicable.

```text
 Supply +24 V ──[ Rforward ]────●─── Load +
                                 │
                               [ Load ]
                                 │
 Supply 0 V ────[ Rreturn ]─────●─── Load −
```

*Figure 2.14 — Voltage drop along the supply and return paths.*

### Worked example A — Remote 24 V device

A hypothetical cable has 0.15 Ω on each conductor. The device draws a measured 2 A.

$$
R_{path}=0.15+0.15=0.30\ \Omega
$$

$$
V_{drop}=2\times0.30=0.60\ \mathrm{V}
$$

$$
V_{load}=24-0.60=23.40\ \mathrm{V}
$$

$$
P_{loss}=2^2\times0.30=1.20\ \mathrm{W}
$$

$$
\%\,V_{drop}=\frac{0.60}{24}\times100=2.5\%
$$

Whether the drop is acceptable depends on load operating-voltage requirements, transient current and the applicable installation design requirements. No universal percentage is specified here.

### Worked example B — High-resistance connector

A connector shows 0.4 V drop at a measured 2 A.

$$
R_{contact}=\frac{0.4}{2}=0.20\ \Omega
$$

$$
P_{loss}=0.4\times2=0.8\ \mathrm{W}
$$

Even modest power dissipated in a small contact area can cause localized heating. A poor terminal connection may work without load but exhibit voltage drop when the device draws current.

Measure voltage at both ends under representative, permitted load conditions on the approved trainer, and compare the forward and return path drops separately.

**Interactive demonstration:** Adjust path resistance and load current in a DC model; show voltage at the load, percentage drop and heating loss. Limit inputs so the chosen source/load model remains valid. Explain that the current is a specified measured input, not a prediction of a real motor or converter.

**References:** R1 §1.6, p. 5; R2 §13.1.2, p. 293 (resistive losses and unwanted resistance); §13.3.4 is listed in the contents but its full text is outside the supplied extract.

---

## Supervised laboratory exercises — 30 minutes

Use an isolated, instructor-approved 5 V DC bench training supply with a current limit of 30 mA, a breadboard, 1 kΩ and 2 kΩ resistors rated at least 0.25 W, and a suitable fused multimeter. These exercises use only resistive loads; no mains, batteries capable of high fault current, motors, intentional shorts or high-voltage equipment.

Before each circuit change, switch off the supply. For current measurements use the correct fused input and range, insert the meter in series with power off, and never connect it across the supply while current mode is selected. Return the lead to the voltage/resistance input after measuring current. Resistance/continuity tests require de-energized circuits. Use the actual instrument's manual. See R3.

| Activity | Connection | Expected values | Time |
|---|---|---|---:|
| Ohm's Law | 1 kΩ across 5 V | I = 5 mA, P = 25 mW | 5 min |
| Series | 1 kΩ + 2 kΩ | I = 1.667 mA; V1 = 1.667 V; V2 = 3.333 V | 7 min |
| Parallel | 1 kΩ ∥ 2 kΩ | I1 = 5 mA; I2 = 2.5 mA; IT = 7.5 mA | 7 min |
| Divider | Upper 2 kΩ, lower 1 kΩ; then 1 kΩ load across lower resistor | 1.667 V unloaded; 1.000 V loaded | 7 min |
| Discussion | Compare results and identify causes of deviation | Tolerance, supply variation, meter effects and connections | 4 min |

Record actual source voltage, nominal resistor values, calculated and measured results, and percentage difference where the expected value is nonzero.

$$
\%\,\text{difference}=\frac{|x_{measured}-x_{expected}|}{|x_{expected}|}\times100
$$

The instructor should demonstrate the required meter operation before learner measurements; Chapter 3 covers instruments in greater detail.

## Assessment and discussion — 35 minutes

Questions: 25 minutes. Review: 10 minutes. Suggested marks: 20, two marks per question unless specified. Ask students to show calculations and units.

1. Explain conventional current and electron drift in a metallic external DC circuit.
2. A 12 V voltage is applied across 1.5 kΩ. Find the current.
3. A 24 V DC device draws 0.5 A for three hours. Calculate power and energy in Wh.
4. Two series resistors, 100 Ω and 200 Ω, are connected across 9 V. Calculate total resistance and both voltage drops.
5. 300 Ω and 600 Ω resistors are connected in parallel across 12 V. Find equivalent resistance and total current.
6. A 1 kΩ resistor is connected in series with two parallel 2 kΩ resistors. Find total resistance and current at 10 V.
7. A divider has a 12 V input, upper 2 kΩ and lower 1 kΩ resistors. Find output with no load; recalculate with a 1 kΩ load.
8. A node receives 3.5 A and 1.0 A. One branch carries 2.8 A out. Find the remaining outgoing branch current.
9. A 15 V loop contains 1 kΩ and 2 kΩ resistors in series. Use KVL to calculate current and both drops.
10. A remote 24 V device draws 2 A through 0.4 Ω combined path resistance. Find the load voltage and power dissipated in the path. Explain why a measured voltage at the source alone is insufficient.

### Answer key (instructor; reveal-after-answer in web version)

| Q | Answer |
|---|---|
| 1 | Conventional current is from positive to negative through the passive external circuit; electrons drift in the opposite direction in metallic conductors. |
| 2 | 8 mA |
| 3 | 12 W; 36 Wh |
| 4 | 300 Ω; I = 30 mA; 3 V and 6 V |
| 5 | 200 Ω; 60 mA |
| 6 | 2 kΩ; 5 mA |
| 7 | 4 V unloaded; lower effective resistance 500 Ω, so 2.4 V loaded |
| 8 | 1.7 A leaving |
| 9 | 5 mA; 5 V and 10 V |
| 10 | 23.2 V; 1.6 W; path resistance reduces voltage under load. |

Discussion: compare signs in KCL/KVL, explain why added parallel loads increase source demand, explain why dividers are not regulators, and compare a fault at the load with a fault in its supply wiring.

## Equation reference sheet

| Concept | Equation |
|---|---|
| Charge | $Q=It$ |
| Voltage | $V=E/Q$ |
| Ohm's Law | $V=IR$ |
| DC power | $P=VI$ |
| Resistive power | $P=I^2R=V^2/R$ |
| Energy at constant power | $E=Pt$ |
| Series resistance | $R_T=\sum R_i$ |
| Parallel resistance | $R_T=(\sum 1/R_i)^{-1}$ |
| Unloaded voltage divider | $V_{out}=V_{in}R_2/(R_1+R_2)$ |
| Two-branch current divider | $I_1=I_T R_2/(R_1+R_2)$ |
| Kirchhoff's Current Law | $\sum I=0$ |
| Kirchhoff's Voltage Law | $\sum V=0$ |
| Path voltage drop | $V_{drop}=IR_{path}$ |
| Path power loss | $P_{loss}=I^2R_{path}$ |

## Textbook references

Page numbers below are **printed textbook pages**, not the page numbers of the extracted PDFs.

**R1.** B. L. Theraja and A. K. Theraja, *A Textbook of Electrical Technology, Volume I: Basic Electrical Engineering*, first multicolour edition, S. Chand, 2005. ISBN 81-219-2440-5.

| Topic | Verified section | Printed pages | Uploaded PDF pages |
|---|---|---|---|
| Electron drift and potential | §§1.1–1.3 | 2–3 | 7–8 |
| Resistance and resistivity | §§1.4–1.7 | 4–5 | 9–10 |
| Ohm's Law | §1.13 | 18 | 23 |
| Series resistors | §1.14 | 18–19 | 23–24 |
| Voltage divider | §1.15 | 19 | 24 |
| Parallel and combined circuits | §1.16 and associated examples | 19–22 | 24–27 |
| Circuit terminology | §2.1 | 52 | 57 |
| KCL and KVL | §2.2 | 53–54 | 58–59 |
| Voltage signs and current direction | §§2.3–2.4 | 54–55 | 59–60 |
| Heating and SI units | §§3.1–3.2 and §3.4 | 176, 178 | 181, 183 |

**R2.** *Modern Refrigeration and Air Conditioning*, 20th edition, Goodheart-Willcox, 2017.

| Topic | Verified source | Printed pages | Uploaded PDF pages |
|---|---|---|---|
| Charge, DC terminology, circuit types, Ohm's Law | Chapter 12 review | 287–288 | 5–6 |
| Electrical power and Watt's Law | §13.1 | 292 | 10 |
| Resistive power loss and unwanted resistance | §13.1.2 | 293 | 11 |
| Fault diagnosis and unintentional voltage drop | Chapter 13 contents: §§13.3.1, 13.3.3–13.3.5 | Contents only; full sections not available | 8 |

**R3.** Instrument safety supplement. Fluke, [87V MAX Digital Multimeter Users Manual](https://media.fluke.com/d6882a66-83b2-4309-9ea7-b10800c2b791_original%20file.pdf#page=19). Continuity Tests (printed p. 13), Resistance Measurements (p. 15) and AC or DC Current Measurements (p. 21). The manual for the specific trainer meter takes precedence.

R1 and R2 were inspected in the supplied editions. Their terminology and coverage inform this chapter; the prose, equations' presentation, schematics, worked examples and exercises above are original instructional material. Use bibliographic citations in the public lesson. Do not bundle the supplied textbooks.

---

## Implementation notes for Codex (after instructor approval)

1. Implement this exact 14-section sequence in Chapter 2; retain the existing course navigation, Chapter 1 content and mixed light/dark theme.
2. Redraw the circuit sketches as original, conventionally labelled, accurate schematics. Distinguish junctions from crossings, preserve voltage polarities, use consistent current arrows and resistor labels, and check every example against its schematic. No generated decorative illustrations or extra atomic-physics content.
3. Limit interaction to the six purposeful demonstrations specified in Sections 2.5, 2.8, 2.10, 2.12, 2.13 (normal/open/short conceptual toggle if useful) and 2.14. KCL may reuse the parallel illustration. Use fixed topology and direct algebra, not a SPICE engine.
4. Keep displayed units, input ranges and formula substitution consistent. Reject nonfinite values and zero/negative resistances except explicitly modelled open/short fault states. Include reduced-motion support, keyboard accessibility and static fallback content.
5. Reuse existing PDF generation: include all theory, original diagrams, worked examples, lab record table, assessment and equation/reference sheet. Keep answers in a separate/revealable instructor section as appropriate.
6. Validate all formulas and examples, lab values, KCL/KVL and power checks, input boundaries, keyboard navigation, responsive layouts, PDF readability, offline behaviour and relative URLs for GitHub Pages. Produce a validation report.
7. Do not change the agreed 50-hour course structure or automatically commit/push. Report any discrepancies, unverified references or design changes. Do not proceed to Chapter 3.
