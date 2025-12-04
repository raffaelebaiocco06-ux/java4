/* ESERCIZIO 1
 Scrivi una funzione di nome "area", che riceve due parametri (l1, l2) e calcola l'area del rettangolo associato.
*/
/* SCRIVI QUI LA TUA RISPOSTA */
function area(l1, l2) {
  return l1 * l2;
}

console.log("L'area è " + area(2, 6));

/* ESERCIZIO 2
 Scrivi una funzione di nome "crazySum", che riceve due numeri interi come parametri.
 La funzione deve ritornare la somma dei due parametri, ma se il valore dei due parametri è il medesimo deve invece tornare
 la loro somma moltiplicata per tre.
*/
/*
function crazySum(n1, n2) {
  if (n1 === n2) {
    return (n1 + n2) * 3;
  } else {
    return n1 + n2;
  }
}
let prompt1 = window.prompt("inserire numeri");
let n1 = parseInt(prompt1);
let prompt2 = window.prompt("inserire numeri");
let n2 = parseInt(prompt2);
console.log(crazySum(n1, n2));    /*

/* ESERCIZIO 3
 Scrivi una funzione di nome "crazyDiff" che calcola la differenza assoluta tra un numero fornito come parametro e 19.
 Deve inoltre tornare la differenza assoluta moltiplicata per tre qualora il numero fornito sia maggiore di 19.
*/

/* SCRIVI QUI LA TUA RISPOSTA

function crazyDiff(n3) {
  if (n3 > 19) {
    return (n3 - 19) * 3;
  } else {
    return n3 - 19;
  }
}
let prompt3 = window.prompt("inserire numeri");
let n3 = parseInt(prompt3);

console.log(crazyDiff(n3)); 
 */

/* ESERCIZIO 4
 Scrivi una funzione di nome "boundary" che accetta un numero intero n come parametro, e ritorna true se n è compreso tra 20 e 100 (incluso) oppure
 se n è uguale a 400.
*/
/*
function boundary(n) {
  if ((n >= 20 && n <= 100) || n === 400) {
    return true;
  } else {
    return false;
  }
}

let prompt4 = window.prompt("Inserire un numero");
let n4 = parseInt(prompt4);

console.log(boundary(n4));

 SCRIVI QUI LA TUA RISPOSTA   */

/* ESERCIZIO 5
 Scrivi una funzione di nome "epify" che accetta una stringa come parametro.
 La funzione deve aggiungere la parola "EPICODE" all'inizio della stringa fornita, ma se la stringa fornita comincia già con "EPICODE" allora deve
 ritornare la stringa originale senza alterarla.
*/
function epify(stringa) {
  if (stringa.indexOf("EPICODE") === 0) {
    console.log(stringa);
  } else {
    console.log("EPICODE " + stringa);
  }
}
let frase = "è una scuola"; // tosta questo
epify(frase);

/* SCRIVI QUI LA TUA RISPOSTA */

/* ESERCIZIO 6
 Scrivi una funzione di nome "check3and7" che accetta un numero positivo come parametro. La funzione deve controllare che il parametro sia un multiplo
 di 3 o di 7. (Suggerimento: usa l'operatore modulo)
*/
/*
function check3and7(pos) {
  if (pos > 0) {
    if (pos % 3 == 0 || pos % 7 == 0) {
      console.log(pos + " è multiplo di 3 o 7");
    }
  } else {
    return false;
  }
}
let prompt6 = window.prompt("Inserire un numero");
let pos = parseInt(prompt6);
check3and7(pos);

 SCRIVI QUI LA TUA RISPOSTA */

/* ESERCIZIO 7
 Scrivi una funzione di nome "reverseString", il cui scopo è invertire una stringa fornita come parametro (es. "EPICODE" --> "EDOCIPE")
*/
function reverseString(stringa) {
  return stringa.split("").reverse().join("");
}

let frase2 = "epicode";
console.log(reverseString(frase2));

/* SCRIVI QUI LA TUA RISPOSTA */

/* ESERCIZIO 8
 Scrivi una funzione di nome "upperFirst", che riceve come parametro una stringa formata da diverse parole.
 La funzione deve rendere maiuscola la prima lettera di ogni parola contenuta nella stringa.
*/
/*
function upperFirst(stringa) {
  let parole = stringa.split(" ");
  for (let i = 0; i < parole.length; i++) {
    parole[i] = parole[i].charAt(0).toUpperCase() + parole[i].slice(1);
  }

  console.log(parole.join(" "));
}
let prompt8 = window.prompt("Inserire frase");
upperFirst(prompt8);
*/

/* ESERCIZIO 9
 Scrivi una funzione di nome "cutString", che riceve come parametro una stringa. La funzione deve creare una nuova stringa senza il primo e l'ultimo carattere
 della stringa originale.
*/

/* SCRIVI QUI LA TUA RISPOSTA 
function cutString(stringa) {
  stringa = stringa.split("");
  stringa.pop();
  stringa.shift();
  stringa = stringa.join("");
  console.log(stringa);
}
let prompt9 = window.prompt("Inserire frase");
cutString(prompt9);
*/
/* ESERCIZIO 10
 Scrivi una funzione di nome "giveMeRandom", che accetta come parametro un numero n e ritorna un'array contenente n numeri casuali inclusi tra 0 e 10.
*/
function giveMeRandom(n) {
  n1 = [];
  for (let i = 0; i < n; i++) {
    n1.push(Math.floor(Math.random() * 11));
    console.log(n1[i]);
  }
}
let n10 = 10;
giveMeRandom(n10);
