# Chapter 3 — Electronic Components and Measurement

**Course:** Practical Electronics for Technicians and Installers<br>
**Duration:** 4 hours (240 teaching minutes)<br>
**Prerequisites:** Chapters 1 and 2<br>
**Status:** Instructor review; source for interactive website and PDF implementation.

## Learning outcomes

After completing this chapter, students should be able to:

- Identify common components from their markings, packages and circuit symbols.
- Calculate component values, tolerance ranges, stored energy and simple circuit operating conditions.
- Explain practical differences between resistor, capacitor, inductor and diode types.
- Select suitable components from datasheet ratings, rather than nominal values alone.
- Choose and use an appropriate measurement instrument for basic low-voltage electronics work.
- Interpret meter readings, instrument accuracy and the effect of the instrument on the circuit.
- Record and compare expected and measured values on a supervised training circuit.

## Teaching schedule

| Section | Topic | Minutes |
|---|---|---:|
| 3.1 | Passive and active components | 5 |
| 3.2 | Resistors, markings and tolerances | 20 |
| 3.3 | Capacitors, types, ratings and polarity | 25 |
| 3.4 | Inductors and their electrical properties | 15 |
| 3.5 | Diodes, LEDs and Zener diodes | 25 |
| 3.6 | Relays, switches and potentiometers | 10 |
| 3.7 | Reading component datasheets | 15 |
| 3.8 | Digital multimeters | 25 |
| 3.9 | Clamp meters | 10 |
| 3.10 | Introduction to oscilloscopes | 15 |
| 3.11 | Bench power supplies and LCR meters | 10 |
| 3.12 | Practical component identification and testing | 45 |
| | Assessment and review | 20 |
| | **Total** | **240** |

**Scope:** Introduce component behaviour and basic measurement methods. AC reactance and phase are covered in Chapter 7, transistor switching in Chapter 5, waveform analysis in Chapter 6, protection in Chapter 4, and systematic failure diagnosis in Chapter 12. All laboratory work is restricted to instructor-approved, isolated, current-limited low-voltage trainers. Calculated examples involving other voltages or currents are not laboratory instructions. Mandatory safety briefing before any practical activity; Chapter 10 develops electrical safety in greater depth.

---

## 3.1 Passive and active components

| Classification | Examples | Function |
|---|---|---|
| Passive | Resistor, capacitor, inductor | Dissipate or store energy; no power gain |
| Nonlinear passive semiconductor | Ordinary, Schottky and Zener diodes | Direction-dependent conduction; voltage limiting |
| Active/control | BJT, MOSFET, operational amplifier, powered IC | Control signals or power; active circuits can provide gain |
| Electromechanical | Switch, relay | Control or isolate paths, subject to device ratings |

A component's circuit symbol communicates function, not its package or physical pin arrangement. Identify the part number and package before connecting it. Through-hole (THT) and surface-mount (SMD) versions frequently perform similar functions but may differ in ratings and pinouts.

**Figure 3.1 — Component identification chart:** For each type show an original labelled sketch or correctly licensed component photograph beside the standard-style schematic symbol. Include a separate NPN BJT and enhancement NMOS symbol for recognition only; teach their operation in Chapter 5. Include resistor, polarized and nonpolarized capacitor, inductor, rectifier diode, LED, Zener, switch, potentiometer and relay coil/contact. Clearly indicate diode cathodes and capacitor polarity. Do not use appearance alone to identify pinout.

Reference: R1 §2.1 (p. 52); R3–R7 for practical component examples.

## 3.2 Resistors, colour codes, SMD markings and tolerances

### Specifications

In addition to its nominal resistance, a resistor has tolerance, maximum power dissipation, maximum working voltage, temperature coefficient, and package-dependent thermal limitations. Typical types include carbon film, metal film, thick/thin-film SMD and wirewound power resistors.

| Type | Common application | Selection concern |
|---|---|---|
| Metal film | Signal and precision circuits | Tolerance and temperature drift |
| Thick-film SMD | General PCB circuit | Package power and voltage ratings |
| Wirewound | Power dissipation or current sensing | Power and inductance |
| Low-ohmic shunt | Current sensing | Resistance, tolerance and temperature rise |

### Colour code

Four-band resistors: first two digits, multiplier, tolerance. Five-band resistors: first three digits, multiplier, tolerance. Locate the tolerance band and check package information if orientation is ambiguous.

| Colour | Digit | Multiplier | Common tolerance |
|---|---:|---:|---:|
| Black | 0 | ×1 | — |
| Brown | 1 | ×10 | ±1% |
| Red | 2 | ×100 | ±2% |
| Orange | 3 | ×1,000 | — |
| Yellow | 4 | ×10,000 | — |
| Green | 5 | ×100,000 | ±0.5% |
| Blue | 6 | ×1,000,000 | ±0.25% |
| Violet | 7 | ×10,000,000 | ±0.1% |
| Grey | 8 | ×100,000,000 | ±0.05% |
| White | 9 | ×1,000,000,000 | — |
| Gold | — | ×0.1 | ±5% |
| Silver | — | ×0.01 | ±10% |

Table covers commonly encountered bands, not all specialized markings. Check the specific coding scheme and datasheet. A five-band brown-black-black-brown-brown resistor is 1 kΩ ±1%.

**Figure 3.2 — Band decoding:** Draw two horizontal axial resistors with labelled band positions. Four-band example: brown, black, red, gold. Five-band example: brown, black, black, brown, brown. Include printed colour names.

