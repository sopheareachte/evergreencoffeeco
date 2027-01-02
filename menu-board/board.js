/* Evergreen Coffee Co. TV menu boards.
   ALL PRICES LIVE HERE. Change a price once and all four TVs pick it up
   (they reload on their own every 15 minutes). */

var MENU = {
  hot: {
    tag: 'Something hot',
    espresso: [
      ['Cappuccino', '4.50', '5.75', '5.95'],
      ['“Rose”uccino', '5.50', '6.50', '6.95', 'cappuccino with Mexican chocolate'],
      ['Latte', '4.50', '5.75', '5.95'],
      ['Caramel Latte*', '5.25', '6.25', '6.95'],
      ['Vanilla Latte*', '5.25', '6.25', '6.95'],
      ['Hazelnut Latte*', '5.25', '6.25', '6.95'],
      ['Caramel Macchiato', '5.25', '6.25', '6.95'],
      ['Chai Tea Latte', '5.25', '6.25', '6.95'],
      ['Dirty Chai', '5.50', '6.50', '6.95'],
      ['Con Panna', '3.00', '4.00', '5.00', 'espresso with whipped cream'],
      ['Espresso', '2.50', '3.50', '4.50'],
      ['Americano', '3.50', '4.50', '5.25'],
      ['Mocha', '5.50', '6.50', '6.95'],
      ['Mexican Mocha', '5.50', '6.50', '6.95'],
      ['White Mocha', '5.50', '6.50', '6.95'],
      ['Zebra Mocha', '5.50', '6.50', '6.95']
    ],
    coffee: [
      ['House Coffee', '3.00', '3.25', '3.50'],
      ['Café au Lait', '3.95', '4.25', '4.50'],
      ['Hot Chocolate', '4.95', '5.95', '6.50'],
      ['Kids Hot Chocolate', '4.50'],
      ['Hot Tea', '3.00']
    ],
    extras: [
      ['Extra Shot', '+1.25'],
      ['Flavor Syrup', '+0.60'],
      ['Oat, Soy or Almond Milk', '+1.00'],
      ['Collagen, per scoop', '+3.00']
    ]
  },
  cold: {
    tag: 'Something cold',
    iced: [
      ['Latte / Cappuccino', '5.75'],
      ['Caramel Latte / Macchiato', '6.50'],
      ['Vanilla / Hazelnut Latte', '6.50'],
      ['Mocha / Zebra', '7.25'],
      ['White Mocha', '7.25'],
      ['Mexican Mocha', '7.25'],
      ['Chai Tea Latte', '6.50'],
      ['Cold Brew', '4.95'],
      ['Vietnamese Coffee', '6.95'],
      ['Iced Coffee', '4.50'],
      ['Iced Tea', '3.95'],
      ['Thai Iced Tea', '6.50'],
      ['Pink Lemonade', '5.95'],
      ['Italian Soda', '5.95']
    ],
    frappPrice: '7.95',
    frapps: ['Mocha', 'Vanilla Latte', 'Vanilla', 'Caramel', 'Java Chip', 'Cookies & Cream',
             'Green Tea Matcha', 'Frozen Hot Chocolate', 'Coffee', 'Espresso', 'Mexican Spice', 'Spiced Chai'],
    smoothiePrice: '7.95',
    smoothies: [
      ['Taro / + Coconut'], ['Honey Dew'], ['Strawberry / + Banana'], ['Orange Mango'], ['Piña Colada'], ['Wild Berry'],
      ['Malibu', 'orange mango & strawberry'],
      ['Hawaiian Blast', 'piña colada & orange mango'],
      ['Tropical Delight', 'strawberry & piña colada'],
      ['Sunrise', 'piña colada, orange mango & strawberry']
    ]
  },
  food: {
    tag: 'Something to eat',
    breakfast: [
      ['Scrambled Eggs', '6.50'],
      ['Egg & Cheese', '7.25'],
      ['Breakfast Delight', '7.50', 'egg, green onions, cheese'],
      ['Egg & Cheese + Meat', '8.50', 'choice of meat: ham, turkey, sausage or bacon'],
      ['Bacon, Egg & Cheese + Meat', '9.95', 'choice of meat: ham, turkey or sausage'],
      ['Breakfast Plate', '9.50', 'bacon, egg, tomato, cucumber & avocado \u00b7 no bread']
    ],
    sandwiches: [
      ['Veggie CC & Avo', '9.50'],
      ['Veggie Hummus & Avo', '9.50'],
      ['Tuna', '9.95'],
      [['Salami / Pastrami /', 'Roast Beef & Swiss'], '9.95'],
      ['Ham / Turkey & Swiss', '9.50'],
      ['Ham Club / Turkey Club', '10.95', 'ham or turkey, cheese, bacon'],
      ['Ham / Turkey Club Avo', '12.00'],
      ['BLT', '9.95', 'mayo, bacon, lettuce, tomato'],
      ['Nova Lox', '11.00', 'cream cheese, capers, onion, tomato, lox']
    ],
    breads: ['Bagel'],
    breadsLoaf: ['Wheat', 'White', 'Sourdough Bread'],
    breadsPlus: ['Croissant', 'Pesto Bagel', 'Jalape\u00f1o Bagel', 'Cheese Bagel', 'Gluten-free Sourdough'],
    breadsPlusPrice: '+1.00',
    addons: [
      ['Veggie', '+0.95'],
      ['Cheese', '+1.00'],
      ['Cream Cheese', '+1.25'],
      ['Ham / Bacon / Turkey', '+3.00'],
      ['Avocado', '+1.50'],
      ['3 oz Pastrami / Roast Beef', '+4.00'],
      ['2 oz Lox / 4 oz Tuna', '+5.00']
    ],
    bagels: [
      ['Bagel', '2.95', 'plain, sesame, everything or cinnamon raisin'],
      ['Cheese Bagel', '3.25', 'or jalape\u00f1o cheese bagel'],
      ['Pesto Bagel', '3.50']
    ],
    spreads: [
      ['Bagel with Butter', '4.00'],
      ['Bagel with Cream Cheese', '4.50', 'or with peanut butter or jam']
    ],
    pastries: [
      ['Donut', '2.50'], ['Muffin / Loaf Cake', '3.50'], ['Banana Bread', '3.95'], ['Almond Croissant', '4.25'],
      [['Chocolate Croissant /', 'Spinach Feta / Danish'], '4.95'], ['Coffee Cake', '4.95']
    ],
    oatmeal: [
      ['Loaded Oatmeal Cup', '6.95', 'milk, banana, raisin, almond, walnut, brown sugar']
    ]
  },
  // TV 4 slideshow (tv4.html). Only drinks that are not on TV 1 or TV 2 are here;
  // the rest take their price from the lists above.
  drinks: {
    hotMatchaS: '5.50', hotMatchaM: '6.50',   // Hot Matcha Latte, small and medium
    matcha: '6.95',                           // Iced Matcha Latte
    fruitMatcha: '7.75',                      // Strawberry or Mango Matcha Latte
    dubai: '7.95',                            // Dubai Chocolate Matcha Latte
    foam: '+1.25',                            // Cream foam
    refresher: '6.25',                        // Fruit Refresher
    jelly: '+1.25',                           // Rainbow Jelly
    cream: '+1.25'                            // Taro, Strawberry or Vanilla Cream on Vietnamese Coffee
  }
};

