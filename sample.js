// Live sample generator. Shows (1) your real finished sites if you place them in /samples,
// otherwise (2) a generated sample built from the customer's brief.
(function () {
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const naira = n => "\u20A6" + Math.round(n).toLocaleString("en-NG");

  const COLORS = { red: "#C62828", blue: "#1E5FBF", green: "#1F8A4C", pink: "#D6568C", purple: "#6D3FB2", orange: "#E8742A", black: "#2B2B2B", gold: "#B8902F", yellow: "#C99700", brown: "#7A4A2B", teal: "#12898C" };
  const DEFAULT_ACCENT = { ecommerce: "#E8742A", supermarket: "#1F8A4C", restaurant: "#C2561E", hotel: "#1E5A8A", business: "#2F5D50", portfolio: "#6D3FB2", school: "#1F5FA8", church: "#6A3D8F", salon: "#B8456B", sports: "#19C37D", realestate: "#0B3D2E", bank: "#7FA000", flyer: "#C46A80", card: "#8E3A53", logo: "#2F5D50", promo: "#8E3A53", reel: "#C2561E" };
  const LABELS = { ecommerce: "online store", supermarket: "supermarket", restaurant: "restaurant", hotel: "hotel", business: "company", portfolio: "portfolio", school: "school", church: "church", salon: "salon", sports: "sports", realestate: "real estate", bank: "finance" };

  // First match wins, so the order matters.
  const TYPE_WORDS = [
    ["sports", /sport|\bbet|betting|football|soccer|odds|league|fixture/i],
    ["realestate", /real ?estate|propert(y|ies)|\bplots?\b|\bland\b|realtor|estate agent|for sale|for rent|apartments?\b/i],
    ["hotel", /hotel|lodge|guest ?house|resort|apartment|rooms?\b/i],
    ["restaurant", /restaurant|food|menu|kitchen|caf[eé]|bakery|catering|grill|eatery|chop/i],
    ["supermarket", /supermarket|grocery|groceries|provision|food ?stuff/i],
    ["salon", /salon|barber|\bspa\b|nails|braid|lash/i],
    ["school", /school|academy|college|nursery|tutorial/i],
    ["church", /church|ministry|worship|mosque|fellowship/i],
    ["bank", /\bbank|fintech|loan|savings|wallet|microfinance|cooperative|insurance|invest|forex|crypto/i],
    ["ecommerce", /e-?commerce|shop|store|sell|boutique|fashion|cloth|shoe|phone|gadget|beauty|cosmetic|mall|furniture|product|market/i],
    ["portfolio", /portfolio|photograph|artist|designer|freelanc|personal|creative/i],
    ["business", /company|business|consult|agency|firm|ngo|clinic|services?\b|corporate|logistics|real estate|property/i]
  ];

  const CATS = [
    [/fashion|cloth|wear|boutique|dress|ankara/i, "Fashion", [["👗", "Ankara Dress", 18500], ["👔", "Men's Native Wear", 25000], ["👜", "Leather Handbag", 14000], ["🧢", "Classic Cap", 6500]]],
    [/shoe|sneaker|footwear/i, "Footwear", [["👟", "Street Sneakers", 24000], ["👞", "Oxford Shoes", 32000], ["🥿", "Ladies Flats", 12500], ["👡", "Everyday Sandals", 9000]]],
    [/phone|gadget|electronic|laptop|tech/i, "Gadgets", [["📱", "Smartphone 128GB", 185000], ["🎧", "Wireless Earbuds", 15000], ["💻", "Laptop 8GB/256GB", 420000], ["⌚", "Smart Watch", 28000]]],
    [/beauty|cosmetic|skin|makeup|hair/i, "Beauty", [["💄", "Matte Lipstick", 4500], ["🧴", "Body Lotion", 6500], ["💇", "Hair Bundle", 45000], ["🧼", "Shea Soap Set", 3500]]],
    [/grocery|supermarket|food ?stuff|provision/i, "Groceries", [["🍚", "Rice 50kg", 85000], ["🛢️", "Vegetable Oil 5L", 14500], ["🍅", "Tomato Paste Pack", 6800], ["🥚", "Crate of Eggs", 4200]]],
    [/furniture|decor|home/i, "Home & Living", [["🛋️", "3-Seater Sofa", 260000], ["🛏️", "Queen Bed Frame", 150000], ["🪑", "Dining Chairs (4)", 72000], ["💡", "Table Lamp", 9500]]],
    [/./, "Products", [["🛍️", "Featured Item", 12000], ["🎁", "Gift Box", 8500], ["⭐", "Best Seller", 15500], ["🆕", "New Arrival", 19000]]]
  ];

  const BASE = `*{box-sizing:border-box;margin:0}body{font-family:"Segoe UI",system-ui,Arial,sans-serif;color:#1d1d1f;background:#fff;line-height:1.5}
.ribbon{background:#111;color:#fff;font-size:12px;text-align:center;padding:5px 8px}
.logo{font-weight:800;font-size:22px;color:var(--a);letter-spacing:-.3px}
.btn{display:inline-block;background:var(--a);color:#fff;font-weight:700;border:0;padding:12px 26px;border-radius:999px;cursor:pointer;font-size:15px;font:inherit;font-weight:700}
.btn.light{background:#fff;color:#111}.btn.ghost{background:transparent;border:2px solid #fff}
.tile{display:grid;place-items:center;font-size:56px;background:radial-gradient(circle at 28% 22%,rgba(255,255,255,.7),transparent 45%),linear-gradient(140deg,color-mix(in srgb,var(--a) 22%,#fff),color-mix(in srgb,var(--a) 55%,#fff))}
.tile span{filter:drop-shadow(0 6px 8px rgba(0,0,0,.25))}
.brief{background:#fff6ee;border-left:4px solid var(--a);padding:10px 5%;font-size:13px;color:#555}
section{padding:42px 5%}h2{font-size:26px;margin-bottom:20px;letter-spacing:-.4px}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:16px}
footer{background:#111;color:#bbb;text-align:center;padding:24px;font-size:13px}`;

  function page(o, css, body, script) {
    return `<!DOCTYPE html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>:root{--a:${o.accent}}${BASE}${css}</style></head><body><div class="ribbon">Sample preview. Your real site uses your own photos, products and colors.</div>${body}<footer>&copy; ${esc(o.name)}. Built by EL Graphics.</footer>${script || ""}</body></html>`;
  }
  const brief = o => o.prompt ? `<div class="brief"><b>Your brief:</b> ${esc(o.prompt.slice(0, 140))}${o.prompt.length > 140 ? "..." : ""}</div>` : "";
  const tile = (e, h) => `<div class="tile" style="height:${h || 120}px"><span>${e}</span></div>`;

  const TEMPLATES = {
    // ---------- Jumia / mall style ----------
    ecommerce(o) {
      const cat = CATS.find(c => c[0].test(o.prompt + " " + o.name));
      const items = cat[2].concat(cat[2].map(i => [i[0], "Premium " + i[1], Math.round(i[2] * 1.3)]));
      const side = ["Fashion", "Phones & Gadgets", "Home & Living", "Beauty", "Groceries", "Sports", "Baby & Kids"];
      const css = `.top{background:var(--a);color:#fff;text-align:center;font-size:13px;padding:6px}
.eh{display:flex;align-items:center;gap:18px;padding:14px 5%;border-bottom:1px solid #eee;flex-wrap:wrap}.search{flex:1;min-width:200px;display:flex}.search input{flex:1;padding:11px 14px;border:2px solid var(--a);border-right:0;border-radius:8px 0 0 8px;font:inherit;min-width:0}.search button{background:var(--a);color:#fff;border:0;padding:0 20px;border-radius:0 8px 8px 0;font-weight:700}.hl{font-size:14px;font-weight:600}
.hero3{display:grid;grid-template-columns:200px 1fr 220px;gap:14px;padding:16px 5%}.hero3 aside{background:#fff;border:1px solid #eee;border-radius:10px;padding:8px 0}.hero3 li{list-style:none;padding:9px 16px;font-size:14px}.hero3 li:hover{background:#faf3ee;color:var(--a)}
.ban{position:relative;overflow:hidden;border-radius:12px;padding:38px;color:#fff;background:linear-gradient(120deg,var(--a),color-mix(in srgb,var(--a) 40%,#000));min-height:260px}.ban small{background:#fff;color:var(--a);font-weight:800;padding:3px 10px;border-radius:99px}.ban h1{font-size:clamp(26px,4vw,40px);line-height:1.1;margin:14px 0 8px;max-width:340px}.ban p{margin-bottom:18px;opacity:.9}.ban .big{position:absolute;right:20px;bottom:-10px;font-size:150px;opacity:.9;filter:drop-shadow(0 12px 14px rgba(0,0,0,.3))}
.side2{display:grid;gap:14px}.mini{border-radius:12px;padding:18px;font-weight:700;background:#f4f7fb}.mini+.mini{background:#fff3e8}.mini small{font-weight:400;color:#666}
.fh{display:flex;align-items:center;gap:14px;margin-bottom:16px}.fh h2{margin:0}.cd{background:#111;color:#fff;padding:4px 12px;border-radius:6px;font-weight:700;font-variant-numeric:tabular-nums}
.card{border:1px solid #eee;border-radius:12px;overflow:hidden;position:relative;background:#fff;transition:box-shadow .2s,transform .2s}.card:hover{box-shadow:0 10px 24px rgba(0,0,0,.12);transform:translateY(-3px)}.badge{position:absolute;top:8px;left:8px;background:var(--a);color:#fff;font-size:12px;font-weight:800;padding:2px 8px;border-radius:6px;z-index:1}
.card .b{padding:12px}.card h3{font-size:14px;font-weight:600;height:40px;overflow:hidden}.pr{font-weight:800;font-size:17px}.old{color:#999;text-decoration:line-through;font-size:13px;margin-left:6px;font-weight:400}.st{color:#f5a623;font-size:13px;margin:2px 0 8px}.card .btn{width:100%;padding:8px;font-size:13px;border-radius:8px}
.trust{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:14px;background:#faf6f2}.trust div{font-weight:600}
@media(max-width:760px){.hero3{grid-template-columns:1fr}.hero3 aside,.side2{display:none}.ban .big{font-size:90px}}`;
      return page(o, css, `<div class="top">Free delivery on orders over ${naira(50000)} · Pay securely with Paystack</div>
<header class="eh"><span class="logo">${esc(o.name)}</span><div class="search"><input placeholder="Search products, brands and categories"><button>Search</button></div><span class="hl">Account</span><span class="hl">Cart (<b id="c">0</b>)</span></header>
<div class="hero3"><aside><ul>${side.map(x => `<li>${x}</li>`).join("")}</ul></aside>
<div class="ban"><small>MEGA SALE</small><h1>Up to 40% off ${cat[1]}</h1><p>New deals every day. Delivery across Nigeria.</p><button class="btn light">Shop now</button><div class="big">${cat[2][0][0]}</div></div>
<div class="side2"><div class="mini">📦 Fast delivery<br><small>To your door in 2-3 days</small></div><div class="mini">🔒 Secure payment<br><small>Cards, transfer and USSD</small></div></div></div>${brief(o)}
<section><div class="fh"><h2>⚡ Flash sale</h2><span class="cd" id="cd">05:23:11</span></div><div class="grid">${items.map((i, k) => `<div class="card"><span class="badge">-${15 + (k * 5) % 25}%</span>${tile(i[0], 130)}<div class="b"><h3>${esc(i[1])}</h3><div><span class="pr">${naira(i[2])}</span><span class="old">${naira(i[2] * 1.25)}</span></div><div class="st">★★★★☆ <small style="color:#999">(${40 + k * 17})</small></div><button class="btn" onclick="c.textContent=+c.textContent+1">Add to cart</button></div></div>`).join("")}</div></section>
<section class="trust"><div>✅ Original products</div><div>🚚 Delivery across Nigeria</div><div>↩️ Easy returns</div><div>💬 WhatsApp support</div></section>`,
        `<script>var t=5*3600+23*60+11;setInterval(function(){t=t>0?t-1:86399;var h=Math.floor(t/3600),m=Math.floor(t%3600/60),s=t%60;cd.textContent=[h,m,s].map(function(x){return(x<10?"0":"")+x}).join(":")},1000)</script>`);
    },

    // ---------- Restaurant: dark, appetising, with menu tabs and order cart ----------
    restaurant(o) {
      const d = [["🍛", "Jollof Rice & Chicken", "Smoky party jollof with grilled chicken", 4500, "Rice"], ["🍚", "Fried Rice & Turkey", "Veggie-loaded, served with plantain", 5000, "Rice"], ["🍲", "Catfish Pepper Soup", "Hot, peppery and full of aroma", 3500, "Soups"], ["🥣", "Egusi & Pounded Yam", "Rich melon soup, assorted meat", 4800, "Soups"], ["🥩", "Suya Platter", "Spicy beef skewers, onions, tomato", 5000, "Grills"], ["🍗", "Grilled Chicken", "Charcoal grilled, house spice rub", 4000, "Grills"], ["🍹", "Chapman", "Chilled, with cucumber and citrus", 1500, "Drinks"], ["🥤", "Zobo", "Fresh hibiscus, ginger and pineapple", 1000, "Drinks"]];
      const css = `body{background:#15100d;color:#f4ece6}.logo{color:#fff}
.nav{display:flex;justify-content:space-between;align-items:center;padding:16px 5%;position:absolute;left:0;right:0;z-index:2}.nav nav{display:flex;gap:22px;font-size:14px}
.hero{position:relative;min-height:440px;display:flex;flex-direction:column;justify-content:center;padding:100px 5% 50px;background:radial-gradient(circle at 80% 30%,color-mix(in srgb,var(--a) 70%,#000),transparent 55%),linear-gradient(160deg,#2a1710,#15100d)}.hero h1{font:800 clamp(34px,6vw,60px)/1.05 Georgia,serif;max-width:560px}.hero h1 em{color:var(--a);font-style:normal}.hero p{max-width:440px;margin:14px 0 22px;color:#d8c8bd}.hero .big{position:absolute;right:6%;top:90px;font-size:170px;filter:drop-shadow(0 20px 24px rgba(0,0,0,.5))}
.info{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:10px;padding:18px 5%;background:var(--a);color:#fff;font-weight:600;font-size:14px}
.tabs{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:22px}.tab{font:inherit;background:transparent;color:#f4ece6;border:1px solid #5a4a40;border-radius:99px;padding:8px 18px;cursor:pointer}.tab.on{background:var(--a);border-color:var(--a)}
.dish{display:flex;gap:14px;background:#201813;border-radius:14px;padding:12px;align-items:center}.dish .tile{width:92px;height:92px;border-radius:12px;font-size:44px;flex:none}.dish h3{font-size:16px}.dish p{font-size:13px;color:#b9a79b}.dish .pr{color:var(--a);font-weight:800;margin-top:4px}.dish button{margin-left:auto;background:var(--a);color:#fff;border:0;width:36px;height:36px;border-radius:50%;font-size:20px;cursor:pointer;flex:none}
.dg{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:14px}
.steps{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:16px;background:#1b1410}.steps div{padding:18px;border:1px dashed #5a4a40;border-radius:14px}.steps b{display:block;font-size:30px;color:var(--a)}
@media(max-width:900px){.hero .big{font-size:90px;top:auto;bottom:18px;right:5%}.hero h1{max-width:100%}}
.pill{position:fixed;left:50%;bottom:16px;transform:translateX(-50%);background:var(--a);color:#fff;padding:12px 26px;border-radius:99px;font-weight:700;box-shadow:0 8px 24px rgba(0,0,0,.5)}`;
      return page(o, css, `<div class="nav"><span class="logo">${esc(o.name)}</span><nav><span>Menu</span><span>Reservations</span><span>Find us</span></nav></div>
<div class="hero"><h1>Taste that keeps you <em>coming back</em></h1><p>Fresh Nigerian meals, cooked to order. Dine in, take away or get it delivered.</p><div><button class="btn">Order now</button> <button class="btn ghost">Reserve a table</button></div><div class="big">${d[0][0]}</div></div>
<div class="info"><span>🕘 Open daily 9am - 10pm</span><span>🛵 Delivery in 30-45 mins</span><span>📍 Find us in town</span></div>${brief(o)}
<section><h2>Our menu</h2><div class="tabs">${["All", "Rice", "Soups", "Grills", "Drinks"].map((t, i) => `<button class="tab${i ? "" : " on"}" data-t="${t}">${t}</button>`).join("")}</div>
<div class="dg">${d.map(x => `<div class="dish" data-c="${x[4]}">${tile(x[0])}<div><h3>${esc(x[1])}</h3><p>${esc(x[2])}</p><div class="pr">${naira(x[3])}</div></div><button data-p="${x[3]}" aria-label="Add">+</button></div>`).join("")}</div></section>
<section class="steps"><div><b>1</b>Pick your meal</div><div><b>2</b>Pay securely online</div><div><b>3</b>Enjoy it hot at your door</div></section>
<div class="pill" id="pill">Your order: 0 items · ${naira(0)}</div>`,
        `<script>var n=0,tot=0;document.querySelectorAll(".dish button").forEach(function(b){b.onclick=function(){n++;tot+=+b.dataset.p;pill.textContent="Your order: "+n+" item"+(n>1?"s":"")+" · \\u20A6"+tot.toLocaleString("en-NG")}});document.querySelectorAll(".tab").forEach(function(t){t.onclick=function(){document.querySelectorAll(".tab").forEach(function(x){x.classList.toggle("on",x===t)});document.querySelectorAll(".dish").forEach(function(d){d.style.display=(t.dataset.t==="All"||d.dataset.c===t.dataset.t)?"flex":"none"})}})</script>`);
    },

    // ---------- Hotel: booking bar + room cards ----------
    hotel(o) {
      const r = [["🛏️", "Standard Room", 25000, ["Queen bed", "Wi-Fi", "AC"]], ["🛋️", "Executive Suite", 45000, ["King bed", "Lounge", "Breakfast"]], ["🌆", "Deluxe Room", 65000, ["City view", "Bathtub", "Mini bar"]], ["👑", "Presidential Suite", 120000, ["2 bedrooms", "Kitchenette", "Butler"]]];
      const css = `.hero{padding:70px 5% 100px;color:#fff;background:linear-gradient(rgba(10,30,50,.55),rgba(10,30,50,.75)),linear-gradient(135deg,var(--a),#0b2238)}.hero h1{font:700 clamp(32px,5.5vw,56px)/1.05 Georgia,serif;max-width:540px}.hero p{margin:12px 0}.hnav{display:flex;justify-content:space-between;margin-bottom:60px}.hnav .logo{color:#fff}
.book{margin:-48px 5% 0;position:relative;background:#fff;border-radius:14px;box-shadow:0 12px 34px rgba(0,0,0,.18);padding:18px;display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:12px;align-items:end}.book label{font-size:12px;font-weight:700;color:#666;display:grid;gap:4px}.book input,.book select{padding:10px;border:1px solid #ddd;border-radius:8px;font:inherit}
.rooms{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:20px}.room{border-radius:14px;overflow:hidden;border:1px solid #eee;box-shadow:0 4px 14px rgba(0,0,0,.06)}.room .b{padding:16px}.chips{display:flex;gap:6px;flex-wrap:wrap;margin:8px 0 12px}.chips span{background:#eef4fa;color:var(--a);font-size:12px;padding:3px 10px;border-radius:99px}.pr{font-size:20px;font-weight:800;color:var(--a)}.pr small{font-weight:400;color:#777;font-size:13px}.row2{display:flex;justify-content:space-between;align-items:center}.room .btn{padding:8px 18px;font-size:13px}
.am{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:14px;background:#f2f6fa;text-align:center}.am div{padding:18px;background:#fff;border-radius:12px;font-weight:600}.am span{display:block;font-size:30px}`;
      return page(o, css, `<div class="hero"><div class="hnav"><span class="logo">${esc(o.name)}</span><span>Rooms · Gallery · Contact</span></div><h1>Rest easy. Stay comfortable.</h1><p>Clean rooms, friendly service and easy online booking.</p></div>
<div class="book"><label>Check-in<input type="date"></label><label>Check-out<input type="date"></label><label>Guests<select><option>1 guest</option><option>2 guests</option><option>3+ guests</option></select></label><button class="btn">Check availability</button></div>${brief(o)}
<section><h2>Rooms and rates</h2><div class="rooms">${r.map(x => `<div class="room">${tile(x[0], 130)}<div class="b"><h3>${x[1]}</h3><div class="chips">${x[3].map(c => `<span>${c}</span>`).join("")}</div><div class="row2"><div class="pr">${naira(x[2])}<small> / night</small></div><button class="btn">Book</button></div></div></div>`).join("")}</div></section>
<section class="am"><div><span>📶</span>Free Wi-Fi</div><div><span>⚡</span>24/7 power</div><div><span>🚗</span>Secure parking</div><div><span>🍳</span>Breakfast</div><div><span>🛎️</span>24h reception</div></section>`);
    },

    // ---------- Salon ----------
    salon(o) {
      const sv = [["💇", "Hair Styling", "Braids, wigs, weaves and more", 8000], ["💅", "Manicure & Pedicure", "Gel, acrylic and classic", 6000], ["💆", "Facial Treatment", "Deep cleanse and glow", 12000], ["✂️", "Barbering", "Fades, trims and shaping", 3000], ["💄", "Makeup", "Bridal and everyday", 15000], ["👁️", "Lash Extensions", "Classic and volume", 10000]];
      const css = `body{background:#fff8f8}.hero{display:grid;grid-template-columns:1.1fr 1fr;align-items:center;gap:20px;padding:50px 5%;background:linear-gradient(120deg,#fde8ee,#fff8f8)}.hero h1{font:700 clamp(34px,5.5vw,56px)/1.05 Georgia,serif;color:#3a1a24}.hero h1 em{color:var(--a)}.hero p{margin:14px 0 22px;color:#6d4b56;max-width:380px}.art{height:300px;border-radius:200px 200px 24px 24px;display:grid;place-items:center;font-size:130px}
.hn{display:flex;justify-content:space-between;padding:16px 5%}.list{max-width:760px}.li{display:flex;gap:14px;align-items:center;padding:16px 0;border-bottom:1px dashed #e7c6d0}.li .ic{width:52px;height:52px;border-radius:50%;display:grid;place-items:center;font-size:26px;background:color-mix(in srgb,var(--a) 14%,#fff);flex:none}.li div:nth-child(2){flex:1}.li p{font-size:13px;color:#8a6c76}.li b{color:var(--a);font-size:18px}
.bk{background:var(--a);color:#fff;display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:12px;align-items:end;border-radius:16px;margin:0 5% 40px;padding:24px}.bk input,.bk select{padding:11px;border:0;border-radius:8px;font:inherit;width:100%}.bk label{font-size:12px;font-weight:700;display:grid;gap:4px}.bk .btn{background:#fff;color:var(--a)}
@media(max-width:700px){.hero{grid-template-columns:1fr}}`;
      return page(o, css, `<div class="hn"><span class="logo">${esc(o.name)}</span><span>Services · Gallery · Book</span></div>
<div class="hero"><div><h1>Look good. <em>Feel amazing.</em></h1><p>Professional beauty care in a relaxed, clean space. Book your appointment in a minute.</p><button class="btn">Book now</button></div><div class="tile art"><span>💇‍♀️</span></div></div>${brief(o)}
<section><h2>Services and prices</h2><div class="list">${sv.map(x => `<div class="li"><div class="ic">${x[0]}</div><div><b style="color:#3a1a24">${x[1]}</b><p>${x[2]}</p></div><b>${naira(x[3])}</b></div>`).join("")}</div></section>
<div class="bk"><label>Your name<input placeholder="Full name"></label><label>Service<select>${sv.map(x => `<option>${x[1]}</option>`).join("")}</select></label><label>Date<input type="date"></label><button class="btn">Book appointment</button></div>`);
    },

    // ---------- School ----------
    school(o) {
      const p = [["📚", "Nursery & Primary", "A gentle, fun start (ages 3-11)"], ["🔬", "Secondary", "WAEC and NECO focused (JSS 1 - SS 3)"], ["⚽", "Clubs & Sports", "Football, debate, music and more"]];
      const css = `.hero{display:grid;grid-template-columns:1.2fr 1fr;gap:20px;align-items:center;padding:60px 5%;color:#fff;background:linear-gradient(130deg,var(--a),#0e2a4d)}.hero h1{font:700 clamp(32px,5vw,52px)/1.1 Georgia,serif}.hero p{margin:12px 0 22px;opacity:.92;max-width:440px}.hero .art{font-size:120px;text-align:center}.hn{display:flex;justify-content:space-between;align-items:center;padding:14px 5%;background:#fff}.hn nav{font-size:14px;display:flex;gap:18px}
.pg{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:20px}.pc{border-radius:14px;overflow:hidden;border:1px solid #e6edf5}.pc .b{padding:16px}.pc p{color:#666;font-size:14px;margin:6px 0 10px}.pc a{color:var(--a);font-weight:700;font-size:14px}
.why{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:14px;background:#f2f6fb}.why div{background:#fff;border-radius:12px;padding:18px;font-weight:600}.why span{display:block;font-size:28px}
.ev li{list-style:none;display:flex;gap:16px;padding:12px 0;border-bottom:1px solid #eee}.ev b{background:var(--a);color:#fff;border-radius:8px;padding:6px 12px;font-size:13px;height:fit-content}
.cta{text-align:center;background:var(--a);color:#fff}.cta h2{margin-bottom:10px}`;
      return page(o, css, `<div class="hn"><span class="logo">${esc(o.name)}</span><nav><span>About</span><span>Admissions</span><span>News</span><span>Contact</span></nav></div>
<div class="hero"><div><h1>Learning that builds the future</h1><p>Caring teachers, a safe campus and a strong record of results.</p><button class="btn light">Apply for admission</button></div><div class="art">🎓</div></div>${brief(o)}
<section><h2>Our programmes</h2><div class="pg">${p.map(x => `<div class="pc">${tile(x[0], 110)}<div class="b"><h3>${x[1]}</h3><p>${x[2]}</p><a href="#">Learn more →</a></div></div>`).join("")}</div></section>
<section class="why"><div><span>👩‍🏫</span>Qualified teachers</div><div><span>🛡️</span>Safe, secure campus</div><div><span>💻</span>Computer lab</div><div><span>🚌</span>School bus service</div></section>
<section><h2>News and events</h2><ul class="ev"><li><b>12 JAN</b>Resumption for the new term</li><li><b>28 FEB</b>Inter-house sports day</li><li><b>15 MAR</b>Open day for new parents</li></ul></section>
<section class="cta"><h2>Admissions are open</h2><p style="margin-bottom:16px">Book a visit and meet our teachers.</p><button class="btn light">Apply now</button></section>`);
    },

    // ---------- Church ----------
    church(o) {
      const css = `.hero{position:relative;padding:70px 5% 110px;text-align:center;color:#fff;background:radial-gradient(circle at 50% 0,rgba(255,255,255,.25),transparent 55%),linear-gradient(160deg,var(--a),#241038)}.hero .cross{font-size:54px}.hero h1{font:700 clamp(32px,5.5vw,56px)/1.1 Georgia,serif;margin:10px 0}.hero p{max-width:460px;margin:0 auto 22px;opacity:.92}.hn{display:flex;justify-content:space-between;padding:16px 5%;color:#fff;background:#241038}.hn .logo{color:#fff}
.times{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:16px;margin:-60px 5% 0;position:relative}.times div{background:#fff;border-radius:14px;padding:22px;box-shadow:0 10px 28px rgba(0,0,0,.14);text-align:center}.times b{display:block;font-size:20px;color:var(--a)}.times span{font-size:34px;display:block}
.min{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:14px}.min div{border-radius:14px;padding:22px;background:color-mix(in srgb,var(--a) 9%,#fff);text-align:center;font-weight:600}.min span{font-size:36px;display:block}
.give{background:#f6f1fa;text-align:center}.give p{margin:0 auto 16px;max-width:480px;color:#555}`;
      return page(o, css, `<div class="hn"><span class="logo">${esc(o.name)}</span><span>Services · Events · Give</span></div>
<div class="hero"><div class="cross">✝️</div><h1>You are welcome here</h1><p>Join us for worship, fellowship and a community that cares.</p><button class="btn light">Plan your visit</button></div>
<div class="times"><div><span>⛪</span><b>Sunday Service</b>8:00am &amp; 10:00am</div><div><span>📖</span><b>Bible Study</b>Wednesday 5:30pm</div><div><span>🙏</span><b>Prayer Meeting</b>Friday 6:00pm</div></div>${brief(o)}
<section><h2>Our ministries</h2><div class="min"><div><span>👶</span>Children</div><div><span>🧑‍🎓</span>Youth</div><div><span>🎶</span>Choir</div><div><span>🤝</span>Outreach</div></div></section>
<section class="give"><h2>Give online</h2><p>Support the work of the church securely from anywhere.</p><button class="btn">Give now</button></section>`);
    },

    // ---------- Company ----------
    business(o) {
      const sv = [["📈", "Consulting", "Clear, practical advice for growth"], ["🤝", "Customer support", "Fast replies when you need us"], ["🎓", "Training", "Hands-on, built around your team"]];
      const css = `.hn{display:flex;justify-content:space-between;align-items:center;padding:16px 5%}.hn nav{display:flex;gap:20px;font-size:14px}.hero{display:grid;grid-template-columns:1.2fr 1fr;gap:20px;align-items:center;padding:56px 5%;background:linear-gradient(120deg,color-mix(in srgb,var(--a) 10%,#fff),#fff)}.hero h1{font:800 clamp(32px,5vw,52px)/1.08 Georgia,serif;color:#16241f}.hero p{margin:14px 0 22px;color:#555;max-width:440px}.hero .art{border-radius:24px;height:280px;font-size:110px}
.sg{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:20px}.sc{padding:26px;border:1px solid #e6ece9;border-radius:16px}.sc span{font-size:36px;display:block;margin-bottom:8px}.sc p{color:#666;font-size:14px}
.pro{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:14px;background:#f3f7f5}.pro div{padding:18px}.pro b{display:grid;place-items:center;width:40px;height:40px;border-radius:50%;background:var(--a);color:#fff;margin-bottom:8px}
.ct{display:grid;grid-template-columns:1fr 1fr;gap:20px}.ct form{display:grid;gap:10px}.ct input,.ct textarea{padding:11px;border:1px solid #ddd;border-radius:8px;font:inherit}
@media(max-width:700px){.hero,.ct{grid-template-columns:1fr}}`;
      return page(o, css, `<div class="hn"><span class="logo">${esc(o.name)}</span><nav><span>About</span><span>Services</span><span>Contact</span></nav></div>
<div class="hero"><div><h1>Trusted by customers who value quality</h1><p>We help you get results with a team that answers the phone and delivers on time.</p><button class="btn">Get a free quote</button></div><div class="tile art"><span>🏢</span></div></div>${brief(o)}
<section><h2>What we offer</h2><div class="sg">${sv.map(x => `<div class="sc"><span>${x[0]}</span><h3>${x[1]}</h3><p>${x[2]}</p></div>`).join("")}</div></section>
<section class="pro"><div><b>1</b>Tell us what you need</div><div><b>2</b>We agree a plan and price</div><div><b>3</b>We deliver and support you</div></section>
<section class="ct"><div><h2>Talk to us</h2><p style="color:#555">Call or WhatsApp us today for a free consultation.</p></div><form><input placeholder="Your name"><input placeholder="Phone number"><textarea rows="3" placeholder="How can we help?"></textarea><button type="button" class="btn">Send message</button></form></section>`);
    },

    // ---------- Portfolio ----------
    portfolio(o) {
      const w = [["🎨", "Brand Identity", "span 2"], ["📷", "Photography", ""], ["🎬", "Video Edit", ""], ["🖌️", "Illustration", ""], ["📱", "App Design", "span 2"], ["🌐", "Website", ""]];
      const css = `body{background:#0f0f13;color:#f2f2f5}.logo{color:#fff}.hn{display:flex;justify-content:space-between;padding:18px 5%;font-size:14px}.hero{padding:70px 5% 40px}.hero small{color:var(--a);font-weight:700;letter-spacing:2px}.hero h1{font:800 clamp(38px,8vw,84px)/1 Georgia,serif;margin:10px 0 16px}.hero h1 em{color:var(--a);font-style:normal}.hero p{max-width:460px;color:#b5b5c0}
.gal{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}.gal .tile{border-radius:14px;height:200px;position:relative;font-size:64px;transition:transform .25s}.gal .tile:hover{transform:scale(1.02)}.gal .tile small{position:absolute;left:14px;bottom:12px;font-size:13px;font-weight:700;background:rgba(0,0,0,.55);color:#fff;padding:3px 10px;border-radius:99px}
.ab{display:grid;grid-template-columns:1fr 1fr;gap:20px;align-items:center}.ab p{color:#b5b5c0}@media(max-width:700px){.gal{grid-template-columns:1fr 1fr}.ab{grid-template-columns:1fr}}`;
      return page(o, css, `<div class="hn"><span class="logo">${esc(o.name)}</span><span>Work · About · Hire me</span></div>
<div class="hero"><small>CREATIVE PORTFOLIO</small><h1>I make things people <em>remember</em></h1><p>A selection of recent projects, built to win you new clients.</p></div>${brief(o)}
<section><div class="gal">${w.map(x => `<div class="tile" style="${x[2] ? "grid-column:" + x[2] : ""}"><span>${x[0]}</span><small>${x[1]}</small></div>`).join("")}</div></section>
<section class="ab"><h2>About me</h2><p>Tell your story here: who you are, what you do best and how clients can work with you.</p></section>`);
    },

    // ---------- Sports (dark, odds buttons and a bet slip) ----------
    sports(o) {
      const m = [["Arsenal", "Chelsea", 1.95, 3.4, 3.9, "Sat 5:30pm"], ["Real Madrid", "Barcelona", 2.1, 3.5, 3.3, "Sun 8:00pm"], ["Man City", "Liverpool", 1.85, 3.8, 4.1, "Sun 5:00pm"], ["Kano Pillars", "Enyimba", 2.6, 3.0, 2.7, "Sat 4:00pm"], ["Bayern", "Dortmund", 1.6, 4.2, 5.2, "Sat 7:30pm"]];
      const css = `body{background:#0e1117;color:#e8edf3}.logo{color:var(--a)}.hn{display:flex;justify-content:space-between;align-items:center;padding:14px 5%;background:#151a23;border-bottom:1px solid #222a37}.hn nav{display:flex;gap:18px;font-size:14px;color:#9fb0c3}.hn .btn{padding:8px 18px;font-size:13px;color:#06110c}
.tick{background:var(--a);color:#06110c;font-weight:700;font-size:13px;padding:6px 5%;white-space:nowrap;overflow:hidden}.hero{padding:44px 5%;background:radial-gradient(circle at 85% 20%,color-mix(in srgb,var(--a) 35%,transparent),transparent 50%),#0e1117}.hero h1{font:800 clamp(30px,5vw,50px)/1.05 Georgia,serif;max-width:520px}.hero p{color:#9fb0c3;margin:10px 0 20px}.hero .btn{color:#06110c}
.wrapg{display:grid;grid-template-columns:1fr 280px;gap:20px;padding:0 5% 40px}.mt{background:#151a23;border:1px solid #222a37;border-radius:12px;padding:14px 16px;margin-bottom:12px}.mt small{color:#7f90a5}.tm{display:flex;justify-content:space-between;font-weight:700;margin:6px 0 10px}.od{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.od button{font:inherit;background:#1d2431;color:#e8edf3;border:1px solid #2a3344;border-radius:8px;padding:8px;cursor:pointer}.od button b{display:block;color:var(--a)}.od button.on{background:var(--a);border-color:var(--a);color:#06110c}.od button.on b{color:#06110c}
.slip{background:#151a23;border:1px solid #222a37;border-radius:12px;padding:16px;height:fit-content;position:sticky;top:10px}.slip h3{margin-bottom:10px}.slip .row{display:flex;justify-content:space-between;padding:6px 0;color:#9fb0c3;font-size:14px}.slip .row b{color:#fff}.slip .btn{width:100%;margin-top:10px;color:#06110c}
.rg{text-align:center;color:#7f90a5;font-size:12px;padding:0 5% 24px}footer{background:#0a0d12}
@media(max-width:760px){.wrapg{grid-template-columns:1fr}}`;
      return page(o, css, `<div class="hn"><span class="logo">${esc(o.name)}</span><nav><span>Sports</span><span>Live</span><span>Promotions</span></nav><button class="btn">Sign up</button></div>
<div class="tick">⚽ Today: pick your matches · Fast payouts · Secure deposits with Paystack ⚽</div>
<div class="hero"><h1>Pick your match. Play smart.</h1><p>Live odds on football and more, with fast deposits and withdrawals.</p><button class="btn">Join now</button></div>${brief(o)}
<div class="wrapg"><div><h2 style="font-size:20px">Featured matches</h2>${m.map((x, i) => `<div class="mt"><small>Football · ${x[5]}</small><div class="tm"><span>${x[0]}</span><span>vs</span><span>${x[1]}</span></div><div class="od">${[["1", x[2]], ["X", x[3]], ["2", x[4]]].map(q => `<button data-m="${i}" data-o="${q[1]}"><b>${q[1].toFixed(2)}</b>${q[0]}</button>`).join("")}</div></div>`).join("")}</div>
<aside class="slip"><h3>Bet slip</h3><div class="row"><span>Selections</span><b id="ns">0</b></div><div class="row"><span>Total odds</span><b id="to">0.00</b></div><div class="row"><span>Stake</span><b>${naira(1000)}</b></div><div class="row"><span>Possible win</span><b id="pw">${naira(0)}</b></div><button class="btn">Place bet</button></aside></div>
<div class="rg">18+ only. Play responsibly. This is a design sample.</div>`,
        `<script>var sel={};document.querySelectorAll(".od button").forEach(function(b){b.onclick=function(){var m=b.dataset.m;document.querySelectorAll('.od button[data-m="'+m+'"]').forEach(function(x){if(x!==b)x.classList.remove("on")});b.classList.toggle("on");if(b.classList.contains("on"))sel[m]=+b.dataset.o;else delete sel[m];var k=Object.keys(sel),t=k.length?k.reduce(function(a,i){return a*sel[i]},1):0;ns.textContent=k.length;to.textContent=t.toFixed(2);pw.textContent="\\u20A6"+Math.round(t*1000).toLocaleString("en-NG")}})</script>`);
    }
  };

  const U = id => "https://images.unsplash.com/photo-" + id + "?w=900&q=80";
  TEMPLATES.realestate = o => {
    const L = [[U("1600596542815-ffad4c1539a9"), "4-Bed Detached Duplex + BQ", "Asaba, Delta State", 200000000, "House"], [U("1600585154340-be6161a56a0c"), "4-Bed Terrace Duplex", "Asaba, Delta State", 160000000, "House"], [U("1500382017468-9049fed747ef"), "Full Plot, Dry Land", "Issele-Uku, Delta State", 8000000, "Land"], [U("1449844908441-8829872d2607"), "Estate Plot with C of O", "Agbor, Delta State", 5500000, "Land"]];
    const css = `.tb{background:var(--a);color:#fff;font-size:12px;text-align:center;padding:7px}
.hd{display:flex;align-items:center;gap:18px;padding:14px 5%;border-bottom:3px solid #C5A880;flex-wrap:wrap;background:#fff}.hd .logo{font-family:Georgia,serif}.hd nav{display:flex;gap:18px;font-weight:600;font-size:14px;margin-left:auto}
.hero{position:relative;padding:70px 5% 90px;color:#fff;background:linear-gradient(90deg,rgba(11,61,46,.93),rgba(11,61,46,.55)),url(${U("1600596542815-ffad4c1539a9")}) center/cover}.hero h1{font:700 clamp(32px,5vw,54px)/1.05 Georgia,serif;max-width:560px}.hero p{max-width:460px;margin:14px 0 22px;opacity:.95}
.fl{margin:-44px 5% 0;position:relative;background:#fff;border-radius:14px;box-shadow:0 12px 30px rgba(0,0,0,.15);padding:16px;display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:10px}.fl select{padding:11px;border:1px solid #ddd;border-radius:8px;font:inherit}
.ls{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:18px}.lc{background:#fff;border-radius:14px;overflow:hidden;box-shadow:0 4px 18px rgba(0,0,0,.08)}.lc img{width:100%;height:170px;object-fit:cover;display:block}.lc .b{padding:14px}.lc .bd{display:inline-block;background:var(--a);color:#fff;font-size:11px;font-weight:700;padding:3px 9px;border-radius:99px}.lc .pr{font-size:20px;font-weight:800;color:var(--a);margin:6px 0}.lc small{color:#666}.lc .btn{width:100%;margin-top:10px;padding:9px;font-size:13px}
.why{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:14px;background:#F3F7F4}.why div{background:var(--a);color:#fff;border-radius:14px;padding:20px}.why b{color:#E8D9B0;display:block;margin-bottom:6px}
.cta{background:linear-gradient(90deg,#C5A880,#E8D9B0);text-align:center}.cta h2{margin-bottom:8px}`;
    return page(o, css, `<div class="tb">Verified titles · C of O · Free inspection · Call 0800 000 0000</div>
<header class="hd"><span class="logo">${esc(o.name)}</span><nav><span>Estates</span><span>About</span><span>Services</span><span>Contact</span></nav><button class="btn">WhatsApp</button></header>
<div class="hero"><h1>Find land and homes you can trust</h1><p>Verified titles, honest prices and flexible payment plans across Delta State.</p><button class="btn" style="background:#C5A880;color:#111">View our estates</button></div>
<div class="fl"><select><option>Type: Any</option><option>House</option><option>Land</option></select><select><option>Area: Any</option><option>Asaba</option><option>Agbor</option><option>Warri</option></select><select><option>Price: Any</option><option>Under ₦10M</option><option>₦10M - ₦100M</option><option>₦100M+</option></select><button class="btn">Search</button></div>${brief(o)}
<section><h2>Featured properties</h2><div class="ls">${L.map(x => `<div class="lc"><img src="${x[0]}" alt="" loading="lazy"><div class="b"><span class="bd">${x[4]} · C of O</span><h3 style="font-size:16px;margin-top:6px">${esc(x[1])}</h3><small>${x[2]}</small><div class="pr">${naira(x[3])}</div><button class="btn">Book inspection</button></div></div>`).join("")}</div></section>
<section class="why"><div><b>✓ Verified titles</b>Every property documented and checked.</div><div><b>✓ Payment plans</b>Pay in instalments that fit you.</div><div><b>✓ Free inspection</b>See it before you commit.</div><div><b>✓ We deliver</b>Keys and documents on handover.</div></section>
<section class="cta"><h2>Become a consultant and earn</h2><p style="margin-bottom:14px">Share listings, track referrals and get paid weekly.</p><button class="btn">Join now</button></section>`);
  };
  TEMPLATES.bank = o => {
    const css = `body{background:#fff}.hd{background:#0F0F0F;display:flex;justify-content:space-between;align-items:center;padding:12px 5%;color:#bbb;position:sticky;top:0}.hd .logo{color:#fff}.hd .logo span{background:var(--a);color:#000;padding:2px 8px;border-radius:6px;margin-left:4px}.hd nav{display:flex;gap:18px;align-items:center;font-size:14px}.hd .btn{padding:8px 18px;font-size:13px;color:#000}
.hero{display:grid;grid-template-columns:1.1fr .9fr;gap:36px;align-items:center;padding:56px 5%;background:radial-gradient(900px 400px at 85% 0,color-mix(in srgb,var(--a) 28%,#fff),transparent 60%),#fff}.hero h1{font:800 clamp(34px,5.5vw,58px)/.98 Georgia,serif}.hero h1 em{font-style:normal;background:#0F0F0F;color:var(--a);padding:0 12px;border-radius:12px}.hero p{margin:16px 0 22px;max-width:460px;color:#444}.hero img{width:100%;height:380px;object-fit:cover;border-radius:24px;box-shadow:0 30px 70px rgba(0,0,0,.2)}
.fg{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:18px}.fc{border:1px solid #eceee6;border-radius:20px;padding:20px}.fc img{width:100%;height:140px;object-fit:cover;border-radius:12px;margin-bottom:12px}.fc p{color:#666;font-size:14px}
.band{background:#0F0F0F;color:#fff;border-radius:24px;margin:0 5% 40px;padding:34px;display:grid;grid-template-columns:1.2fr .8fr;gap:20px;align-items:center}.band h2{margin:0}.band .btn{color:#000}@media(max-width:760px){.hero,.band{grid-template-columns:1fr}}`;
    return page(o, css, `<header class="hd"><span class="logo">${esc(o.name.split(" ")[0].toUpperCase())}<span>${esc(o.name.split(" ").slice(1).join(" ").toUpperCase() || "FINANCE")}</span></span><nav><span>Personal</span><span>Business</span><span>Savings</span><button class="btn">Open account</button></nav></header>
<div class="hero"><div><h1>Money that feels <em>simple</em> and safe.</h1><p>Open an account in minutes, save with real interest and send money to any bank for free.</p><button class="btn" style="color:#000">Open free account →</button></div><img src="${U("1553729459-efe14ef6055d")}" alt=""></div>${brief(o)}
<section><h2>Why customers choose us</h2><div class="fg"><div class="fc"><img src="${U("1563013544-824ae1b704d3")}" alt=""><h3>Instant account</h3><p>Account number in minutes and a card at your door.</p></div><div class="fc"><img src="${U("1554224155-6726b3ff858f")}" alt=""><h3>Free transfers</h3><p>Send to any bank, confirmed with your PIN.</p></div><div class="fc"><img src="${U("1460925895917-afdab827c52f")}" alt=""><h3>Savings and investments</h3><p>Set goals and watch your money grow.</p></div></div></section>
<div class="band"><div><h2>Get started in 3 minutes</h2><p style="color:#bbb;margin-top:8px">No hidden fees. Support that answers the phone.</p></div><div><button class="btn">Create account</button></div></div>`);
  };
  TEMPLATES.supermarket = o => TEMPLATES.ecommerce({ ...o, prompt: o.prompt + " grocery supermarket" });

  // ---- Graphic design samples ----
  const initials = n => (n.match(/[A-Za-z0-9]+/g) || ["E"]).slice(0, 2).map(w => w[0].toUpperCase()).join("");
  const tagline = o => esc((o.prompt.split(/[.!?\n]/)[0] || "").trim().slice(0, 80)) || "Quality you can trust";
  const SHADOW = "box-shadow:0 8px 24px rgba(0,0,0,.2)";
  function dwrap(o, body, css) {
    return `<!DOCTYPE html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>:root{--a:${o.accent}}*{box-sizing:border-box;margin:0}body{font-family:system-ui,Segoe UI,Arial,sans-serif;background:#ece7e4}.ribbon{background:#222;color:#fff;font-size:12px;text-align:center;padding:5px 8px}.stage{display:flex;flex-wrap:wrap;gap:20px;justify-content:center;align-items:center;padding:24px 12px}${css}</style></head><body><div class="ribbon">Sample preview. The final work uses your real logo, photos and contact details.</div><div class="stage">${body}</div></body></html>`;
  }
  const DESIGN = {
    flyer: o => dwrap(o, `<div class="flyer"><div class="top"><div class="mono">${esc(initials(o.name))}</div><h1>${esc(o.name)}</h1><p class="tag">${tagline(o)}</p></div><div class="mid"><h2>Call us today</h2><ul><li>Quality service</li><li>Fast delivery</li><li>Fair prices</li></ul></div><div class="bot">Call / WhatsApp: your number<br>Your address, Delta State</div></div>`,
      `.flyer{width:320px;background:#fff;border-radius:6px;overflow:hidden;text-align:center;${SHADOW}}.top{background:var(--a);color:#fff;padding:28px 18px}.mono{width:64px;height:64px;border-radius:50%;border:3px solid #fff;display:grid;place-items:center;font:800 24px Georgia,serif;margin:0 auto 12px}h1{font:800 28px Georgia,serif;line-height:1.1}.tag{opacity:.92;font-size:14px;margin-top:6px}.mid{padding:24px 18px}h2{color:var(--a);font-size:22px;margin-bottom:10px}ul{list-style:none;padding:0;color:#444;line-height:2}.bot{background:#222;color:#fff;padding:14px;font-size:13px}`),
    card: o => dwrap(o, `<div class="bc f"><div class="m">${esc(initials(o.name))}</div><h1>${esc(o.name)}</h1><p>${tagline(o)}</p></div><div class="bc b"><b>Your Name, Job Title</b><span>WhatsApp: your number</span><span>Email: you@example.com</span><span>Delta State, Nigeria</span></div>`,
      `.bc{width:340px;height:200px;border-radius:12px;display:flex;flex-direction:column;justify-content:center;padding:20px;${SHADOW}}.f{background:var(--a);color:#fff;align-items:center;text-align:center}.m{width:52px;height:52px;border-radius:50%;border:2px solid #fff;display:grid;place-items:center;font:800 20px Georgia,serif;margin-bottom:10px}h1{font:800 24px Georgia,serif}.f p{font-size:13px;opacity:.9;margin-top:4px}.b{background:#fff;color:#333;font-size:14px;line-height:2;border-left:8px solid var(--a)}.b span{display:block}`),
    logo: o => dwrap(o, `<div class="lg"><div class="c">${esc(initials(o.name))}</div><div class="nm">${esc(o.name)}</div></div><div class="lg"><div class="sh">${esc(initials(o.name))}</div><div class="nm">${esc(o.name)}</div></div><div class="lg"><div class="wm">${esc(o.name)}</div><div class="nm" style="font-weight:400;color:#666">${tagline(o)}</div></div>`,
      `.lg{width:200px;height:210px;background:#fff;border-radius:12px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:12px;${SHADOW}}.c{width:84px;height:84px;border-radius:50%;background:var(--a);color:#fff;display:grid;place-items:center;font:800 30px Georgia,serif}.sh{width:84px;height:96px;background:var(--a);color:#fff;display:grid;place-items:center;font:800 30px Georgia,serif;clip-path:polygon(0 0,100% 0,100% 65%,50% 100%,0 65%)}.wm{font:800 24px Georgia,serif;color:var(--a);border-bottom:4px solid var(--a);padding-bottom:4px;text-align:center}.nm{font-size:14px;font-weight:700;color:#333;text-align:center}`)
  };

  // ---- AI video samples (animated motion preview) ----
  function video(o, reel) {
    const hl = esc((o.prompt.split(/[.!?\n]/)[0] || "").trim().slice(0, 70)) || "Introducing " + esc(o.name);
    const size = reel ? "height:470px;aspect-ratio:9/16" : "width:min(94vw,560px);aspect-ratio:16/9";
    return dwrap(o, `<div class="vid"><div class="sc"><div style="font-size:46px">🎬</div><h1>${esc(o.name)}</h1></div><div class="sc"><p>${hl}</p></div><div class="sc"><h1>Message us today</h1><p>WhatsApp · Call · Visit</p></div><div class="bar"></div></div><div class="cap">Motion preview. The final video uses AI visuals, music and voice-over.</div>`,
      `.vid{position:relative;overflow:hidden;background:linear-gradient(160deg,var(--a),#1c1c1c);color:#fff;border-radius:14px;${size};${SHADOW}}.sc{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;text-align:center;padding:20px;opacity:0;animation:s 9s infinite}.sc:nth-child(2){animation-delay:3s}.sc:nth-child(3){animation-delay:6s}@keyframes s{0%{opacity:0;transform:scale(.94)}6%,30%{opacity:1;transform:none}36%,100%{opacity:0}}h1{font:800 ${reel ? 30 : 34}px Georgia,serif}.sc p{font-size:${reel ? 18 : 20}px;max-width:90%}.bar{position:absolute;left:0;bottom:0;height:5px;background:#fff;width:0;animation:p 9s linear infinite}@keyframes p{to{width:100%}}.cap{width:100%;text-align:center;font-size:12px;color:#555}@media (prefers-reduced-motion:reduce){.sc:not(:first-child),.bar{display:none}.sc:first-child{animation:none;opacity:1}}`);
  }
  const VIDEO = { promo: o => video(o, false), reel: o => video(o, true) };

  const MODES = {
    website: { tpl: TEMPLATES, types: [["ecommerce", "Online store"], ["realestate", "Real estate"], ["bank", "Finance"], ["supermarket", "Supermarket"], ["restaurant", "Restaurant"], ["hotel", "Hotel"], ["salon", "Salon"], ["school", "School"], ["church", "Church"], ["business", "Company"], ["portfolio", "Portfolio"], ["sports", "Sports"]], cta: "I want this site" },
    design: { tpl: DESIGN, types: [["flyer", "Flyer"], ["card", "Business card"], ["logo", "Logo"]], cta: "I want this design" },
    video: { tpl: VIDEO, types: [["promo", "Promo video"], ["reel", "Social media reel"]], cta: "I want this video" }
  };
  const state = { mode: "website", type: "ecommerce", hint: "" };
  const $ = id => document.getElementById(id);
  const frame = $("sampleFrame");
  if (!frame) return;
  let token = 0;

  const exists = (url, kind) => typeof fetch !== "function" ? Promise.resolve(false)
    : fetch(url, { method: "HEAD" }).then(r => r.ok && (r.headers.get("content-type") || "").indexOf(kind) > -1).catch(() => false);

  function detect(text) {
    if (/flyer|poster|logo|business card|branding/i.test(text)) return ["design", /card/i.test(text) ? "card" : /logo|brand/i.test(text) ? "logo" : "flyer"];
    if (/video|animation|reel|tiktok|promo\b/i.test(text)) return ["video", /reel|tiktok|instagram|status|social/i.test(text) ? "reel" : "promo"];
    const h = TYPE_WORDS.find(t => t[1].test(text));
    return h ? ["website", h[0]] : null;
  }
  function pickName(typed, prompt) {
    if (typed.trim()) return typed.trim().slice(0, 40);
    const m = prompt.match(/(?:called|named)\s+([A-Z0-9][\w&'\u2019 -]{1,28}?)(?=[,.;]|\s+(?:with|that|which|and|for|in)\b|$)/);
    return m ? m[1].trim() : "Your Brand";
  }
  function buildChips() {
    const box = $("sTypes");
    box.innerHTML = "";
    MODES[state.mode].types.forEach(([t, label]) => {
      const b = document.createElement("button");
      b.type = "button"; b.className = "tchip"; b.dataset.type = t; b.textContent = label;
      b.addEventListener("click", () => { show(state.mode, t); runAI(); });
      box.appendChild(b);
    });
  }
  function setFrame(html, url) {
    if (url) { frame.setAttribute("sandbox", "allow-scripts allow-same-origin allow-forms allow-popups"); frame.removeAttribute("srcdoc"); frame.src = url; }
    else { frame.setAttribute("sandbox", "allow-scripts"); frame.srcdoc = html; }
  }
  function makeO() {
    const prompt = $("sPrompt").value.trim();
    const hit = Object.keys(COLORS).find(c => new RegExp("\\b" + c + "\\b", "i").test(prompt));
    return { name: pickName($("sName").value, prompt), prompt, accent: hit ? COLORS[hit] : (DEFAULT_ACCENT[state.type] || "#8E3A53") };
  }
  function render() {
    const o = makeO(), prompt = o.prompt;
    const my = ++token, { mode, type } = state;
    setFrame(MODES[mode].tpl[type](o));
    // If you have placed a real finished site or video in /samples, show that instead.
    if (mode === "website" && !prompt) exists("samples/" + type + "/index.html", "html").then(ok => { if (ok && my === token) { setFrame("", "samples/" + type + "/index.html"); hint("This is a real " + LABELS[type] + " website we built. Yours will carry your own name, colors, photos and products."); } });
    if (mode === "video" && !prompt) exists("samples/video/" + type + ".mp4", "video").then(ok => { if (ok && my === token) setFrame(dwrap(o, `<video src="samples/video/${type}.mp4" controls autoplay muted loop playsinline style="max-width:100%;max-height:480px;border-radius:14px"></video>`, "")); });
    document.querySelectorAll(".tchip").forEach(b => b.setAttribute("aria-pressed", b.dataset.type === state.type));
    document.querySelectorAll(".mode").forEach(b => b.setAttribute("aria-pressed", b.dataset.mode === state.mode));
    $("devToggle").hidden = state.mode !== "website";
    if (state.mode !== "website") $("frame").className = "frame desktop";
    $("useSample").textContent = MODES[state.mode].cta;
    hint(state.hint || (mode === "website" ? "Showing a sample " + LABELS[type] + " website. The real one is built around your photos and products." : ""));
    return o;
  }
  function hint(t) { const h = $("sHint"); if (h) h.textContent = t; }
  function show(mode, type, note) {
    const changed = mode !== state.mode;
    state.mode = mode;
    state.type = type || MODES[mode].types[0][0];
    state.hint = note || "";
    if (changed) buildChips();
    render();
  }


  // ---- Live AI generation (needs the serverless function in /api, see AI-SETUP.md) ----
  const AI_ENDPOINT = "/api/generate";
  const IS_LOCAL = /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
  let aiCtl = null, aiQuota = false, aiError = "";
  const DEBUG = /[?&]debug\b/.test(location.search);
  function gen(text) { const g = $("gen"); if (!g) return; g.hidden = !text; $("genText").textContent = text || ""; }
  async function runAI() {
    if (!$("sPrompt").value.trim()) return;
    const ok = await generateAI(makeO());
    if (ok) return;
    const why = (DEBUG || IS_LOCAL) ? " (" + aiError + ")" : "";
    if (aiQuota) hint("Our free AI quota is used up for now, so this is a template sample. You can still build it free with the Open in Claude button.");
    else hint("Here is a quick template sample based on your brief." + why);
  }
  async function generateAI(o) {
    if (aiCtl) aiCtl.abort();
    aiCtl = new AbortController();
    const mine = token, btn = $("sampleForm").querySelector("button[type=submit]");
    const what = { website: "website", design: "design", video: "animated video" }[state.mode];
    btn.disabled = true; gen("Designing your " + what + "...");
    try {
      const res = await fetch(AI_ENDPOINT, { method: "POST", headers: { "Content-Type": "application/json" }, signal: aiCtl.signal, body: JSON.stringify({ debug: DEBUG, prompt: o.prompt, name: $("sName").value.trim(), mode: state.mode, type: state.type }) });
      aiQuota = res.status === 429;
      if (!res.ok || !res.body) {
        let d = {}; try { d = await res.json(); } catch (x) { /* not json */ }
        throw new Error("status " + res.status + (d.detail ? " - " + d.detail : d.error ? " - " + d.error : res.status === 404 ? " - /api/generate was not found, so the api folder was not deployed" : ""));
      }
      const reader = res.body.getReader(), dec = new TextDecoder();
      let acc = "";
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        acc += dec.decode(value, { stream: true });
        gen("Designing your " + what + "... " + Math.round(acc.length / 100) / 10 + "k characters written");
      }
      const i = acc.search(/<!DOCTYPE|<html/i);
      if (i < 0) throw new Error("the AI returned no page");
      if (!/<\/html>\s*(```)?\s*$/i.test(acc.trim())) throw new Error("the AI answer was cut off (it took too long)");
      if (mine !== token) return true;
      setFrame(acc.slice(i).replace(/```\s*$/, "").trim());
      hint("Built from your brief by AI. The final site is refined with you and uses your own photos and content.");
      return true;
    } catch (e) {
      if (e.name === "AbortError") return true;
      aiError = e.message;
      console.warn("Live AI is not available:", e.message);
      return false;
    } finally { btn.disabled = false; gen(""); }
  }


  // ---- Free path: open the customer's own Claude account with the brief already typed in ----
  function claudeUrl() {
    const o = makeO();
    const what = {
      website: "a complete, polished, mobile-friendly website homepage as a single HTML file (plain HTML, CSS and JavaScript, no frameworks)",
      design: "a print-style graphic design (flyer, business card or logo) built with HTML and CSS",
      video: "an animated promo video built with HTML, CSS and JavaScript (about 15 seconds, looping, with a replay button)"
    }[state.mode];
    const text = "Create " + what + " for this business. Make it look like a real, finished piece for a Nigerian audience: specific copy, prices in \u20A6, bold colours, and where they fit a sticky header, offers, forms and a floating WhatsApp button. Show it as an artifact I can preview.\n\nBusiness name: " + ($("sName").value.trim() || "choose a fitting name") + "\nWhat I need: " + (o.prompt || "(describe your business here)");
    return "https://claude.ai/new?q=" + encodeURIComponent(text.slice(0, 1800));
  }
  const cb = $("claudeBtn");
  if (cb) cb.addEventListener("click", () => { cb.href = claudeUrl(); });

  document.querySelectorAll(".mode").forEach(b => b.addEventListener("click", () => { show(b.dataset.mode); runAI(); }));
  $("sampleForm").addEventListener("submit", async e => {
    e.preventDefault();
    const text = $("sPrompt").value;
    const d = detect(text);
    if (d) show(d[0], d[1]);
    else if (text.trim() && state.mode === "website") show("website", "business", "We could not tell the kind of site from your brief, so here is a company site. Pick a style on the left to change it.");
    else render();
    frame.scrollIntoView({ behavior: "smooth", block: "center" });
    await runAI();
  });
  document.querySelectorAll(".dev-btn").forEach(b => b.addEventListener("click", () => {
    document.querySelectorAll(".dev-btn").forEach(x => x.classList.toggle("on", x === b));
    $("frame").className = "frame " + b.dataset.w;
  }));
  $("useSample").addEventListener("click", () => {
    const o = render();
    document.dispatchEvent(new CustomEvent("sample:use", { detail: { mode: state.mode, type: state.type, name: o.name, prompt: o.prompt } }));
  });

  window.ElSample = { show, setType: t => show("website", t) };
  buildChips();
  render();
})();
