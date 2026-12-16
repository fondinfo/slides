![](/images/dev/bug-feature.png)
# Sviluppo del software
## Introduzione alla programmazione

---

# Collaudo in Python

---

# 🧪 Come collaudare il codice?

- Usare un *debugger* per valutare espressioni in fase di esecuzione
    - Si può decidere cosa valutare a seconda del flusso di esecuzione e dei valori generati, senza ricompilare
- Istruzioni di *stampa* all'interno del programma
    - Valore di espressioni scritto a console o su file di log
- Entrambi gli stili, scarsamente *automatizzati*
    - Necessità di intervento attivo durante i test
    - Giudizio dei risultati da parte dell'utente
    - Quali valori analizzare? Sono coerenti?
- Scarsamente *componibili*
    - Difficile controllare molte espressioni nel debugger
    - “*Scroll blindness*”: troppe istruzioni di stampa ⇒ codice poco leggibile

---

# 🧪 Libreria unittest

- I test `unittest` non richiedono continuo intervento o giudizio da parte dell'utente
- Facile eseguire molti test assieme, su un certo progetto
- Come definire un test?
    - Creare una sottoclasse di `unittest.TestCase`
    - Scrivere metodi di test, denominati con prefisso `test`
    - Per controllare la validità di una espressione, usare `assertTrue(bool)`

---

# 🧪 Esempio di test

- Controllare che una pallina rimbalzi correttamente all'angolo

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

# 🧪 Test parametrizzati

- Ripetere un test con diversi parametri
    - Un test case per ogni gruppo di parametri?
    - In alcune applicazioni, enorme quantità di test!
- Soluzione semplicistica: test contenente un ciclo
    - A ogni iterazione, preparato un gruppo di parametri diversi
    - Eseguite le istruzioni da testare sui nuovi parametri
    - Problema: il test si blocca al primo errore

---

# 🧪 Test parametrizzato, semplicistico

- Se un test fallisce, tutti i successivi non vengono eseguiti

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

# 🧪 Sottotest, Python 3.4

- Eseguiti tutti i sottotest, anche se uno fallisce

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

![](/images/oop/strawman.png)
# 🧪 Oggetto fantoccio

- *Unit test* : testare *un solo oggetto* alla volta
- Se serve qualche altro oggetto, si crea un **mock**
- Fantoccio: metodi con risposte predefinite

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

# 🥷 Controllare le eccezioni

- Mestiere del programmatore
    - Codice che completa correttamente l'esecuzione nei casi normali...
    - Ma che anche in situazioni eccezionali mostra il comportamento atteso
- Come verificare che una eccezione attesa sia effettivamente sollevata?
    - Usare il metodo `assertRaises` direttamente, passando una funzione e i parametri
    - Oppure creare un *contesto* con `with`
- Esempio: `sqrt` solleva effettivamente una eccezione attesa?

``` py
def test_sqrt_domain(self):
    with self.assertRaises(ValueError):
        sq = math.sqrt(-1)
```

---

# 🥷 Fixture

- Due o più test operano su insiemi di oggetti uguali o simili
    - Questa configurazione iniziale comune si definisce *fixture*
- Se ci sono diversi test con una fixture comune...
    - Aggiungere dei campi per le varie parti della fixture
    - Inizializzare questi campi, nel metodo `setUp`
    - Liberare eventuali risorse allocate, nel metodo `tearDown`
- Una volta creata la fixture, può essere usata da tutti i test case
    - Aggiungere metodi di test alla classe
    - `setUp` e `tearDown` eseguiti prima e dopo ogni test

---

# 🥷 Esempio di fixture

- Numerosi metodi di test che operano su stessi dati iniziali
    - Esempio, una configurazione di palline in posizioni predefinite

``` py
class SimpleBallTest(unittest.TestCase):

    def setUp(self):
        self.b1 = Ball((80, 40))
        self.b2 = Ball((40, 80))
        self.b3 = Ball((120, 20))
```

---

# 🧪 Esecuzione dei test

- Meccanismi per definire i test da eseguire e organizzare i risultati
- Esecuzione di test dalla linea di comando
    - Inclusione dei test di un modulo, di una classe, o metodi di test specifici
    - Semplice forma di *test discovery*, per moduli “`test*.py`”

``` sh
python -m unittest test_module1 test_module2
python -m unittest *test.py
python -m unittest test_module.TestClass
python -m unittest test_module.TestClass.test_method
python -m unittest discover
```

- Annotazione `@unittest.skip("reason for skipping")`
    - Indica al framework di ignorare un certo metodo di test
    - Messaggio per documentare la decisione

---

# 🥷 Test suite

- Meccanismo per *raggruppare* logicamente dei test ed *eseguirli assieme*
- La classe `TestSuite` rappresenta una test suite
    - Lista di classi di test aggiunte con il metodo `addTest`
- La classe `TestRunner` rappresenta un esecutore di test
    - Per la console, si usa `TextTestRunner`, già inclusa nel framework

``` py
suite = unittest.TestSuite()
suite.addTest(SimpleBallTest())
runner = unittest.TextTestRunner()
runner.run(suit)
```
