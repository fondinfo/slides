# Linguaggio C
## Basi, array e stringhe

---

# Dal Python al C

---

![](http://fondinfo.github.io/images/hist/thompson-ritchie.jpg)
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

# Dal sorgente all'eseguibile

---

![](http://fondinfo.github.io/images/algo/helloworld.png)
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

---

# ⭐ Compilare ed eseguire

``` sh
gcc hello.c -o hello
./hello
```

- Il **compilatore** traduce *tutto* il sorgente in codice macchina
- Poi si esegue il file prodotto
- Windows: `hello.exe`

> Python: `python hello.py` compila in *bytecode* (`.pyc`), poi lo esegue su una *macchina virtuale*
<br>
C: il risultato è codice macchina, eseguito direttamente dalla CPU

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

![](http://fondinfo.github.io/images/dev/build.svg)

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

![](http://fondinfo.github.io/images/algo/my-shoes.png)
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

![](http://fondinfo.github.io/images/repr/twos-compl.svg)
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

# ⚠️ Divisione intera e resto

``` c
printf("%d\n", 7 / 2);     // 3
printf("%f\n", 7 / 2.0);   // 3.500000
printf("%d\n", -7 % 3);    // -1
```

- `/` tra due interi: divisione *intera*
- Per avere un reale: almeno un operando `float`
- Cast: `(float) a / b`
- `%` con negativi: *diverso da Python*

---

# 💡 Operatori: da Python a C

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

![](http://fondinfo.github.io/images/algo/hello-user.svg)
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
- Salta automaticamente spazi, tab e a capo: i numeri possono stare sulla stessa riga o su righe diverse
- Anche da file: `./sum < numbers.txt`

---

![](http://fondinfo.github.io/images/misc/dice.png)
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

---

# Controllo del flusso e funzioni

---

![](http://fondinfo.github.io/images/algo/words.svg)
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

![](http://fondinfo.github.io/images/algo/count.svg)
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

![](http://fondinfo.github.io/images/fun/function.png)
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

# Array e stringhe

---

![](http://fondinfo.github.io/images/misc/number-train.png)
# 💡 Array: dimensione fissa

- Python `list`: dinamica, elementi di tipi diversi
- C **array**: dimensione *fissa*, elementi dello *stesso tipo*
    - Tutti *contigui* in memoria
- Variabile C = scatola; array = fila di scatole 📦📦📦

``` c
int v[5] = {3, 7, 5, 6, 2};
```

---

# ⭐ Dichiarare un array

``` c
int v[5];                  // 5 ints, garbage values!
int w[5] = {3, 7, 5, 6, 2};
int z[5] = {0};            // all zeros
int u[] = {1, 2, 3};       // inferred size: 3
```

- Python: `w = [3, 7, 5, 6, 2]`
- Dimensione: *costante* nota alla compilazione
- ⚠️ Senza inizializzatore, contenuto *indefinito*

---

# ⭐ Indici e cicli

``` c
int v[5] = {3, 7, 5, 6, 2};
int n = 5;   // array does not know its length!

for (int i = 0; i < n; i++) {
    printf("%d\n", v[i]);
}
```

- Indici da `0` a `n-1`, niente indici negativi
- Niente `len(v)`: la dimensione `n` va tenuta in una variabile a parte
- Python: `for x in v`

---

# ⚠️ Nessun controllo dei limiti

``` c
int v[5] = {3, 7, 5, 6, 2};
v[5] = 99;                // ???
printf("%d\n", v[-1]);    // ???
```

- Python: `IndexError` su `v[5]`
- C: legge e scrive *memoria altrui*, senza avvisi
    - Crash, o peggio: dati *corrotti*
- Gli indici li controlla il programmatore

---

# ⭐ Array riempito in parte

``` c
#define MAX 100

int v[MAX];
int n = 0;
while (n < MAX && scanf("%d", &v[n]) == 1) {
    n++;
}
```

- **Capacità**: `MAX`, spazio allocato (fisso)
- **Lunghezza** (effettiva): `n`, elementi presenti
- Python gestisce entrambe di nascosto (`v.append(x)`)

---

# ⭐ Array e funzioni

``` c
int largest(const int v[], int n) {
    int best = v[0];
    for (int i = 1; i < n; i++) {
        if (v[i] > best) {
            best = v[i];
        }
    }
    return best;
}

printf("%d\n", largest(w, 5));
```

- La lunghezza **va passata** come parametro
- `const int v[]`: la funzione *non modifica* l'array

---

![](http://fondinfo.github.io/images/misc/letters.png)
# 💡 Stringhe in C

- Nessun tipo `str`
- Stringa = *array di `char`*, terminato da **`'\0'`**
    - Il carattere di codice `0`

``` c
char s[] = "Hi";   // 'H', 'i', '\0'
```

- ❓ Quanti byte occupa `"Hello"`?

---

# 🧪 Lunghezza e terminatore

``` c
#include <string.h>

char s[] = "Hello";  // s has size 6: ['H', 'e', 'l', 'l', 'o', '\0']
printf("%s %zu\n", s, strlen(s));   // Hello 5

s[2] = '\0';  // ['H', 'e', '\0', 'l', 'o', '\0']
printf("%s %zu\n", s, strlen(s));   // He 2
```

- `strlen(s)`: lunghezza effettiva, *fino al primo* `'\0'`
    - Restituisce tipo `size_t`, si stampa con `%zu`
- `printf("%s")` si ferma allo stesso modo
- Le stringhe C sono *modificabili*

---

# ⭐ Cicli su stringhe

``` c
char s[] = "Python";
for (int i = 0; s[i] != '\0'; i++) {
    printf("%d\n", s[i]);
}
```

- Python: `for c in s: print(ord(c))`
- Si prosegue fino al terminatore
- ❓ E con `i < strlen(s)`? Funziona... ma a che costo?

---

# 🧪 Contare vocali e cifre

``` c
int digits = 0, vowels = 0;
for (int i = 0; s[i] != '\0'; i++) {
    char c = s[i];
    if ('A' <= c && c <= 'Z') {
        c += 'a' - 'A';   // +32 in ASCII
    }
    if ('0' <= c && c <= '9') {
        digits++;
    } else if (c == 'a' || c == 'e' || c == 'i' ||
               c == 'o' || c == 'u') {
        vowels++;
    }
}
```

- In alternativa, `<ctype.h>`: `isdigit`, `isalpha`, `isupper`, `tolower`, `toupper`
- Python: `c in "aeiou"`

---

# ⚠️ Confronto tra stringhe

``` c
char a[] = "abc";
char b[] = "abc";

if (a == b) {                // ⚠️ compares addresses!
    printf("equal\n");
}
if (strcmp(a, b) == 0) {     // ✅
    printf("equal\n");
}
```

- `strcmp`: confronto, *fino al primo* `'\0'`
    - `0` se uguali, `< 0` se `a` precede `b`, `> 0` altrimenti
- Ordine *lessicografico*, come in Python

---

# ⭐ Leggere una riga

``` c
#define MAX 100

char line[MAX];
if (fgets(line, MAX, stdin) != NULL) {
    printf("%s", line);
}
```

- `fgets` e `stdin` sono in `<stdio.h>`
- In questo caso, legge *al massimo* 99 caratteri, più `'\0'`
- Restituisce `line`, oppure `NULL` a fine stream di input
- Simile a `line = input()` di Python
- ⚠️ Conserva il `'\n'` finale

>

`stdin`: stream standard di input, nel prossimo capitolo

---

# ⭐ Funzione read_line

``` c
int read_line(char s[], int cap) {
    if (fgets(s, cap, stdin) == NULL) {
        return -1;
    }
    int len = strcspn(s, "\r\n");  // find first '\r' or '\n'
    s[len] = '\0';
    return len;
}
```

- Toglie `'\n'` e restituisce la **lunghezza** (`-1` a fine input)
- `while (read_line(line, MAX) >= 0)` → fino a `EOF`
- `while (read_line(line, MAX) > 0)` → fino a riga vuota

---

# 💡 Riepilogo

- *Compilare* prima di eseguire; **`-Wall -Wextra`** sempre
- Tipi statici, dimensioni finite; `printf` / `scanf`
- Controllo flusso e funzioni: stessa logica, sintassi diversa
- **Array**: dimensione fissa, capacità vs lunghezza, *nessun controllo* dei limiti
- **Stringhe**: `char[]` + `'\0'`, `fgets`, `<ctype.h>`, `strlen` / `strcmp`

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

# Distanza dagli angoli

- Chiedere due interi $w$ e $h$
- Stampare due tabelle con la distanza di Manhattan
    1. Dall'angolo in alto a sinistra
    2. Dall'angolo in basso a sinistra

``` txt
0 1 2 3
1 2 3 4
2 3 4 5
```

---

# Statistiche di un array

- Leggere da input fino a 100 interi, in un array
    - Fino a fine input, o input non valido
- Calcolare minimo, massimo e media con funzioni dedicate
- Stampare lo scarto di ogni valore dalla media

---

# Vocali e cifre in una riga

- Leggere una riga con `fgets`
- Contare vocali, cifre e altri caratteri
    - Rivedere esempio in Python
    - Usare `tolower`, `isdigit`
- Togliere il `'\n'` finale prima dei conteggi

---

# Palindromi

- Leggere una riga di testo
- Verificare se è una frase *palindroma*
    - Ignorando maiuscole/minuscole e spazi
    - Es. "Anna", "I topi non avevano nipoti"
- Usare due indici, dall'inizio e dalla fine

---

![](http://fondinfo.github.io/images/hist/caesar-cipher.jpg)
# Cifrario di Cesare

- Leggere una frase e un intero $k$
- Cifrare ogni lettera, spostandola di $k$ posizioni
    - Es. $k = 3$: `A` → `D`, `Z` → `C`
    - Maiuscole e minuscole separate
    - Altri caratteri invariati
- Decifrare, usando $-k$
