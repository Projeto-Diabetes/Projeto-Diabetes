const cardDiabetes = document.getElementById('cardDiabetes');
const botoesVirar = cardDiabetes.querySelectorAll('.btn-virar');

botoesVirar.forEach((botao) => {
  botao.addEventListener('click', () => {
    cardDiabetes.classList.toggle('virado');
  });
});
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('#tipos-diabetes .flip-tipo').forEach((card) => {
    const botoes = card.querySelectorAll('.btn-virar-tipo');

    botoes.forEach((botao) => {
      botao.addEventListener('click', () => {
        card.classList.toggle('virado-tipo');
      });
    });
  });
});