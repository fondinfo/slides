![](/images/fun/matryoshka.png)
# Ricorsione
## Introduzione alla programmazione

---

![](/images/fun/recursive-fun.svg)
# 💡️ Programmazione ricorsiva

- Molti linguaggi supportano la **ricorsione**
	- Consentono a una funzione (o procedura) di chiamare se stessa
- Come una *matrioska*
	- All'interno si ritrova un'istanza più semplice dello stesso problema
- A ogni invocazione di una funzione, viene creato nello **stack** un nuovo record
	- **Contesto locale** alla particolare attivazione della funzione stessa

---

![](/images/fun/stack.svg)
# ⭐ Fattoriale, ricorsione

`$$n! = \begin{cases} 1 & \text{se } n = 0 \\ n \cdot (n - 1)! & \text{se } n > 0 \end{cases}$$`

``` py
def factorial(n: int) -> int:
    if n == 0:
        result = 1
    else:
        result = n * factorial(n - 1)
    return result
```

- Eseguire passo-passo con il debugger di *Thonny*

>

<https://fondinfo.github.io/play/?c11_factorial.py>

---

# 💡️ Pensare ricorsivamente

- ① Trovare qualche *caso base*
    - Risultato ottenuto senza ricorsione
- ② Trovare una soluzione nel *caso generale*
    - Richiede la soluzione di un problema dello stesso tipo
    - Ma di dimensione ridotta
- Così, si risolvono problemi via via più piccoli
    - Ci si avvicina sempre più al caso base
    - Ricorsione termina

---

# 🧪 Sequenza ordinata (head/tail)

- Schema classico *testa/coda* su liste e stringhe: logica chiara, senza indici

``` py
def is_sorted(vals: list[int]) -> bool:
    if len(vals) <= 1:
        return True
    head, tail = vals[0], vals[1:]
    return head <= tail[0] and is_sorted(tail)
```

- Lo *slicing* (`vals[1:]`) copia però gli elementi rimanenti a ogni chiamata
- Su sequenze lunghe: passare un **indice** di partenza (senza copie)

``` py
def is_sorted_idx(vals: list[int], i: int = 0) -> bool:
    if i >= len(vals) - 1:
        return True
    return vals[i] <= vals[i + 1] and is_sorted_idx(vals, i + 1)
```

>

<https://fondinfo.github.io/play/?c11_sorted.py>

---

# 🧪 Area contigua

- Ricorsione *ramificata*: esplora più direzioni senza gestire manualmente una pila
- Trovare un'area contigua e omogenea in una matrice

``` py
def find_area(board, x, y, val, area=None):
    if area is None:
        area = set()
    h, w = len(board), len(board[0])
    if 0<=x<w and 0<=y<h and board[y][x] == val and (x, y) not in area:
        area.add((x, y))  # area is a set of points
        for dx, dy in ((1, 0), (0, 1), (-1, 0), (0, -1)):
            find_area(board, x + dx, y + dy, val, area)
    return area
```

>

<https://fondinfo.github.io/play/?c11_findarea.py>

---

# 🧪 I conigli di Fibonacci

![large](/images/fun/fib-rabbits.png)

---

# 🧪 Fibonacci, ricorsione

``` py
def fibonacci(n: int) -> int:
    if n <= 1:
        return n
    return fibonacci(n-1) + fibonacci(n-2)
```

![](/images/fun/fib-calls.svg)

>

<https://fondinfo.github.io/play/?c11_fibonacci.py>

---

# 🧪 Fibonacci, memoization

- Memorizzare i risultati già calcolati (*memoization* → programmazione dinamica)

``` py
from functools import lru_cache

@lru_cache()  # function decoration
def fibonacci(n: int) -> int:
    if n <= 1:
        return n
    return fibonacci(n-1) + fibonacci(n-2)
```

>

<https://fondinfo.github.io/play/?c11_fibonacci.py>

