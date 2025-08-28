$(document).ready(function() {
    $('#mobile_btn').on('click', function () {
        $('#mobile_menu').toggleClass('active');
        $('#mobile_btn').find('i').toggleClass('fa-x');
    });

    const sections = $('section');
    const navItems = $('.nav-item');

    $(window).on('scroll', function () {
        const header = $('header');
        const scrollPosition = $(window).scrollTop() - header.outerHeight();

        let activeSectionIndex = 0;

        if (scrollPosition <= 0) {
            header.css('box-shadow', 'none');
        } else {
            header.css('box-shadow', '5px 1px 5px rgba(0, 0, 0, 0.1');
        }

        sections.each(function(i) {
            const section = $(this);
            const sectionTop = section.offset().top - 96;
            const sectionBottom = sectionTop+ section.outerHeight();

            if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
                activeSectionIndex = i;
                return false;
            }
        })

        navItems.removeClass('active');
        $(navItems[activeSectionIndex]).addClass('active');
    });

    ScrollReveal().reveal('#cta', {
        origin: 'left',
        duration: 2000,
        distance: '20%'
    });

    ScrollReveal().reveal('.dish', {
        origin: 'left',
        duration: 2000,
        distance: '20%'
    });

    ScrollReveal().reveal('#testimonial_chef', {
        origin: 'left',
        duration: 1000,
        distance: '20%'
    })

    ScrollReveal().reveal('.feedback', {
        origin: 'right',
        duration: 1000,
        distance: '20%'
    })
});

