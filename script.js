var second = 0;
var minute = 0;
var hour = 0;
var d = new Date();

setInterval(function () {
    d = new Date();
    second = d.getSeconds();
    minute = d.getMinutes();
    hour = d.getHours();

   
    let secondDeg = second * 6;

    document.getElementById("second_strilkalari").style.transform = "rotate(" + secondDeg + "deg)";
}, 1000);
setInterval(function () {
    d = new Date();
    second = d.getSeconds();
    minute = d.getMinutes();
    hour = d.getHours();

   
    let minuteDeg = minute * 6;

    document.getElementById("minut_strilkalari").style.transform = "rotate(" + minuteDeg + "deg)";
}, );
setInterval(function () {
    d = new Date();
    second = d.getSeconds();
    minute = d.getMinutes();
    hour = d.getHours();

   
    let hourDeg = hour * 6;

    document.getElementById("soat_strilkalari").style.transform = "rotate(" + hourDeg + "deg)";
}, );