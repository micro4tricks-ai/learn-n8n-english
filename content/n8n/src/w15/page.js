// The practice pages of n8n week 15: small HTML snippets the css drills search (DOMParser in the page, jsdom in the
// tests) and the n8n drills send to a real HTML node. SHOP is the shape of a simple product list.
const SHOP = [
  '<h1 id="title">Our products</h1>',
  '<ul class="list">',
  '  <li class="product"><a href="/p/pen" title="Blue pen, pack of 10">Pen</a> <span class="price">20.00 SAR</span></li>',
  '  <li class="product out"><a href="/p/pad" title="Note pad A5">Pad</a> <span class="price">7.50 SAR</span></li>',
  '  <li class="product"><a href="/p/bag" title="Laptop bag 15 inch">Bag</a> <span class="price">240 SAR</span> <span class="old">300 SAR</span></li>',
  '</ul>',
  '<p class="note">Free delivery over 200</p>',
  '<a href="/about">About us</a>'
].join('\n');
// a table of orders, for the selectors that go by position and by attribute
const TABLE = [
  '<table id="orders">',
  '  <tr><th>Order</th><th>Customer</th><th>Total</th></tr>',
  '  <tr data-status="paid"><td>101</td><td>Sara Ali</td><td class="num">300</td></tr>',
  '  <tr data-status="pending"><td>102</td><td>Omar Nabil</td><td class="num">90</td></tr>',
  '  <tr data-status="paid"><td>103</td><td>Lina Adel</td><td class="num">1500</td></tr>',
  '</table>',
  '<a href="https://example.com/help">Help</a> <a href="/orders/export.csv">Export</a> <a href="/orders/page/2" rel="next">Next</a>'
].join('\n');
module.exports = { SHOP, TABLE };
