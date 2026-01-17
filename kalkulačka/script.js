
/*
var age = prompt("zmrde kolik ti je let")

if(age == 15){
    console.log("well well well")
}
else if(age > 15){
    console.log("good boy")
}
else
{
    console.log("bruh")
}

document.getElementById("apple")


*/
/*

function vrm() {
    var hodnota = Number(document.getElementById("test").value);
    if (hodnota > 5) {
        alert("woah woah celkem malo twin");
    }
}
    */


// uhodni číslo
/*
function vrm(){
var nahoda = Math.floor(Math.random() * 20) + 1; // 1-20
var smile = true

while(smile === true){
    var vysledek = prompt("napiš mi nějake číslo")

    if(vysledek == nahoda){
        alert("uhodl jsi to")
        smile = false;
    }
    else if(vysledek > nahoda){
        alert("moc hodně")
    }
    else{
        alert("moc málo")
    }

}
}

*/


// idk kontrola čísla 
/*
function vrm(){
    var penis = prompt("napiš nějake cislo")
    if(penis == 15){
        alert("good boyy")
    }
    else if(penis > 15)
    {
      alert("zmrde moc málo")
    }
    else if(penis < 15)
    {
        alert("moc hodně")
    }
    else{
        alert("napiš číslo zmrde")
    }

}
    */


// kalkulačka
/*

function vrm()
{
    var jedna = prompt("napiš první číslo");

    var dva = prompt("napiš druhé číslo");

    var znamenko = prompt("napiš znaménko")

    if(znamenko == "+"){
        alert(jedna + dva)
    }
    else if(znamenko == "-"){
        alert(jedna - dva)
    }
    else if(znamenko == "*"){
        alert(jedna + dva)
    }
    else{
        alert(jedna / dva )
    }
}
*/

//kalkulačka s tlacitkama 

const display = document.getElementById("display");

function appendtodisplay(input){
 display.value += input;
}

function calculate(){
    try{
        display.value = eval(display.value);
    }
    catch(error){
       display.value = "error";
    };
    
}

function cleardisplay(){
display.value = "";
}



