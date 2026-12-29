![](/images/fun/matryoshka.png)
# Recursion
## Introduction to Programming

---

# 💡️ Recursive Programming

- Many languages allow a function (or procedure) to call itself: **recursion**
- Like a *matryoshka* doll: inside we find a simpler instance of the same problem

---

`$$\begin{cases}0! = 1 \\ n! = n · (n-1)!, n>0\end{cases}$$` ![](/images/fun/stack.svg)
# ⭐ Factorial, recursion

``` py
def factorial(n: int) -> int:
    if n == 0:
        result = 1
    else:
        result = n * factorial(n - 1)
    return result
```

- At each invocation of a function, a new record is created on the **stack**
- **Local context** specific to that particular activation of the function
- Step through execution using the *Thonny* debugger

>

<https://fondinfo.github.io/play/?c11_factorial.py>

---

# 💡️ Thinking Recursively

- ① Find some *base case*
    - Result obtained without recursion
- ② Find a solution for the *general case*
    - Requires solving a problem of the same type
    - But of reduced size
- Thus, progressively smaller problems are solved
    - Getting closer and closer to the base case
    - Recursion terminates

---

# 🧪 Sorted Sequence (head/tail)

- Classic *head/tail* pattern on lists and strings: clean logic, no indices

``` py
def is_sorted(vals: list[int]) -> bool:
    if len(vals) <= 1:
        return True
    head, tail = vals[0], vals[1:]
    return head <= tail[0] and is_sorted(tail)
```

- *Slicing* (`vals[1:]`) copies remaining elements at each call
- On long sequences: pass a start **index** (without copying data)

``` py
def is_sorted_idx(vals: list[int], i: int = 0) -> bool:
    if i >= len(vals) - 1:
        return True
    return vals[i] <= vals[i + 1] and is_sorted_idx(vals, i + 1)
```

>

<https://fondinfo.github.io/play/?c11_sorted.py>

---

# 🧪 Contiguous Area

- *Branched* recursion: explores multiple directions without manually managing a stack
- Find a contiguous and homogeneous area in a matrix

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

# 🧪 Fibonacci's Rabbits

![large](/images/fun/fib-rabbits.png)

---

# 🧪 Fibonacci, recursion

``` py
def fibonacci(n: int) -> int:
    if n <= 1:
        return n
    return fibonacci(n-1) + fibonacci(n-2)
```

![](/images/fun/fib-calls.svg)

- Branches overlap and recompute the same subproblems many times

>

<https://fondinfo.github.io/play/?c11_fibonacci.py>

---

# 🧪 Fibonacci, memoization

- Cache already computed results (*memoization* → dynamic programming)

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
# 🔬 Application Stack

- Stack: *LIFO (Last In First Out)* dynamic memory
    - Fixed maximum size
- The program automatically stores in it:
    - **Return address** for the function <br> Pushed at the call, popped at exit
    - **Parameters** of the function <br> Pushed at the call, removed at exit
    - **Local variables**, defined in the function <br> Removed outside the scope of visibility

>

In early days (Fortran 66, etc.) only static allocation <br> Fixed and unique space for data local to a function → no recursion

---

# 🔬 Simplified Stack View

![large](/images/fun/stack-content.svg)

---

# 🔬 Activation Record

![large](/images/fun/records.svg)

---

# 🔬 Scope and Indirect Recursion

- **Global** scope: variables outside any function (*best avoided!*)
- **Local** scope to the function: parameters and local variables
    - *Automatic* allocation on the *stack* at each activation (enabling recursion)
    - Block scope (e.g., `if`): not in Python!
- Recursive call: **direct** (`f → f`) or **indirect** (`f → g → f`)

![](/images/fun/recursion.svg)

---

# 💡️ Recursive Data Type

- A value can *contain* values of the same type
- *Linked list*
    - Empty / `None`, or...
    - Head node, followed by a *linked list*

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
# Binary Tree

- *Tree*
    - Empty / `None`, or...
    - Head node, followed by multiple trees
- *Binary tree*
    - Two children for each node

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
# Sorted Tree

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

- Sorted tree like a `set`, *without duplicates* (`flatten` = *inorder* traversal)