/* ====== Added by ChatGPT: Menu modal, Reviews load-more, and Order panel ====== */
(function(){
  // Inject base styles for modals/panels
  const style = document.createElement('style');
  style.textContent = `
  .overlay-modal{position:fixed;inset:0;background:rgba(0,0,0,.6);backdrop-filter:blur(2px);display:none;align-items:center;justify-content:center;z-index:9999;}
  .overlay-modal.active{display:flex;}
  .modal-card{width:min(920px,92vw);max-height:85vh;overflow:auto;background:#151515;color:#fff;border:1px solid #2a2a2a;border-radius:16px;box-shadow:0 10px 50px rgba(0,0,0,.5);}
  .modal-header{display:flex;align-items:center;justify-content:space-between;padding:14px 18px;border-bottom:1px solid #262626;background:#0f0f0f;position:sticky;top:0;z-index:1}
  .modal-title{font:600 1.1rem/1.2 Poppins,system-ui;color:#fff;letter-spacing:.3px}
  .modal-close{background:transparent;border:0;color:#aaa;font-size:1.2rem;cursor:pointer}
  .modal-body{padding:18px}
  .grid-menu{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:14px}
  .menu-item{background:#1b1b1b;border:1px solid #272727;border-radius:12px;overflow:hidden;display:flex;gap:12px;padding:12px}
  .menu-item img{width:72px;height:72px;object-fit:cover;border-radius:10px}
  .menu-item h4{margin:0 0 4px 0;font-weight:600}
  .price{color:#ff6a28;font-weight:700}
  .chip{display:inline-block;padding:4px 8px;border-radius:9999px;background:#262626;color:#bbb;font-size:.75rem;margin-left:8px}
  .order-panel{position:fixed;right:20px;bottom:20px;width:min(420px,92vw);background:#111;border:1px solid #292929;border-radius:16px;box-shadow:0 18px 80px rgba(0,0,0,.6);display:none;z-index:9998}
  .order-panel.active{display:block}
  .order-header{display:flex;align-items:center;justify-content:space-between;padding:12px 14px;border-bottom:1px solid #242424;background:#0c0c0c}
  .order-body{padding:14px;max-height:50vh;overflow:auto}
  .order-item{display:flex;justify-content:space-between;align-items:center;padding:8px 0;border-bottom:1px dashed #2a2a2a}
  .order-qty{display:flex;gap:8px;align-items:center}
  .order-qty button{background:#1f1f1f;border:1px solid #2c2c2c;color:#eee;width:26px;height:26px;border-radius:8px}
  .order-footer{display:flex;align-items:center;justify-content:space-between;padding:12px 14px;border-top:1px solid #242424;background:#0c0c0c}
  .btn-primary{background:#ff6a28;border:0;color:#fff;padding:10px 14px;border-radius:10px;cursor:pointer;font-weight:600}
  .btn-secondary{background:#1c1c1c;border:1px solid #2a2a2a;color:#eee;padding:10px 14px;border-radius:10px;cursor:pointer}
  .hidden-soft{display:none !important}
  `;
  document.head.appendChild(style);

  // Utility: create element from HTML
  function h(html){ const t=document.createElement('template'); t.innerHTML=html.trim(); return t.content.firstElementChild; }

  // ===== MENU MODAL =====
  const menuOverlay = h(`
    <div class="overlay-modal" id="menuOverlay" role="dialog" aria-modal="true" aria-labelledby="menuTitle">
      <div class="modal-card">
        <div class="modal-header">
          <div class="modal-title" id="menuTitle">Cardápio</div>
          <button class="modal-close" aria-label="Fechar" data-close-menu>&times;</button>
        </div>
        <div class="modal-body">
          <div class="grid-menu" id="menuGrid"></div>
        </div>
      </div>
    </div>
  `);
  document.body.appendChild(menuOverlay);

  const defaultMenu = [
    {img:'src/images/dish.png', name:'Burger da Casa', desc:'Pão brioche, blend 180g, queijo e molho especial.', price:29.9, tag:'Mais pedido'},
    {img:'src/images/dish2.png', name:'Cheese Bacon', desc:'Duplo cheddar, bacon crocante.', price:34.9, tag:'Novo'},
    {img:'src/images/dish3.png', name:'Veggie Grill', desc:'Hambúrguer de grão-de-bico, salada e maionese veg.', price:27.5, tag:'Veggie'},
    {img:'src/images/dish4.png', name:'Combo Família', desc:'2 burgers + fritas grande + 2 refri.', price:79.9, tag:'Oferta'},
    {img:'src/images/dish2.png', name:'Chicken Crispy', desc:'Frango empanado crocante, maionese da casa.', price:31.0},
    {img:'src/images/dish3.png', name:'Salada Caesar', desc:'Alface, frango, croutons e parmesão.', price:24.0},
  ];

  const menuGrid = menuOverlay.querySelector('#menuGrid');
  defaultMenu.forEach(item => {
    menuGrid.appendChild(h(`
      <div class="menu-item">
        <img src="${item.img}" alt="${item.name}">
        <div>
          <h4>${item.name}${item.tag?`<span class="chip">${item.tag}</span>`:''}</h4>
          <p style="color:#cfcfcf;margin:.1rem 0 .35rem 0">${item.desc}</p>
          <div class="price">R$ ${item.price.toFixed(2).replace('.', ',')}</div>
        </div>
      </div>
    `));
  });

  function openMenu(){ menuOverlay.classList.add('active'); }
  function closeMenu(){ menuOverlay.classList.remove('active'); }

  // Bind: "Ver cardápio" and nav "Cardápio"
  document.querySelectorAll('a,button').forEach(el=>{
    const txt = (el.textContent||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
    if (txt.includes('ver cardapio') || (txt==='cardapio')){
      el.addEventListener('click', function(e){ e.preventDefault(); openMenu(); });
    }
  });
  menuOverlay.addEventListener('click', (e)=>{ if(e.target===menuOverlay) closeMenu(); });
  menuOverlay.querySelector('[data-close-menu]').addEventListener('click', closeMenu);

  // ===== REVIEWS LOAD MORE =====
  // If there is a "Ver mais avaliações" button, duplicate some feedbacks as placeholders
  const feedbacksWrap = document.getElementById('feedbacks');
  const loadMoreBtn = Array.from(document.querySelectorAll('button, a')).find(b => (b.textContent||'').trim().toLowerCase().includes('ver mais avalia'));
  if (feedbacksWrap && loadMoreBtn) {
    const originals = Array.from(feedbacksWrap.querySelectorAll('.feedback'));
    const templates = originals.slice(0, Math.min(2, originals.length)); // templates to clone
    let batches = 2; // load two more batches
    loadMoreBtn.addEventListener('click', (e)=>{
      e.preventDefault();
      if (batches<=0) { loadMoreBtn.textContent = 'Todas as avaliações exibidas'; loadMoreBtn.disabled = true; return; }
      batches--;
      templates.forEach((tpl, i) => {
        const clone = tpl.cloneNode(true);
        // tweak names/text a bit
        const p = clone.querySelector('p');
        if (p) p.innerHTML = (p.innerHTML + ' &#9733;');
        feedbacksWrap.appendChild(clone);
      });
    });
  }

  // ===== ORDER PANEL ("Peça aqui") =====
  const orderPanel = h(`
    <aside class="order-panel" id="orderPanel" aria-live="polite">
      <div class="order-header">
        <strong>Seu pedido</strong>
        <button class="modal-close" data-close-order aria-label="Fechar">&times;</button>
      </div>
      <div class="order-body" id="orderBody"></div>
      <div class="order-footer">
        <div><span style="color:#bbb">Total:</span> <strong id="orderTotal">R$ 0,00</strong></div>
        <button class="btn-primary" id="orderCTA">Finalizar (simulação)</button>
      </div>
    </aside>
  `);
  document.body.appendChild(orderPanel);

  const cart = new Map();
  function renderCart(){
    const body = document.getElementById('orderBody');
    const totalEl = document.getElementById('orderTotal');
    body.innerHTML = '';
    let total = 0;
    cart.forEach((obj, key)=>{
      total += obj.price * obj.qty;
      body.appendChild(h(`
        <div class="order-item">
          <div>
            <div style="font-weight:600">${obj.name}</div>
            <div style="color:#999;font-size:.9rem">R$ ${obj.price.toFixed(2).replace('.', ',')}</div>
          </div>
          <div class="order-qty">
            <button data-act="dec" data-key="${key}">-</button>
            <span>${obj.qty}</span>
            <button data-act="inc" data-key="${key}">+</button>
          </div>
        </div>
      `));
    });
    totalEl.textContent = 'R$ ' + total.toFixed(2).replace('.', ',');
    // Bind qty buttons
    body.querySelectorAll('button[data-act]').forEach(btn=>{
      btn.addEventListener('click', ()=>{
        const k = btn.getAttribute('data-key');
        const act = btn.getAttribute('data-act');
        if (!cart.has(k)) return;
        const item = cart.get(k);
        if (act==='inc') item.qty++;
        if (act==='dec') item.qty = Math.max(1, item.qty-1);
        cart.set(k, item);
        renderCart();
      });
    });
  }
  function openOrder(){ orderPanel.classList.add('active'); }
  function closeOrder(){ orderPanel.classList.remove('active'); }

  orderPanel.querySelector('[data-close-order]').addEventListener('click', closeOrder);
  document.getElementById('orderCTA').addEventListener('click', ()=>{
    alert('Simulação: seu pedido seria enviado via WhatsApp ou integrado ao backend.');
  });

  // Hook "Peça aqui" buttons to add a default item and open panel
  Array.from(document.querySelectorAll('button, a')).forEach(el=>{
    const txt = (el.textContent||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
    if (txt.includes('peca aqui')){
      el.addEventListener('click', (e)=>{
        e.preventDefault();
        // Add a sample item (first menu item) if cart empty
        if (cart.size===0 && defaultMenu[0]){
          cart.set(defaultMenu[0].name, {name: defaultMenu[0].name, price: defaultMenu[0].price, qty: 1});
          renderCart();
        }
        openOrder();
      });
    }
  });

  // Also let each menu item add to order when clicked
  menuGrid.addEventListener('click', (e)=>{
    const itemEl = e.target.closest('.menu-item');
    if (!itemEl) return;
    const name = itemEl.querySelector('h4').childNodes[0].textContent.trim();
    const priceText = itemEl.querySelector('.price').textContent.replace(/[^\d,]/g,'').replace(',','.');
    const price = parseFloat(priceText);
    const key = name;
    const prev = cart.get(key) || {name, price, qty:0};
    prev.qty += 1;
    cart.set(key, prev);
    renderCart();
    openOrder();
  });

  // Close on ESC
  window.addEventListener('keydown', (e)=>{
    if (e.key==='Escape'){ closeMenu(); closeOrder(); }
  });
})();
/* ====== /Added by ChatGPT ====== */