/* Photos for each TV. Each spot is a list of pictures; a spot with more than one
   picture fades from one to the next (a slideshow). Put your own photos in the
   photos/ folder with these names (JPG, about 1200 px wide) and they replace the
   drawings automatically. Add or remove lines to change what the slideshows show. */
var PHOTOS = {
  hot: [
    [['photos/hot-1.jpg', 'art/latte.svg', 'Caf\u00e9 Latte']],
    [['photos/hot-2.jpg', 'art/mocha.svg', 'Mocha']],
    [['photos/hot-3.jpg', 'art/chai.svg', 'Chai Tea Latte']]
  ],
  coldSlides: [
    [['photos/cold-slide-1.jpg', 'art/iced.svg', 'Iced Vietnamese Coffee'],
     ['photos/cold-slide-2.jpg', 'art/thai-iced-tea.svg', 'Thai Iced Tea'],
     ['photos/cold-slide-3.jpg', 'art/cold-brew.svg', 'Cold Brew']]
  ],
  smoothies: [
    [['photos/smoothie-1.jpg', 'art/smoothie.svg', 'Mocha Frappe']],
    [['photos/smoothie-2.jpg', 'art/orange-mango.svg', 'Malibu Smoothie']]
  ],
  foodSlides: [
    [['photos/food-breakfast-plate.jpg', 'art/croissant-sandwich.svg', 'Breakfast Plate'],
     ['photos/food-slide-2.jpg', 'art/bagel-sandwich.svg', 'Ham, Egg & Cheese Bagel'],
     ['photos/food-slide-4.jpg', 'art/bagel-sandwich.svg', 'Nova Lox'],
     ['photos/food-slide-5.jpg', 'art/bagel-sandwich.svg', 'Pastrami & Swiss'],
     ['photos/food-slide-6.jpg', 'art/bagel-sandwich.svg', 'Veggie CC & Avo'],
     ['photos/food-tuna.jpg', 'art/bagel-sandwich.svg', 'Tuna'],
     ['photos/food-blt.jpg', 'art/bagel-sandwich.svg', 'BLT'],
     ['photos/food-ham-egg-cheese.jpg', 'art/croissant-sandwich.svg', 'Ham, Egg & Cheese Croissant']]
  ]
};