---

![](/images/fun/books-stack.png)
# 🔬 Stack dell'applicazione

- Pila: memoria dinamica *LIFO (Last In First Out)*
    - Dimensione massima prefissata
- Il programma ci memorizza automaticamente:
    - **Indirizzo di ritorno** per la funzione <br> Inserito alla chiamata, estratto all'uscita
    - **Parametri** della funzione <br> Inseriti alla chiamata, eliminati all'uscita
    - **Variabili locali**, definite nella funzione <br> Eliminate fuori dall'ambito di visibilità

>

Ai primordi (Fortran 66 ecc.) solo allocazione statica <br> Spazio fisso e unico per dati locali a una funzione → no ricorsione

---

# 🔬 Vista semplificata dello stack

![large](/images/fun/stack-content.svg)

---

# 🔬 Record di attivazione

![large](/images/fun/records.svg)

---

# 🔬 Visibilità e ricorsione indiretta

- Visibilità **globale**: variabili fuori da ogni funzione (*meglio evitare!*)
- Visibilità **locale** alla funzione: parametri e variabili locali
    - Allocazione *automatica* nello *stack* a ogni attivazione (rende possibile la ricorsione)
    - Visibilità locale al blocco (es. `if`): non in Python!
- Chiamata ricorsiva **diretta** (`f → f`) o **indiretta** (`f → g → f`)

![](/images/fun/recursion.svg)

---

# 💡️ Tipo di dato ricorsivo

- Un valore può *contenere* valori dello stesso tipo
- *Lista collegata (linked list)*
    - Vuota / `None`, oppure...
    - Nodo di testa, seguito da una *lista collegata*

![](/images/fun/linked-list.svg)

``` py
class ListNode:
    def __init__(self, data, next=None):
        self.data = data
        self.next = next  # ListNode | None

    def __str__(self) -> str:
        return f"<{self.data} {self.next}>"
```

---

![](/images/comp/binary-tree.svg)
# Albero binario

- *Albero*
    - Vuoto / `None`, oppure...
    - Nodo di testa, seguito da più alberi
- *Albero binario*
    - Due figli per ogni nodo

``` py
class TreeNode:
    def __init__(self, data, left=None, right=None):
        self.data = data
        self.left = left    # TreeNode | None
        self.right = right  # TreeNode | None

    def __str__(self) -> str:
        return f"<{self.data} {self.left} {self.right}>"
```

---

![](/images/comp/sorted-tree.svg)
# Albero ordinato

``` py
def insert(tree, val) -> TreeNode:
    if tree is None:
        tree = TreeNode(val)
    elif val < tree.data:
        tree.left = insert(tree.left, val)
    elif val > tree.data:
        tree.right = insert(tree.right, val)
    return tree

def flatten(tree) -> list:
    if tree is None:
        return []
    return flatten(tree.left) + [tree.data] + flatten(tree.right)
```

- Albero ordinato come `set`, *senza ripetizioni* (`flatten` = visita *inorder*)

---

![](/images/comp/sorted-tree.svg)
# Ricerca binaria

``` py
def contains(tree, val) -> bool:
    if tree is None:
        return False
    if val == tree.data:
        return True
    subtree = tree.left if val < tree.data else tree.right
    return contains(subtree, val)
```

``` py
t = None
for v in [7, 5, 5, 9, 6, 2, 3, 11]:
    t = insert(t, v)
print(t)
print(flatten(t))
print(contains(t, 4))
print(contains(t, 5))
```

>

<https://fondinfo.github.io/play/?c12_bintree.py>

---

![](/images/sys/file-system.svg)
# Documenti e cartelle

- Albero con nodi polimorfi aderenti a un'interfaccia comune (`Node`)
    - `Document` (*foglia* → caso base di `size`)
    - `Folder` (*contenitore* → passo ricorsivo sui `_subnodes`)

