


let son = +prompt('1sonni kiriting');
let son2 = +prompt('2sonni kiriting');
let son3 = +prompt('3sonni kiriting');

let ortacha;

if ((son > son2 && son < son3) ) {
    ortacha = son;
} else if ((son2 > son && son2 < son3) || (son2 < son && son2 > son3)) {
    ortacha = son2;
} 
else if ( son3>son2 && son2 < son3){
       ortacha = son3;
}

else {
 

    alert('son yozmadiz ')
}

alert(" sonlarning ortachasi: " + ortacha);