![](/images/dev/bug-feature.png)
# Software Development
## Introduction to Programming

---

# Testing in Python

---

# 🧪 How to Test Code?

- Use a *debugger* to evaluate expressions at runtime
    - You can decide what to evaluate depending on the execution flow and generated values, without recompiling
- *Print* statements within the program
    - Expression value written to console or log file
- Both styles are poorly *automated*
    - Requires active intervention during tests
    - User judgment of results
    - Which values to analyze? Are they consistent?
- Poorly *composable*
    - Difficult to control many expressions in the debugger
    - “*Scroll blindness*”: too many print statements ⇒ less readable code

---

# 🧪 Unittest Library

- `unittest` tests do not require continuous user intervention or judgment
- Easy to run many tests together on a given project
- How to define a test?
    - Create a subclass of `unittest.TestCase`
    - Write test methods, named with the `test` prefix
    - To check the validity of an expression, use `assertTrue(bool)`

---

# 🧪 Test Example

- Check that a ball bounces correctly at the corner

``` py
import unittest
from c06_ball import Ball, ARENA_W, ARENA_H, BALL_W, BALL_H

MAX_X, MAX_Y = ARENA_W - BALL_W, ARENA_H - BALL_H

class SimpleTest(TestCase):

    def test_corner(self):
        b = Ball(MAX_X, MAX_Y)  # dx = 4, dy = 4
        b.move()
        self.assertTrue(b.pos() == (MAX_X - 4, MAX_Y - 4))

if __name__ == "__main__":
    unittest.main()
```

>

<https://fondinfo.github.io/play/?c21_simpletest.py>

---

# 🧪 Parameterized Tests

- Repeat a test with different parameters
    - One test case for each group of parameters?
    - In some applications, a huge number of tests!
- Simplistic solution: test containing a loop
    - At each iteration, a different group of parameters is prepared
    - Instructions to be tested are executed on the new parameters
    - Problem: the test stops at the first error

---

# 🧪 Parameterized Test, Simplistic

- If a test fails, all subsequent ones are not executed

``` py
class ParamBallTest(unittest.TestCase):

    def test_move(self):
        test_values = [ (40, 80, 44, 84),
                        (40, MAX_Y - 4, 44, MAX_Y),
                        (40, MAX_Y, 44, MAX_Y - 4),
                        (MAX_X - 4, 80, MAX_X, 84),
                        (MAX_X, 80, MAX_X - 4, 84) ]

        for param in test_values:
            x0, y0, x1, y1 = param
            b = Ball(x0, y0)
            b.move()
            self.assertTrue(b.pos() == (x1, y1))
```

---

# 🧪 Subtests, Python 3.4

- All subtests are executed, even if one fails

``` py
class ParamBallTest(unittest.TestCase):

    def test_move(self):
        test_values = [ (40, 80, 44, 84),
                        (40, MAX_Y - 4, 44, MAX_Y),
                        (40, MAX_Y, 44, MAX_Y - 4),
                        (MAX_X - 4, 80, MAX_X, 84),
                        (MAX_X, 80, MAX_X - 4, 84) ]

        for param in test_values:
            with self.subTest(param=param):
                x0, y0, x1, y1 = param
                b = Ball(x0, y0)
                b.move()
                self.assertTrue(b.pos() == (x1, y1))
```

---

![](/images/dev/strawman.png)
# 🧪 Mock Object

- *Unit test*: test *only one object* at a time
- If another object is needed, a **mock** is created
- Mock: methods with predefined responses

``` py
class TurtleTest(TestCase):
    def test_collide_ball(self):
        arena = Mock()  # from unittest.mock
        ball = Mock(spec=Ball)  # to fool isinstance
        arena.size.return_value = (480, 360)
        arena.current_keys.return_value = []
        arena.collisions.return_value = [ball]
        turtle = TurtleHero((230, 170))
        turtle.move(arena)  # hit
        turtle.move(arena)  # no effect
        self.assertEqual(turtle.lives(), 2)
```

>

<https://fondinfo.github.io/play/?c21_bouncetest.py>

---

# 🥷 Checking Exceptions

- Programmer's job
    - Code that correctly completes execution in normal cases...
    - But also shows expected behavior in exceptional situations
- How to verify that an expected exception is actually raised?
    - Use the `assertRaises` method directly, passing a function and parameters
    - Or create a *context* with `with`
- Example: Does `sqrt` actually raise an expected exception?

``` py
def test_sqrt_domain(self):
    with self.assertRaises(ValueError):
        sq = math.sqrt(-1)
```

---

# 🥷 Fixture

- Two or more tests operate on identical or similar sets of objects
    - This common initial configuration is called a *fixture*
- If there are several tests with a common fixture...
    - Add fields for the various parts of the fixture
    - Initialize these fields in the `setUp` method
    - Release any allocated resources in the `tearDown` method
- Once the fixture is created, it can be used by all test cases
    - Add test methods to the class
    - `setUp` and `tearDown` are executed before and after each test

---

# 🥷 Fixture Example

- Numerous test methods operating on the same initial data
    - Example, a configuration of balls in predefined positions

``` py
class SimpleBallTest(unittest.TestCase):

    def setUp(self):
        self.b1 = Ball((80, 40))
        self.b2 = Ball((40, 80))
        self.b3 = Ball((120, 20))
```

---

# 🧪 Running Tests

- Mechanisms for defining tests to execute and organizing results
- Running tests from the command line
    - Inclusion of module tests, class tests, or specific test methods
    - Simple form of *test discovery*, for "`test*.py`" modules

``` sh
python -m unittest test_module1 test_module2
python -m unittest *test.py
python -m unittest test_module.TestClass
python -m unittest test_module.TestClass.test_method
python -m unittest discover
```

- Annotation `@unittest.skip("reason for skipping")`
    - Instructs the framework to ignore a specific test method
    - Message to document the decision

---

# 🥷 Test Suite

- Mechanism to logically *group* tests and *run them together*
- The `TestSuite` class represents a test suite
    - List of test classes added with the `addTest` method
- The `TestRunner` class represents a test runner
    - For the console, `TextTestRunner` is used, already included in the framework

``` py
suite = unittest.TestSuite()
suite.addTest(SimpleBallTest())
runner = unittest.TextTestRunner()
runner.run(suit)
```