``` py
class Node:
    def size(self) -> int:
        raise NotImplementedError("Abstract method")
class Document(Node):
    def __init__(self, name: str, text: str):
        self._name, self._text = name, text
    def size(self) -> int:
        return len(self._text)
class Folder(Node):
    def __init__(self, name: str, subnodes: list[Node]):
        self._name, self._subnodes = name, subnodes
    def size(self) -> int:
        return sum(n.size() for n in self._subnodes)
```

>

<https://fondinfo.github.io/play/?c12_folders.py>

---

![](/images/comp/expression.svg)
# Espressioni come alberi

- Gerarchia polimorfa `Expr` con metodo `eval(ctx)` (`Num`, `Var`, `UnaryOp`, `BinaryOp`)

``` py
from operator import add, sub, mul, truediv, neg
ops = {"+": add, "-": sub, "*": mul, "/": truediv, "~": neg}

class Expr:
    def eval(self, ctx: dict[str, float] = {}) -> float:
        raise NotImplementedError("Abstract method")

class BinaryOp(Expr):
    def __init__(self, op: str, x: Expr, y: Expr):
        self._op, self._x, self._y = op, x, y
    def eval(self, ctx={}):
        return ops[self._op](self._x.eval(ctx), self._y.eval(ctx))

class Num(Expr):
    def __init__(self, val: float): self._val = val
    def eval(self, ctx={}): return self._val
```

>

<https://fondinfo.github.io/play/?expr.py>

---

![](/images/comp/list-tree.svg)
# Liste annidate

- Casi semplici di alberi: liste annidate

``` py
type T = int | list[T]

def count_tree(t: T) -> int:
    if not isinstance(t, list):
        return 1
    # return sum(count_tree(v) for v in t)
    count = 0
    for v in t:
        count += count_tree(v)
    return count

tree = [[1, 2, [3, 4], [5]], 6]
print(count_tree(tree))
```

>

<https://fondinfo.github.io/play/?c12_nested.py>

---

# 💡️ Alberi di dizionari

- Come `Folder`, ma i dati stanno in un `dict`
    - Struttura tipica dei dati *JSON* (web, configurazioni)
- Nodo: dizionario con chiavi note
    - P.es. `node["children"]` invece di `node._subnodes`
    - Le chiavi sono sempre stringhe
    - Alcune possono mancare, metodo `get` con default
- I figli sono in una *lista* di nodi dello stesso tipo
    - Foglia: lista dei figli *vuota o assente*
    - Nome della lista di figli dipende dall'applicazione

---

# 🧪 Esempio - Struttura di un sito

``` py
site = {
  "title": "Home",
  "children": [
    {
      "title": "News",
      "children": [
        {"title": "2026"},
        {"title": "Archive"}
      ]
    },
    {
      "title": "About",
      "content": "Best news website"
    }
  ]
}
```

***

``` py



def count_pages(node: dict) -> int:
    count = 1  # the node itself
    # leaf: without the `children` key
    for child in node.get("children", []):
        count += count_pages(child)
    return count

print(count_pages(site))                 # 5
print(count_pages(site["children"][0]))  # 3





```

---

# 🧪 Dizionari e JSON

- *JSON*: formato di testo per scambiare dati
    - Oggetti → `dict`, array → `list`, testo → `str`, numeri → `int`/`float`
    - `true`/`false`/`null` → `True`/`False`/`None`
- Modulo `json`: da testo a dati e viceversa

``` py
import json

text = """{"title": "Home", "children": [{"title": "About", "children": []}]}"""
site = json.loads(text)             # str → dict
print(count_pages(site))            # 2
print(json.dumps(site, indent=2))   # dict → str, formatted
```

---

# 🏊 Esercizi

---

# Stringhe palindrome

- *Palindromo*: testo che rimane uguale se letto al contrario
- Scrivere una funzione ricorsiva per riconoscere i palindromi
    - Parametro: testo da controllare → Risultato: `bool`