For tolerance p expressed as a percentage:

$$
R_{min}=R_N(1-p/100),\qquad R_{max}=R_N(1+p/100)
$$

**Example A:** Brown-black-red-gold = 10 × 100 = 1,000 Ω ±5%.

$$
R_{min}=950\ \Omega,\qquad R_{max}=1050\ \Omega
$$

A measured 1,030 Ω is inside the nominal tolerance interval, provided the measurement uncertainty does not change the conclusion.

### Common SMD marking examples

| Mark | Interpretation | Resistance |
|---|---|---:|
| 103 | 10 × 10³ | 10 kΩ |
| 472 | 47 × 10² | 4.7 kΩ |
| 1001 | 100 × 10¹ | 1 kΩ |
| 4R7 | R indicates decimal point | 4.7 Ω |
| R100 | R indicates decimal point | 0.1 Ω |

Some precision resistors use EIA-96 codes, and very small packages may be unmarked. Not every three-character marking is a conventional decimal code; verify unfamiliar codes.

**Example B — Power and package selection:** 1 kΩ across 12 V gives:

$$
I=\frac{12}{1000}=12\ \mathrm{mA},\qquad P=\frac{12^2}{1000}=144\ \mathrm{mW}
$$

A nominal 0.1 W resistor is unsuitable. A nominal 0.25 W resistor may be suitable if its temperature derating, working voltage, mounting and worst-case dissipation permit it.

**Example C — Current shunt:** At 0.5 A, a 0.1 Ω shunt produces 50 mV and dissipates 25 mW. Measurement noise, shunt tolerance and voltage burden matter.

**Interactive demonstration 1:** Four/five-band selector; display value, tolerance interval and labelled bands. Include a short SMD-code exercise; reject illegal digit, multiplier or tolerance positions. Text labels must remain usable without colour vision.

References: R1 §§1.4–1.5 (pp. 4–5), §1.13 (p. 18); R3 resistor markings.

## 3.3 Capacitors, types, ratings and polarity

A capacitor stores electrical energy in an electric field. Its nominal capacitance is charge per unit potential difference.

$$
Q=CV,\qquad i_C=C\frac{dv_C}{dt},\qquad E_C=\frac12 CV_C^2
$$

C is capacitance (F); Q is charge (C); E is energy (J); t is time (s). The current equation assumes constant C and conventional current entering the positive-reference terminal.

An ideal capacitor draws no current at steady-state DC; it can conduct transient current while its voltage changes. Real capacitors also have leakage, equivalent series resistance (ESR), and parasitic inductance.

| Type | Typical application | Key consideration |
|---|---|---|
| Ceramic C0G/NP0 | Timing, filtering and precision | Stable capacitance; check available values |
| Ceramic X5R/X7R | Decoupling | Effective capacitance can decrease with DC bias |
| Aluminium electrolytic | Bulk energy storage and supply smoothing | Usually polarized; ESR, ripple rating and lifetime |
| Film | Filtering and pulse applications | Voltage and pulse rating, physical size |
| Tantalum | Compact bulk capacitance | Polarity, voltage and surge constraints |

The rated voltage is a limit under specified conditions, not the voltage a capacitor produces. Select for maximum operating voltage including applicable transients, temperature, ripple, ESR and manufacturer derating guidance. A stripe on many aluminium electrolytics marks the negative terminal; tantalum markings may identify the positive terminal. Always verify the exact part.

Common marking examples: 104 = 100,000 pF = 100 nF; 473 = 47,000 pF = 47 nF. These are common three-digit capacitor codes, not universal package markings.

**Figure 3.3 — Capacitor models:** Draw the nonpolarized two-plate symbol, polarized symbol with positive terminal label, and an illustrative series ESR model. Label the corresponding ceramic and electrolytic package sketches.

### Series and parallel combinations

$$
C_{parallel}=\sum C_i,\qquad
\frac{1}{C_{series}}=\sum\frac{1}{C_i}
$$

**Example A:** Two ideal 100 µF capacitors give 200 µF in parallel or 50 µF in series. Do not assume series-connected real capacitors divide voltage equally; leakage and tolerance can affect voltage sharing.

### Charge, energy and time constant

**Example B:** A 100 µF capacitor at 5 V:

$$
Q=100\times10^{-6}\times5=500\ \mathrm{\mu C}
$$

$$
E_C=\frac12(100\times10^{-6})5^2=1.25\ \mathrm{mJ}
$$

An ideal RC charging circuit provides an important foundation for the monostable multivibrator project.

FIGURE:

```text
    +5 V ─────[ R = 10 kΩ ]────● Vc
                               │
                             + ─────    C = 100 µF
                             − ─────
                               │
    0 V ───────────────────────●
```

**Figure 3.4 — RC charging circuit:** Render the capacitor as two plates, with plus on the top terminal. Source and reference nodes are labelled; resistor limits charging current. Assume the capacitor starts discharged. An independent discharge state uses the same resistance to 0 V with the charge source disconnected.

$$
\tau=RC
$$

$$
V_C(t)=V_S(1-e^{-t/(RC)}),\qquad I_C(t)=\frac{V_S}{R}e^{-t/(RC)}
$$

For discharge through R from initial voltage V0:

$$
V_C(t)=V_0e^{-t/(RC)}
$$

