function addValue(value){
    document.getElementById("display").value += value;
}

function calculate(){
    let expression = document.getElementById("display").value;
    document.getElementById("display").value = eval(expression);
}

function clearDisplay(){
    document.getElementById("display").value = "";
}

function deleteLast(){
    let current = document.getElementById("display").value;
    document.getElementById("display").value = current.slice(0,-1);
}