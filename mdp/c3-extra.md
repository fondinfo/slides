# Linguaggio C
## Approfondimenti

---

# Tipi, formato e controllo del flusso

---

# 🧪 Dimensioni dei tipi

``` c
printf("%zu\n", sizeof(int));     // 4
printf("%zu\n", sizeof(double));  // 8
printf("%zu\n", sizeof(char));    // 1
```

- `sizeof`: dimensione in byte
- Limiti: `<limits.h>` (`INT_MAX`), `<float.h>`
- ❓ Quanti valori distinti in 32 bit?

---

# ⚠️ Dettagli di scanf

``` c
double x;
scanf("%lf", &x);   // lf for double, in scanf!

char c;
scanf(" %c", &c);   // leading space skips whitespace
```

- `printf`: `%f` per `float` e `double`
- `scanf`: `%f` per `float`, `%lf` per `double`
- Il tasto Invio resta nel buffer di input

---

# 🧪 Larghezza e precisione

``` c
printf("%5d|%-5d|\n", 42, 42);   //    42|42   |
printf("%.2f\n", 3.14159);       // 3.14
printf("%8.3f\n", 3.14159);      //    3.142
```

- Python: `f"{x:.2f}"`, `f"{n:5}"`
- ❓ Come stampare una tabella allineata?

---

![](/images/fun/times-table.svg)
# 🧪 Tavola pitagorica

``` c
for (int y = 1; y <= 10; y++) {
    for (int x = 1; x <= 10; x++) {
        printf("%4d", x * y);
    }
    printf("\n");
}
```

- Python: `print(x * y, end="\t")`
- Qui `%4d` + `\n` a fine riga

---

# 🧪 Ciclo do-while

``` c
int v;
do {
    printf("Value (>= 0)? ");
    scanf("%d", &v);
} while (v < 0);
```

- La condizione è controllata *dopo*
- Utile per validare l'input
- ❓ Come si farebbe in Python?

---

# ⭐ switch

``` c
switch (op) {
    case '+': r = a + b; break;
    case '-': r = a - b; break;
    case '*': r = a * b; break;
    default:
        printf("Operation not allowed\n");
}
```

- Solo per interi e `char`
- ⚠️ Senza `break`, l'esecuzione *prosegue* nel caso successivo

---

# Matrici e puntatori

---

# ⚠️ sizeof dentro una funzione

``` c
void f(int v[]) {
    printf("%zu\n", sizeof(v));   // 8, not 20!
}
```

- Il parametro `v` è un *indirizzo*, non l'array
- ❓ Una funzione può *modificare* l'array del chiamante: come mai?

>

Risposta: tra poche slide

---

# ⭐ Matrici

``` c
#define ROWS 3
#define COLS 4

int m[ROWS][COLS] = { {1, 2, 3, 4},
                      {5, 6, 7, 8},
                      {9, 10, 11, 12} };

for (int y = 0; y < ROWS; y++) {
    for (int x = 0; x < COLS; x++) {
        printf("%3d", m[y][x]);
    }
    printf("\n");
}
```

***

![large](/images/scipy/c-array-array.svg)

- Righe consecutive in memoria
- Come parametro: `int m[][COLS]`

---

![large](/images/sys/pointer.svg)
# 💡 La memoria ha indirizzi

- Memoria: sequenza di celle *numerate*
- Ogni variabile occupa alcune celle, a un certo **indirizzo**
- **Puntatore**: variabile che contiene un indirizzo
- ❓ Una scatola ha un *contenuto* … e una *posizione*

---

# ⭐ Gli operatori & e *

``` c
int x = 5;
int *p = &x;    // p holds the address of x

printf("%d\n", *p);   // 5
*p = 10;              // x is now 10
printf("%d\n", x);    // 10
```

- **`&x`**: indirizzo di `x`
- **`int *p`**: `p` è un puntatore a `int`
- **`*p`**: il valore *puntato* (dereferenziazione)

---

# 🧪 Stampare un indirizzo

``` c
int x = 5;
printf("%p\n", (void *) &x);   // e.g. 0x7ffc5a3b1c24
printf("%zu\n", sizeof(&x));   // 8
```

- `%p`: indirizzo, in esadecimale
- Cambia a ogni esecuzione
- ❓ Quanto occupa un puntatore? Dipende dal tipo puntato?

---

