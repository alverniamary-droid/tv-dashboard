/*
 * TV Dashboard
 *
 * ALL THE DATA LIVES IN THE ARRAY BELOW (DASHBOARD_ROWS).
 * To use real data later, replace the items in each section.
 *
 * Each news item:   { title, channel, thumbnail, url }
 * Each movie item:  { title, url }
 *
 * "thumbnail" can be an image web address (https://...). If it is left
 * empty (""), a plain box is shown instead.
 * "url" is opened when you press OK on the item. Leave it "" to do nothing.
 */
var DASHBOARD_ROWS = [
  {
    title: "Top News on YouTube",
    type: "news",
    items: [
      { title: "Ambang Batas Parlemen Diusulkan Turun di Pemilu 2029, Demi Keadilan Politik?", channel: "YouTube", thumbnail: "https://i.ytimg.com/vi/sEvPGOqDf0E/hqdefault.jpg", url: "https://www.youtube.com/watch?v=sEvPGOqDf0E" },
      { title: "Komisi II DPR RI: Rapat dengan Kelompok Perempuan soal RUU Pemilu", channel: "TV Parlemen", thumbnail: "https://i.ytimg.com/vi/sov_Xf7jbhY/hqdefault.jpg", url: "https://www.youtube.com/watch?v=sov_Xf7jbhY" },
      { title: "Banjir Rob Melanda Marunda Jakarta Utara, Warga Khawatir Jembatan Miring", channel: "Metro TV", thumbnail: "https://i.ytimg.com/vi/B9_Y0ScFz8Y/hqdefault.jpg", url: "https://www.youtube.com/watch?v=B9_Y0ScFz8Y" },
      { title: "Banjir Jakarta 2026: BPBD dan Peneliti BRIN Ungkap Pola Bencana", channel: "YouTube", thumbnail: "https://i.ytimg.com/vi/hO09hc-Ypos/hqdefault.jpg", url: "https://www.youtube.com/watch?v=hO09hc-Ypos" },
      { title: "Pramono Sebut Pembangunan Giant Sea Wall Jakarta Mulai Maret 2027", channel: "YouTube", thumbnail: "https://i.ytimg.com/vi/VwRVhcAAhcU/hqdefault.jpg", url: "https://www.youtube.com/watch?v=VwRVhcAAhcU" }
    ]
  },
  {
    title: "Netflix Top 10 Indonesia",
    type: "movie",
    items: [
      { title: "The Midnight Harbor", url: "" },
      { title: "Love in Bandung", url: "" },
      { title: "Iron Monsoon", url: "" },
      { title: "The Last Kitchen", url: "" },
      { title: "Ghosts of Java", url: "" },
      { title: "Starfall Academy", url: "" },
      { title: "Family Business", url: "" },
      { title: "Deep Blue Reef", url: "" },
      { title: "The Silent Witness", url: "" },
      { title: "Paper Kites", url: "" }
    ]
  }
];

// The name shown after the greeting, e.g. "Good Afternoon, Chief"
var GREETING_NAME = "Chief";

/* ------------------------------------------------------------------ */
/* You shouldn't need to change anything below this line.              */
/* ------------------------------------------------------------------ */

// Remote / keyboard key codes (LG webOS remotes send the same codes as arrow keys)
var KEY = { LEFT: 37, UP: 38, RIGHT: 39, DOWN: 40, ENTER: 13 };

var items = [];        // every selectable element, in order
var itemData = [];     // the data object for each element
var selectedIndex = 0;

function makeNewsCard(item) {
  var card = document.createElement("div");
  card.className = "news-card";
  if (item.thumbnail) {
    card.style.backgroundImage = "url('" + encodeURI(item.thumbnail) + "')";
  }

  var info = document.createElement("div");
  info.className = "info";

  var title = document.createElement("div");
  title.className = "title";
  title.textContent = item.title;
  info.appendChild(title);

  var channel = document.createElement("div");
  channel.className = "channel";
  channel.textContent = item.channel;
  info.appendChild(channel);

  card.appendChild(info);
  return card;
}

