// Gaming Sanctuary. (c) 2026 Hamza Agung Sedayu. Hak cipta dilindungi.
// memilih data terbaru: bawaan APK atau hasil "Perbarui data"
(function(){
var K=['s','p','v','k','g','w'];
window.checkDB=function(o){
  if(!o||o.fmt!=='dbgame1'||!(o.ver>0)||!(o.n>0)||!Array.isArray(o.cons)||!o.cons.length)return false;
  var str=function(a){return Array.isArray(a)&&a.every(function(x){return typeof x==='string'})};
  var idx=function(a,m){return Array.isArray(a)&&a.length===o.n&&a.every(function(x){return Number.isInteger(x)&&x>=0&&x<m})};
  if(!str(o.cons)||!str(o.t)||o.t.length!==o.n||!str(o.d)||o.d.length!==o.n||!idx(o.con,o.cons.length))return false;
  if(!o.d.every(function(x){return /^(\d{4}(-\d\d(-\d\d)?)?)?$/.test(x)}))return false;
  return K.every(function(k){return str(o[k+'L'])&&idx(o[k],o[k+'L'].length)})};
window.RK=function(o){window.RK0=o};
window.BX=function(o){window.BX0=o};
window.DB0=window.DB;window.DBnew=false;
if(window.Native)try{var s=Native.saved();if(s){var o=JSON.parse(s);if(checkDB(o)&&o.ver>DB.ver){DB=o;DBnew=true}}}catch(e){}
})();