/* ---------- rendering ---------- */
function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
function row(name, price, desc) {
  if (name instanceof Array) {
    return '<div class="row"><span class="n1">' + esc(name[0]) + '</span><span class="n">' + esc(name[1]) + '</span><span class="p">' + esc(price) + '</span></div>';
  }
  return '<div class="row"><span class="n">' + esc(name) + '</span><span class="p">' + esc(price) + '</span>' +
         (desc ? '<span class="d">' + esc(desc) + '</span>' : '') + '</div>';
}
function rowSML(r) {
  var p = r.length >= 4 && /\d/.test(r[2] || '') ? [r[1], r[2], r[3]] : [r[1], '', ''];
  var desc = r.length === 5 ? r[4] : null;
  return '<div class="row sml"><span class="n">' + esc(r[0]) + '</span>' +
         p.map(function (x) { return '<span class="p">' + (x ? esc(x) : '<i class="dash">–</i>') + '</span>'; }).join('') +
         (desc ? '<span class="d">' + esc(desc) + '</span>' : '') + '</div>';
}
function head(title, right) {
  return '<div class="sh"><h2>' + esc(title) + '</h2>' + (right || '') + '</div>';
}
// One pill with the name, the size and (when every drink costs the same) the price.
function headAll(title, size, price) {
  return '<div class="sh all"><h2>' + esc(title) + '<span class="sz">' + esc(size) + '</span>' + (price ? '<span class="pr">' + esc(price) + '</span>' : '') + '</h2></div>';
}
var SIZES = '<div class="sizes"><b>S</b><b>M</b><b>L</b></div>';
function pill(name, price) { return '<span>' + esc(name) + (price ? ' <b>' + esc(price) + '</b>' : '') + '</span>'; }
function tile(spots) {
  return spots.map(function (slides) {
    return '<figure class="tile' + (slides.length > 1 ? ' show' : '') + '">' + slides.map(function (t, k) {
      return '<div class="slide' + (k === 0 ? ' on' : '') + '"><img src="' + t[1] + '" data-photo="' + t[0] + '" alt=""><figcaption>' + esc(t[2]) + '</figcaption></div>';
    }).join('') + '</figure>';
  }).join('');
}

