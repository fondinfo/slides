![](/images/sys/motherboard-example.jpg)
# Computers
## Introduction to Computer Science <br> Michele Tomaiuolo @ Ingegneria UniPR

---

![](/images/hist/1837-analytical-engine.jpg)
# 💡️ Computer

- *Programmable* machine
    - Automatically stores and processes…
    - Data in discrete format (I/O)…
    - According to program instructions
- Different *computation models*
    - Elementary operations and the concept of algorithm
    - Def. computability: solvable problem, or not
- 1837, Charles Babbage, *Analytical Engine*
    - Projects only: ALU, CU, memory, decimal base
    - “Turing complete” model with *branching* and *loop*
    - Ada Lovelace, “program” for Bernoulli numbers

---

![](/images/hist/zuse.jpg) ![](/images/hist/eniac.jpg)
# 💡️ First Computers

- 1941, *Z3* (Berlin, Konrad Zuse)
    - First programmable computer
    - Binary floats, no jumps, *relay-based*
    - Program on tape, limited memory
- 1946, *ENIAC* (Philadelphia)
    - Base 10, branching, wired program
    - 6 programmers: Jean Bartik, Kay McNulty, Betty Snyder…
- Impetus from *WWII* and Cold War
    - Ballistics, weather, Manhattan project, H-bomb…

---

![](/images/hist/von-neumann.jpg) ![](/images/sys/von-neumann-architecture.svg)
# 💡️ Von Neumann Architecture

- Data and code in *Random Access Memory*
    - Theoretical UTM model (Turing, 1936)
    - But RAM → *jumps*, *branching*, *subroutines*
- 1945, JvN: “*First Draft of a Report on the EDVAC*”
    - 1951, successor to ENIAC, JvN consultation
    - Designs by Eckert & Mauchly @ UPenn
- 1948, *SSEM* or *Manchester “baby”*
    - Data and programs in RAM
    - → 1949, Mark 1

>

