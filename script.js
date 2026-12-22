// Status "aberto agora" calculado do horário da página (seg–sex 9–19, sáb 8–17)
(function () {
  var now = new Date();
  var day = now.getDay(); // 0 dom … 6 sáb
  var mins = now.getHours() * 60 + now.getMinutes();
  var open = null, close = null, label = "";
  if (day >= 1 && day <= 5) { open = 9 * 60; close = 19 * 60; }
  if (day === 6) { open = 8 * 60; close = 17 * 60; }
  var isOpen = open !== null && mins >= open && mins < close;
  if (isOpen) {
    var h = Math.floor(close / 60);
    label = "Aberto agora · fecha às " + h + "h";
  } else if (open !== null && mins < open) {
    label = "Fechado agora · abre hoje às " + Math.floor(open / 60) + "h";
  } else if (day === 6) {
    label = "Fechado agora · abre segunda às 9h";
  } else if (day === 0) {
    label = "Fechado hoje (domingo) · abre segunda às 9h";
  } else {
    label = "Fechado agora · abre amanhã às " + (day === 5 ? "8h" : "9h");
  }
  ["openStatus", "openStatus2"].forEach(function (id) {
    var el = document.getElementById(id);
    if (!el) return;
    el.classList.add(isOpen ? "is-open" : "is-closed");
    el.innerHTML = '<span class="dot"></span>' + label;
  });
})();