function render(screen) {
  var m = MENU[screen], h = '';
  h += '<div class="top"><header class="bar"><span>' + esc(m.tag) + '</span></header>';
  if (screen === 'food') {
    h += '<div class="bread"><div class="chips"><em>Served on your choice of</em>' + m.breads.map(function (b) { return pill(b); }).join('') + '<span class="group">' + m.breadsLoaf.map(esc).join('<i class="sep">|</i>') + '</span></div>' +
      '<div class="chips"><span class="group">' + m.breadsPlus.map(esc).join('<i class="sep">|</i>') + '<b class="gp">' + esc(m.breadsPlusPrice) + '</b></span></div></div>';
  }
  h += '</div>';
  if (screen === 'hot') {
    h += '<div class="grid hot">' +
      '<section class="sec">' + head('Espresso drinks', SIZES) + m.espresso.map(rowSML).join('') +
        '<p class="note">* Ask for sugar free</p></section>' +
      '<div class="stack">' +
        '<section class="sec">' + head('Coffee, hot chocolate & tea', SIZES) + m.coffee.map(rowSML).join('') + '</section>' +
        '<section class="box">' + head('Make it yours') + m.extras.map(function (r) { return row(r[0], r[1]); }).join('') + '</section>' +
        '<div class="tiles">' + tile(PHOTOS.hot) + '</div>' +
      '</div></div>';
  } else if (screen === 'cold') {
    h += '<div class="grid cold">' +
      '<section class="sec roomy">' + headAll('Iced', '20 oz') + m.iced.map(function (r) { return row(r[0], r[1]); }).join('') + '</section>' +
      '<div class="stack"><section class="sec roomy">' + headAll('Frappes', '20 oz', m.frappPrice) +
        '<div class="list2">' + m.frapps.map(function (n) { return '<span>' + esc(n) + '</span>'; }).join('') + '</div></section>' +
        '<div class="tiles">' + tile(PHOTOS.coldSlides) + '</div></div>' +
      '<div class="stack"><section class="sec">' + headAll('Smoothies', '20 oz', m.smoothiePrice) +
        m.smoothies.map(function (r, i) {
          return '<div class="row num"><span class="no">' + (i + 1) + '</span><span class="n">' + esc(r[0]) + '</span>' +
                 (r[1] ? '<span class="d">' + esc(r[1]) + '</span>' : '') + '</div>';
        }).join('') + '<div class="addons">' + pill('Add collagen to any drink', '+3.00') + '</div></section>' +
        '<div class="tiles">' + tile(PHOTOS.smoothies) + '</div></div>' +
      '</div>';
  } else {
    h += '<div class="grid food">' +
      '<div class="stack"><section class="sec">' + head('Breakfast omelette') +
        m.breakfast.map(function (r) { return row(r[0], r[1], r[2]); }).join('') +
        '</section>' +
        '<div class="tiles">' + tile(PHOTOS.foodSlides) + '</div></div>' +
      '<div class="stack"><section class="sec">' + head('Deli sandwiches') +
        '<p class="sub">Come with mayo, lettuce, tomato, red onion &amp; cucumber</p>' +
        m.sandwiches.map(function (r) { return row(r[0], r[1], r[2]); }).join('') + '</section>' +
        '<section class="box"><div class="pills"><h2>Add on</h2>' + m.addons.map(function (r) { return pill(r[0], r[1]); }).join('') + '</div></section>' +
      '</div>' +
      '<div class="stack">' +
        '<section class="sec">' + head('Bagels') + m.bagels.map(function (r) { return row(r[0], r[1], r[2]); }).join('') + '</section>' +
        '<section class="sec">' + head('Bagels with spreads') + m.spreads.map(function (r) { return row(r[0], r[1], r[2]); }).join('') + '</section>' +
        '<section class="sec">' + head('Pastries') + m.pastries.map(function (r) { return row(r[0], r[1], r[2]); }).join('') + '</section>' +
        '<section class="sec">' + head('Oatmeal') + m.oatmeal.map(function (r) { return row(r[0], r[1], r[2]); }).join('') + '</section>' +
      '</div></div>';
  }
  return h;
}

/* ---------- TV 4: drink slideshow ---------- */
function drinkPrices(stage) {
  function find(list, name) {
    for (var i = 0; i < list.length; i++) if (list[i][0] === name) return list[i];
    return [];
  }
  var d = MENU.drinks, iced = MENU.cold.iced, mocha = find(MENU.hot.espresso, 'Mexican Mocha');
  d.mexMochaS = mocha[1]; d.mexMochaM = mocha[2]; d.mexMochaIced = find(iced, 'Mexican Mocha')[1];
  d.viet = find(iced, 'Vietnamese Coffee')[1]; d.thai = find(iced, 'Thai Iced Tea')[1];
  d.chai = find(iced, 'Chai Tea Latte')[1]; d.frappe = MENU.cold.frappPrice;
  var tags = stage.querySelectorAll('[data-price]');
  for (var i = 0; i < tags.length; i++) {
    var p = d[tags[i].getAttribute('data-price')];
    if (p) tags[i].textContent = p;
  }
}
function drinkSlides(stage) {
  drinkPrices(stage);
  var boards = stage.querySelectorAll('.board'), cur = 0;
  setInterval(function () {
    var next = (cur + 1) % boards.length;
    for (var k = 0; k < boards.length; k++) boards[k].className = k === cur ? 'board under' : 'board';
    boards[next].offsetWidth; // start the fade from clear
    boards[next].className = 'board on';
    cur = next;
    // New prices are waiting: reload once the first slide is back, so the show never jumps.
    if (cur === 0 && stage.getAttribute('data-reload')) setTimeout(function () { location.reload(); }, 2500);
  }, 1000 * (Number(document.body.getAttribute('data-seconds')) || 30));
}

