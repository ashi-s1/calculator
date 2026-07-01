const display = document.getElementById("display");


function appendToDisplay(input){
     display.value += input;
}
function clearDisplay(C){
      display.value = display.value.slice(0, -1);

}

function calculate() {
    const display = document.getElementById("display");
    try {
        // eval() automatically computes the string inside the display box
        display.value = eval(display.value); 
    } catch (error) {
        display.value = "Error"; // Catches badly formatted math
    }
}