function makeMovieRow(item, index) {
  var li = document.createElement("li");
  li.className = "movie";

  var num = document.createElement("span");
  num.className = "num";
  num.textContent = (index + 1) + ".";
  li.appendChild(num);

  var name = document.createElement("span");
  name.className = "name";
  name.textContent = item.title;
  li.appendChild(name);

  return li;
}

function build() {
  for (var r = 0; r < DASHBOARD_ROWS.length; r++) {
    var section = DASHBOARD_ROWS[r];
    var isNews = section.type === "news";
    document.getElementById(isNews ? "news-title" : "movies-title").textContent = section.title;
    var list = document.getElementById(isNews ? "news-list" : "movies-list");

    for (var i = 0; i < section.items.length; i++) {
      var el = isNews ? makeNewsCard(section.items[i]) : makeMovieRow(section.items[i], i);
      list.appendChild(el);
      addClick(el, items.length);
      items.push(el);
      itemData.push(section.items[i]);
    }
  }
}

// Mouse click (or LG Magic Remote pointer): highlight the item and open it
function addClick(el, index) {
  el.addEventListener("click", function () {
    select(index);
    openSelected();
  });
}

function select(index) {
  if (!items[index]) return;
  items[selectedIndex].classList.remove("selected");
  selectedIndex = index;
  items[index].classList.add("selected");
}

function centre(el) {
  var r = el.getBoundingClientRect();
  return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
}

/*
 * Move to the nearest item in the pressed direction, based on where things
 * are on screen. This means the layout can change in style.css and the
 * arrow keys still go where you'd expect.
 */
function move(dx, dy) {
  var from = centre(items[selectedIndex]);
  var best = -1;
  var bestScore = Infinity;
  for (var i = 0; i < items.length; i++) {
    if (i === selectedIndex) continue;
    var to = centre(items[i]);
    var along = (to.x - from.x) * dx + (to.y - from.y) * dy;   // distance in the pressed direction
    if (along <= 1) continue;                                   // not in that direction
    var across = Math.abs((to.x - from.x) * dy + (to.y - from.y) * dx); // sideways drift
    if (across > along * 2) continue;                         // too far off to the side
    var score = along + across * 2;
    if (score < bestScore) {
      bestScore = score;
      best = i;
    }
  }
  if (best !== -1) select(best);
}

function openSelected() {
  var item = itemData[selectedIndex];
  if (item && item.url) {
    window.location.href = item.url;
  }
}

function onKeyDown(e) {
  var code = e.keyCode;
  if (code === KEY.LEFT) move(-1, 0);
  else if (code === KEY.RIGHT) move(1, 0);
  else if (code === KEY.UP) move(0, -1);
  else if (code === KEY.DOWN) move(0, 1);
  else if (code === KEY.ENTER) openSelected();
  else return; // let other keys behave normally
  e.preventDefault();
}

function updateGreeting() {
  var h = new Date().getHours();
  var part = h < 12 ? "Good Morning" : h < 18 ? "Good Afternoon" : "Good Evening";
  document.getElementById("greeting").textContent = part + ", " + GREETING_NAME;
}

// Shrink or grow the 1920x1080 dashboard so it fills the screen without scrolling
function fitToScreen() {
  var stage = document.getElementById("stage");
  var w = window.innerWidth;
  var h = window.innerHeight;
  var scale = Math.min(w / 1920, h / 1080);
  var left = (w - 1920 * scale) / 2;
  var top = (h - 1080 * scale) / 2;
  var t = "translate(" + left + "px, " + top + "px) scale(" + scale + ")";
  stage.style.webkitTransform = t;
  stage.style.transform = t;
}

fitToScreen();
window.addEventListener("resize", fitToScreen);
build();
select(0);
updateGreeting();
setInterval(updateGreeting, 60000);
document.addEventListener("keydown", onKeyDown);
