function roll() {
    var nr1 = Math.random();
    var nr2 = Math.random();
    var threshold = 0.1;
    var text1 = document.getElementById("nr1");
    var text2 = document.getElementById("nr2");

    console.log(nr1);
    console.log(nr2);

    if (nr1 >= 0.5) {
        text1.innerHTML = "Lower";
    } else {
        text1.innerHTML = "Higher";
    }

    for (var i = 0; i < 10; i++) {
        if (nr2 < threshold) {
            text2.innerHTML = threshold.toFixed(1);
            break;
        } else {
            threshold += 0.1;
        }
    }
}