---

![](/images/comp/sorted-tree.svg)
# Binary Search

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
# Documents and Folders

- Tree of polymorphic nodes adhering to a common interface (`Node`)
    - `Document` (*leaf* → base case of `size`)
    - `Folder` (*container* → recursive step over `_subnodes`)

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
# Expressions as Trees

- Polymorphic hierarchy `Expr` with `eval(ctx)` (`Num`, `Var`, `UnaryOp`, `BinaryOp`)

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
# Nested Lists

- Simple cases of trees: nested lists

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

# 💡️ Trees of Dictionaries

- Like `Folder`, but data is stored in a `dict`
    - Typical structure of *JSON* data (web, configurations)
- Node: dictionary with known keys
    - E.g. `node["children"]` instead of `node._subnodes`
    - Keys are always strings
    - Optional keys accessed via `get` with a default value
- Children are stored in a *list* of nodes of the same type
    - Leaf: children list *empty or omitted*

---

# 🧪 Example - Website Structure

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

---

# 🧪 Example - Counting Pages

``` py
def count_pages(node: dict) -> int:
    count = 1  # the node itself
    for child in node.get("children", []):  # leaf without the key
        count += count_pages(child)
    return count

print(count_pages(site))                 # 5
print(count_pages(site["children"][0]))  # 3
```

---

# 🧪 Dictionaries and JSON

- *JSON*: text format for data exchange
    - Objects → `dict`, arrays → `list`, text → `str`, numbers → `int`/`float`
    - `true`/`false`/`null` → `True`/`False`/`None`
- `json` module: convert between text and Python objects

``` py
import json

text = """{"title": "Home", "children": [{"title": "About", "children": []}]}"""
site = json.loads(text)             # str → dict
print(count_pages(site))            # 2
print(json.dumps(site, indent=2))   # dict → str, formatted
```

---

# 🏊 Exercises

---

# Palindrome Strings

- *Palindrome*: text that remains the same when read backward
- Write a recursive function to recognize palindromes
    - Parameter: text to check → Result: `bool`
- Second step: write a variant with **two indices** (`i`, `j` with default values) to avoid repeated slicing

>

Palindrome string: if it has length 0 or 1, or...
<br>
First letter == last letter and...
<br>
Remaining string (without first and last letter) is a palindrome

---

# Binary Conversion

- Recursive function `to_binary(n: int) -> str`
    - Converts an integer $n \ge 0$ to its binary representation (`'0'` and `'1'`)
- Base case: if $n < 2$, return `str(n)`
- Recursive step: convert `n // 2` and append `str(n % 2)`
    - Bits come out in the right order on return from recursion

---

![](/images/draw/sierpinski-triangle.svg)
# Sierpinski Triangle

- Draw on a rectangular area (black): `x`, `y`, `w`, `h`
    - Initially, the entire canvas
- If the area is sufficient, divide it into `4` sub-quadrants
    - Color the top-left quadrant (white)
    - Recursively apply the pattern to the other `3` quadrants
- As an enhancement, allow the user to choose the *level of detail* (recursion depth), to color...
    - Level `0`: nothing
    - Level `1`: only `1` quadrant
    - Level `2`: `1` large quadrant and `3` smaller ones
    - Level `3`: `1+3+9` quadrants, etc.

---

![](/images/draw/fractal-tree.png)
# Fractal Tree

- Recursive function to draw a tree
    - Parameters: initial position, trunk length, angle
- If trunk is less than 5 pixels
    - Draw only a segment (green)
- Otherwise:
    - Segment for trunk (brown)
    - At its tip, two branches with the same pattern
    - 1st branch, with rotation of -30°
    - 2nd branch, with rotation of +30°
    - Branch length reduced to 4/5 of the parameter

---

![](/images/hist/euclid.jpg)
# Greatest Common Divisor

- Read two numbers
- Compute their Greatest Common Divisor inside a function
- Display the result of the function

>

Try using both iteration and recursion
<br>
Euclid: GCD(a, b) = a, if b = 0;
<br>
GCD(a, b) = GCD(b, a mod b), if b > 0

---

# Fibonacci: Cache, Pair, and Iteration