- Come secondo passo: variante con **due indici** (`i`, `j` con valori predefiniti) per evitare slice ripetute

>

Stringa palindroma: se ha lunghezza 0 o 1, oppure...
<br>
Prima lettera == ultima lettera e...
<br>
Stringa rimanente (senza prima e ultima lettera) palindroma

---

# Conversione in binario

- Funzione ricorsiva `to_binary(n: int) -> str`
    - Converte un intero $n \ge 0$ nella sua rappresentazione binaria (`'0'` e `'1'`)
- Caso base: se $n < 2$, restituisce `str(n)`
- Passo ricorsivo: converte `n // 2` e accoda `str(n % 2)`
    - Le cifre risultano già nell'ordine corretto, al ritorno dalla ricorsione

---

![](/images/draw/sierpinski-triangle.svg)
# Triangolo di Sierpinski

- Disegnare su un'area rettangolare (nera): `x`, `y`, `w`, `h`
    - All'inizio, l'intero canvas
- Se l'area è sufficiente, dividerla in `4` riquadri
    - Colorare il riquadro in alto a sinistra (bianco)
    - Applicare ricorsivamente il pattern sugli altri `3` riquadri
- Come miglioria, permettere all'utente di scegliere il *livello di dettaglio* (profondità della ricorsione), per colorare...
    - Liv. `0`: niente
    - Liv. `1`: solo `1` riquadro
    - Liv. `2`: `1` riquadro grande e `3` più piccoli
    - Liv. `3`: `1+3+9` riquadri, ecc.

---

![](/images/draw/fractal-tree.png)
# Albero frattale

- Funzione ricorsiva per disegnare un albero
    - Parametri: posizione iniziale, lunghezza del tronco, angolo
- Se tronco minore di 5 pixel
    - Disegnare solo un segmento (verde)
- Altrimenti:
    - Segmento per tronco (marrone)
    - Alla sua estremità, due rami con lo stesso pattern
    - 1° ramo, con rotazione di -30°
    - 2° ramo, con rotazione di +30°
    - Lunghezza dei rami ridotta a 4/5 del parametro

---

![](/images/hist/euclid.jpg)
# Massimo Comun Divisore

- Leggere due numeri
- Calcolare in una funzione il loro Massimo Comun Divisore
- Visualizzare il risultato della funzione

>

Provare a usare sia l'iterazione che la ricorsione
<br>
Euclide: MCD(a, b) = a, se b = 0;
<br>
MCD(a, b) = MCD(b, a mod b), se b > 0

---

# Fibonacci: cache, coppia e iterazione

- **Con cache manuale**: lista `cache = [0, 1]` senza `@lru_cache`
    - Se `n < len(cache)` restituisce `cache[n]`, altrimenti calcola, accoda e restituisce
- **Con coppia di valori**: funzione ricorsiva che restituisce `(f(n), f(n + 1))`
    - Caso base `n == 0` → `(0, 1)`; per `n > 0` basta una sola chiamata ricorsiva su `n - 1`
- **Versione iterativa**: usare solo **due variabili** (senza liste) per aggiornare la coppia a ogni iterazione
    - Confrontare chiarezza, uso di memoria (stack/cache) e riuso dei risultati

---

![](/images/math/cubic-function.png)
# Bisezione, ricorsione

- Trovare lo zero della seguente funzione matematica
    - $f(x) = x^3 - x - 1$, per $1 \leq x \leq 2$ *($f(1) < 0$, $f(2) > 0$)*
    - Trovare $x$ t.c. $|f(x)| < 0.001$
- Definire una funzione ricorsiva di bisezione
    - Parametri necessari: *inizio intervallo* di ricerca, *fine intervallo* di ricerca
    - Valutare $f$ nel punto medio $m$
    - Invocare la funzione sulla metà dell'intervallo in cui $f$ cambia segno

>

