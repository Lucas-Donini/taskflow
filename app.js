const form = document.querySelector('#form');
const lista = document.querySelector('#lista');
const campo = document.querySelector('#tarefa');
form.addEventListener('submit', e => {
  e.preventDefault();
  const texto = campo.value.trim();
  if (!texto) return;
  const item = document.createElement('li');
  item.textContent = texto;
  lista.append(item);
  form.reset();
});