**Example C:** With R = 10 kΩ, C = 100 µF and VS = 5 V:

$$
\tau=1\ \mathrm{s},\quad I(0)=0.5\ \mathrm{mA},\quad V_C(\tau)\approx3.16\ \mathrm{V}
$$

| Time | Charging voltage | Discharging voltage (starting from 5 V) |
|---|---:|---:|
| 0 | 0 V | 5 V |
| 1τ | 3.16 V | 1.84 V |
| 3τ | 4.75 V | 0.25 V |
| 5τ | 4.97 V | 0.03 V |

**Figure 3.5 — RC response:** Axes time (s) and voltage (V), charge curve 0→5 V, discharge curve 5→0 V, horizontal guide at 5 V, markers at 1τ and 5τ. Keep the curves exponential, not linear segments. At 5τ the ideal charging voltage is approximately 99.3% of the final value.

**Interactive demonstration 2:** Select positive R and C, choose charge/discharge, show τ, voltage at selected time and curve. Limit motion to learner-controlled play/pause with static graph fallback. This is an introduction to transient behaviour; deeper RC signal analysis belongs later.

References: R1 §§5.1–5.2 (p. 214), §§5.11–5.12 (pp. 225–226), §5.15 (pp. 233–234), §5.17 (p. 238), §5.18 (p. 239); R2 Chapter 12 review (pp. 287–288); R4 DC bias.

## 3.4 Inductors and their electrical properties

Inductors store energy in a magnetic field. An ideal linear inductor resists changes in current according to:

$$
v_L=L\frac{di_L}{dt},\qquad E_L=\frac12 LI_L^2
$$

L is inductance (H); the equations assume constant L and passive sign convention. Inductor current cannot change abruptly under a finite applied voltage in the ideal model. At steady-state DC the ideal inductor has zero terminal voltage; a real winding has DC resistance (DCR).

FIGURE:

```text
           I →
    A ─────((((───[ DCR ]──── B
```

**Figure 3.6 — Real inductor approximation:** Coil symbol in series with a resistor representing winding resistance. The voltage reference is positive at A and negative at B for current entering A.

| Specification | Meaning |
|---|---|
| Inductance | Nominal value under defined measurement conditions |
| DCR | DC winding resistance |
| Saturation current (Isat) | Current at which inductance falls by the manufacturer's specified amount |
| Thermal current rating (Irms) | Current associated with a defined temperature rise under specified conditions |
| Self-resonant frequency | Frequency where parasitic capacitance interacts with inductance |

Do not equate Isat and Irms. A converter inductor requires both peak-current and thermal/ripple checks. Core materials and higher-frequency behaviour are treated in later modules.

**Example A:** An ideal 10 mH inductor carrying 0.2 A stores:

$$
E_L=\frac12(0.01)(0.2)^2=0.2\ \mathrm{mJ}
$$

**Example B:** 1 V across a linear 10 mH inductor gives:

$$
\frac{di}{dt}=\frac{1}{0.01}=100\ \mathrm{A/s}=0.1\ \mathrm{A/ms}
$$

**Example C:** A 0.2 Ω winding carrying 0.5 A DC dissipates 0.05 W from winding resistance alone. AC and core losses are not included.

When inductive current is interrupted, a large transient voltage may develop. Do not energize and disconnect unprotected inductive loads in the laboratory. Flyback paths and switching are covered in Chapters 4 and 5.

References: R1 §§7.9–7.10 and examples (pp. 304–307); R5 inductor selection.

## 3.5 Diodes, LEDs and Zener diodes

A diode is nonlinear. Conventional forward current flows from anode (A) to cathode (K) under suitable forward bias. A typical diode package cathode marking is a band; verify the datasheet and the specific package.

| Device | Main use | Key design parameter |
|---|---|---|
| Silicon rectifier | AC-to-DC conversion | Forward current, reverse voltage, surge and recovery ratings |
| Signal diode | Low-current signal switching | Forward voltage, leakage, switching time |
| Schottky diode | Efficient low-voltage switching | Forward drop, leakage and reverse rating |
| LED | Status or illumination | Forward current, forward voltage, optical and thermal limits |
| Zener diode | Reverse-breakdown voltage reference or shunt limiting | VZ at specified test current, power and dynamic resistance |

The approximate 0.7 V drop of a silicon junction is a teaching approximation at particular currents and temperatures, not a fixed threshold or supply-independent constant. Schottky and LED drops are also current- and temperature-dependent.

**Figure 3.7 — Diode symbol and characteristic:** Draw standard diode, LED (two outward arrows) and Zener (bent cathode bar) symbols with A/K labels. Plot a conceptual diode I–V characteristic with signed voltage VA−VK and current A→K. Label forward conduction and small reverse leakage. Show intended reverse-breakdown operation on a separate Zener I–V illustration, not on a normal diode presented as a safe operating region. Graphs are qualitative, not fitted device curves.

### LED series current limiting

FIGURE:

```text
    +5 V ─────[ R ]─────|>|───── 0 V
                       A K
                        ↗↗ light
```

**Figure 3.8 — LED indicator circuit:** Replace ASCII with the correct LED symbol. Positive supply connects through the resistor to the anode.

For an approximate constant forward drop:

$$
R=\frac{V_S-V_F}{I_F},\qquad P_R=I_F^2R
$$

**Example A:** An illustrative red LED with VF ≈ 2.0 V at the intended current is supplied from 5 V. Target IF = 10 mA:

