function clock() {
  var d = new Date();

  var h = d.getHours();
  var m = d.getMinutes();
  var s = d.getSeconds();
  var am = "AM";

  if (h >= 12) { am = "PM"; }
  if (h > 12) { h = h - 12; }
  if (h == 0) { h = 12; }


  if (h < 10) {
    h = "0" + h;
  } else {
    h = h;
  }
  if (m < 10) {
    m = "0" + m;
  } else {
    m = m;
  }
  if (s < 10) {
    s = "0" + s;
  } else {
    s = s;
  }

  document.getElementById("h").innerHTML = h;
  document.getElementById("m").innerHTML = m;
  document.getElementById("s").innerHTML = s;
  document.getElementById("ampm").innerHTML = am;

  var days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  var months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

  document.getElementById("date").innerHTML = days[d.getDay()] + ", " + months[d.getMonth()] + " " + d.getDate();
}

setInterval(clock, 1000);
clock();
