/* =========================================================
   Lux Molecules - shared page chrome (header + footer)
   Renders into [data-lux-header] and [data-lux-footer].
   ========================================================= */
(function () {
  const header = document.querySelector('[data-lux-header]');
  if (header) {
    header.innerHTML = `
      <header class="site-header">
        <nav class="nav">
          <a class="brand" href="index.html">
            <span class="brand-text">
              <span class="lux">LUX</span>
              <span class="sub">MOLECULES</span>
            </span>
          </a>
        </nav>
      </header>`;
  }

  const footer = document.querySelector('[data-lux-footer]');
  if (footer) {
    footer.innerHTML = `
      <p class="disclaimer">
        <strong>For research use only · not for human consumption.</strong><br>
        Based on a U-100 insulin syringe scale (100 units = 1 mL).
      </p>
      <div style="text-align:center;">
        <a class="back-link" href="index.html">&#8592; Back to all calculator options</a>
      </div>
      <div style="height:48px"></div>`;
  }
})();
