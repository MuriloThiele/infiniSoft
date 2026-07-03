document.addEventListener('DOMContentLoaded', function () {
  // Mobile nav toggle
  var toggle = document.querySelector('.nav-toggle');
  var links = document.querySelector('.nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', function () {
      links.classList.toggle('open');
    });
    links.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { links.classList.remove('open'); });
    });
  }

  // Scroll reveal (light theme + dark/saude theme)
  var els = document.querySelectorAll('.fade-up, .sd-reveal');
  if ('IntersectionObserver' in window) {
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    els.forEach(function (el) { obs.observe(el); });
  } else {
    els.forEach(function (el) { el.classList.add('in'); });
  }

  // Contact form — builds a mailto: to send the submission to the InfiniSoft inbox.
  // (Static site, no backend: this opens the visitor's own email client pre-filled
  // and addressed to murilo.thiele@gmail.com; it does not silently submit on its own.)
  var form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var get = function (name) {
        var el = form.elements[name];
        return el ? el.value : '';
      };
      var produtoLabels = {
        conectores: 'InfiniSoft Conectores — integração de sistemas',
        saude: 'InfiniSoft Saúde — laudos clínicos com IA',
        ambos: 'Ainda não sabe / quer entender os dois'
      };
      var produto = produtoLabels[get('produto')] || get('produto') || 'Não especificado';
      var subject = 'Novo contacto pelo site InfiniSoft — ' + (get('produto') ? produto : 'Geral');
      var body =
        'Nome: ' + get('nome') + '\n' +
        'Empresa / Organização: ' + get('empresa') + '\n' +
        'Email: ' + get('email') + '\n' +
        'Telefone: ' + get('telefone') + '\n' +
        'Produto de interesse: ' + produto + '\n\n' +
        'Mensagem:\n' + get('mensagem');

      var mailtoUrl = 'mailto:murilo.thiele@gmail.com'
        + '?subject=' + encodeURIComponent(subject)
        + '&body=' + encodeURIComponent(body);

      var success = document.getElementById('form-success');
      if (success) {
        success.classList.add('show');
        success.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      window.location.href = mailtoUrl;
    });
  }

  // Active nav link highlighting
  var path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(function (a) {
    var href = a.getAttribute('href');
    if (href === path) a.classList.add('active');
  });

  // Header border accent on scroll (used on saude.html)
  var header = document.querySelector('.site-header');
  if (header && document.body.classList.contains('saude-body')) {
    window.addEventListener('scroll', function () {
      header.style.borderBottomColor = window.scrollY > 20 ? '#00E5FF' : 'rgba(255,255,255,.08)';
    });
  }
});
