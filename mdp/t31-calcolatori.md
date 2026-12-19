![](/images/sys/motherboard-example.jpg)
# Calcolatori
## Introduzione all'informatica <br> Michele Tomaiuolo @ Ingegneria UniPR

---

![](/images/hist/1837-analytical-engine.jpg)
# 💡️ Calcolatore

- Macchina *programmabile*
    - Memorizza ed elabora automaticamente…
    - Dati in formato discreto (I/O)…
    - Secondo istruzioni di un programma
- Diversi *modelli di calcolo*
    - Operazioni elementari e concetto di algoritmo
    - Def. calcolabilità: problema risolvibile, o no
- 1837, Charles Babbage, *Analytical Engine*
    - Solo progetti: ALU, CU, memoria, base decimale
    - Modello “Turing completo” con *branching* e *loop*
    - Ada Lovelace, “programma” per numeri di Bernoulli

---

![](/images/hist/zuse.jpg) ![](/images/hist/eniac.jpg)
# 💡️ Primi calcolatori

- 1941, *Z3* (Berlino, Konrad Zuse)
    - Primo calcolatore programmabile
    - Float binari, senza salti, a *relè*
    - Programma su nastro, memoria scarsa
- 1946, *ENIAC* (Philadelphia)
    - Base 10, branching, programma a cavi
    - 6 programmatrici: Jean Bartik, Kay McNulty, Betty Snyder…
- Impulso da *WWII* e Guerra Fredda
    - Balistica, meteo, Manhattan project, bomba H…

---

![](/images/hist/von-neumann.jpg) ![](/images/sys/von-neumann-architecture.svg)
# 💡️ Architettura di von Neumann

- Dati e codice in *Random Access Memory*
    - Modello teorico UTM (Turing, 1936)
    - Ma RAM → *salti*, *branching*, *subroutine*
- 1945, JvN: “*Draft di report per EDVAC*”
    - 1951, seguito di ENIAC, consulenza JvN
    - Progetti di Eckert & Mauchly @ UPenn
- 1948, *SSEM* o *Manchester “baby”*
    - Dati e programmi in memoria RAM
    - → 1949, Mark 1

>