- **Manual cache**: list `cache = [0, 1]` without `@lru_cache`
    - If `n < len(cache)` return `cache[n]`, otherwise compute, append, and return
- **Pair of values**: recursive function returning `(f(n), f(n + 1))`
    - Base case `n == 0` → `(0, 1)`; for `n > 0`, a single recursive call on `n - 1` suffices
- **Iterative version**: use only **two variables** (no lists) updated at each loop iteration
    - Compare clarity, memory usage (stack/cache), and result reuse

---

![](/images/math/cubic-function.png)
# Bisection, Recursion

- Find the zero of the following mathematical function
    - $f(x) = x^3 - x - 1$, for $1 \leq x \leq 2$ *($f(1) < 0$, $f(2) > 0$)*
    - Find $x$ such that $|f(x)| < 0.001$
- Define a recursive bisection function
    - Required parameters: *start of search interval*, *end of search interval*
    - Evaluate $f$ at the midpoint $m$
    - Call the function on the half-interval where $f$ changes sign

>

<https://en.wikipedia.org/wiki/Bisection_method>

---

![](/images/fun/bike-lock.png)
# Password Generation

- Generate all passwords of a given length (*arrangements with repetition*)
    - Parameter: length `n` of the passwords
    - Parameter: `str` containing possible symbols
    - Result: a list of strings
- Algorithm:
    - Length `0`: the only password is the empty string: `['']`
    - Otherwise: for each symbol chosen as the first character...
    - Concatenate it with all passwords of length `n - 1` (recursion)

>

Only recursive solutions will be accepted

---

![](/images/fun/elvis-lives.svg)
# Anagrams

- Generate all anagrams (permutations) of a string
- Result: a list of strings
- Algorithm:
    - Empty string: only itself
    - Otherwise: for each character...
    - Concatenate it with all permutations of the remaining characters (*recursion*)

---

![](/images/fun/hanoi-tower.png) ![](/images/fun/hanoi.svg)
# Tower of Hanoi

- Three pegs + N disks of decreasing diameter
- Move all disks from the first to the last peg
- Only one disk can be moved at a time
- A disk cannot be placed on top of a smaller disk
- Use recursion

>

Moving a single disk is immediate.
<br><br>
N disks: move N-1 disks to the peg that is neither source nor dest.,
<br>
move the last disk to the target peg,
<br>
move the remaining N-1 disks again.

---

![](/images/sys/file-system.svg)
# Printing Folders

- Reuse the `Node`, `Document`, `Folder` hierarchy from class (`c12_folders.py`)
- Add a `print(indent: int)` method to all nodes
    - Abstract in the base class `Node`
    - For a `Document`, print its indented name
    - For a `Folder`, print its name and then print all `_subnodes` with greater indentation
- Display the whole tree by calling `desktop.print(0)`

---

![](/images/comp/expression.svg)
# From Tree to Polish Notation

- In *Polish* (*prefix*) notation every operator precedes its operands, without parentheses
- Add a `prefix()` method to `Expr` and its subclasses (`expr.py`)
- Expected output on the example expression (`"* 5 + * x 2 4"`):

``` py
prod1 = BinaryOp("*", Var("x"), Num(2))
sum1 = BinaryOp("+", prod1, Num(4))
prod2 = BinaryOp("*", Num(5), sum1)
print(prod2.eval({"x": 3}))  # 50.0
print(prod2.prefix())        # * 5 + * x 2 4
```

---

# Strings in Nested Lists

- Create a tree of strings
    - Nested list structure

``` py
tree = [["spam"], [["egg", "sausage"], [], "spam"]]
```

- Write a function that finds the longest string
    - In tree, passed as parameter
    - In case of empty list, return `""`

---

# Website Map

- Reuse the `site` dictionary tree from class
    - Every page has a `"title"`
    - May have a `"children"` list, omitted on leaves
- Recursive function `show(node, indent=0)`
    - `indent` is the nesting level (4 spaces per level)
    - Print each page title on its own line
- Recursive function `find_page(node, title)`
    - Return the page *dictionary* with that title, or `None` if not found
- Show how many pages `"News"` contains (including itself) using `find_page` and `count_pages`