$$
R=\frac{5-2}{0.010}=300\ \Omega
$$

Select 330 Ω as a nearby practical value:

$$
I_F\approx9.09\ \mathrm{mA},\qquad P_R\approx27.3\ \mathrm{mW}
$$

Check worst-case source voltage, minimum forward voltage, resistor tolerance and allowable LED current before choosing a real part. A resistor does not compensate for all variations in supply voltage or LED characteristics.

### Zener shunt circuit

FIGURE:

```text
    +12 V ───[ RS = 1 kΩ ]────●──── Vout ≈ 5.1 V
                               │
                          Zener K
                            [ DZ ]  cathode at top
                                A
                               │
    0 V ───────────────────────●
```

**Figure 3.9 — Zener shunt reference:** Render a correctly oriented reverse-biased Zener, cathode at Vout, anode at 0 V. An optional load RL is in parallel with the Zener; never place the diode directly across an ideal voltage source without current limiting.

While the Zener operates in its intended regulation region, using a nominal constant-voltage approximation:

$$
I_S=\frac{V_S-V_Z}{R_S},\qquad I_Z=I_S-I_{load},\qquad P_Z=V_Z I_Z
$$

**Example B:** Illustrative nominal 5.1 V Zener, 12 V supply and 1 kΩ resistor, no load:

$$
I_Z\approx6.9\ \mathrm{mA},\quad P_Z\approx35.2\ \mathrm{mW},\quad P_R\approx47.6\ \mathrm{mW}
$$

With a 2 mA load, the nominal Zener current falls to 4.9 mA. The actual output depends on the diode's current-dependent voltage and tolerance; if available current is too low, regulation is lost, not a negative Zener current. Verify minimum useful regulation current and all ratings with the datasheet. This calculation is illustrative, not a precision regulation guarantee.

TVS protection, ESD and surge requirements are explicitly deferred to Chapter 4; rectification and power conversion to later chapters.

**Interactive demonstration 3:** LED series-resistor calculator with explicit assumed VF and warning on invalid input (VS ≤ VF yields no predicted forward conduction in this simplified model). Show resistor power. Optional static Zener load illustration with a regulation-region warning; do not invent a device-specific I–V curve.

References: R6 actual signal and Zener diode datasheets. The examples use nominal illustrative values, not a guaranteed part specification.

## 3.6 Relays, switches and potentiometers

A switch establishes or interrupts a path. Normally open (NO) and normally closed (NC) describe the unactuated contact condition. SPST, SPDT and DPDT identify pole and throw arrangements.

A relay uses an electrically operated actuator to move contacts. Coil voltage is distinct from contact voltage/current rating. Check AC versus DC contact rating, load nature, coil current, contact arrangement, and isolation requirements.

FIGURE:

```text
         Coil                        Contacts (unenergized)
     A1 ──[ K1 ]── A2                     NC o──────
                 · · · mechanical link        ╱
                                        COM o─╯
                                           NO o──────
```

**Figure 3.10 — SPDT relay:** Draw separate coil and contact symbols with a dashed mechanical link; COM connected to NC in de-energized state and to NO when energized. No electrical line between coil and contacts. A DC coil switching circuit generally needs an appropriate transient suppression design; do not operate a bare relay coil from a logic output.

A potentiometer has two ends of a resistive track and a movable wiper. For an unloaded linear potentiometer across 5 V with wiper fraction α measured from the 0 V end:

$$
V_{out}=\alpha V_S
$$

**Example:** α = 0.6 gives 3 V unloaded. A real load alters the output (Chapter 2 loaded divider). A rheostat uses a wiper and one end to vary resistance.

**Figure 3.11 — Potentiometer:** Top terminal +5 V, bottom terminal 0 V, wiper arrow at 60% measured from the bottom and output 3 V. For drawing a switching diagram, include contact position labels.

## 3.7 Reading component datasheets

Identify the manufacturer, complete part number, package and variant. A replacement with the same nominal value may be unsuitable if these differ.

| Datasheet area | What to check |
|---|---|
| Features and ordering code | Exact component identification |
| Pin configuration | Terminal functions, orientation and package |
| Absolute maximum ratings | Limits, not target operating conditions |
| Recommended conditions (when provided) | Conditions for intended operation |
| Electrical characteristics | Minimum/typical/maximum values and test conditions |
| Curves and derating | Temperature, frequency, load and operating-point dependence |
| Mechanical dimensions | Footprint, pin spacing and package |

### Worked datasheet interpretation — 1N4148