# ⭐ Parametri per indirizzo

``` c
void inc(int *x) {
    (*x)++;
}

int n = 5;
inc(&n);
printf("%d\n", n);   // 6
```

- L'indirizzo *permette di modificare* l'originale
- `scanf("%d", &n)`: stessa tecnica!

---

# 🧪 Scambio di due valori

``` c
void swap(int *a, int *b) {
    int tmp = *a;
    *a = *b;
    *b = tmp;
}

swap(&x, &y);
```

- Python: `a, b = b, a`
- ❓ Perché `swap(int a, int b)` non funzionerebbe?

---

# ⭐ Più risultati da una funzione

``` c
void min_max(int v[], int n, int *min, int *max) {
    *min = *max = v[0];
    for (int i = 1; i < n; i++) {
        if (v[i] < *min) {
            *min = v[i];
        }
        if (v[i] > *max) {
            *max = v[i];
        }
    }
}

int lo, hi;
min_max(w, 5, &lo, &hi);
```

- Python: `return lo, hi`
- *Parametri di output*

---

# ⭐ Puntatori a struct e ->

``` c
void translate(Point *p, float dx, float dy) {
    p->x += dx;   // same as (*p).x += dx
    p->y += dy;
}

Point pos = {10, 20};
translate(&pos, 5, -3);
```

- Per modificare una `struct` *sul posto* si passa il suo indirizzo
- **`p->x`**: accesso indiretto a un campo tramite puntatore
- Utile anche per evitare di copiare `struct` grandi

>

