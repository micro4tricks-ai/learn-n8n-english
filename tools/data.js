// The page data files (assets/js/n8n-data.js, english-data.js) keep their texts as {ar, en}. The build tools make ids,
// links and word lookups from the Arabic text, and take the English from the pairs:
//   arabic(data, dict) → a copy of the data with every pair replaced by its Arabic text; dict[arabic] = english
const isBi = o => o && typeof o === 'object' && !Array.isArray(o) && Object.keys(o).length === 2 && typeof o.ar === 'string' && typeof o.en === 'string';
module.exports = function arabic(o, dict){
  if(isBi(o)){ dict[o.ar.trim()] = o.en.trim(); return o.ar; }
  if(Array.isArray(o)) return Array.from(o, x => arabic(x, dict));
  if(o && typeof o === 'object') return Object.fromEntries(Object.entries(o).map(([k, v]) => [k, arabic(v, dict)]));
  return o;
};