/* ---------- start ---------- */
(function () {
  var screen = document.body.getAttribute('data-screen');
  var stage = document.getElementById('stage');
  if (screen === 'drinks') drinkSlides(stage); else stage.innerHTML = render(screen);

  // Slideshows: fade to the next picture every 6 seconds.
  setInterval(function () {
    var shows = stage.querySelectorAll('.tile.show');
    for (var a = 0; a < shows.length; a++) {
      var sl = shows[a].querySelectorAll('.slide'), cur = 0;
      for (var b = 0; b < sl.length; b++) if (sl[b].className.indexOf(' on') > -1) cur = b;
      sl[cur].className = 'slide'; sl[(cur + 1) % sl.length].className = 'slide on';
    }
  }, 6000);

  // Use your photo when it exists, otherwise keep the drawing.
  function photos() {
    var imgs = stage.querySelectorAll('img[data-photo]');
    for (var i = 0; i < imgs.length; i++) {
      (function (img) {
        var probe = new Image();
        probe.onload = function () { img.src = img.getAttribute('data-photo'); img.className = 'photo'; };
        probe.src = img.getAttribute('data-photo');
      })(imgs[i]);
    }
  }
  photos();

  // Scale the 1920 x 1080 board to fill the TV, whatever the browser size.
  var shift = 0;
  function fit() {
    var w = window.innerWidth / 1920, h = window.innerHeight / 1080, s = Math.min(w, h);
    // The LG browser keeps a thin bar at the top, so the page is a few pixels short.
    // Fill the screen anyway (under 4% stretch) instead of leaving gaps at the sides.
    if (Math.max(w, h) / s > 1.04) w = h = s;
    var dx = (window.innerWidth - 1920 * w) / 2, dy = (window.innerHeight - 1080 * h) / 2;
    var o = [[0, 0], [2, 1], [1, 2], [-1, 1], [-2, -1]][shift % 5]; // tiny drift so nothing burns in
    stage.style.transform = 'translate(' + (dx + o[0]) + 'px,' + (dy + o[1]) + 'px) scale(' + w + ',' + h + ')';
  }
  fit();
  window.addEventListener('resize', fit);
  setInterval(function () { shift++; fit(); }, 10 * 60 * 1000);

  // Full screen: press OK (or click) once. This also removes the LG browser's thin grey bar.
  var root = document.documentElement, go = root.requestFullscreen || root.webkitRequestFullscreen;
  function isFull() { return !!(document.fullscreenElement || document.webkitFullscreenElement); }
  function goFull() {
    if (!go || isFull()) return;
    try { var p = go.call(root); if (p && p.catch) p.catch(function () {}); } catch (e) {}
  }
  document.addEventListener('click', goFull);
  document.addEventListener('keydown', function (e) { if (e.keyCode === 13) goFull(); });
  if (go && /web0s|webos|netcast|smarttv|smart-tv/i.test(navigator.userAgent)) {
    var tip = document.createElement('div');
    tip.className = 'tip'; tip.textContent = 'Press OK on the remote for full screen';
    document.body.appendChild(tip);
    var hide = function () { if (tip.parentNode) tip.parentNode.removeChild(tip); };
    setTimeout(hide, 20000);
    document.addEventListener('fullscreenchange', hide);
    document.addEventListener('webkitfullscreenchange', hide);
  }

  // Every 15 minutes, look for changes. New prices or photo names go in right away and the
  // TV stays in full screen. The page only reloads when the design files changed.
  var MARK = '/* ---------- ' + 'rendering ---------- */', files = ['board.js', 'board.css', location.pathname], last = {};
  function read(f, done) {
    var x = new XMLHttpRequest();
    x.open('GET', f + '?check=' + Date.now(), true);
    x.onload = function () { if (x.status === 200) done(x.responseText); };
    x.send();
  }
  function changed(f, text) {
    var old = last[f]; last[f] = text;
    if (old === undefined || old === text) return;
    var a = old.split(MARK), b = text.split(MARK);
    if (f === 'board.js' && a.length === 2 && b.length === 2 && a[1] === b[1]) {
      try { var n = new Function(b[0] + '\nreturn [MENU, PHOTOS];')(); MENU = n[0]; PHOTOS = n[1]; } catch (e) { return; }
      if (screen === 'drinks') drinkPrices(stage); else { stage.innerHTML = render(screen); photos(); }
    } else if (screen === 'drinks') stage.setAttribute('data-reload', '1');
    else location.reload();
  }
  function check() { files.forEach(function (f) { read(f, function (t) { changed(f, t); }); }); }
  check();
  setInterval(check, 15 * 60 * 1000);
})();