Use the publicly available Nexperia 1N4148/1N4448 datasheet (R6a; the example concerns that datasheet revision, not every manufacturer's part).

| Parameter | Published value / condition | Interpretation |
|---|---|---|
| Continuous reverse voltage | 100 V maximum | Limit, not a recommended design target |
| Forward voltage, 1N4148 | 1 V maximum at IF = 10 mA, Tj = 25°C | Do not assume it must read exactly 0.7 V |
| Diode capacitance | 4 pF maximum, 1 MHz, reverse voltage 0 V | Capacitance depends on stated measurement condition |
| Total dissipation | 500 mW maximum at Tamb = 25°C, defined mounting | Must check temperature and mounting derating |

A 1N4148 may be suitable for a low-current signal switching application but is not automatically an appropriate high-current power rectifier. Match the real manufacturer data to the actual part.

**Class exercise:** Ask learners to identify a part number, pin orientation, one absolute maximum limit and one electrical characteristic including its test conditions. Repeat for a resistor or capacitor with a known supplier datasheet.

References: R6a, R3–R5.

## 3.8 Digital multimeters (DMMs)

A DMM combines voltage, current and resistance measurements; many models also support continuity, diode testing, capacitance and frequency.

| Mode | Connection / circuit state | Result |
|---|---|---|
| DC voltage | Across two nodes, V input, energized approved circuit | Potential difference |
| DC current | In series, correct fused current input; connect/disconnect with power off | Branch current |
| Resistance | Across isolated component, power off and stored energy safely discharged | Resistance |
| Continuity | Power off and stored energy safely discharged | Low-resistance path; audible criterion model-specific |
| Diode | Isolated, unpowered component, discharged surrounding circuit | Approximate forward drop at meter test current |
| Capacitance | Isolated, unpowered, discharged component | Capacitance under meter test conditions |

**Figure 3.12 — DMM connection comparison:** Two separate circuit diagrams.

FIGURE A:

```text
    Source + ───────●──────[ R ]──────●──── Source −
                     │                │
                     └──────( V )─────┘
```

FIGURE B:

```text
    Source + ─────────( A )─────[ R ]─────── Source −
```

A voltmeter has high input resistance, whereas an ammeter introduces a low-resistance current-measurement path. Connecting a meter in current mode across a source can create a short. For the trainer, verify correct leads, terminals, function and range before enabling the output; keep the meter's specified fuse fitted and return the lead to the voltage/resistance terminal after current measurement. Read the actual instrument manual. Do not perform live mains measurements in this course chapter. CAT measurement categories are context-dependent safety ratings, not accuracy classes; detailed interpretation is reserved for Chapter 10.

### Measurement accuracy and resolution

Resolution is the smallest displayed increment on a range. Accuracy depends on the specified range, environmental conditions and calibration. Precision/repeatability describes agreement between repeated readings, not necessarily agreement with the true value.

For an illustrative manufacturer-style accuracy specification:

$$
\pm(a\%\text{ of reading}+b\text{ counts})
$$

If last displayed increment is d, approximate specified error limit:

$$
\Delta x=(a/100)|x|+b\,d
$$

**Example A:** 4.98 V displayed, resolution 0.01 V, illustrative accuracy ±(0.5% reading + 2 counts):

$$
\Delta V=0.005(4.98)+2(0.01)=0.0449\ \mathrm{V}
$$

Report approximately 4.98 V ±0.045 V under the assumed specification. Do not attribute this illustrative specification to a particular instrument.

### Voltage measurement loading

DMM input resistance becomes another parallel load. With a 5 V unloaded divider of 1 MΩ + 1 MΩ resistors, ideal output is 2.5 V. Assume a voltage meter input resistance of 10 MΩ:

$$
R_{lower}=1\ \mathrm{M\Omega}\parallel10\ \mathrm{M\Omega}=0.9091\ \mathrm{M\Omega}
$$

$$
V_{measured}=5\frac{0.9091}{1+0.9091}=2.381\ \mathrm{V}
$$

The meter has changed the circuit. For low-impedance circuits the effect is typically smaller.

**Example B — Tolerance verification:** A nominal 1 kΩ ±5% resistor is measured as 1.030 kΩ with a specified total uncertainty of ±0.010 kΩ. The measurement interval is 1.020–1.040 kΩ, entirely inside 0.950–1.050 kΩ. If an interval overlaps a tolerance boundary, do not make a definite pass/fail decision without further evidence.

**Interactive demonstration 4:** Show a conceptual DMM front panel, switch function and select between safe series/parallel/unpowered measurement configurations. Display representative examples of correct readings and errors, not an executable instrument-control interface. On incorrect current-mode-across-source selection, block the simulated energization and explain the error. Optional accuracy calculation widget.

References: R7 DMM user documentation.

## 3.9 Clamp meters

A clamp meter detects the magnetic field associated with net current through its jaw aperture without inserting a series meter. Traditional current-transformer clamps measure AC; DC-capable clamps commonly use Hall-effect or other suitable magnetic sensing methods. Verify AC/DC support and range.

**Figure 3.13 — Clamp placement and cancellation:** Two cross-section diagrams: first jaw around a single insulated outgoing conductor (I = 2 A); second jaw around both outgoing and return conductors, arrows +2 A and −2 A, ideal net current 0 A. Use a real clamp-shaped outline or a simple ring, not a meter wired across a source.

For an ordinary load-current measurement, encircle the single intended conductor, not both supply and return together. Before DC measurements, zero the clamp as its manual specifies. Resolution can be insufficient for milliamp-level electronics; a correctly connected fused DMM or a current-sense circuit may be better. Specialized leakage measurements are outside this section.

**Example:** A 24 V DC device has 2 A on its outgoing conductor and 2 A in the opposite direction on the return conductor. Ideal net reading around both is 0 A, while around the outgoing conductor alone it is 2 A. A physical reading can differ because of leakage, offset and measurement limits.

Use only the instructor's low-voltage trainer and suitable meter. Do not separate live mains conductors to demonstrate clamp placement.

References: R8 clamp current guide and user manual.

## 3.10 Introduction to oscilloscopes

An oscilloscope displays voltage as a function of time. Unlike a DMM's scalar reading, it reveals time-dependent signal shape.

| Control | Function |
|---|---|
| Volts/div | Vertical voltage scale |
| Time/div | Horizontal time scale |
| Trigger level/slope | Stabilize a recurring trace or capture a transition |
| Input coupling | DC preserves offset; AC coupling removes DC and may distort low-frequency signals |
| Probe attenuation | Match scope setting to probe (e.g. 10×) |
| Bandwidth/sample rate | Limit ability to reproduce detail; studied in Chapter 6 |

Read the screen using the effective voltage scale, including the correctly configured probe attenuation.

$$
V_{pp}=N_v(\mathrm{V/div}),\qquad T=N_t(\mathrm{s/div}),\qquad f=1/T
$$

**Example:** A recurring signal spans 3 vertical divisions at an effective 2 V/div. One period spans 4 horizontal divisions at 0.5 ms/div:

$$
V_{pp}=6\ \mathrm{V},\quad T=2\ \mathrm{ms},\quad f=500\ \mathrm{Hz}
$$

**Figure 3.14 — Scope graticule:** Draw 8 vertical and 10 horizontal equal divisions. Illustrate a zero-centred periodic waveform with +3 V and −3 V at ±1.5 divisions from zero, period 4 horizontal divisions. Label 2 V/div, 0.5 ms/div and mark one period and the peak-to-peak span. The trace is an illustrative signal, not a measured device waveform.

Ordinary grounded bench scopes commonly have probe ground connected to protective earth, and channel grounds may be common. Never defeat that protective connection. Connecting a ground clip to an arbitrary powered node can create a hazardous short. Use only the manufacturer's probe-compensation terminal for the hands-on scope demonstration here; follow its manual and match attenuation settings. Measurement of mains, floating power stages, motor drives and high-side switching nodes is outside this chapter.

**Interactive demonstration 5:** Simulated scope display with volts/div, time/div and trigger choices. A fixed ideal waveform is sufficient; preserve the relationship between actual signal and screen divisions. Trigger adjustment must affect trace alignment (or present a static teaching illustration). Full waveform types, RMS, phase and advanced probe practice remain in Chapter 6.

References: R9 oscilloscope and probe primers.

## 3.11 Bench power supplies and LCR meters

### Bench supply: CV and CC

Constant-voltage (CV) mode maintains the set output voltage while load current is within the available limit. A current-limited supply in constant-current (CC) operation adjusts voltage down to maintain the configured current when the load would otherwise demand more.

For a simplified positive resistive load and an ideal CV/CC supply:

$$
I=\min(V_{set}/R,I_{limit}),\qquad V=IR
$$

| Example | Setting | Load | Output |
|---|---|---|---|
| CV | 5 V, 20 mA limit | 1 kΩ | 5 V, 5 mA |
| CC | 5 V, 20 mA limit | 100 Ω | 2 V, 20 mA |

Actual supplies can have different overload behaviour; current limiting does not replace correctly rated components or safe wiring. Output is disabled while making trainer connections. Do not use a deliberate short to set current limit; follow the instrument's instructions.

**Figure 3.15 — CV/CC:** Plot output voltage against load current; horizontal CV segment at 5 V up to 20 mA, then vertical ideal CC limit at 20 mA as voltage drops. Mark 1 kΩ and 100 Ω example operating points.

### LCR meter

An LCR meter measures inductance, capacitance or resistance by applying a test signal and evaluating the component response. Measurement frequency, test level, series/parallel equivalent model and fixture compensation affect results. A DMM resistance reading across an inductor measures winding resistance, not its inductance; a DMM capacitance reading alone does not establish ESR or operating suitability.

Use unpowered, disconnected, discharged components and follow the fixture and instrument manual. If no LCR meter is available, use instructor-provided sample readings for the interpretation exercise.

Reference: R10 bench supply guide. Detailed LCR measurement and ESR diagnosis are reserved for later work.

---

## 3.12 Practical component identification and testing — 45 minutes

### Equipment and laboratory boundaries

Instructor-approved isolated 5 V DC current-limited trainer, set to a maximum of 20 mA for these resistor/LED/RC exercises; fused DMM with suitable measurement range; 1 kΩ ±5%, 330 Ω and 10 kΩ resistors rated at least 0.25 W; red LED with verified rating suitable for this test; 100 µF polarized capacitor rated 16 V or higher and checked for safe polarity; small disconnected inductor and signal diode; optionally a scope with its own calibration output and suitable LCR meter.

Instructor demonstrates safe lead selection and de-energized connection changes before learner work. Never connect a DMM's current input across the supply. Disconnect power and safely discharge the capacitor through the instructor-provided resistor before handling or resistance, capacitance or diode-mode testing; verify residual voltage using voltage mode. No mains, exposed high-energy sources, high-voltage capacitors or deliberate shorts. Do not create inductive turn-off transients. Use instrument instructions and supervision.

| Station | Task | Expected result / record | Minutes |
|---|---|---|---:|
| A | Identify resistor and SMD markings, measure disconnected 1 kΩ resistor | 950–1050 Ω nominal tolerance; compare meter uncertainty | 9 |
| B | Identify diode/LED polarity; use diode-test mode on isolated diode; build 5 V LED with 330 Ω series resistor | Record forward test reading or OL; measure loaded resistor voltage and infer current VR/R (nominal ≈9.1 mA for assumed 2 V VF) | 10 |
| C | Measure disconnected capacitor after safe discharge, then observe charge of 100 µF through 10 kΩ at 5 V using a DMM or instructor safe trainer indicator | Nominal τ ≈ 1 s; approximate 3.16 V at 1τ, meter sampling and component tolerance may obscure precise timing | 10 |
| D | Measure disconnected inductor DCR; optional LCR reading; interpret label; compare relay contact states using an unpowered sample | DCR is not L; record data and identify NO/NC from known pinout | 6 |
| E | Instructor demonstrates CV and CC using approved current-limited resistive loads; scope compensation output and clamp placement on an appropriate low-voltage trainer or conceptual illustration | Record mode, scope scale and indicated probe ratio; discuss clamp resolution | 10 |
| | **Total** | | **45** |

### Measurement worksheet

| Component / quantity | Nominal / calculated | Measured | Units | Instrument / range | Remarks |
|---|---|---|---|---|---|
| 1 kΩ resistor | | | | | |
| Diode forward reading / reverse indication | | | | | |
| LED forward voltage under load | | | | | |
| LED resistor voltage and inferred current | | | | | |
| Capacitor value | | | | | |
| RC time constant | | | | | |
| Inductor DCR / optional L | | | | | |
| Trainer CV/CC observation | | | | | |
| Scope compensation signal | | | | | |

Measurements should include an appropriate range and units; not every station has an exact expected numerical result. For a nonzero expected value use the Chapter 2 comparison formula. Document deviations and distinguish component tolerance, instrument limitations and circuit loading. Do not pronounce a component healthy solely on the basis of one test.

---

## Assessment and review — 20 minutes

Suggested 10 questions, two marks each; 15 minutes independent work and 5 minutes discussion. Ask students to show calculation steps and unit conversions.

1. Decode brown-black-red-gold and give its nominal tolerance interval.
2. Decode SMD marks 472 and 4R7 using the conventional decimal marking system.
3. Calculate stored energy in 100 µF at 10 V (calculation only).
4. A 47 µF capacitor charges through 100 kΩ from zero. Calculate τ and the approximate fraction of final voltage at one τ.
5. An ideal 20 mH inductor carries 0.5 A. Calculate stored energy.
6. A 5 V supply feeds a hypothetical 2 V LED through 470 Ω. Calculate approximate current and resistor dissipation.
7. With a nominal 5.1 V Zener and 1 kΩ series resistor on 12 V, estimate no-load Zener current and power, and name one required datasheet check.
8. How should a voltmeter and an ammeter be connected? What circuit condition is required for resistance measurement?
9. A clamp is placed around the outgoing and returning wires of a 2 A DC load. Explain the ideal reading and how to measure normal load current.
10. An oscilloscope shows 4 divisions peak-to-peak at 0.5 V/div and one period of 5 divisions at 0.2 ms/div. Find Vpp and frequency.

### Instructor answer key

| Q | Answer |
|---|---|
| 1 | 1 kΩ ±5%; 950–1050 Ω |
| 2 | 4.7 kΩ; 4.7 Ω |
| 3 | 0.005 J = 5 mJ |
| 4 | 4.7 s; approximately 63.2% |
| 5 | 2.5 mJ |
| 6 | 6.38 mA; 19.15 mW |
| 7 | 6.9 mA; 35.19 mW; e.g. voltage at the specified current, power derating or minimum useful operating current |
| 8 | Voltmeter across nodes; ammeter inserted in series with correct fused terminal, power off while connecting; resistance with circuit de-energized and stored energy safely discharged |
| 9 | Ideally 0 A due to opposing currents; a suitable DC clamp around one intended conductor |
| 10 | 2 Vpp; period 1 ms; frequency 1 kHz |

## Equation reference sheet

| Concept | Equation |
|---|---|
| Resistor tolerance | $R_{min/max}=R_N(1\mp p/100)$ |
| Resistive dissipation | $P=VI=I^2R=V^2/R$ |
| Capacitor charge | $Q=CV$ |
| Capacitor current, constant C | $i=C\,dv/dt$ |
| Capacitor energy | $E_C=CV^2/2$ |
| Capacitors in parallel | $C_T=\sum C_i$ |
| Capacitors in series | $1/C_T=\sum 1/C_i$ |
| RC time constant | $\tau=RC$ |
| RC charge from zero | $V_C=V_S(1-e^{-t/\tau})$ |
| RC discharge to zero | $V_C=V_0e^{-t/\tau}$ |
| Inductor voltage, constant L | $v=L\,di/dt$ |
| Inductor energy | $E_L=LI^2/2$ |
| LED series resistor (approx.) | $R=(V_S-V_F)/I_F$ |
| Zener current (approx. in regulation) | $I_Z=(V_S-V_Z)/R_S-I_{load}$ |
| Meter error limit (example form) | $\Delta x=a\lvert x\rvert/100+b\,d$ |
| Oscilloscope | $V_{pp}=N_v\cdot(\mathrm{V/div}),\;T=N_t\cdot(\mathrm{s/div}),\;f=1/T$ |

---

## References

Printed textbook page numbers are used below, with corresponding extracted PDF page numbers only for instructor verification. The bibliography contains no private file URLs or paths. Do not copy textbooks, copyrighted diagrams or manuals into the public repository.

**R1.** B. L. Theraja and A. K. Theraja, *A Textbook of Electrical Technology, Volume I: Basic Electrical Engineering*, first multicolour edition, S. Chand, 2005, ISBN 81-219-2440-5.

| Topic | Verified section / content | Printed pages | Extract PDF pages |
|---|---|---|---|
| Resistance and Ohm's law | §§1.4–1.5, 1.13 | 4–5, 18 | 9–10, 23 |
| Circuit elements | §2.1 | 52 | 57 |
| Capacitance | §§5.1–5.2 | 214 | 219 |
| Series and parallel capacitors | §§5.11–5.12 | 225–226 | 230–231 |
| Capacitor energy | §5.15 | 233–234 | 238–239 |
| Capacitor current-voltage relationship | §5.17 | 238 | 243 |
| Charging a capacitor | §5.18 | 239 | 244 |
| Self-inductance, voltage and energy examples | §§7.9–7.10 and following examples | 304–307 | 309–312 |

**R2.** *Modern Refrigeration and Air Conditioning*, 20th ed., Goodheart-Willcox, 2017, Chapter 12 review, pp. 287–288 (extract pp. 5–6). Supplementary context only; the uploaded excerpt does not cover the detailed component or instrument topics.

**Public manufacturer supplements** (titles and pages checked at preparation; manuals remain model-specific):

- **R3:** Vishay, *Standard Resistance Values / Color Code Card*, resistor markings: https://www.vishay.com/docs/49617/_color_code_card_draloric_resistors_vmn_ms6212_1501.pdf ; *Surface Mount Resistor Marking*: https://www.vishay.com/docs/20020/smdmark.pdf
- **R4:** Murata, *Does the capacitance change when a DC voltage is applied to ceramic capacitors?*: https://www.murata.com/en-eu/support/faqs/capacitor/ceramiccapacitor/char/0005
- **R5:** Coilcraft, *Current and Temperature Ratings*: https://www.coilcraft.com/en-us/resources/application-notes/current-and-temperature-ratings/
- **R6a:** Nexperia, *1N4148; 1N4448 High-speed diodes*, limiting values and electrical characteristics: https://assets.nexperia.com/documents/data-sheet/1N4148_1N4448.pdf
- **R6b:** Vishay, *BZX55-Series* Zener datasheet, electrical characteristics and test-current conditions: https://www.vishay.com/docs/85604/bzx55.pdf
- **R7:** Fluke, *87V MAX Users Manual*, capacitance safety and current connections (printed pp. 18, 21–22): https://media.fluke.com/d6882a66-83b2-4309-9ea7-b10800c2b791_original%20file.pdf ; *How to Measure Resistance*: https://www.fluke.com/en-us/learn/blog/digital-multimeters/how-to-measure-resistance
- **R8:** Fluke, *How to Measure Current with a Clamp Meter*: https://www.fluke.com/en-us/learn/blog/clamps/how-to-measure-current ; *355 Clamp Meter Users Manual*, current measurements (printed p. 5): https://media.fluke.com/23c824f0-c035-4004-a823-b2e30170f480_original%20file.pdf
- **R9:** Tektronix, *Oscilloscope Systems and Controls*: https://www.tek.com/en/documents/primer/oscilloscope-systems-and-controls ; *ABCs of Probes Primer*: https://www.tek.com/en/documents/whitepaper/abcs-of-probes-primer
- **R10:** Keysight, *An In-Depth Guide to Bench Power Supplies*: https://www.keysight.com/blogs/en/tech/educ/2023/bench-power-supply

The LCR overview and relay/potentiometer explanations are general instructional material; obtain the actual teaching instrument and relay datasheets before classroom use. No unsupported textbook page references are assigned to those topics. Worked problems, diagrams and assessment are original.

## Codex implementation requirements (after instructor approval)

1. Read AGENTS.md and existing Chapters 1–2. Implement exactly this section sequence and the 240-minute allocation; preserve course navigation and prior chapters.
2. Render the 15 named figures as original, accurate circuit diagrams, component diagrams or plots. The text sketches specify topology, not production-quality symbols. Use actual standard-style symbols, explicit anode/cathode and polarity labels, and consistent junctions and voltage/current directions. Use restrained, legible lab-instrument illustrations; not proprietary UI replicas. Use no copied textbook diagrams.
3. Implement only the five purposeful demonstrations (markings, RC, LED, DMM configuration, scope). Simple direct formulas and fixed graphs are sufficient. Use positive finite values; protect code against invalid divider/RC inputs, and labels must distinguish assumptions from guaranteed specifications. Use accessible keyboard controls, sufficient contrast and reduced-motion support; maintain mixed light/dark design and offline operation.
4. Use the existing Chapter 2 PDF workflow and student/instructor assessment conventions. Include the worksheet and equation sheet; exclude instructor-only material from public handouts where appropriate. Preserve static teaching content even without JavaScript. Use relative links and verify GitHub Pages subpath compatibility.
5. Verify each worked example, circuit polarity, resistor marking, source link, all five demonstrations, time allocation, mobile/desktop/presentation layouts, PDF layout and prior chapter regressions. Verify the scope display (probe factor, units and grid scaling), DMM misuse warning and RC start/end behaviour. Produce CHAPTER-03-VALIDATION.md.
6. Audit sources and generated outputs for private links, personal data, credentials, and local machine paths. Keep this teaching Markdown in version control without private Library links or textbook copies.
7. Do not commit, push, publish or start Chapter 4 until approved. Report any reference, laboratory-equipment or validation limitations.
