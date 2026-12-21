document.documentElement.classList.add('js');
var hdr=document.getElementById('hdr');
function onScroll(){ if(!hdr) return; if(window.scrollY>60){hdr.classList.add('is-solid')}else{hdr.classList.remove('is-solid')} }
onScroll(); window.addEventListener('scroll',onScroll,{passive:true});

var rv=document.querySelectorAll('.rv');
if('IntersectionObserver' in window){
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -6% 0px',threshold:.08});
  rv.forEach(function(n){io.observe(n)});
}else{rv.forEach(function(n){n.classList.add('in')})}

var WA='https://wa.me/201222225923';
var sel=['req-type','req-area','req-budget'];
function waLink(){
  var t=[];
  var m={ 'req-type':'نوع الوحدة','req-area':'المنطقة','req-budget':'الميزانية' };
  sel.forEach(function(id){var el=document.getElementById(id); if(el&&el.value){t.push(m[id]+': '+el.value)}});
  var msg='مساء الخير، أنا مهتم بوحدة.'+(t.length?'\n'+t.join('\n'):'');
  return WA+'?text='+encodeURIComponent(msg);
}
var reqBtn=document.getElementById('req-go');
if(reqBtn){ sel.forEach(function(id){var el=document.getElementById(id); if(el) el.addEventListener('change',function(){reqBtn.href=waLink()})}); reqBtn.href=waLink(); }

var form=document.getElementById('cf');
if(form){
  var send=document.getElementById('cf-send');
  function upd(){
    var n=(document.getElementById('cf-name')||{}).value||'';
    var p=(document.getElementById('cf-phone')||{}).value||'';
    var m=(document.getElementById('cf-msg')||{}).value||'';
    var t='مساء الخير، أنا '+(n.trim()||'...')+'.\nرقمي: '+(p.trim()||'...')+'\n'+(m.trim()||'محتاج أستفسر عن وحدة.');
    send.href=WA+'?text='+encodeURIComponent(t);
  }
  ['cf-name','cf-phone','cf-msg'].forEach(function(id){var el=document.getElementById(id); if(el) el.addEventListener('input',upd)});
  upd();
}
