# Linguaggio C
## Basi del linguaggio

---

# Dal Python al C

---

![](/images/hist/thompson-ritchie.jpg)
# 💡 Python e C a confronto

| | Python | C |
|---|---|---|
| Esecuzione | bytecode su macchina virtuale | codice macchina nativo |
| Tipi | dinamici | statici |
| Memoria | gestita | in mano al programmatore |
| Errori | eccezioni | spesso... silenzio 😱 |

- C: linguaggio di sistemi operativi, embedded, interpreti
    - *CPython* è scritto in C!
- D. Ritchie, 1972 (Unix)

---

![](/images/algo/helloworld.png)
# 🧪 Il primo programma

``` c
#include <stdio.h>

int main(void) {
    printf("Hello, world!\n");
    return 0;
}
```

- Python: `print("Hello, world!")`
- ❓ Cosa ci sembra inutile? Cosa manca?

>

[hello.c](https://github.com/fondinfo/fondc/blob/main/c1_basi/hello.c)

---

# ⭐ Compilare ed eseguire

``` sh
gcc hello.c -o hello
./hello
```

- Il **compilatore** traduce *tutto* il sorgente in codice macchina
- Poi si esegue il file prodotto
- Windows: `hello.exe` <br> <br>
- *Python*: `python hello.py` compila in *bytecode* (`.pyc`), <br> poi lo esegue su una *macchina virtuale*
- *C*: il risultato è codice macchina, eseguito direttamente dalla CPU

---

# 💡 Le fasi della compilazione

1. **Preprocessore**: `#include`, `#define`
2. **Compilatore**: C → assembly
3. **Assemblatore**: → file oggetto `.o`
4. **Linker**: oggetti + librerie → eseguibile

``` sh
gcc -E hello.c    # preprocessor only
gcc -S hello.c    # up to assembly
gcc -c hello.c    # up to hello.o
```

![](/images/dev/build.svg)

---

# ⭐ Warning: sempre attivi!

``` sh
gcc -std=c11 -Wall -Wextra -pedantic hello.c -o hello
```

- Il compilatore *segnala* molti errori che Python scoprirebbe a runtime
- ⚠️ Un *warning* è quasi sempre un bug
- Obiettivo: zero warning

---

# 🧪 Leggere i messaggi

``` c
#include <stdio.h>

int main(void) {
    printf("Hi")
    return 0;
}
```

``` txt
hello.c: In function 'main':
hello.c:5:5: error: expected ';' before 'return'
```

- ❓ Riga e colonna: dove guardare? Perché la riga 5?
- Errori in sequenza: correggere il *primo*

---

# Struttura e tipi

---

# ⭐ Struttura di un programma

- **`#include`**: porta le dichiarazioni di una libreria
    - `<stdio.h>`: I/O, `<stdlib.h>`, `<math.h>`...
- **`main`**: punto di ingresso, restituisce un `int`
    - `return 0`: tutto ok (codice di uscita)
- Istruzioni terminate da **`;`**, blocchi tra **`{ }`**
    - L'indentazione non conta per il compilatore
- Commenti: `// riga` e `/* blocco */`

---

![](/images/algo/pizza-boxes.svg)
# ⭐ Tipi di dato

- **`int`**: interi (tipicamente 32 bit)
- **`long`, `long long`**: interi più ampi
- **`float`**: reali (32 bit; `double` per doppia precisione)
- **`char`**: un carattere (1 byte)
- **`bool`**: con `#include <stdbool.h>`

``` c
int n = 5;
float x = 2.5;
char c = 'A';
```

- Variabili *dichiarate* con il loro tipo, che non cambia più
- Una variabile C è una *scatola*, di dimensione fissa
    - Python: un'*etichetta* su un oggetto

---

![](/images/repr/twos-compl.svg)
# ⚠️ Gli interi non sono infiniti

``` c
int x = INT_MAX;  // 2147483647
x = x + 1;        // ???
```

- Python: `2 ** 100` funziona sempre
- C: il risultato *esce dai bit* disponibili
    - Per `int` con segno: comportamento *indefinito*
- Scegliere il tipo adatto al problema

---

# 💡 Operatori: da Python a C

``` c
printf("%d\n", 7 / 2);     // 3
printf("%f\n", 7 / 2.0);   // 3.500000
printf("%d\n", -7 % 3);    // -1
```

- `/` tra due interi: divisione *intera*
- Per avere un reale: almeno un operando `float`
- Cast: `(float) a / b`
- `%` con negativi: *diverso da Python*

***

| Python | C |
|---|---|
| `a // b` | `a / b` (tra interi) |
| `a ** b` | `pow(a, b)` (`<math.h>`) |
| `and`, `or`, `not` | `&&`, `\|\|`, `!` |
| `i += 1` | `i++`, `i += 1` |
| `x = y = 0` | idem |

---

# 💡 Un `char` è un numero

``` c
char c = 'A';
printf("%c %d\n", c, c);   // A 65
c = c + 1;                 // 'B'
```

- Nessun `ord` / `chr`: sono già interscambiabili
- `'A'` (apici singoli): *un* carattere
- `"A"` (virgolette): una *stringa*, tutt'altra cosa...

---

# 💡 Costanti

``` c
#define N 10
const float PI = 3.14159265;
```

- `#define`: sostituzione di testo, prima di compilare
- `const`: variabile non modificabile
- Convenzione: nomi maiuscoli

---

# Input e Output

---

# ⭐ printf

``` c
int n = 5;
float x = 2.5;
printf("n = %d, x = %f\n", n, x);
```

- Prima la *stringa di formato*, poi i valori
- **`%d`** int, **`%ld`** long, **`%f`** float
- **`%c`** char, **`%s`** stringa, **`%x`** esadecimale
- **`%%`** per scrivere `%`
- Niente a capo automatico: serve `\n`

---

# ⚠️ Specificatore sbagliato

``` c
printf("%d\n", 3.5);    // ???
printf("%f\n", 42);     // ???
```

- Il compilatore *non controlla* il tipo dei valori
- Risultato: numeri a caso, o crash
- `-Wall` segnala molti di questi errori

---

![](/images/misc/perfect-squares.svg)
# ⭐ scanf

``` c
int n;
printf("n? ");
scanf("%d", &n);
printf("Square: %d\n", n * n);
```

- Python: `n = int(input("n? "))`
- `&n`: *indirizzo* di `n`, cioè dove `scanf` deve scrivere
    - Una funzione C non può modificare le variabili di chi la chiama...
    - ...a meno che non ne riceva l'indirizzo
- ❓ Cosa succederebbe senza `&`?

---

# ⭐ Il risultato di scanf

``` c
int n;
int r = scanf("%d", &n);
```

- `r == 1`: valore letto correttamente
- `r == 0`: input non numerico (es. `abc`)
- `r == EOF`: fine dell'input
- ❓ Cosa fare se l'utente scrive `abc`?

---

# 🧪 Sentinella: fino a fine input

``` c
int v, total = 0;
while (scanf("%d", &v) == 1) {
    total += v;
}
printf("Sum: %d\n", total);
```

- Si ferma con input non valido o con fine file
    - Ctrl-D (Linux/Mac), Ctrl-Z (Windows)
- Salta automaticamente spazi, tab e a capo
    - I numeri possono stare sulla stessa riga o su righe diverse
- Anche da file: `./sum < numbers.txt`

>

[sentinel.c](https://github.com/fondinfo/fondc/blob/main/c1_basi/sentinel.c)

---

![](/images/misc/dice.png)
# ⭐ Numeri casuali

``` c
#include <stdlib.h>
#include <time.h>

int main(void) {
    srand(time(NULL));   // once, at the start

    for (int i = 0; i < 5; i++) {
        printf("%d\n", rand() % 6 + 1);   // 1..6
    }
    return 0;
}
```

- **`srand`: una sola volta**, all'inizio del programma
- `rand() % n` → da `0` a `n-1`
- Python: `random.randint(a, b)`

>

[dice.c](https://github.com/fondinfo/fondc/blob/main/c1_basi/dice.c)

---

# Controllo del flusso e funzioni

---

![](/images/algo/words.svg)
# ⭐ if / else

``` c
if (a < b) {
    printf("The words are ordered\n");
} else if (a > b) {
    printf("The words are inverted\n");
} else {
    printf("The words are equal\n");
}
```

- Condizione *tra parentesi*, niente `:`
- `elif` → `else if`
- Graffe sempre, anche per una sola istruzione

---

# 💡 Vero e falso

- `0` è **falso**, qualsiasi altro valore è **vero**
- I confronti producono `0` o `1`
- `<stdbool.h>`: `bool`, `true`, `false`

``` c
int n = 5;
if (n) printf("true\n");
if (!n) printf("false\n");
```

---

# ⚠️ Due classici

``` c
if (x = 5) { /* ... */ }        // assignment, not comparison!
if (0 <= x && x <= 10) { }      // ok
if (0 <= x <= 10) { }           // always true!
```

- Python: `0 <= x <= 10` funziona
- C: `(0 <= x) <= 10` → `0` o `1`, `<= 10`
- `-Wall` segnala il primo caso

---

![](/images/algo/count.svg)
# ⭐ Cicli for e while

``` c
for (int i = 0; i < n; i++) {
    printf("%d\n", i);
}

int count = 1;
while (count <= n) {
    printf("%d\n", count);
    count++;
}
```

- `for (init; condizione; passo)`
- Python: `for i in range(n)`

---

![](/images/fun/juicer.svg)
# ⭐ Definire una funzione

``` c
int square(int x) {
    return x * x;
}

int main(void) {
    printf("%d\n", square(7));
    return 0;
}
```

- Tipo restituito e tipi dei parametri *obbligatori*
- `void`: nessun valore / nessun parametro

---

# ⭐ Prototipi

``` c
int square(int x);   // prototype

int main(void) {
    printf("%d\n", square(7));
    return 0;
}

int square(int x) {
    return x * x;
}
```

- Una funzione si deve *dichiarare* prima dell'uso
- Il prototipo dice solo *come si chiama* e *che tipi ha*

---

# ⭐ Precondizioni con assert

``` c
#include <assert.h>

float circle_area(float r) {
    assert(r > 0);
    return 3.14159265 * r * r;
}
```

- In C non esistono le eccezioni (`raise ValueError`)
- `assert(cond)`: se `cond` è falsa, il programma si ferma indicando file e riga
- Utile per verificare le *precondizioni* sugli argomenti

>

[functions.c](https://github.com/fondinfo/fondc/blob/main/c1_basi/functions.c)

---

# ⚠️ Passaggio per copia

``` c
void inc(int x) {
    x++;
}

int n = 5;
inc(n);
printf("%d\n", n);   // 5
```

- La funzione riceve una *copia* (passaggio *per valore*)
- ❓ Come far modificare `n` a `inc`?
    - Come fa `scanf`...

>

Risposta: negli approfondimenti (puntatori)

---

# 💡 Riepilogo

- *Compilare* prima di eseguire; **`-Wall -Wextra`** sempre
- Tipi statici, dimensioni finite; `printf` / `scanf`
- Controllo flusso, funzioni e `assert`: stessa logica, sintassi diversa

---

# 🏊 Esercizi

---

# Compilare e rompere

- Compilare `hello.c` con `-Wall -Wextra -pedantic`
- Introdurre, uno alla volta, questi errori
    - Dimenticare `;`
    - Dimenticare `#include <stdio.h>`
    - Scrivere `pritnf`
- Per ciascuno, leggere il messaggio e spiegarlo

---

# Fattoriale e overflow

- Chiedere un numero $n$ e calcolare $n!$
- Prima con `int`, poi con `long long`
- Stampare i fattoriali da $1$ a $25$
- Da quale $n$ il risultato è palesemente sbagliato?

>

Python non ha questo problema: perché?

---

# Somma con sentinella

- Leggere interi, con `scanf`, fino a input non valido
- Alla fine, visualizzare
    - Quanti valori sono stati letti
    - Somma e media (con decimali!)
- Provare anche con: `./prog < dati.txt`

---

``` txt
0 1 2 3
1 2 3 4
2 3 4 5
```

``` txt
2 3 4 5
1 2 3 4
0 1 2 3
```

# Distanza dagli angoli

- Chiedere due interi $w$ e $h$
- Stampare due tabelle con la distanza di Manhattan
    1. Dall'angolo in alto a sinistra
    2. Dall'angolo in basso a sinistra
