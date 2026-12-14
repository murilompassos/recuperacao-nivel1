const botaoContato = document.getElementById('botao-contato');
const paragrafoContato = document.getElementById('contato');

botaoContato.addEventListener('click', function () {
  paragrafoContato.textContent = 'mucapassos@gmail.com';
  botaoContato.textContent = 'Contato exibido';
});
