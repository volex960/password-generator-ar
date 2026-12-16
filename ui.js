(function(){
  var $=function(i){return document.getElementById(i)};
  function opts(){
    return {length:+$('len').value, lower:$('lower').checked, upper:$('upper').checked,
            digits:$('digits').checked, symbols:$('symbols').checked, noLookalike:$('noLookalike').checked};
  }
  function paint(){
    var o=opts();
    $('lenv').textContent=o.length;
    if(!buildCharset(o)){ $('out').textContent='اختار نوع واحد على الأقل'; $('bits').textContent='—'; $('lbl').textContent='—'; $('bar').style.width='0'; return; }
    var pw=generate(o);
    $('out').textContent=pw;
    var b=entropy(o), s=strength(b);
    $('bits').textContent=b+' bit تقريبًا';
    $('lbl').textContent=s.label;
    $('bar').className='';
    $('bar').style.width=Math.min(100,Math.round(b/128*100))+'%';
    $('bar').style.background={weak:'#d64545',ok:'#d8a13a',good:'#4f9d69',strong:'#0f7b6c'}[s.key];
    $('list').hidden=true; $('list').innerHTML='';
  }
  $('gen').onclick=paint;
  ['len','lower','upper','digits','symbols','noLookalike'].forEach(function(id){
    $(id).addEventListener('input',paint); $(id).addEventListener('change',paint);
  });
  $('copy').onclick=function(){
    var t=$('out').textContent;
    if(!t||t==='—') return;
    (navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(function(){ $('copy').textContent='اتنسخت ✓'; setTimeout(function(){$('copy').textContent='نسخ'},1500); })
    .catch(function(){ $('copy').textContent='حددها وانسخها'; });
  };
  $('bulk').onclick=function(){
    var o=opts(), ul=$('list'); ul.innerHTML='';
    if(!buildCharset(o)){ ul.hidden=true; return; }
    for(var i=0;i<5;i++){ var li=document.createElement('li'); li.textContent=generate(o); ul.appendChild(li); }
    ul.hidden=false;
  };
  paint();
})();
