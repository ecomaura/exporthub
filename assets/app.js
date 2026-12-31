const $=s=>document.querySelector(s),$$=s=>document.querySelectorAll(s),q=new URLSearchParams(location.search);
const nav=$('nav'),m=$('.menu');
m.onclick=()=>m.setAttribute('aria-expanded',nav.classList.toggle('open'));
addEventListener('keydown',e=>{if(e.key==='Escape'){nav.classList.remove('open');m.setAttribute('aria-expanded',false)}});
addEventListener('scroll',()=>$('header').classList.toggle('up',scrollY>8),{passive:true});
if('IntersectionObserver'in window){document.documentElement.classList.add('js');
const o=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');o.unobserve(e.target)}}));
$$('.reveal').forEach(e=>o.observe(e));}
$$('.save').forEach(b=>b.onclick=()=>b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true'));
const f=$('.filter');
if(f){const run=()=>{let n=0;$$('.item').forEach(i=>{i.hidden=!i.dataset.t.toLowerCase().includes(f.value.trim().toLowerCase());n+=!i.hidden});$('.empty').hidden=n>0};f.oninput=run;f.value=q.get('q')||'';run();}
const y=$('#yr');
if(y)y.onchange=()=>$$('.price').forEach(p=>{p.textContent='₹'+(p.dataset.m*(y.checked?10:1)).toLocaleString('en-IN');p.nextElementSibling.textContent=y.checked?'per year':'per month'});
['p','plan'].forEach(k=>{const e=$(`[name=${k}]`);if(e&&q.get(k))e.value=q.get(k)});
$$('form[data-msg]').forEach(x=>x.onsubmit=e=>{e.preventDefault();x.querySelector('output').textContent=x.dataset.msg});
