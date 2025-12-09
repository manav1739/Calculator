var screen = document.getElementById("display");

function showdisplay(input) {
    screen.value += input;
}

function AllClear() {
    screen.value = "";
}

function calculate() {
    try {
        screen.value = eval(screen.value);
    } catch {
        screen.value = "Error";
    }
}

function oneclear() {
    screen.value = screen.value.slice(0, -1);
}
