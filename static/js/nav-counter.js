// Contatore visite nell'header, accanto alla ricerca.
// Stesso meccanismo del contatore in home page: storico Jetpack Stats (fisso) + conteggio live GoatCounter (senza cookie).
(function () {
var GC_TOTAL = 'https://mediaresenzaconfini.goatcounter.com/counter/TOTAL.json';
var BASELINE_VIEWS = 185649; // storico Jetpack Stats (WordPress) rilevato il 12/08/2026, prima del passaggio a GoatCounter

function fmtIt(n) {
return Number(n).toLocaleString('it-IT');
}

var el = document.getElementById('nav-visit-counter');
if (el) {
fetch(GC_TOTAL).then(function (r) {
return r.ok ? r.json() : Promise.reject(r.status);
}).then(function (data) {
var live = parseInt(String(data.count).replace(/[^\d]/g, ''), 10);
if (!isNaN(live)) el.textContent = fmtIt(BASELINE_VIEWS + live);
}).catch(function () { /* resta il valore statico dell'ultima build */ });
}
})();
