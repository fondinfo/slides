# Linguaggio C
## Stream, moduli e progetti

---

# Stream e riga di comando

---

![](http://fondinfo.github.io/images/repr/audio-cassette.png)
# 💡 Stream

- **Stream**: sequenza di caratteri, letta o scritta *in ordine*
    - Come un nastro 📼: si va avanti, un carattere dopo l'altro
- Tastiera, schermo, file: tutti *stream*
- Python: `input()`, `print()`, `open()`
- C: tipo **`FILE *`**, in `<stdio.h>`

---

![](http://fondinfo.github.io/images/sys/peripherals.svg)
# ⭐ I tre stream standard

- **`stdin`**: input (di solito, la tastiera)
- **`stdout`**: output (di solito, lo schermo)
- **`stderr`**: *errori* (di solito, lo schermo)

``` c
printf("Hello\n");                      // = fprintf(stdout, ...)
fprintf(stderr, "Something went wrong\n");
```

- `scanf` legge da `stdin`
- Python: `sys.stdin`, `sys.stdout`, `sys.stderr`

---

# ⭐ Redirezione

``` sh
./prog < in.txt           # stdin from file
./prog > out.txt          # stdout to file (overwrites)
./prog >> out.txt         # stdout appended to file
./prog 2> err.txt         # stderr to file
./prog < in.txt > out.txt 2> err.txt
```

- Il programma *non cambia*: decide la shell
- `stderr` separato: gli errori non si mescolano ai dati
- ❓ Con `./prog > out.txt`, dove appare un messaggio di errore?

---

# 🧪 Filtro: maiuscole

``` c
#include <ctype.h>

int c;
while ((c = getchar()) != EOF) {
    putchar(toupper(c));
}
```

``` sh
./upper < in.txt > out.txt
```

- Un carattere alla volta, fino a *fine input* (`EOF`)
    - Da tastiera: Ctrl-D (Windows: Ctrl-Z)
- Python: `for line in sys.stdin`
- ❓ Perché `int c`, e non `char c`?

---

# ⚠️ EOF e tipo int

``` c
char c;                                    // ⚠️
while ((c = getchar()) != EOF) { /* ... */ }
```

- `getchar` restituisce un **`int`**
    - Un carattere (da `0` a `255`) *oppure* `EOF` (`-1`)
- Con `char c`, il byte `0xFF` (es. `ÿ`) viene scambiato per `EOF`
    - Su altre piattaforme, il ciclo può non finire mai
- Vale anche per `fgetc` (lettura da file)

---

# ⭐ Pipe

``` sh
cat in.txt | ./upper | sort
```

- **`|`**: lo `stdout` di un programma diventa lo `stdin` del successivo
- Piccoli programmi *componibili* : i **filtri**
- Filosofia Unix: ogni programma fa *una cosa*, bene
- Windows: `type` al posto di `cat`

---

# 💡 Programmi da terminale

``` sh
gcc -Wall hello.c -o hello
./sum 3 4 5
./greet Anna
```

- Molti comandi accettano *argomenti*
- Python: `sys.argv`
- La riga di comando arriva al programma già *divisa in parole*

---

# ⭐ argc e argv

``` c
int main(int argc, char *argv[]) {
    for (int i = 0; i < argc; i++) {
        printf("%d: %s\n", i, argv[i]);
    }
    return 0;
}
```

``` sh
$ ./args one two
0: ./args
1: one
2: two
```

- `argc`: numero di argomenti, *incluso* il nome del programma
- `argv`: array di stringhe

---

# 🧪 Controllo degli argomenti

``` c
int main(int argc, char *argv[]) {
    if (argc != 2) {
        fprintf(stderr, "Usage: %s name\n", argv[0]);
        return 1;
    }
    printf("Hello, %s!\n", argv[1]);
    return 0;
}
```

- `return 1`: *codice di uscita* di errore
- `stderr`: canale separato per gli errori

---

# 🧪 Codici di uscita

- `return 0`: successo; altro valore: errore
- La shell lo legge: `echo $?`
    - Windows: `echo %ERRORLEVEL%`
- **`&&`**: eseguire il secondo comando *solo se il primo ha successo*

``` sh
gcc -Wall hello.c -o hello && ./hello
```

---

# Progetti con più file

---

![](http://fondinfo.github.io/images/oop/modules.png)
# 💡 Dividere in moduli

- Programmi grandi: *molti file*, ciascuno con il suo compito
- Vantaggi
    - Leggibilità e riuso
    - Compilazione *separata*
    - Lavoro di squadra
- Python: `import mylib`
- C: *header* (`.h`) + *implementazione* (`.c`)

---

# ⭐ Un progetto di tre file

| File | Contenuto |
|---|---|
| `mylib.h` | *interfaccia*: dichiarazioni (prototipi) |
| `mylib.c` | *implementazione*: definizioni |
| `main.c` | programma che *usa* la libreria |

- Chi usa la libreria vede solo `mylib.h`
- `mylib.c` può cambiare, senza toccare `main.c`

---

# ⭐ mylib.h

``` c
#ifndef MYLIB_H
#define MYLIB_H

int square(int x);
double average(const int v[], int n);

#endif
```

- Solo *dichiarazioni*: nomi e tipi
- Le tre righe `#ifndef`... `#endif`: *include guard*, tra poche slide

---

# ⭐ mylib.c

``` c
#include "mylib.h"

int square(int x) {
    return x * x;
}

double average(const int v[], int n) {
    int total = 0;
    for (int i = 0; i < n; i++) {
        total += v[i];
    }
    return (double) total / n;
}
```

- `"mylib.h"` tra virgolette: file del *progetto*
- `<stdio.h>` tra parentesi angolari: librerie di *sistema*

---

# ⭐ main.c

``` c
#include <stdio.h>
#include "mylib.h"

int main(void) {
    int v[] = {3, 7, 5, 6};
    printf("%d\n", square(7));
    printf("%.2f\n", average(v, 4));
    return 0;
}
```

- Basta includere l'header per usare le funzioni
- Python: `from mylib import square`

---

# ⭐ Compilare più file

``` sh
gcc -std=c11 -Wall -Wextra -pedantic main.c mylib.c -o prog
./prog
```

- Tutti i `.c` sulla stessa riga
- Un solo `main` in tutto il progetto
- I `.h` *non* si compilano: sono inclusi dal preprocessore

---

# 💡 Compilazione separata

``` sh
gcc -Wall -c main.c           # main.o
gcc -Wall -c mylib.c          # mylib.o
gcc main.o mylib.o -o prog    # linking
```

- `.o`: *file oggetto*, codice macchina non ancora collegato
- **Linker**: unisce i `.o` (e le librerie) in un eseguibile
- Cambia solo `mylib.c`? Si ricompila solo quello

![](http://fondinfo.github.io/images/dev/build.svg)

---

# 🧪 Errori del linker

``` txt
main.c:(.text+0x54): undefined reference to `square'
collect2: error: ld returned 1 exit status
```

- **`undefined reference`**: dichiarata, ma *mai definita*
    - Es. dimenticato `mylib.c` nella compilazione

``` txt
multiple definition of `square'
```

- **`multiple definition`**: definita due volte
- ❓ Errore del compilatore o del linker? Quando compare?

---

# 💡 Dichiarazione e definizione

- **Dichiarazione**: *cosa* esiste, nome e tipi
    - `int square(int x);`
- **Definizione**: *come* funziona, il corpo
    - `int square(int x) { return x * x; }`
- Nell'header: *solo dichiarazioni*
- Nel `.c`: le definizioni
- ⚠️ Definizioni in un header incluso da più file → `multiple definition`

---

# ⭐ Include guard

``` c
#ifndef MYLIB_H
#define MYLIB_H

/* declarations */

#endif
```

- Un header può essere incluso *più volte* (anche indirettamente)
- Prototipi ripetuti: innocui
- Ma `struct`, `enum`, `typedef` ripetuti → `redefinition of ...`
- **Guard**: il contenuto si legge *una sola volta*
- Convenzione: nome del file, in maiuscolo

---

# ⚠️ Librerie da collegare

``` sh
gcc main.c -o prog -lm
```

``` txt
undefined reference to `pow'
```

- Alcune librerie standard (`<math.h>`) vanno *collegate*
- Opzione **`-lm`**, dopo i file sorgente
- Anche questo è un errore del *linker*

---

# ⭐ Strutture: struct

``` c
typedef struct {
    float x, y;
} Point;

typedef struct {
    int r, g, b;
} Color;

Point p = {250, 250};
Color red = {255, 0, 0};
printf("%.1f, %.1f\n", p.x, p.y);
```

- Raggruppa più campi in un unico tipo (come una tupla o `dataclass` Python)
- Accesso ai campi con `.`; passaggio e ritorno avvengono **per copia**

---

# 🧪 Array e funzioni con struct

``` c
Color palette[] = {
    {255, 0, 0}, {0, 255, 0}, {0, 0, 255}, {255, 255, 0}
};

Point midpoint(Point a, Point b) {
    Point m = {(a.x + b.x) / 2, (a.y + b.y) / 2};
    return m;
}
```

- Una funzione può restituire più valori impacchettati in una `struct`
- In un header `.h`, la `typedef struct` va protetta con `#ifndef`

---

# ⭐ La libreria g2d_svg.h

``` c
#ifndef G2D_SVG_H
#define G2D_SVG_H

typedef struct { float x, y; } Point;
typedef struct { int r, g, b; } Color;

void g2d_init_canvas(int w, int h, const char *filename);
void g2d_set_color(Color c, int width);
void g2d_draw_line(Point p1, Point p2);
void g2d_draw_rect(Point pos, Point size);
void g2d_draw_circle(Point center, float radius);
void g2d_draw_polygon(const Point pts[], int n);
void g2d_close_canvas(void);

#endif
```

- Piccola libreria in C che esporta il disegno in un file `.svg`

---

# 🧪 Disegnare con g2d_svg

``` c
#include "g2d_svg.h"

int main(void) {
    g2d_init_canvas(400, 400, "out.svg");
    Color blue = {40, 80, 220};
    Point center = {200, 200};
    g2d_set_color(blue, 0);
    g2d_draw_circle(center, 120);
    g2d_close_canvas();
    return 0;
}
```

``` sh
gcc -std=c11 -Wall -Wextra main.c g2d_svg.c -o draw -lm
./draw
```

- Esempio completo di progetto multi-file: `#include`, `struct` e linker (`-lm`)

---

# Dialogo tra Python e C

---

# 💡 Due processi, una pipe

- **Programma C**: logica di calcolo, legge comandi da `stdin` e scrive risposte su `stdout`
- **Script Python**: interfaccia grafica (`g2d`) o test, avvia l'eseguibile C con `subprocess`
- Vantaggi
    - Nessuna libreria grafica richiesta in C
    - Logica C collaudabile da shell: `./engine < cmds.txt`

>

Codice completo ed esempio di gioco da tavolo: nel repository del corso

---

# ⚠️ fflush(stdout) nelle pipe

``` c
/* engine.c */
#define MAX 100

char line[MAX];
while (fgets(line, MAX, stdin) != NULL) {
    /* ... process command ... */
    printf("%d\n", result);
    fflush(stdout);   // required in pipes!
}
```

- Sul terminale, `stdout` si svuota a ogni `\n`
- In una **pipe**, il buffer si svuota solo quando è pieno
- ⚠️ Senza `fflush(stdout)`, Python resta bloccato in attesa (*deadlock*)

---

# 🧪 Lato Python: subprocess

``` python
import subprocess

with subprocess.Popen(
    ["./engine"],
    stdin=subprocess.PIPE,
    stdout=subprocess.PIPE,
    text=True,
) as proc:
    proc.stdin.write("3 4\n")
    proc.stdin.flush()
    reply = proc.stdout.readline().strip()
```

- Lo stesso schema si usa per un intero motore di gioco (stato + comandi a ogni mossa)

---

# 💡 Riepilogo

- **Stream**: `stdin`, `stdout`, `stderr`; redirezione, pipe e filtri (`EOF`)
- **`argc` / `argv`**: argomenti da riga di comando e codici di uscita
- **Moduli e `struct`**: `.h`/`.c`, `#ifndef`, `typedef struct` (`Point`, `Color`), `g2d_svg`
- Compilazione multi-file, linker (`undefined reference`, `multiple definition`, `-lm`)
- **Python ↔ C**: comunicazione su `stdin`/`stdout` con `fflush(stdout)` e `subprocess`

---

# 🏊 Esercizi

---

# Numerare le righe

- Leggere lo `stdin`, riga per riga
- Stampare ogni riga preceduta dal suo numero
- Provare con redirezione e con pipe
    - `./numbered < in.txt`
    - `cat in.txt | ./numbered`
- Errori e avvisi: su `stderr`

---

# Filtro di caratteri

- Programma che legge `stdin` e scrive `stdout`
- Rimuove tutte le vocali
- Lascia invariato il resto, inclusi gli a capo
- Attenzione al tipo della variabile che riceve `getchar()`
- Provare con una pipe: `./novowels < in.txt | sort`

---

# Libreria matematica

- File `mymath.h`, `mymath.c`, `main.c`
- Funzioni
    - `int gcd(int a, int b)`: massimo comun divisore
    - `int is_prime(int n)`: `1` se primo, `0` altrimenti
- `main` legge interi da `stdin`, stampa i risultati
- Mettere *include guard* nell'header
- Compilare con `gcc -Wall main.c mymath.c -o prog`

---

# Libreria di stringhe

- Creare una piccola libreria di funzioni per stringhe
- File `strutil.h`, `strutil.c`, `main.c`
- Riutilizzare esercizi del capitolo precedente
    - `is_palindrome`, `count_vowels`
- Mettere *include guard* nell'header
- Compilare e verificare su diverse frasi da `stdin`
