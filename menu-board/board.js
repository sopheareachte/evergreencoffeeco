/* Evergreen Coffee Co. TV menu boards.
   ALL PRICES LIVE HERE. Change a price once and all three TVs pick it up
   (they reload on their own every 15 minutes). */

var MENU = {
  hot: {
    tag: 'Something hot',
    espresso: [
      ['Cappuccino', '4.50', '5.75', '5.95'],
      ['“Rose”uccino', '5.50', '6.50', '6.95', 'cappuccino with Mexican mocha'],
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
      ['Hot Chocolate', '4.50', '4.95', '5.75'],
      ['Kids Hot Chocolate', '3.95'],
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
      ['Cold Brew', '4.50'],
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
      ['Veggies, Cream Cheese & Avocado', '9.50'],
      ['Veggie Hummus & Avocado', '9.50'],
      ['BLT', '9.95', 'mayo, bacon, lettuce, tomato'],
      ['Tuna', '9.95'],
      ['Salami & Cheese', '9.95'],
      ['Pastrami & Cheese', '9.95'],
      ['Roast Beef & Cheese', '9.95'],
      ['Turkey Club', '10.95', 'turkey, cheese, bacon'],
      ['Ham Club', '10.95', 'ham, cheese, bacon'],
      ['Nova Lox', '11.00', 'cream cheese, capers, onion, tomato, lox']
    ],
    breads: ['Bagel'],
    breadsLoaf: ['Wheat', 'White', 'Sourdough Bread'],
    breadsPlus: ['Croissant', 'Pesto Bagel', 'Jalape\u00f1o Bagel', 'Cheese Bagel', 'Gluten-free Sourdough'],
    breadsPlusPrice: '+1.00',
    addons: [
      ['Avocado', '+1.50'],
      ['Extra Cheese', '+1.00'],
      ['Extra Cream Cheese', '+1.25'],
      ['Extra Ham, Bacon or Turkey', '+3.00'],
      ['Extra Lox, Pastrami or Roast Beef', '+5.00', '2 oz lox \u00b7 3 oz pastrami \u00b7 3 oz roast beef']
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
      [['Chocolate Croissant /', 'Spinach Feta / Danish'], '4.95'], ['Coffee Cake', '5.25']
    ],
    oatmeal: [
      ['Loaded Oatmeal Cup', '6.95', 'milk, banana, raisin, almond, walnut, brown sugar']
    ]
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
    [['photos/smoothie-1.jpg', 'art/smoothie.svg', 'Strawberry Banana']],
    [['photos/smoothie-2.jpg', 'art/orange-mango.svg', 'Orange Mango']]
  ],
  foodSlides: [
    [['photos/food-slide-1.jpg', 'art/croissant-sandwich.svg', 'Bacon, Egg & Cheese Croissant'],
     ['photos/food-slide-2.jpg', 'art/bagel-sandwich.svg', 'Sausage, Egg & Cheese Bagel'],
     ['photos/food-slide-3.jpg', 'art/breakfast-plate.svg', 'Breakfast Plate']]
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
var SIZES = '<div class="sizes"><b>S</b><b>M</b><b>L</b></div>';
function each(price, size) { return '<div class="each"><small>' + size + '</small>' + price + '</div>'; }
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
      '<section class="sec roomy">' + head('Iced', each('', '20 oz')) + m.iced.map(function (r) { return row(r[0], r[1]); }).join('') + '</section>' +
      '<div class="stack"><section class="sec roomy">' + head('Frapps', each(m.frappPrice, '20 oz')) +
        '<div class="list2">' + m.frapps.map(function (n) { return '<span>' + esc(n) + '</span>'; }).join('') + '</div></section>' +
        '<div class="tiles">' + tile(PHOTOS.coldSlides) + '</div></div>' +
      '<div class="stack"><section class="sec">' + head('Smoothies', each(m.smoothiePrice, '20 oz')) +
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
        '<p class="sub">Come with lettuce, tomato, onion &amp; cucumber</p>' +
        m.sandwiches.map(function (r) { return row(r[0], r[1], r[2]); }).join('') + '</section>' +
        '<section class="box">' + head('Add on') + m.addons.map(function (r) { return row(r[0], r[1], r[2]); }).join('') + '</section>' +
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

/* ---------- start ---------- */
(function () {
  var screen = document.body.getAttribute('data-screen');
  var stage = document.getElementById('stage');
  stage.innerHTML = render(screen);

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
  var imgs = stage.querySelectorAll('img[data-photo]');
  for (var i = 0; i < imgs.length; i++) {
    (function (img) {
      var probe = new Image();
      probe.onload = function () { img.src = img.getAttribute('data-photo'); img.className = 'photo'; };
      probe.src = img.getAttribute('data-photo');
    })(imgs[i]);
  }

  // Scale the 1920 x 1080 board to fill the TV, whatever the browser size.
  var shift = 0;
  function fit() {
    var s = Math.min(window.innerWidth / 1920, window.innerHeight / 1080);
    var dx = (window.innerWidth - 1920 * s) / 2, dy = (window.innerHeight - 1080 * s) / 2;
    var o = [[0, 0], [2, 1], [1, 2], [-1, 1], [-2, -1]][shift % 5]; // tiny drift so nothing burns in
    stage.style.transform = 'translate(' + (dx + o[0]) + 'px,' + (dy + o[1]) + 'px) scale(' + s + ')';
  }
  fit();
  window.addEventListener('resize', fit);
  setInterval(function () { shift++; fit(); }, 10 * 60 * 1000);

  // Reload every 15 minutes to pick up price changes, but only if the site is reachable.
  setInterval(function () {
    var x = new XMLHttpRequest();
    x.open('GET', 'board.js?check=' + Date.now(), true);
    x.onload = function () { if (x.status === 200) location.reload(); };
    x.send();
  }, 15 * 60 * 1000);
})();
