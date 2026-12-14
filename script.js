const botaoContato = document.getElementById('botao-contato');
const paragrafoContato = document.getElementById('contato');

botaoContato.addEventListener('click', function () {
  paragrafoContato.textContent = 'mucapassos@gmail.com';
  botaoContato.textContent = 'Contato exibido';
});

const campoNota1 = document.getElementById('nota1');
const campoNota2 = document.getElementById('nota2');
const botaoCalcular = document.getElementById('botao-calcular');
const paragrafoResultado = document.getElementById('resultado');

botaoCalcular.addEventListener('click', function () {
  const nota1 = Number(campoNota1.value);
  const nota2 = Number(campoNota2.value);

  const media = (nota1 + nota2) / 2;

  if (media >= 6) {
    paragrafoResultado.textContent = 'Sua média é: ' + media + ' - Aprovado';
  } else {
    paragrafoResultado.textContent = 'Sua média é: ' + media + ' - Reprovado';
  }
});