[Henin (2013). “Il programma memorizzato”. Mondo digitale #46.](https://www.dropbox.com/s/iayjm8k60o1vf9z/06_Henin.pdf?dl=1)

---

# 💡️ Computer girls

![large](/images/hist/women-in-cs.jpg)

>

Grace Hopper, Margaret Hamilton — Donne in corsi CS: 37%, 1983 → 18%, 2013

---

# ⭐ Central Processing Unit

- CPU: “cervello” del calcolatore
    - Esegue i programmi
    - Comanda le altre parti del calcolatore
- Composta da due parti:
    - **Control Unit (CU)**: interpreta le istruzioni, comanda le altre parti della CPU, controlla il flusso tra CPU e memoria
    - **Arithmetic Logic Unit (ALU)**: esegue le operazioni aritmetiche e logiche, esegue i confronti tra dati

---

# ⭐ Architettura CPU

![large](/images/sys/cpu-architecture.svg)

---

![](/images/sys/settling-time.svg) ![](/images/sys/propagation-delay.png)
# 🔬 Circuiti logici sincroni

- Ritardo di commutazione delle porte logiche
    - Passaggio `0→1 / 1→0`
    - Transizione segnale ≠ gradino
    - Ritardo, overshooting, ringing
    - Per capacità e induttanze parassite
- *Clock* regola l'intero circuito
    - Tempo per stabilizzare tutti i segnali

---

# ⭐ Ciclo principale della CPU

- **Caricamento**: CU preleva l’istruzione dalla locazione di memoria indicata dal registro PC (Program Counter) e la memorizza in IR (Instruction Register)
- **Decodifica**: CU interpreta l’istruzione, legge eventualmente dalla memoria i dati necessari
- **Esecuzione**: CU comanda le parti
- **Memorizzazione**: risultati memorizzati nella memoria centrale o in registri della CPU

---

# ⭐ Lettura dalla memoria

![large](/images/sys/cpu-memory.svg)

---

# 🔬 Sequenza di lettura

![large](/images/sys/cpu-read-1.svg)

---

# 🔬 Sequenza di lettura

![large](/images/sys/cpu-read-2.svg)

---

# 🔬 Sequenza di scrittura

![large](/images/sys/cpu-write-1.svg)

---

# 🔬 Sequenza di scrittura

![large](/images/sys/cpu-write-2.svg)

---

# ⭐ Fetch istruzioni

![large](/images/sys/cpu-fetch.svg)

- Al termine di *fetch*
    - IR contiene istruzione da eseguire
    - PC incrementato di due byte, punta alla prossima istruzione <br> (Istruzioni di salto sovrascrivono PC)

---

| Codice | Registro |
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

# ⭐ Interpretazione istruzioni

- Istruzione in IR: **codice operativo** + **operandi**
    - Secondo il *linguaggio macchina* della CPU
    - Definito da sua *ISA* : *Instruction Set Architecture* <br><br>
- **Pulce-16** : *Parma Ultra Light Computer for Education*
    - 4 bit *op-code* + 12 bit operando
- Se operando numerico ⇒ estensione da 12 a 16 bit
    - *Sign extension*: ricopiato a sx il valore del MSB
    - -765: `1101 0000 0011` → `1111 1101 0000 0011` <br><br>
- Nell'esempio: **`5`** `012$_{hex}$` = **`0101`** `0000 0001 0010$_{bin}$`
    - Codice operativo `5` = `ST` *(store)*: `MEM[012] ← ACC`
    - Memorizza `ACC` in un indirizzo di memoria (operando)

---

# 🔬 Esecuzione istruzioni

![large](/images/sys/cpu-exec.svg)

- `ST 012`: `MEM[012] ← ACC`
- Architetture con accumulatore, registro di *default*
    - Lettura e scrittura in memoria
    - P.es. `ADD R1` significa `ACC ← ACC + R1` ecc.

---

![](/images/sys/pulce.svg) [🌐 Web Simulator & Docs](http://fondinfo.github.io/pulce/#docs)
# ⭐ Pulce-16: ISA (16 bit)

| Hex | Mnemonico | Operazione |
| :--- | :--- | :--- |
| **`0000`** | `HALT` | Termina esecuzione |
| **`0100`** | `SKZ` | Se `ACC == 0`, `PC ← PC + 2` — Salto condizionato 1 istr. |
| **`1xxx`** | `JMP xxx` | `PC ← xxx` — Salto incondizionato |
| **`2vvv`** | `LDI vvv` | `ACC ← sext(vvv)` — Scrittura immediata di costante |
| **`4xxx`** | `LD xxx` | `ACC ← MEM[xxx]` — Lettura parola da RAM |
| **`5xxx`** | `ST xxx` | `MEM[xxx] ← ACC` — Scrittura parola in RAM |
| **`700r`** | `LD [Rr]` | `ACC ← MEM[Rr]` — Lettura indiretta da RAM |
| **`710r`** | `ST [Rr]` | `MEM[Rr] ← ACC` — Scrittura indiretta in RAM |
| **`800r`** | `ADD Rr` | `ACC ← ACC + Rr` — Aritmetica tra interi |
| **`810r`** | `SUB Rr` | `ACC ← ACC - Rr` — Aritmetica tra interi |
| **`90sd`** | `MOV Rs Rd` | `Rd ← Rs` — Copia registro |

---

# 🧪 Esempio: 2 cicli di CPU

- Stato iniziale (hex): `PC = 020`, `ACC = 0000`, `R1 = 0004`
    - RAM: `020: 4060`, `022: 8001`, `024: 5062`, `060: 000B`
- **Ciclo 1** — `4060` (`LD 060`, leggi da `MEM[060]`)
    - *Fetch* : `AR ← 020`, `DR ← 4060`, `IR ← 4060`, `PC ← 022`
    - *Exec* : `AR ← 060`, `DR ← 000B`, `ACC ← 000B`
- **Ciclo 2** — `8001` (`ADD R1`)
    - *Fetch* : `AR ← 022`, `DR ← 8001`, `IR ← 8001`, `PC ← 024`
    - *Exec* : `ACC ← 000B + 0004 = 000F` *(no RAM: `AR`, `DR` invariati)*

>

Stato finale: `PC = 024`, `IR = 8001`, `AR = 022`, `DR = 8001`, `ACC = 000F`, `R1 = 0004`

---

# 🔬 Altre op Pulce-16

| Hex | Mnemonico | Operazione |
| :--- | :--- | :--- |
| **`0200`** | `SKN` | Se `ACC < 0`, `PC ← PC + 2` — Salto condizionato 1 istr. |
| **`0300`** | `SKP` | Se `ACC > 0`, `PC ← PC + 2` — Salto condizionato 1 istr. |
| **`3vvv`** | `ADDI vvv` | `ACC ← ACC + sext(vvv)` — Somma di costante 12 bit |
| **`720r`** | `LDB [Rr]` | `ACC ← zext(MEM_B[Rr])` — Lettura byte da RAM |
| **`730r`** | `STB [Rr]` | `MEM_B[Rr] ← ACC[7:0]` — Scrittura byte in RAM |
| **`820r`** | `MUL Rr` | `ACC ← ACC * Rr` — Aritmetica tra interi |
| **`830r`** | `DIV Rr` | `ACC ← ACC / Rr` — Aritmetica tra interi |
| **`840r`** | `AND Rr` | `ACC ← ACC & Rr` — Operazione bit a bit |
| **`850r`** | `OR Rr` | `ACC ← ACC \| Rr` — Operazione bit a bit |
| **`860r`** | `SHL Rr` | `ACC ← ACC << Rr` — Shift a sinistra |
| **`870r`** | `SHR Rr` | `ACC ← ACC >> Rr` — Shift aritmetico a destra (con segno) |
| **`8F00`** | `NOT` | `ACC ← ~ ACC` — Complemento bit a bit |

---

![small](/images/comp/stack.svg)

# 🔬 Stack e chiamate a funzione

- **`SP`** (*Stack Pointer*): gestione stack delle chiamate
    - Memorizza indirizzo di ritorno
    - Può memorizzare registri e variabili locali
    - Cresce verso gli indirizzi minori (in figura ↑)

<br>

| Hex | Mnemonico | Operazione |
| :--- | :--- | :--- |
| **`0400`** | `RET` | `PC ← MEM[SP]; SP ← SP + 2` — Ritorno da subroutine |
| **`6xxx`** | `CALL xxx` | `SP ← SP - 2; MEM[SP] ← PC; PC ← xxx` — Chiamata a subroutine |
| **`740d`** | `POP Rd` | `Rd ← MEM[SP]; SP ← SP + 2` — Estrae parola dallo stack |
| **`750s`** | `PUSH Rs` | `SP ← SP - 2; MEM[SP] ← Rs` — Salva parola sullo stack |

---

![](/images/hist/thompson-ritchie.jpg) Ken Thompson e Dennis Ritchie al PDP-11
# 💡️ Processori storici (8–16 bit)

- Architetture compatte (accumulatore, pochi registri), simili a *Pulce-16*
- **DEC PDP-7** (1964, 18 bit) e **PDP-11** (1970, 16 bit)
    - Minicomputer ai Bell Labs (PDP-11: *byte addressing*, `SP` hardware)
    - Prima versione di **Unix** su PDP-7 (1969)
    - Linguaggio **C** (1972) e riscrittura di Unix su PDP-11
- **Home computing** (microprocessori 8 bit, indirizzi 16 bit)
    - **MOS 6502** (1975): Apple II, Commodore 64, NES
    - **Zilog Z80** (1976, Federico Faggin): ZX Spectrum, MSX, Game Boy

---

![large](/images/sys/motherboard.svg)
# ⭐ Architettura PC

![small](/images/sys/motherboard-example.jpg)

- *Northbridge*, ora integrato nella CPU
    - Graphics & Memory Controller Hub (GMCH) : ~ 50-100 GB/s
- *Southbridge*, o “chipset”
    - Dischi e periferiche di I/O : ~ 5 GB/s

---

![large](/images/sys/flynn.svg)
# ⭐ Classificazione di Flynn

- **Parallelismo**: ↑ prestazioni, a parità di velocità su singola istruzione
    - S/M: single/multiple
    - I/D: instruction/data
- *SISD*: una operazione alla volta; macchine tradizionali a singolo processore e core
- *MISD*: insolite, per tolleranza ai guasti; sistemi eterogenei, sugli stessi dati, devono dare gli stessi risultati
- *SIMD*: operazioni naturalmente parallelizzabili; unità di calcolo vettoriale e GPU
- *MIMD*: istruzioni diverse su dati diversi; architetture con più core o processori autonomi, sistemi distribuiti

---

# ⭐ Assembler

- **Linguaggio macchina**: definisce il set di istruzioni comprensibile dalla CPU
    - *CISC*: Complex Instruction Set Computing
    - *RISC*: Reduced Instruction Set Computing
- Assembler: traduce da **linguaggio assembly** (mnemonico) a linguaggio macchina (mapping 1~1)
- Es. *Assembly x86* → macchina (istruzioni di varia lunghezza)

``` asm
MOV AH, 11 → 1011 0 100 00001011
```

- 4 bit di op-code (`1011`), tipo di istruzione
- Bit `w` (`0`): operazione a 8 o 16 bit (0 o 1 risp.)
- 3 bit per registro destinazione (`100`)
- 8 bit di dato per operando: `11$_{dec}$` = `00001011$_{bin}$`
