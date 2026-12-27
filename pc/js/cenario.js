/* Cenário de Velho Oeste desenhado em código: pôr do sol no deserto e placa de madeira. */
(function (r) {
function url(s) { return 'url("data:image/svg+xml,' + encodeURIComponent(s) + '")'; }
function cacto(x, y, s, c) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')" fill="none" stroke="' + c + '" stroke-linecap="round" stroke-linejoin="round"><path stroke-width="34" d="M0 0V-190"/><path stroke-width="24" d="M0-70H-52V-128M0-96H50V-160"/></g>'; }
var sol = '', i;
for (i = 0; i < 4; i++) sol += '<circle cx="800" cy="560" r="' + (430 - i * 85) + '" fill="' + ['#e8632b', '#f0832f', '#f8a83a', '#ffd257'][i] + '"/>';
var ceu = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice"><rect width="1600" height="900" fill="#d2442a"/><path fill="#8e2a3a" d="M0 0H1600V210Q1200 260 800 214T0 236Z"/><path fill="#4a1f45" d="M0 0H1600V96Q1180 142 760 100T0 120Z"/>' + sol
 + '<path fill="#7a2435" d="M0 620V430H70L92 398H210L232 430H300L340 520H420V620ZM1180 620V500H1240L1262 372H1290L1300 350H1420L1432 372H1470L1490 470H1600V620Z"/>'
 + '<path fill="#54192c" d="M0 660V560H120L150 500H330L372 590H640L700 640H980L1040 580H1120L1150 540H1330L1366 600H1600V900H0Z"/>'
 + '<path fill="#2c0f1e" d="M0 900V726Q240 676 520 716T1060 706T1600 736V900Z"/>' + cacto(150, 760, 1.25, '#2c0f1e') + cacto(1478, 772, 1.5, '#2c0f1e') + cacto(1290, 742, .6, '#2c0f1e') + cacto(330, 730, .55, '#2c0f1e') + '</svg>';
function tabuas(n, alt) {
  var o = '', c = ['#7d4a26', '#734221', '#83502a', '#6d3e20'];
  for (var k = 0; k < n; k++) {
    var y = k * alt; o += '<rect y="' + y + '" width="800" height="' + alt + '" fill="' + c[k % 4] + '"/><path stroke="#3a1d0f" stroke-width="3" d="M0 ' + y + 'H800"/>'
     + '<path stroke="#54301a" stroke-width="2" fill="none" d="M0 ' + (y + alt * .32) + 'Q200 ' + (y + alt * .18) + ' 410 ' + (y + alt * .34) + 'T800 ' + (y + alt * .32) + 'M0 ' + (y + alt * .7) + 'Q240 ' + (y + alt * .84) + ' 470 ' + (y + alt * .66) + 'T800 ' + (y + alt * .7) + '"/>'
     + '<ellipse cx="' + (170 + k * 213 % 520) + '" cy="' + (y + alt * .5) + '" rx="15" ry="6" fill="#54301a"/>';
  }
  return '<svg xmlns="http://www.w3.org/2000/svg" width="800" height="' + n * alt + '" viewBox="0 0 800 ' + n * alt + '">' + o + '</svg>';
}
var st = document.documentElement.style;
st.setProperty('--ceu', url(ceu)); st.setProperty('--tabua', url(tabuas(4, 60)));
r.ESTRELA = '<svg viewBox="-50 -50 100 100"><path fill="#f2b632" stroke="#3a1d0f" stroke-width="4" stroke-linejoin="round" d="M0-44L12-15L42-14L18 5L27 36L0 18L-27 36L-18 5L-42-14L-12-15Z"/><circle r="10" fill="none" stroke="#3a1d0f" stroke-width="3"/></svg>';
})(window);
