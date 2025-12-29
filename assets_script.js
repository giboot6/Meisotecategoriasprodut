// Pequeno script para data dinâmica e comportamento mínimo
document.addEventListener('DOMContentLoaded', function(){
  var y = new Date().getFullYear();
  var el = document.getElementById('year');
  if(el) el.textContent = y;
  var ef = document.getElementById('year-footer');
  if(ef) ef.textContent = y;
});