[pointers.c](https://github.com/fondinfo/fondc/blob/main/c3_extra/pointers.c)

---

# 💡 Array e puntatori

``` c
int v[3] = {10, 20, 30};
int *p = v;                // same as &v[0]

printf("%d\n", *p);        // 10
printf("%d\n", *(p + 1));  // 20
printf("%d\n", p[2]);      // 30
```

- Il nome di un array è l'*indirizzo del primo elemento*
- `v[i]` equivale a `*(v + i)`
- Per questo una funzione riceve l'array *senza copiarlo*

---

# ⚠️ Puntatori pericolosi

``` c
int *p;          // ⚠️ uninitialized
*p = 5;          // ???

int *q = NULL;   // points to nothing
if (q != NULL) {
    *q = 5;
}
```

- Puntatore non inizializzato: indirizzo *casuale*
- `NULL`: “nessun indirizzo”
    - Dereferenziarlo → crash (*segmentation fault*)
- Mai restituire l'indirizzo di una variabile *locale*

---

# Stringhe e parsing avanzati

---

# ⭐ Funzioni di string.h

| Python | C (base) | Alternativa sicura |
|---|---|---|
| `len(s)` | `strlen(s)` | *(richiede `'\0'`)* |
| `a == b` | `strcmp(a, b) == 0` | `strncmp(a, b, n) == 0` |
| `a < b` | `strcmp(a, b) < 0` | `strncmp(a, b, n) < 0` |
| `a = b` | `strcpy(a, b)` | `snprintf(a, cap, "%s", b)` |
| `a += b` | `strcat(a, b)` | `strncat(a, b, n)` |
| `b in a` | `strstr(a, b) != NULL` | — |

- In C la copia e la concatenazione sono *esplicite*
- Preferire sempre le **versioni con limite** (`snprintf`, `strncat`, `strncmp`)

---

# ⚠️ Buffer overflow

``` c
char buf[5];
strcpy(buf, "Hello, world!");   // ⚠️
```

- 14 byte copiati in uno spazio da 5
- Python: le stringhe crescono da sole
- C: si scrive *oltre l'array* → crash, o *falla di sicurezza*
- Evitare `strcpy`, `strcat`, `sprintf`, `scanf("%s")`
    - Usare `snprintf`, *garantisce* sempre `'\0'`, a differenza di `strncpy`
    - Usare `fgets`

---

# ⭐ Comporre stringhe: snprintf

``` c
#define MAX 100

char msg[MAX];
double radius = 2.5;
snprintf(msg, MAX,
         "Circle with radius %.1f", radius);
```

- Come una *f-string*: stessa sintassi di `printf`
- Il secondo parametro è il *limite* di byte
- Python: `f"Circle with radius {radius:.1f}"`

---

# 🧪 Inversione di una stringa

``` c
void reverse(char s[]) {
    int i = 0, j = strlen(s) - 1;
    while (i < j) {
        char tmp = s[i];
        s[i] = s[j];
        s[j] = tmp;
        i++;
        j--;
    }
}
```

- Python: `"".join(reversed(s))` (nuova stringa)
- C: *sul posto*, con due indici
- ❓ Simuliamo con `"Python"`

---

# ⭐ Da stringa a numero

``` c
#include <stdlib.h>

char *end;
long k = strtol(s, &end, 10);
if (*end != '\0') {
    printf("Not a number\n");
}
```

- `strtol` (e `strtod` per `double`)
- `end`: punta al primo carattere *non convertito*
    - Come `scanf`, riceve un *indirizzo* da riempire
- `atoi("abc")` dà `0`, senza errori
- Python: `int(s)`, con `ValueError`

---

# ⭐ Argomenti numerici

``` c
long total = 0;
for (int i = 1; i < argc; i++) {
    char *end;
    long v = strtol(argv[i], &end, 10);
    if (*end != '\0') {
        fprintf(stderr, "Not a number: %s\n", argv[i]);
        return 1;
    }
    total += v;
}
printf("Sum: %ld\n", total);
```

- Gli argomenti sono *sempre stringhe*
- Python: `int(sys.argv[1])`

---

# ⭐ sscanf: scanf da stringa

``` c
char name[50];
int age;
if (sscanf(line, "%49[^,],%d", name, &age) == 2) {
    printf("%s is %d\n", name, age);
}
```

- Interpreta una *stringa*, come `scanf` con l'input
- `%[^,]`: legge fino alla virgola
- Restituisce il numero di campi letti
- Python: `name, age = line.split(",")`

---

# 🧪 Dividere una stringa: split

``` c
int split(char s[], char sep, char *parts[], int max_parts) {
    if (s[0] == '\0' || max_parts <= 0) {
        return 0;
    }
    int n = 0;
    parts[n++] = s;
    for (int i = 0; s[i] != '\0' && n < max_parts; i++) {
        if (s[i] == sep) {
            s[i] = '\0';
            parts[n++] = &s[i + 1];
        }
    }
    return n;
}
```

- Sostituisce `sep` con `'\0'` *sul posto* e salva gli inizi in `parts`
- Stesso tipo di `argv` (`char *[]`); restituisce il numero di parti

>

[split.c](https://github.com/fondinfo/fondc/blob/main/c3_extra/split.c)

---

# File di testo

---

# ⭐ fopen e fclose

- `fopen`: apre il file, restituisce un `FILE *`
    - `NULL` se l'apertura fallisce
- `fclose`: *sempre*, a fine uso

``` c
FILE *f = fopen("data.txt", "r");
if (f == NULL) {
    fprintf(stderr, "Cannot open data.txt\n");
    return 1;
}
/* ... use f ... */
fclose(f);
```

***

- Stesse *modalità di apertura* di Python
    - ⚠️ `"w"` cancella il contenuto precedente

| Modo | Significato | Il file... |
|---|---|---|
| `"r"` | lettura | deve esistere |
| `"w"` | scrittura | viene creato, o *svuotato* |
| `"a"` | aggiunta in fondo | viene creato se manca |

---

# ⚠️ Controllare fopen

``` c
FILE *f = fopen("data.txt", "r");
if (f == NULL) {
    perror("data.txt");   // data.txt: No such file or directory
    return 1;
}
```

- File inesistente, o permessi mancanti
- `perror`: messaggio dettagliato, su `stderr`
- Python: eccezione `FileNotFoundError`
- C: nessuna eccezione, solo `NULL`... *da controllare*

---

# ⭐ Leggere righe

``` c
#define MAX 200

char line[MAX];
while (fgets(line, MAX, f) != NULL) {
    printf("%s", line);   // line already ends with '\n'
}
```

- `fgets` restituisce `NULL` a fine file
- Python: `for line in f:`
- Riga più lunga del buffer: letta *a pezzi*

---

# 🧪 Numeri da file

``` c
int v, total = 0, count = 0;
while (fscanf(f, "%d", &v) == 1) {
    total += v;
    count++;
}
printf("%d values, sum %d\n", count, total);
```

- `fscanf`: come `scanf`, ma da qualsiasi stream
- Salta spazi, tab e a capo
    - Legge numeri (o parole con `%99s`) sia sulla stessa riga sia su righe successive
- Stesso ciclo visto con `scanf` e la sentinella

---

# ⭐ Scrivere su file

``` c
FILE *out = fopen("squares.txt", "w");
for (int i = 1; i <= 5; i++) {
    fprintf(out, "%d %d\n", i, i * i);
}
fclose(out);
```

- `fprintf`: come `printf`, ma su un file
- Python: `print(i, i * i, file=out)`
- `fputs(str, out)`: scrive una stringa

---

# ⚠️ Non dimenticare fclose

- Le scritture sono *bufferizzate*: restano in memoria
- Senza `fclose` il file può risultare *incompleto*
- Un'uscita anomala del programma può far perdere dati
- A ogni `fopen` deve corrispondere un `fclose`
- Python: `with` lo fa in automatico

---

# 🧪 Copia di un file

``` c
int main(int argc, char *argv[]) {
    if (argc != 3) {
        fprintf(stderr, "Usage: %s src dst\n", argv[0]);
        return 1;
    }
    FILE *in = fopen(argv[1], "r"), *out = fopen(argv[2], "w");
    if (in == NULL || out == NULL) {
        perror("copy");
        return 1;
    }
    int c;
    while ((c = fgetc(in)) != EOF) {
        fputc(c, out);
    }
    fclose(in); fclose(out);
    return 0;
}
```

>

[copy.c](https://github.com/fondinfo/fondc/blob/main/c3_extra/copy.c)

---

# 🧪 Matrice di interi da CSV

``` c
int read_csv(FILE *f, int m[ROWS][COLS], int *w, int *h) {
    int v, sep, x = 0, y = 0;
    *w = 0;
    while (y < ROWS && x < COLS && fscanf(f, "%d", &v) == 1) {
        m[y][x++] = v;
        sep = fgetc(f);
        if (sep == '\r') sep = fgetc(f);
        if (sep == '\n' || sep == EOF) {
            *w = x; x = 0; y++;
        }
    }
    *h = y;
    return *h;
}
```

- `fscanf` legge il numero e si ferma sul separatore (`','`, `'\n'`, `EOF`)
- `ROWS` e `COLS` proteggono dall'overflow della matrice

>

[csv_grid.c](https://github.com/fondinfo/fondc/blob/main/c2_sequenze/csv_grid.c)

---

# ⚠️ Il ciclo con feof

``` c
while (!feof(f)) {            // ⚠️
    fgets(line, sizeof(line), f);
    printf("%s", line);
}
```

- File con righe `a` e `b`: stampa `a`, `b`, `b`!
- `feof` è vero solo *dopo* una lettura fallita
- Soluzione: testare il *valore restituito* da `fgets`
- ❓ Perché la `b` è duplicata?

---

# Modularità, collaudo e Makefile

---

# ⭐ static: nomi privati

``` c
static int calls = 0;   // visible only in mylib.c

int square(int x) {
    calls++;
    return x * x;
}

int square_calls(void) {   // getter
    return calls;
}
```

- `static` fuori da funzioni: nome *privato del file*
    - Come `_x` nelle classi Python
- Variabili globali non `static`: da evitare

---

# ⭐ L'header come contratto

``` c
/* Precondition: n > 0
 * Postcondition: returns the mean of v[0..n-1] */
double average(const int v[], int n);
```

- `const int v[]`: la funzione *non modifica* l'array
- Contratto documentato nell'header
- Verificato con `assert` nel `.c`

``` c
#include <assert.h>

assert(n > 0);
```

---

# 🧪 Collaudo della libreria

``` c
#include <assert.h>
#include <math.h>
#include "mylib.h"

int main(void) {
    int v[] = {3, 7, 5, 6};
    assert(square(7) == 49);
    assert(fabs(average(v, 4) - 5.25) < 0.001);
    return 0;
}
```

``` sh
gcc -Wall test_mylib.c mylib.c -o test && ./test
```

- Nessun output: test *superati*
- Violazione: il programma si ferma con un messaggio

---

# ⭐ Makefile

``` make
prog: main.o mylib.o
    gcc main.o mylib.o -o prog

main.o: main.c mylib.h
    gcc -Wall -c main.c

mylib.o: mylib.c mylib.h
    gcc -Wall -c mylib.c
```

- Regola: `target: dipendenze`, poi il comando, dopo un **TAB**
- `make`: ricompila solo ciò che è *più vecchio* delle dipendenze
- ❓ Se modifico `mylib.h`, quali file vengono ricompilati?

---

# 🧪 Makefile con variabili

``` make
CC = gcc
CFLAGS = -std=c11 -Wall -Wextra -pedantic

prog: main.o mylib.o
    $(CC) main.o mylib.o -o prog

main.o: main.c mylib.h
    $(CC) $(CFLAGS) -c main.c

mylib.o: mylib.c mylib.h
    $(CC) $(CFLAGS) -c mylib.c

clean:
    rm -f *.o prog
```

- `make clean`: elimina i file generati

---

![](/images/fun/dynamic-array.svg)
# 💡 Memoria dinamica (heap)

- **Stack** (*memoria automatica*): variabili locali, create alla chiamata e liberate al `return`
- **Heap** (*memoria dinamica*, `<stdlib.h>`): allocata e liberata esplicitamente a *runtime*
    - `malloc(bytes)`: alloca un blocco e ne restituisce l'indirizzo (`NULL` se fallisce)
    - `realloc(ptr, bytes)`: ridimensiona un blocco (con `NULL` equivale a `malloc`)
    - `free(ptr)`: libera la memoria quando non serve più
- ⚠️ Dimenticare `free` → *memory leak*; usare dopo `free` → crash / dati corrotti

---

# 🧪 Lista dinamica: append

``` c
typedef struct {
    int *data;
    int len, cap;
} IntList;

void list_append(IntList *v, int x) {
    if (v->len == v->cap) {
        if (v->cap == 0) { v->cap = 4; }
        else { v->cap *= 2; }
        v->data = realloc(v->data, v->cap * sizeof(int));
    }
    v->data[v->len++] = x;
}
```

- Raddoppia la capacità quando lo spazio finisce
- Stesso principio di `list` in Python e `std::vector` in C++

---

# 🧪 Uso e rilascio: list_free

``` c
void list_free(IntList *v) {
    free(v->data);
    v->data = NULL;
    v->len = 0;
    v->cap = 0;
}

IntList nums = {NULL, 0, 0};
for (int i = 0; i < 10; i++) {
    list_append(&nums, i * i);
}
printf("%d elements, last = %d\n", nums.len, nums.data[nums.len - 1]);
list_free(&nums);
```

- Azzerare `data`, `len` e `cap` rende sicuro riusare o liberare di nuovo `nums`

>

[int_list.c](https://github.com/fondinfo/fondc/blob/main/c3_extra/int_list.c)

---

# 💡 Riepilogo

- `do-while` e `switch`
- **Matrici** (`int m[][COLS]`) e **puntatori** (`&`, `*`, parametri di output, `NULL`)
- **Stringhe sicure** (`snprintf`, `strncmp`, `strtol`/`strtod`, `sscanf`, `split`)
- **File di testo** (`fopen`, `fclose`, `perror`, `fgets`, `fscanf`, `fprintf`, `read_csv`, `feof`)
- **Modularità avanzata**: `static`, contratti con `assert`, `Makefile`
- **Memoria dinamica**: `malloc`, `realloc`, `free` e lista dinamica (`IntList`)

---

# 🏊 Esercizi

---

# Dimensioni dei tipi

- Stampare `sizeof` di `char`, `int`, `long`, `long long`, `double`
- Stampare anche `INT_MAX` e `INT_MIN`
- Eseguire poi `INT_MAX + 1`
    - Cosa si ottiene?
    - Cosa dice il compilatore?

---

# Somma di potenze di 2

- Chiedere all'utente un numero $n$
- Sommare le prime $n$ potenze di 2
    - $2^0 + 2^1 + ... + 2^{n-1}$
- Verificare con la formula $2^n - 1$
- ⚠️ Fino a quale $n$ funziona con `int`?

---

![](/images/misc/bingo-balls.png)
# Numero segreto

- Generare un numero casuale tra 1 e 90
    - `rand() % 90 + 1`, con `<stdlib.h>`
    - `srand(time(NULL))`, `<time.h>`: *una sola volta*, all'inizio
- Chiedere ripetutamente un numero con `do-while`, finché l'utente non indovina
- Dire se è maggiore o minore
- Contare i tentativi

---

![](/images/fun/times-table.svg)
# Tavola pitagorica allineata

- Chiedere all'utente la dimensione $n$
- Stampare la tabella $n \times n$ delle moltiplicazioni
- Le colonne devono essere allineate
    - Larghezza calcolata in base ai valori massimi
- Stampare anche una riga di intestazione

---

![](/images/algo/calc.svg)
# Calcolatrice

- Leggere un'operazione nella forma `a op b`
    - Es. `3.5 * 2`
- Operatori: `+ - * /`
- Usare `switch` sull'operatore
- Divisione per zero: messaggio di errore
- Ripetere finché l'input è valido

---

![](/images/games/climbing.svg)
# Free climbing

- Gara tra due arrampicatori, in forma testuale
- Ripetutamente, generare due numeri casuali in $[-1, 3]$
    - Seme impostato una volta sola
- Il livello non scende mai sotto $0$
- Vince chi arriva prima in cima (`#define TOP 30`)
- Suddividere il codice in funzioni
    - Es. `int jump(int level)`

---

# Inversione di array

- Funzione `reverse(int v[], int n)`
    - Inverte l'ordine degli elementi, *sul posto*
    - Senza array di appoggio
- Provare con lunghezze pari e dispari
- Usare `swap` dell'esempio

---

# Ordinamento

- Leggere un array di interi, fino a fine input
- Ordinarlo in modo crescente
    - *Selection sort*: trovare il minimo, scambiarlo con la prima posizione, ripetere sul resto
- Stampare l'array prima e dopo

---

# Matrice trasposta

- Matrice $3 \times 4$ di interi, con valori dati
- Stampare la matrice originale
- Calcolare e stampare la *trasposta* $4 \times 3$
    - $t[x][y] = m[y][x]$
- Usare costanti `ROWS` e `COLS`

---

# Parole di una riga

- Leggere una riga di testo
- Contare le parole, separate da spazi
- Stampare la parola più lunga
- Copiare la parola in un array in modo sicuro (`snprintf`)

---

# Somma degli argomenti

- Programma `./sum 3 4 5`: stampa `12`
- Argomenti convertiti con `strtol`
- Se manca un argomento, o non è un numero
    - Messaggio di errore su `stderr`
    - Codice di uscita `1`

---

# Calcolatrice da riga di comando

- Programma `./calc 3.5 + 2`
    - Tre argomenti: numero, operatore, numero
- Operatori: `+ - x /`
- Convertire con `strtod`
- Divisione per zero, argomenti sbagliati: errore, con uso corretto
- ⚠️ La shell espande `*`: usare `x` oppure `'*'`

---

# Contare righe, parole, caratteri

- Il nome del file è in `argv[1]`
- Contare righe, parole e caratteri
- Se il file non si apre: `perror`, codice di uscita `1`
- Confrontare i risultati con il comando `wc`

---

# Somma e media da file

- Il file ha un numero per riga; nome in `argv[1]`
- Con `fscanf`, calcolare
    - Quanti valori, somma, media, massimo
- File mancante: messaggio su `stderr`
- File vuoto: niente divisione per zero!

---

# Copia con filtro

- Programma `./copy src dst`
- Copia il file `src`, convertendo tutto in maiuscolo
- Se `dst` esiste già, *non* sovrascriverlo
    - Provare ad aprirlo in lettura
- Controllare tutti i possibili errori

---

# Note da riga di comando

- Programma `./note "buy milk"`
    - Aggiunge una riga al file `notes.txt`
    - Modo di apertura `"a"`
- Senza argomenti: stampa tutte le note, numerate
- Se `notes.txt` non esiste ancora, non è un errore

---

# Massimo da CSV

- File con righe nel formato `nome,punteggio`
- Leggere con `fgets` e interpretare con `sscanf`
- Stampare nome e punteggio massimo
- Righe malformate: ignorate, con avviso su `stderr`
- Esempio di riga: `Anna,31`

---

# Makefile del progetto

- Scrivere un `Makefile` per il progetto di stringhe (`strutil.h`, `strutil.c`)
    - Un file oggetto per ciascun `.c`
    - Variabili `CC` e `CFLAGS`
- Target `clean`: elimina i file generati
- Target `test`: compila ed esegue `test_strutil.c` con `assert`
- Modificare solo `strutil.c`, poi eseguire `make`
    - Quali file vengono ricompilati?