[Henin (2013). “The Stored Program”. Mondo digitale #46.](https://www.dropbox.com/s/iayjm8k60o1vf9z/06_Henin.pdf?dl=1)

---

# 💡️ Computer girls

![large](/images/hist/women-in-cs.jpg)

>

Grace Hopper, Margaret Hamilton — Women in CS courses: 37%, 1983 → 18%, 2013

---

# ⭐ Central Processing Unit

- CPU: “brain” of the computer
    - Executes programs
    - Controls other parts of the computer
- Composed of two parts:
    - **Control Unit (CU)**: interprets instructions, commands other parts of the CPU, controls flow between CPU and memory
    - **Arithmetic Logic Unit (ALU)**: performs arithmetic and logical operations, performs data comparisons

---

# ⭐ CPU Architecture

![large](/images/sys/cpu-architecture.svg)

---

![](/images/sys/settling-time.svg) ![](/images/sys/propagation-delay.png)
# 🔬 Synchronous Logic Circuits

- Switching delay of logic gates
    - `0→1 / 1→0` transition
    - Signal transition ≠ step
    - Delay, overshooting, ringing
    - Due to parasitic capacitances and inductances
- *Clock* regulates the entire circuit
    - Time to stabilize all signals

---

# ⭐ Main CPU Cycle

- **Fetch**: CU retrieves the instruction from the memory location indicated by the PC (Program Counter) register and stores it in the IR (Instruction Register)
- **Decode**: CU interprets the instruction, optionally reads necessary data from memory
- **Execute**: CU commands the parts
- **Store**: results stored in main memory or CPU registers

---

# ⭐ Reading from Memory

![large](/images/sys/cpu-memory.svg)

---

# 🔬 Read Sequence

![large](/images/sys/cpu-read-1.svg)

---

# 🔬 Read Sequence

![large](/images/sys/cpu-read-2.svg)

---

# 🔬 Write Sequence

![large](/images/sys/cpu-write-1.svg)

---

# 🔬 Write Sequence

![large](/images/sys/cpu-write-2.svg)

---

# ⭐ Instruction Fetch

![large](/images/sys/cpu-fetch.svg)

- At the end of *fetch*
    - IR contains the instruction to execute
    - PC incremented by two bytes, points to the next instruction <br> (Jump instructions overwrite PC)

---

| Code | Register |
| :--- | :--- |
| 0 | R0 |
| 1 | R1 |
| 2 | R2 |
| 3 | R3 |
| 4 | R4 |
| 5 | R5 |
| 6 | R6 |
| 7 | R7 |
| E | SP |
| F | ACC |

# ⭐ Instruction Interpretation

- Instruction in IR: **opcode** + **operands**
    - According to the CPU *machine language*
    - Defined by its *ISA* : *Instruction Set Architecture* <br><br>
- **Pulce-16** : *Parma Ultra Light Computer for Education*
    - 4 bit *op-code* + 12 bit operand
- If numeric operand ⇒ extension from 12 to 16 bits
    - *Sign extension*: MSB value copied to the left
    - -765: `1101 0000 0011` → `1111 1101 0000 0011` <br><br>
- In the example: **`5`** `012$_{hex}$` = **`0101`** `0000 0001 0010$_{bin}$`
    - Opcode `5` = `ST` *(store)*: `MEM[012] ← ACC`
    - Stores `ACC` into a memory address (operand)

---

# 🔬 Instruction Execution

![large](/images/sys/cpu-exec.svg)

- `ST 012`: `MEM[012] ← ACC`
- Accumulator-based architectures, *default* register
    - Reading and writing in memory
    - E.g. `ADD R1` means `ACC ← ACC + R1` etc.

---

![](/images/sys/pulce.svg) [🌐 Web Simulator & Docs](http://fondinfo.github.io/pulce/?lang=en#docs)
# ⭐ Pulce-16: ISA (16 bit)

| Hex | Mnemonic | Operation |
| :--- | :--- | :--- |
| **`0000`** | `HALT` | Terminate execution |
| **`0100`** | `SKZ` | If `ACC == 0`, `PC ← PC + 2` — Skip 1 instr. if zero |
| **`1xxx`** | `JMP xxx` | `PC ← xxx` — Unconditional jump |
| **`2vvv`** | `LDI vvv` | `ACC ← sext(vvv)` — Load immediate constant |
| **`4xxx`** | `LD xxx` | `ACC ← MEM[xxx]` — Load word from RAM |
| **`5xxx`** | `ST xxx` | `MEM[xxx] ← ACC` — Store word to RAM |
| **`700r`** | `LD [Rr]` | `ACC ← MEM[Rr]` — Indirect load from RAM |
| **`710r`** | `ST [Rr]` | `MEM[Rr] ← ACC` — Indirect store to RAM |
| **`800r`** | `ADD Rr` | `ACC ← ACC + Rr` — Integer arithmetic |
| **`810r`** | `SUB Rr` | `ACC ← ACC - Rr` — Integer arithmetic |
| **`90sd`** | `MOV Rs Rd` | `Rd ← Rs` — Copy register |

---

# 🧪 Example: 2 CPU cycles

- Initial state (hex): `PC = 020`, `ACC = 0000`, `R1 = 0004`
    - RAM: `020: 4060`, `022: 8001`, `024: 5062`, `060: 000B`
- **Cycle 1** — `4060` (`LD 060`, read from `MEM[060]`)
    - *Fetch* : `AR ← 020`, `DR ← 4060`, `IR ← 4060`, `PC ← 022`
    - *Exec* : `AR ← 060`, `DR ← 000B`, `ACC ← 000B`
- **Cycle 2** — `8001` (`ADD R1`)
    - *Fetch* : `AR ← 022`, `DR ← 8001`, `IR ← 8001`, `PC ← 024`
    - *Exec* : `ACC ← 000B + 0004 = 000F` *(no RAM: `AR`, `DR` unchanged)*

>

Final state: `PC = 024`, `IR = 8001`, `AR = 022`, `DR = 8001`, `ACC = 000F`, `R1 = 0004`

---

# 🔬 Other Pulce-16 ops

| Hex | Mnemonic | Operation |
| :--- | :--- | :--- |
| **`0200`** | `SKN` | If `ACC < 0`, `PC ← PC + 2` — Skip 1 instr. if negative |
| **`0300`** | `SKP` | If `ACC > 0`, `PC ← PC + 2` — Skip 1 instr. if positive |
| **`3vvv`** | `ADDI vvv` | `ACC ← ACC + sext(vvv)` — Add 12-bit constant |
| **`720r`** | `LDB [Rr]` | `ACC ← zext(MEM_B[Rr])` — Load byte from RAM |
| **`730r`** | `STB [Rr]` | `MEM_B[Rr] ← ACC[7:0]` — Store byte to RAM |
| **`820r`** | `MUL Rr` | `ACC ← ACC * Rr` — Integer arithmetic |
| **`830r`** | `DIV Rr` | `ACC ← ACC / Rr` — Integer arithmetic |
| **`840r`** | `AND Rr` | `ACC ← ACC & Rr` — Bitwise operation |
| **`850r`** | `OR Rr` | `ACC ← ACC \| Rr` — Bitwise operation |
| **`860r`** | `SHL Rr` | `ACC ← ACC << Rr` — Left shift |
| **`870r`** | `SHR Rr` | `ACC ← ACC >> Rr` — Arithmetic right shift (signed) |
| **`8F00`** | `NOT` | `ACC ← ~ ACC` — Bitwise complement |

---

![small](/images/comp/stack.svg)

# 🔬 Stack and function calls

- **`SP`** (*Stack Pointer*): call stack management
    - Stores return address
    - Can store registers and local variables
    - Grows toward lower addresses (in figure ↑)

<br>

| Hex | Mnemonic | Operation |
| :--- | :--- | :--- |
| **`0400`** | `RET` | `PC ← MEM[SP]; SP ← SP + 2` — Return from subroutine |
| **`6xxx`** | `CALL xxx` | `SP ← SP - 2; MEM[SP] ← PC; PC ← xxx` — Call subroutine |
| **`740d`** | `POP Rd` | `Rd ← MEM[SP]; SP ← SP + 2` — Pop word from stack |
| **`750s`** | `PUSH Rs` | `SP ← SP - 2; MEM[SP] ← Rs` — Push word onto stack |

---

![](/images/hist/thompson-ritchie.jpg) Ken Thompson and Dennis Ritchie at the PDP-11
# 💡️ Historical Processors (8–16 bit)

- Compact architectures (accumulator, few registers), similar to *Pulce-16*
- **DEC PDP-7** (1964, 18-bit) and **PDP-11** (1970, 16-bit)
    - Minicomputers at Bell Labs (PDP-11: *byte addressing*, hardware `SP`)
    - First version of **Unix** on PDP-7 (1969)
    - **C** language (1972) and Unix rewrite on PDP-11
- **Home computing** (8-bit microprocessors, 16-bit addresses)
    - **MOS 6502** (1975): Apple II, Commodore 64, NES
    - **Zilog Z80** (1976, Federico Faggin): ZX Spectrum, MSX, Game Boy

---

![large](/images/sys/motherboard.svg)
# ⭐ PC Architecture

![small](/images/sys/motherboard-example.jpg)

- *Northbridge*, now integrated into the CPU
    - Graphics & Memory Controller Hub (GMCH) : ~ 50-100 GB/s
- *Southbridge*, or “chipset”
    - Disks and I/O peripherals : ~ 5 GB/s

---

![large](/images/sys/flynn.svg)
# ⭐ Flynn's Classification

- **Parallelism**: ↑ performance, with same speed per single instruction
    - S/M: single/multiple
    - I/D: instruction/data
- *SISD*: one operation at a time; traditional single-processor and core machines
- *MISD*: unusual, for fault tolerance; heterogeneous systems, on the same data, must yield the same results
- *SIMD*: naturally parallelizable operations; vector computing units and GPUs
- *MIMD*: different instructions on different data; architectures with multiple cores or autonomous processors, distributed systems

---

# ⭐ Assembler

- **Machine language**: defines the instruction set understandable by the CPU
    - *CISC*: Complex Instruction Set Computing
    - *RISC*: Reduced Instruction Set Computing
- Assembler: translates from **assembly language** (mnemonic) to machine language (1~1 mapping)
- Ex. *x86 Assembly* → machine (variable-length instructions)

``` asm
MOV AH, 11 → 1011 0 100 00001011
```

- 4 bits for op-code (`1011`), instruction type
- `w` bit (`0`): 8-bit or 16-bit operation (0 or 1 resp.)
- 3 bits for destination register (`100`)
- 8 bits of data for operand: `11$_{dec}$` = `00001011$_{bin}$`
