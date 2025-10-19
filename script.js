document.addEventListener('DOMContentLoaded', () => {
  const products = [
    {
      id: 'p1',
      title: '80 Mesh DGM for Coatings',
      summary: 'Barrier reinforcement grade for industrial primers and topcoats',
      specs: [
        ['Mica Type', 'Muscovite'],
        ['Mesh Size', '80 mesh (top size ~177 μm)'],
        ['Particle Size (D10 / D50 / D90)', '60 μm / 110 μm / 160 μm'],
        ['Oil Absorption', '≈ 32 g/100 g'],
        ['Moisture', '\u2264 0.5%'],
        ['pH (10% slurry)', '7.5 – 8.5'],
        ['Bulk Density', '0.45 g/cm³'],
        ['Specific Gravity', '≈ 2.8'],
        ['Color', 'Silvery tan'],
        ['Compliance', 'ISO 9001, REACH, RoHS'],
        ['Suggested Applications', 'Alkyd/epoxy coatings, corrosion-resistant primers, marine topcoats']
      ]
    },
    {
      id: 'p2',
      title: 'LCM Coarse Flakes',
      summary: 'Loss circulation material for drilling fluids (fracture bridging)',
      specs: [
        ['Mica Type', 'Phlogopite'],
        ['Flake Size', '2 – 6 mm'],
        ['Thermal Stability', 'Up to 850°C'],
        ['Acid Solubility (HCl)', '< 3%'],
        ['Moisture', '< 1%'],
        ['Bulk Density', '0.25 g/cm³'],
        ['Specific Gravity', '≈ 2.7'],
        ['Compliance', 'ISO 9001, REACH, RoHS'],
        ['Suggested Applications', 'Oil & gas drilling fluids, loss circulation control']
      ]
    },
    {
      id: 'p3',
      title: 'Electrical Insulating Grade Mica',
      summary: 'High dielectric performance for electrical and electronic insulation',
      specs: [
        ['Mica Type', 'Muscovite'],
        ['Mesh Size', '325 mesh (\u2264 45 μm)'],
        ['Particle Size (D50)', '≈ 20 μm'],
        ['Dielectric Strength', '≈ 20 kV/mm'],
        ['Dielectric Constant (1 MHz)', '6 – 8'],
        ['Volume Resistivity', '> 10^13 Ω·cm'],
        ['Fe2O3 (Iron Oxide)', '< 0.5%'],
        ['Oil Absorption', '≈ 25 g/100 g'],
        ['Moisture', '< 0.3%'],
        ['Compliance', 'ISO 9001, REACH, RoHS'],
        ['Suggested Applications', 'Insulating compounds, tapes, gaskets, potting systems']
      ]
    },
    {
      id: 'p4',
      title: 'Fine Mesh Muscovite for Plastics',
      summary: 'High aspect ratio filler for dimensional stability and stiffness',
      specs: [
        ['Mica Type', 'Muscovite'],
        ['Mesh Size', '325 mesh (\u2264 45 μm)'],
        ['Particle Size (D50 / D90)', '15 μm / 35 μm'],
        ['Aspect Ratio', '> 50:1 (typical)'],
        ['Whiteness', '> 80'],
        ['Oil Absorption', '≈ 28 g/100 g'],
        ['Moisture', '\u2264 0.5%'],
        ['Bulk Density', '0.60 g/cm³'],
        ['Compliance', 'ISO 9001, REACH, RoHS'],
        ['Suggested Applications', 'PP/PA/PE compounds, automotive plastics, appliance housings']
      ]
    },
    {
      id: 'p5',
      title: 'Ground Phlogopite for Drilling Fluids',
      summary: 'Thermally stable ground grade for wellbore stability',
      specs: [
        ['Mica Type', 'Phlogopite'],
        ['Mesh Size', '20/40'],
        ['Thermal Stability', 'Up to 900°C'],
        ['Acid Solubility (HCl)', '< 5%'],
        ['pH (10% slurry)', '7.0 – 9.0'],
        ['Bulk Density', '0.50 g/cm³'],
        ['Specific Gravity', '≈ 2.7'],
        ['Compliance', 'ISO 9001, REACH, RoHS'],
        ['Suggested Applications', 'Drilling fluids, wellbore stabilization, fluid loss control']
      ]
    }
  ];

  const gridEl = document.getElementById('product-grid');
  const modalEl = document.getElementById('product-modal');
  const specTable = document.getElementById('spec-table');
  const modalTitle = document.getElementById('modal-title');
  const quoteBtn = document.getElementById('modal-quote');
  const closeSelectors = '[data-close="true"]';
  const tickerViewport = document.getElementById('product-ticker');

  function openModal(product) {
    // Title
    modalTitle.textContent = product.title;

    // Build spec table
    specTable.innerHTML = '';
    const tbody = document.createElement('tbody');
    product.specs.forEach(([k, v]) => {
      const tr = document.createElement('tr');
      const th = document.createElement('th');
      th.textContent = k;
      const td = document.createElement('td');
      td.textContent = v;
      tr.appendChild(th); tr.appendChild(td);
      tbody.appendChild(tr);
    });
    // Add a last row for Packaging/Availability as placeholder
    const packagingRow = document.createElement('tr');
    const pth = document.createElement('th'); pth.textContent = 'Packaging / Availability';
    const ptd = document.createElement('td'); ptd.textContent = '25 kg bags | 1000 kg FIBCs | Custom on request';
    packagingRow.appendChild(pth); packagingRow.appendChild(ptd);
    tbody.appendChild(packagingRow);

    specTable.appendChild(tbody);

    // Quote button (mailto)
    const email = 'sales@yourcompany.com';
    const subject = encodeURIComponent(`Request Quote - ${product.title}`);
    const body = encodeURIComponent(
      [
        `Hello Sales Team,`,
        '',
        `Please provide a quotation and lead time for: ${product.title}.`,
        '',
        'Annual volume (approx):',
        'Delivery terms / destination:',
        'Required certifications (ISO/REACH/RoHS):',
        '',
        'Thank you.'
      ].join('\n')
    );
    quoteBtn.setAttribute('href', `mailto:${email}?subject=${subject}&body=${body}`);

    // Open
    modalEl.classList.add('open');
    modalEl.setAttribute('aria-hidden', 'false');
    // Prevent body scroll
    document.body.dataset.prevOverflow = document.body.style.overflow || '';
    document.body.style.overflow = 'hidden';
    // Focus close button for accessibility
    const closeBtn = modalEl.querySelector('.modal-close');
    closeBtn?.focus();
  }

  function closeModal() {
    modalEl.classList.remove('open');
    modalEl.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = document.body.dataset.prevOverflow || '';
  }

  // Event delegation for cards (click and Enter key)
  gridEl.addEventListener('click', (e) => {
    const card = e.target.closest('.product-card');
    if (!card) return;
    const id = card.getAttribute('data-product-id');
    const product = products.find(p => p.id === id);
    if (product) openModal(product);
  });

  gridEl.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      const card = e.target.closest('.product-card');
      if (!card) return;
      e.preventDefault();
      const id = card.getAttribute('data-product-id');
      const product = products.find(p => p.id === id);
      if (product) openModal(product);
    }
  });

  // Close handlers
  modalEl.addEventListener('click', (e) => {
    const target = e.target;
    if (!(target instanceof HTMLElement)) return;
    if (target.matches(closeSelectors)) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalEl.classList.contains('open')) closeModal();
  });

  // ---------- Ticker (auto-scrolling, one line at a time) ----------
  if (tickerViewport) {
    const list = tickerViewport.querySelector('.ticker-list');
    const items = Array.from(tickerViewport.querySelectorAll('.ticker-item'));
    let timerId = null;
    const intervalMs = 2200;

    function tickOnce() {
      // Move first li to bottom with smooth translate
      const first = list.firstElementChild;
      if (!first) return;
      const itemHeight = first.getBoundingClientRect().height;
      list.style.transition = 'transform 420ms ease';
      list.style.transform = `translateY(-${itemHeight}px)`;
      // After transition completes, reset and append
      setTimeout(() => {
        list.style.transition = 'none';
        list.appendChild(first);
        list.style.transform = 'translateY(0)';
      }, 440);
    }

    function start() {
      stop();
      timerId = setInterval(tickOnce, intervalMs);
    }
    function stop() {
      if (timerId) clearInterval(timerId);
      timerId = null;
    }

    // Pause on hover/focus within viewport
    tickerViewport.addEventListener('mouseenter', stop);
    tickerViewport.addEventListener('mouseleave', start);
    tickerViewport.addEventListener('focusin', stop);
    tickerViewport.addEventListener('focusout', start);

    // Click/keyboard open modal from ticker
    tickerViewport.addEventListener('click', (e) => {
      const li = e.target.closest('.ticker-item');
      if (!li) return;
      const id = li.getAttribute('data-product-id');
      const product = products.find(p => p.id === id);
      if (product) openModal(product);
    });
    tickerViewport.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        const li = e.target.closest('.ticker-item');
        if (!li) return;
        e.preventDefault();
        const id = li.getAttribute('data-product-id');
        const product = products.find(p => p.id === id);
        if (product) openModal(product);
      }
    });

    // Kickoff
    start();
  }
});