<https://en.wikipedia.org/wiki/Bisection_method>

---

![](/images/fun/bike-lock.png)
# Generazione di password

- Generare tutte le password di una data lunghezza (*disposizioni con ripetizione*)
    - Parametro: lunghezza `n` delle password
    - Parametro: `str` contenente i possibili simboli
    - Risultato: una lista di stringhe
- Algoritmo:
    - Lunghezza `0`: l'unica password è la stringa vuota: `['']`
    - Altrimenti: per ogni simbolo scelto come primo carattere...
    - Concatenarlo con tutte le password di lunghezza `n - 1` (ricorsione)

>

Saranno accettate esclusivamente le soluzioni ricorsive

---

![](/images/fun/elvis-lives.svg)
# Anagrammi

- Generare tutti gli anagrammi (permutazioni) di una stringa
- Risultato, una lista di stringhe
- Algoritmo:
    - Stringa vuota: solo se stessa
    - Altrimenti: per ogni carattere...
    - Concatenarlo con tutte le permutazioni dei rimanenti caratteri (*ricorsione*)

---

![](/images/fun/hanoi-tower.png) ![](/images/fun/hanoi.svg)
# Torre di Hanoi

- Tre paletti + N dischi di diametro decrescente
- Portare tutti i dischi dal primo all'ultimo paletto
- Si può spostare solo un disco alla volta
- Non si può mettere un disco su uno più piccolo
- Usare la ricorsione

>

Immediato spostare un solo disco.
<br><br>
N dischi: spostarne N-1 sul piolo né origine né dest.,
<br>
spostare l'ultimo disco sul piolo giusto,
<br>
spostare ancora gli altri N-1 dischi.

---

![](/images/sys/file-system.svg)
# Stampa delle cartelle

- Riprendere la gerarchia `Node`, `Document`, `Folder` vista a lezione (`c12_folders.py`)
- Aggiungere a tutti i nodi un metodo `print(indent: int)`
    - Astratto nella classe base `Node`
    - Per un `Document`, mostra a console il nome indentato
    - Per un `Folder`, mostra il nome e poi stampa i `_subnodes` con indentazione maggiore
- Mostrare l'intera struttura invocando `desktop.print(0)`

---

![](/images/comp/expression.svg)
# Da albero a notazione polacca

- Nella *notazione polacca* (*prefissa*) ogni operatore precede i suoi operandi, senza parentesi
- Aggiungere un metodo `prefix()` alla classe `Expr` e alle sue sottoclassi (`expr.py`)
- Risultato sull'espressione d'esempio (`"* 5 + * x 2 4"`):

``` py
prod1 = BinaryOp("*", Var("x"), Num(2))
sum1 = BinaryOp("+", prod1, Num(4))
prod2 = BinaryOp("*", Num(5), sum1)
print(prod2.eval({"x": 3}))  # 50.0
print(prod2.prefix())        # * 5 + * x 2 4
```

---

# Stringhe in liste annidate

- Creare un albero di stringhe
    - Struttura a liste annidate

``` py
tree = [["spam"], [["egg", "sausage"], [], "spam"]]
```

- Scrivere una funzione che trova la stringa più lunga
    - In albero, passato come parametro
    - In caso di lista vuota, restituire `""`

---

# Mappa del sito

- Riprendere l'albero di dizionari `site` visto a lezione
    - Ogni pagina ha un `"title"`
    - Può avere una lista `"children"`, che può mancare nelle foglie
- Funzione ricorsiva `show(node, indent=0)`
    - `indent` è il livello di indentazione (4 spazi per livello)
    - Mostra il titolo di ogni pagina, una per riga
- Funzione ricorsiva `find_page(node, title)`
    - Restituisce il *dizionario* della pagina con quel titolo, o `None` se non esiste
- Infine, mostrare quante pagine contiene `"News"`, compresa se stessa
    - Usare `find_page` e poi `count_pages`
