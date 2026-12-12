// Lex Tecnologias — menu no celular, lançador de apps, filtro de apps e ano do rodapé
(function () {
  var botao = document.querySelector('.botao-menu');
  var menu = document.getElementById('menu');
  var btnApps = document.querySelector('.botao-lancador');
  var lancador = document.getElementById('lancador');

  function fecharLancador() {
    if (lancador && !lancador.hidden) {
      lancador.hidden = true;
      btnApps.setAttribute('aria-expanded', 'false');
    }
  }
  function fecharMenu() {
    if (menu && menu.classList.contains('aberto')) {
      menu.classList.remove('aberto');
      botao.setAttribute('aria-expanded', 'false');
    }
  }

  if (botao && menu) {
    botao.addEventListener('click', function (e) {
      e.stopPropagation();
      fecharLancador();
      var aberto = menu.classList.toggle('aberto');
      botao.setAttribute('aria-expanded', aberto ? 'true' : 'false');
    });
  }

  if (btnApps && lancador) {
    btnApps.addEventListener('click', function (e) {
      e.stopPropagation();
      fecharMenu();
      lancador.hidden = !lancador.hidden;
      btnApps.setAttribute('aria-expanded', lancador.hidden ? 'false' : 'true');
    });
    lancador.addEventListener('click', function (e) { e.stopPropagation(); });
    document.addEventListener('click', fecharLancador);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { fecharLancador(); fecharMenu(); }
    });
  }

  // filtro por área
  document.querySelectorAll('.filtros').forEach(function (barra) {
    var lista = barra.nextElementSibling;
    barra.addEventListener('click', function (e) {
      var b = e.target.closest('.filtro');
      if (!b) return;
      var cat = b.getAttribute('data-filtro');
      barra.querySelectorAll('.filtro').forEach(function (x) {
        var ativo = x === b;
        x.classList.toggle('ativo', ativo);
        x.setAttribute('aria-pressed', ativo ? 'true' : 'false');
      });
      lista.querySelectorAll('.app').forEach(function (a) {
        a.hidden = !(cat === 'todos' || a.getAttribute('data-cat') === cat);
      });
    });
  });

  var ano = document.getElementById('ano');
  if (ano) ano.textContent = new Date().getFullYear();
})();
