const inputNumero = document.getElementById('numero-input');
const btnGerar = document.getElementById('btn-gerar');
const caixaResultado = document.getElementById('resultado');
const tituloTabuada = document.getElementById('titulo-tabuada');
const listaTabuada = document.getElementById('lista-tabuada');

function gerarTabuada() {
  const valor = inputNumero.value;
  if (valor === '') {
    alert('Por favor, digite um número válido.');
    return;
  }
  const numero = Number(valor);
  tituloTabuada.textContent = `Tabuada do ${numero}`;
  listaTabuada.innerHTML = '';
  for (let i = 1; i <= 10; i++) {
    const item = document.createElement('li');
    item.className = 'py-1 border-b border-slate-800 last:border-none';
    item.textContent = `${numero} x ${i} = ${numero * i}`;
    listaTabuada.appendChild(item);
  }
  caixaResultado.classList.remove('hidden');
}

btnGerar.addEventListener('click', gerarTabuada);
inputNumero.addEventListener('keypress', (e) => { if (e.key === 'Enter') gerarTabuada(); });
