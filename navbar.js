document.addEventListener('DOMContentLoaded', function() {
  document.getElementById('navbar-container').innerHTML = `
    <nav id="navmenu" class="navmenu">
      <ul>
            <li><a href="#hero" class="active">Hem</a></li>
            <li><a href="#details">Produkter</a></li>
            <li><a href="#pricing">Pris</a></li>
            <li><a href="#contacthub">Kontakt</a></li>
            <li><a href="https://pay-point.zendesk.com" target="_blank">Support</a></li>
          </ul>
          <i class="mobile-nav-toggle d-xl-none bi bi-list"></i>
    </nav>
  `;
});