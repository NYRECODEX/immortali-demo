(function(){
"use strict";
var $=function(s){return document.querySelector(s)},$$=function(s){return [].slice.call(document.querySelectorAll(s))};
document.documentElement.classList.add("js");
/* Menu */
var M=$("#menu");$(".abre").onclick=function(){M.showModal()};$(".fecha").onclick=function(){M.close()};
M.addEventListener("click",function(e){if(e.target.closest("a"))M.close()});
/* Dúvidas */
$$(".q button").forEach(function(b){b.onclick=function(){var a=b.getAttribute("aria-expanded")==="true";$$(".q button").forEach(function(o){o.setAttribute("aria-expanded","false")});b.setAttribute("aria-expanded",String(!a))}});
/* Abas de procedimentos */
var T=$$("[role=tab]");
function aba(i,f){T.forEach(function(t,k){var s=k===i;t.setAttribute("aria-selected",String(s));t.tabIndex=s?0:-1;$("#"+t.getAttribute("aria-controls")).hidden=!s});if(f)T[i].focus()}
T.forEach(function(t,i){t.onclick=function(){aba(i)};t.onkeydown=function(e){var d={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();aba((i+d+T.length)%T.length,1)}}});
if(T.length)aba(0);
/* Ficha do Google: hoje ou cuidada */
$$(".alt button").forEach(function(b){b.onclick=function(){$$(".alt button").forEach(function(o){o.setAttribute("aria-pressed",String(o===b))});$$(".g-alt .fi").forEach(function(f){f.classList.toggle("on",f.id===b.getAttribute("data-f"))})}});
/* Botão flutuante: some quando já há um botão igual na tela */
var fl=$("#flu"),al=$$("[data-cta]"),v=[];
if("IntersectionObserver" in window){var o=new IntersectionObserver(function(x){x.forEach(function(e){v[al.indexOf(e.target)]=e.isIntersecting});fl.classList.toggle("on",!v.some(Boolean))});al.forEach(function(a){o.observe(a)})}else fl.classList.add("on");
/* Atalho para as aberturas: troca o texto de uma mensagem do WhatsApp */
var I=$$(".sv").map(function(e){return{k:e.dataset.k,n:e.dataset.n,m:+e.dataset.m,p:+e.dataset.p}});
window.NC={itens:I,real:function(v){return "R$ "+v.toLocaleString("pt-BR",{minimumFractionDigits:v%1?2:0})},tempo:function(m){return m<60?m+" min":Math.floor(m/60)+"h"+(m%60?String(m%60).padStart(2,"0"):"")},lista:function(a){return a.length<2?a.join(""):a.slice(0,-1).join(", ")+" e "+a[a.length-1]},$:$,$$:$$,calmo:matchMedia("(prefers-reduced-motion: reduce)").matches,zap:function(a,t){a.href=a.href.split("?")[0]+"?text="+encodeURIComponent(t)}};
})();

/* Abertura desta barbearia */
(function(){var $=NC.$,B=$("#cartas"),on={},mexeu=false;
NC.itens.forEach(function(s,i){var b=document.createElement("button");b.type="button";b.className="ct";b.style.setProperty("--g",(i-2)*4+"deg");b.style.setProperty("--y",Math.pow(i-2,2)*7+"px");b.setAttribute("aria-pressed","false");b.setAttribute("aria-label","Carta "+(i+1)+", virada para baixo");
b.innerHTML='<span aria-hidden="true"><i><svg><use href="#cv"/></svg></i><em><svg><use href="#n'+i+'"/></svg><strong></strong><small></small></em></span>';b.querySelector("i svg").setAttribute("viewBox","0 0 200 220");b.querySelector("strong").textContent=s.n;b.querySelector("small").textContent=NC.tempo(s.m)+", "+NC.real(s.p);
b.onclick=function(){mexeu=true;vira(b,s,i)};B.appendChild(b)});
function vira(b,s,i){on[s.k]=!on[s.k];b.setAttribute("aria-pressed",String(on[s.k]));b.setAttribute("aria-label",on[s.k]?s.n+", "+NC.tempo(s.m)+", "+NC.real(s.p)+", na sua mão":"Carta "+(i+1)+", virada para baixo");v()}
function v(){var e=NC.itens.filter(function(s){return on[s.k]}),m=0,p=0;e.forEach(function(s){m+=s.m;p+=s.p});$("#t").textContent=e.length?NC.tempo(m):"Mão vazia";$("#v").textContent=e.length?NC.real(p)+", "+e.length+(e.length>1?" cartas":" carta"):"Vire uma carta";NC.zap($("#ir"),e.length?"Olá! Vim pelo site e a minha mão é: "+NC.lista(e.map(function(s){return s.n.toLowerCase()}))+". Quais horários vocês têm?":"Olá! Vim pelo site e quero agendar um horário. Quais vocês têm?")}
setTimeout(function(){if(!mexeu)vira(B.children[2],NC.itens[2],2)},NC.calmo?0:900)})();