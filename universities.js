(function(){
'use strict';
var RM=matchMedia('(prefers-reduced-motion: reduce)').matches,FINE=matchMedia('(pointer: fine)').matches;
function $(s,r){return (r||document).querySelector(s);}
function $$(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s));}
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
var hasIO='IntersectionObserver' in window;
function tIn(tz,d){try{return new Intl.DateTimeFormat('en-AU',{timeZone:tz,hour:'numeric',minute:'2-digit',hour12:true}).format(d);}catch(e){return '';}}
var CITIES=[{k:'sydney',n:'Sydney',tz:'Australia/Sydney'},{k:'melbourne',n:'Melbourne',tz:'Australia/Melbourne'},{k:'brisbane',n:'Brisbane',tz:'Australia/Brisbane'},{k:'perth',n:'Perth',tz:'Australia/Perth'},{k:'adelaide',n:'Adelaide',tz:'Australia/Adelaide'},{k:'canberra',n:'Canberra',tz:'Australia/Sydney'},{k:'hobart',n:'Hobart',tz:'Australia/Hobart'},{k:'darwin',n:'Darwin',tz:'Australia/Darwin'}],CN2={};CITIES.forEach(function(c){CN2[c.k]=c.n;});
/* ---------- redirect with a little flight ---------- */
function goTo(url,title,sub){if(RM){location.href=url;return;}var o=document.createElement('div');o.className='go-ov';o.setAttribute('role','status');o.innerHTML='<div class="in"><div class="sky2"><svg class="path" viewBox="0 0 300 90" aria-hidden="true"><path d="M10 70 C 90 0, 210 0, 290 70" fill="none" stroke="rgba(243,235,221,.3)" stroke-width="1.5" stroke-dasharray="3 6"/><circle cx="10" cy="70" r="4" fill="#7FB2FF"/><circle cx="290" cy="70" r="4" fill="#F2A93B"/></svg><svg class="pl" width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21 12.5l-8-4.2V4.5a1.5 1.5 0 0 0-3 0v3.8L2 12.5v2l8-2.2v4l-2.2 1.6V19.5L11.5 18.5 15.2 19.5V17.9L13 16.3v-4l8 2.2z" transform="rotate(90 12 12)"/></svg></div><small>Redirecting</small><h3>'+title+'</h3><p>'+sub+'</p><div class="bar"><b></b></div></div>';document.body.appendChild(o);setTimeout(function(){location.href=url;},1150);}

try{if('scrollRestoration' in history)history.scrollRestoration='manual';}catch(_){}scrollTo(0,0);addEventListener('load',function(){scrollTo(0,0);});
var nav=$('#nav');addEventListener('scroll',function(){nav.classList.toggle('solid',scrollY>30);},{passive:true});
var FRAMED=true;try{FRAMED=window.top!==window.self;}catch(_){FRAMED=true;}var MAIN_URL='https://claude.ai/artifact/W1dJ7tCFyGcYncexrBrpvC';
var POP=!!window.__TUTEE_POPUP;
/* the home page has two addresses, /in and /uae (31 Dec 2026): links back go to the version this visit is on */
function tcHome(u){try{if(!/^https?:$/.test(location.protocol)||!/^\.\//.test(u))return u;var r='';try{r=sessionStorage.getItem('tc-region-q')||''}catch(_){}if(r!=='ae'&&r!=='in'){var m=/(?:^|;\s*)tc_(india|uae)=1/.exec(document.cookie||'');r=m?(m[1]==='uae'?'ae':'in'):'';}if(r!=='ae'&&r!=='in'){try{r=Intl.DateTimeFormat().resolvedOptions().timeZone==='Asia/Dubai'?'ae':'in'}catch(_){r='in'}}return (r==='ae'?'/uae':'/in')+u.slice(2)}catch(_){return u}}
function goMain(url,title,sub){if(POP){var o=null;try{o=window.opener;}catch(_){}if(o&&!o.closed){try{o.postMessage({tuteeNav:url},'*');}catch(_){}}try{window.close();}catch(_){}return;}if(FRAMED){(function(){var w=window.open(MAIN_URL,'_blank');try{if(w)w.opener=null;}catch(_){}})();return;}goTo(tcHome(url),title,sub);}
document.addEventListener('click',function(e){var a=e.target.closest('[data-back]');if(a){e.preventDefault();goMain(a.getAttribute('href'),'Back to Study Down Under','Returning to the main site…');return;}var b=e.target.closest('[data-bookn]');if(b){e.preventDefault();goMain(b.getAttribute('href'),'Free consultation','Taking you to the booking form…');}});
/* ---------- universities: explorer, details, compare ---------- */
var UD=[{"s":"UNSW Sydney","f":"The University of New South Wales","k":"sydney","c":"Sydney","st":"NSW","g8":1,"est":1949,"w":"19","o":89.8,"v":[96.5,94.4,24.8,94.3,97.4,100,96.9,100,98]},{"s":"University of Melbourne","f":"The University of Melbourne","k":"melbourne","c":"Melbourne","st":"VIC","g8":1,"est":1853,"w":"=22","o":89.6,"v":[99.7,89.9,17.9,98.3,96.4,100,97.4,97.4,97.7]},{"s":"University of Sydney","f":"The University of Sydney","k":"sydney","c":"Sydney","st":"NSW","g8":1,"est":1850,"w":"28","o":88.4,"v":[99,90.3,14.3,95.5,91.9,100,95.2,99.9,97]},{"s":"ANU","f":"Australian National University","k":"canberra","c":"Canberra","st":"ACT","g8":1,"est":1946,"w":"29","o":87.6,"v":[97.9,89.1,41.3,84.9,68,99.3,93.2,100,96.9]},{"s":"Monash University","f":"Monash University","k":"melbourne","c":"Melbourne","st":"VIC","g8":1,"est":1958,"w":"31","o":87.0,"v":[96.2,97.5,8.3,91.5,80,100,94.7,100,94]},{"s":"University of Queensland","f":"The University of Queensland","k":"brisbane","c":"Brisbane","st":"QLD","g8":1,"est":1909,"w":"=40","o":84.6,"v":[94.7,92.2,22.4,83.2,59.3,100,96.8,100,92.6]},{"s":"University of Western Australia","f":"The University of Western Australia","k":"perth","c":"Perth","st":"WA","g8":1,"est":1911,"w":"=77","o":73.7,"v":[69.9,98.8,11.7,55.6,81.9,100,93.4,100,88.3]},{"s":"Adelaide University","f":"Adelaide University","k":"adelaide","c":"Adelaide","st":"SA","g8":1,"est":0,"w":"79","o":73.6,"v":[78.6,75.1,24.1,66,64.1,98.4,97,100,89.8]},{"s":"UTS","f":"University of Technology Sydney","k":"sydney","c":"Sydney","st":"NSW","g8":0,"est":1988,"w":"=87","o":70.5,"v":[60.9,98.9,9.3,69.2,48,91.5,91.5,97.6,91.6]},{"s":"RMIT University","f":"RMIT University","k":"melbourne","c":"Melbourne","st":"VIC","g8":0,"est":1887,"w":"=119","o":65.6,"v":[57.5,91.9,6,58.4,46.2,95.5,81.6,100,89.2]},{"s":"Macquarie University","f":"Macquarie University","k":"sydney","c":"Sydney","st":"NSW","g8":0,"est":1964,"w":"=126","o":65.0,"v":[51.1,87.7,10.3,62.3,58.9,98.4,90.8,100,88.8]},{"s":"Curtin University","f":"Curtin University","k":"perth","c":"Perth","st":"WA","g8":0,"est":0,"w":"189","o":56.9,"v":[47.5,84.8,13.6,37.6,35.1,68.2,95,100,82.2]},{"s":"University of Wollongong","f":"University of Wollongong","k":"regional","c":"Wollongong","st":"NSW","g8":0,"est":1975,"w":"195","o":56.6,"v":[41,95.2,16.6,31.2,25,88.2,88.3,96.7,86]},{"s":"Deakin University","f":"Deakin University","k":"melbourne","c":"Melbourne","st":"VIC","g8":0,"est":1974,"w":"227","o":53.2,"v":[43.1,77.8,5.8,33.3,36.6,84.6,86,95.2,87.8]},{"s":"Griffith University","f":"Griffith University","k":"brisbane","c":"Brisbane","st":"QLD","g8":0,"est":1971,"w":"=230","o":53.0,"v":[40.4,84.2,10,23.5,23.6,90.1,94.6,100,91.2]},{"s":"QUT","f":"Queensland University of Technology","k":"brisbane","c":"Brisbane","st":"QLD","g8":0,"est":1989,"w":"240","o":52.3,"v":[50.7,70,9.2,38.9,24.4,49,80.2,94.8,87.1]},{"s":"La Trobe University","f":"La Trobe University","k":"melbourne","c":"Melbourne","st":"VIC","g8":0,"est":1964,"w":"=241","o":52.2,"v":[33,83.7,13.7,33.7,28.5,97.7,86.6,95.8,82.2]},{"s":"University of Newcastle","f":"The University of Newcastle","k":"regional","c":"Newcastle","st":"NSW","g8":0,"est":1965,"w":"244","o":51.9,"v":[34.9,91.2,23.2,32.1,21.1,45.7,78.1,100,86.3]},{"s":"Swinburne University","f":"Swinburne University of Technology","k":"melbourne","c":"Melbourne","st":"VIC","g8":0,"est":0,"w":"291","o":46.7,"v":[20.1,98.4,11.1,17.8,25.2,98.1,72.1,86.5,75.5]},{"s":"University of Tasmania","f":"University of Tasmania","k":"hobart","c":"Hobart","st":"TAS","g8":0,"est":1890,"w":"311","o":44.5,"v":[23.3,67.7,38.6,12.8,31.4,90.3,83.8,86.1,85.6]},{"s":"Western Sydney University","f":"Western Sydney University","k":"sydney","c":"Sydney","st":"NSW","g8":0,"est":1989,"w":"=370","o":40.3,"v":[28.5,56.1,5.4,22.3,10.8,65.8,89.7,100,83.2]},{"s":"Flinders University","f":"Flinders University","k":"adelaide","c":"Adelaide","st":"SA","g8":0,"est":1966,"w":"=374","o":40.2,"v":[22.2,63,10.7,13.3,16.8,98.8,79.6,98.4,81.2]},{"s":"UniSQ","f":"University of Southern Queensland","k":"regional","c":"Toowoomba","st":"QLD","g8":0,"est":0,"w":"=411","o":37.1,"v":[10.5,93.9,7.8,7.3,15.3,51.4,81.8,69.1,66.8]},{"s":"Murdoch University","f":"Murdoch University","k":"perth","c":"Perth","st":"WA","g8":0,"est":1973,"w":"422","o":36.4,"v":[11.5,77.1,6.4,8.6,29.4,81.5,74.1,88.8,56.4]},{"s":"CQUniversity","f":"Central Queensland University","k":"regional","c":"Rockhampton","st":"QLD","g8":0,"est":0,"w":"=436","o":35.3,"v":[15.2,47.2,45.7,10.5,9.4,100,49,93.9,70.8]},{"s":"James Cook University","f":"James Cook University","k":"regional","c":"Townsville","st":"QLD","g8":0,"est":1970,"w":"=438","o":35.2,"v":[20.6,56.4,29.5,13.1,13.8,46.3,86.8,46,82.9]},{"s":"University of Canberra","f":"University of Canberra","k":"canberra","c":"Canberra","st":"ACT","g8":0,"est":0,"w":"=477","o":33.4,"v":[16.9,51.6,2.8,12.2,14.6,83.1,69.9,96.8,74.5]},{"s":"Bond University","f":"Bond University","k":"regional","c":"Gold Coast","st":"QLD","g8":0,"est":1987,"w":"=518","o":31.5,"v":[5.5,66,54.5,9.5,22.8,89.9,24.5,49.9,31.3]},{"s":"Edith Cowan University","f":"Edith Cowan University","k":"perth","c":"Perth","st":"WA","g8":0,"est":0,"w":"545","o":30.3,"v":[12.8,50.1,5.9,11.7,8.6,75.6,68.2,99.1,52.7]},{"s":"Charles Darwin University","f":"Charles Darwin University","k":"darwin","c":"Darwin","st":"NT","g8":0,"est":2003,"w":"=551","o":29.8,"v":[8.5,62,5.8,9.5,6.7,96.7,50.8,53.6,72.3]}];
var IL=['Academic reputation','Citations per faculty','Faculty/student ratio','Employer reputation','Employment outcomes','International students','International research network','International faculty','Sustainability'],
IS=['Academic rep.','Citations','Faculty/student','Employer rep.','Employment','Int’l students','Int’l research','Int’l faculty','Sustainability'],
LENS=[['Research & discovery',[0,1]],['Learning experience',[2]],['Employability',[3,4]],['Global engagement',[5,6,7]],['Sustainability',[8]]],
SORTS=[['rank','QS world rank',-1],['er','Employer reputation',3],['eo','Employment outcomes',4],['ar','Academic reputation',0],['is','International students',5],['fs','Faculty/student ratio',2],['su','Sustainability',8]],
UXC=[['all','All'],['sydney','Sydney'],['melbourne','Melbourne'],['brisbane','Brisbane'],['perth','Perth'],['adelaide','Adelaide'],['canberra','Canberra'],['hobart','Hobart'],['darwin','Darwin'],['regional','Regional']],
UCG={sydney:'#7FB2FF,#7A2E14',melbourne:'#5B6FA8,#262E58',brisbane:'#6E9C80,#264535',perth:'#D9A75A,#6E4A17',adelaide:'#E8735A,#561A10',canberra:'#9A6A8E,#3F2540',hobart:'#6E8FA0,#253C48',darwin:'#C98A3A,#5A3510',regional:'#8B6A4E,#3A2A1C'},
SC=['#7FB2FF','#3AA88F','#8C7BEA'],uxCity='all',uxG8=false,uxSort='rank',uxSel=[],uxList=[],uxCur=-1,uxLastFocus=null;
UD.forEach(function(u,i){u.au=i+1;});
var MED=IL.map(function(_,k){var a=UD.map(function(u){return u.v[k];}).sort(function(x,y){return x-y;});return (a[14]+a[15])/2;});
function wr(u){return u.w;}
$('#uxCity').innerHTML=UXC.map(function(c){return '<button type="button" data-c="'+c[0]+'" aria-pressed="'+(c[0]==='all')+'">'+c[1]+'</button>';}).join('');
$('#uxSort').innerHTML=SORTS.map(function(s){return '<option value="'+s[0]+'">'+s[1]+'</option>';}).join('');
function selOf(i){for(var k=0;k<uxSel.length;k++)if(uxSel[k].i===i)return uxSel[k];return null;}
function freeColor(){for(var k=0;k<SC.length;k++){if(!uxSel.some(function(s){return s.c===SC[k];}))return SC[k];}return null;}
function ring(o){var c=2*Math.PI*27;return '<div class="ux-ring"><svg width="64" height="64" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="27" stroke="rgba(243,235,221,.1)"/><circle cx="32" cy="32" r="27" stroke="url(#uxg)" stroke-dasharray="'+(c*o/100).toFixed(1)+' '+c.toFixed(1)+'"/></svg><span>'+o.toFixed(1)+'</span><small>Overall</small></div>';}
function card(u,i,n){var s=selOf(i),srt=SORTS.filter(function(x){return x[0]===uxSort;})[0],ks=[3,4,0];if(srt[2]>=0&&ks.indexOf(srt[2])<0)ks=[srt[2],3,4];
  return '<article class="ux-card in'+(s?' sel':'')+(shortlist.has(u.s)?' is-on':'')+'" tabindex="0" aria-label="'+esc(u.f)+', open full breakdown" data-i="'+i+'" style="animation-delay:'+(n*25)+'ms'+(s?';--sc:'+s.c:'')+'">'+
  '<div class="ux-top"><div class="ux-rk"><b>#'+(u.au<10?'0':'')+u.au+'</b><small>in Australia<br>'+wr(u)+' world</small></div><button type="button" class="ux-add" data-add="'+i+'" aria-pressed="'+(!!s)+'"'+(!s&&uxSel.length>=3?' disabled':'')+' style="'+(s?'--sc:'+s.c:'')+'"><i aria-hidden="true">'+(s?'✓':'+')+'</i>'+(s?'Comparing':'Compare')+'</button></div>'+
  '<div class="ux-nm"><h3>'+esc(u.s)+'</h3><p>'+esc(u.c)+', '+u.st+(u.g8?' <span class="g8">Group of Eight</span>':'')+'</p></div>'+
  '<div class="ux-mid">'+ring(u.o)+'<div class="ux-bars">'+ks.map(function(k){return '<div class="'+(srt[2]===k?'hl':'')+'"><span>'+IS[k]+'</span><span class="t"><b style="--w:'+u.v[k]+'%"></b></span><em>'+u.v[k]+'</em></div>';}).join('')+'</div></div>'+
  '<div class="ux-foot"><button type="button" class="ux-more" data-open="'+i+'">Full breakdown <span aria-hidden="true">→</span></button>'+pickHtml(u.s,false,n)+'</div></article>';}
function uxRender(){var q=$('#uxQ').value.trim().toLowerCase(),srt=SORTS.filter(function(x){return x[0]===uxSort;})[0];
  uxList=UD.map(function(u,i){return i;}).filter(function(i){var u=UD[i];return (uxCity==='all'||u.k===uxCity)&&(!uxG8||u.g8)&&(!q||(u.s+' '+u.f+' '+u.c+' '+u.st).toLowerCase().indexOf(q)>-1);});
  if(srt[2]>=0)uxList.sort(function(a,b){return UD[b].v[srt[2]]-UD[a].v[srt[2]]||a-b;});
  $('#uxGrid').innerHTML=uxList.length?uxList.map(function(i,n){return card(UD[i],i,n);}).join(''):'<p class="ux-empty">No universities match. Try another city or clear the search.</p>';slWatch();
  $('#uxCount').textContent=uxList.length+' of '+UD.length+' universities'+(srt[2]>=0?' · sorted by '+srt[1].toLowerCase():'');}
function uxTray(){var t=$('#uxTray');t.classList.toggle('on',uxSel.length>0);
  var h=uxSel.map(function(s){return '<span class="ux-slot" style="--sc:'+s.c+'"><i></i><span class="nm">'+esc(UD[s.i].s)+'</span><button type="button" data-rm="'+s.i+'" aria-label="Remove '+esc(UD[s.i].s)+'">×</button></span>';}).join('');
  for(var k=uxSel.length;k<3;k++)h+='<span class="ux-slot empty">Add a university</span>';
  $('#uxSlots').innerHTML=h;var g=$('#uxGo');g.disabled=uxSel.length<2;g.textContent=uxSel.length<2?'Pick 2 or 3':'Compare '+uxSel.length;}
function toggleSel(i){var s=selOf(i);if(s)uxSel=uxSel.filter(function(x){return x.i!==i;});else if(uxSel.length<3)uxSel.push({i:i,c:freeColor()});uxRender();uxTray();if(!$('#uxModal').hidden)openCmp();if(!$('#uxDrawer').hidden&&uxCur===i)openUni(i,true);}
/* radar */
function radar(series,S){var cx=S/2,cy=S/2,R=S/2-76,n=9,out='<svg class="ux-radar" width="'+S+'" height="'+S+'" viewBox="0 0 '+S+' '+S+'" role="img" aria-label="Radar chart of nine QS indicators">';
  function P(k,v){var a=-Math.PI/2+k*2*Math.PI/n,r=R*v/100;return [cx+Math.cos(a)*r,cy+Math.sin(a)*r];}
  [25,50,75,100].forEach(function(g){out+='<polygon class="grid" points="'+IL.map(function(_,k){return P(k,g).map(function(x){return x.toFixed(1);}).join(',');}).join(' ')+'"/>';});
  IL.forEach(function(_,k){var e=P(k,100),l=P(k,118),anc=Math.abs(l[0]-cx)<8?'middle':(l[0]>cx?'start':'end');out+='<line class="ax" x1="'+cx+'" y1="'+cy+'" x2="'+e[0].toFixed(1)+'" y2="'+e[1].toFixed(1)+'"/><text class="lb" x="'+l[0].toFixed(1)+'" y="'+(l[1]+4).toFixed(1)+'" text-anchor="'+anc+'">'+IS[k]+'</text>';});
  series.forEach(function(s){out+='<polygon class="poly" points="'+s.v.map(function(v,k){return P(k,v).map(function(x){return x.toFixed(1);}).join(',');}).join(' ')+'" fill="'+s.c+'" fill-opacity="'+(series.length>1?.12:.22)+'" stroke="'+s.c+'"/>';});
  series.forEach(function(s){s.v.forEach(function(v,k){var p=P(k,v);out+='<circle class="pt" cx="'+p[0].toFixed(1)+'" cy="'+p[1].toFixed(1)+'" r="4.5" fill="'+s.c+'"/><circle class="hit" cx="'+p[0].toFixed(1)+'" cy="'+p[1].toFixed(1)+'" r="12" data-tip="'+esc(s.n)+'|'+IL[k]+'|'+v+'"/>';});});
  return out+'</svg>';}
/* drawer */
function lock(on){document.body.classList.toggle('ux-lock',on);$('#uxScrim').hidden=!on;}
function openUni(i,keep){uxCur=i;var u=UD[i],s=selOf(i),cg=(UCG[u.k]||UCG.regional).split(','),pos=uxList.indexOf(i),above=u.v.filter(function(v,k){return v>MED[k];}).length,d=$('#uxDrawer');
  if(!keep)uxLastFocus=document.activeElement;
  var city=CITIES.filter(function(c){return c.k===u.k;})[0];
  d.innerHTML='<div class="ux-dh" style="--c1:'+cg[0]+';--c2:'+cg[1]+'"><div class="nav2"><button type="button" data-step="-1" aria-label="Previous university"'+(pos<=0?' disabled':'')+'>‹</button><button type="button" data-step="1" aria-label="Next university"'+(pos<0||pos>=uxList.length-1?' disabled':'')+'>›</button></div><button type="button" class="x" data-close aria-label="Close">×</button>'+
   '<small>QS World University Rankings 2027</small><div class="big2">#'+(u.au<10?'0':'')+u.au+'</div><small style="display:block;margin-top:6px">in Australia · '+wr(u)+' in the world</small><h3 id="uxDTitle">'+esc(u.f)+'</h3><div class="chips"><span>'+esc(u.c)+', '+u.st+'</span>'+(u.g8?'<span>Group of Eight</span>':'')+(u.est?'<span>Est. '+u.est+'</span>':'')+(city?'<span>'+tIn(city.tz,new Date())+' local time</span>':'')+'</div></div>'+
   '<div class="ux-db"><div class="ux-kpis"><div class="ux-kpi"><b>'+u.o.toFixed(1)+'</b><small>Overall QS score</small></div><div class="ux-kpi"><b>'+u.v[3]+'</b><small>Employer reputation</small></div><div class="ux-kpi"><b>'+above+'/9</b><small>indicators above the Australian median</small></div></div>'+
   '<div class="ux-sec"><h4>Indicator profile</h4>'+radar([{v:u.v,c:'#7FB2FF',n:u.s}],360)+'</div>'+
   '<div class="ux-sec"><h4>Breakdown vs Australian median</h4><div class="ux-ind">'+LENS.map(function(L){return '<div class="ux-lens"><b>'+L[0]+'</b>'+L[1].map(function(k){var df=u.v[k]-MED[k];return '<div class="row"><span>'+IL[k]+'</span><span class="t"><b style="--w:'+u.v[k]+'%"></b><i style="--m:'+MED[k]+'%" title="Australian median"></i></span><em>'+u.v[k]+'</em><span class="d '+(df>=0?'up':'dn')+'">'+(df>=0?'+':'−')+Math.abs(df).toFixed(1)+'</span></div>';}).join('')+'</div>';}).join('')+'</div><p class="ux-note" style="margin-top:10px">The white tick on each bar marks the median across these 30 universities.</p></div>'+
   '<div class="ux-acts">'+pickHtml(u.s,true)+'<button type="button" class="btn btn-ghost" data-add="'+i+'"'+(!s&&uxSel.length>=3?' disabled':'')+'>'+(s?'✓ In comparison':'+ Add to compare')+'</button>'+(city?'<button type="button" class="btn btn-ghost" data-map="'+u.k+'">See '+city.n+' on the map</button>':'')+'<a class="btn btn-pri" href="./#book" data-book="'+i+'">Talk to us about '+esc(u.s)+' <span aria-hidden="true">→</span></a></div>'+
   '<p class="ux-note">Source: QS World University Rankings 2027 (published 18 June 2026). Indicator scores are out of 100. Rankings are one input; we match you on course, budget and goals.</p></div>';
  d.hidden=false;lock(true);if(!keep)d.scrollTop=0;var x=$('.x',d);if(x&&!keep)x.focus();}
function closeAll(){$('#uxDrawer').hidden=true;$('#uxModal').hidden=true;lock(false);uxCur=-1;$('#uxTip').hidden=true;if(uxLastFocus&&uxLastFocus.focus)uxLastFocus.focus();}
/* compare */
function openCmp(){if(uxSel.length<2){closeAll();return;}var m=$('#uxModal'),S=uxSel.map(function(s){return {u:UD[s.i],c:s.c,i:s.i};});
  if(m.hidden&&$('#uxDrawer').hidden)uxLastFocus=document.activeElement;$('#uxDrawer').hidden=true;
  function bests(k){var b=Math.max.apply(null,S.map(function(s){return s.u.v[k];})),w=[];S.forEach(function(s,j){if(s.u.v[k]===b)w.push(j);});return w.length===S.length?[]:w;}
  var bo=0;S.forEach(function(s,j){if(s.u.o>S[bo].u.o)bo=j;});
  var VR=[['Highest overall',null],['Employer reputation',3],['Employment outcomes',4],['International students',5],['Faculty/student ratio',2],['Sustainability',8]];
  m.innerHTML='<div class="ux-mh"><h3 id="uxMTitle">Side-by-side comparison</h3><button type="button" class="x" data-close aria-label="Close comparison">×</button></div><div class="ux-mb"><div><div class="ux-cols">'+
   S.map(function(s){return '<div class="ux-col" style="--sc:'+s.c+'"><span class="r">#'+(s.u.au<10?'0':'')+s.u.au+'</span><span><b>'+esc(s.u.s)+'</b><small>'+esc(s.u.c)+' · '+wr(s.u)+' world · '+s.u.o.toFixed(1)+' overall</small></span><button type="button" data-rm="'+s.i+'">Remove</button></div>';}).join('')+'</div>'+
   '<div style="margin-top:18px">'+radar(S.map(function(s){return {v:s.u.v,c:s.c,n:s.u.s};}),380)+'<div class="ux-legend">'+S.map(function(s){return '<span style="--sc:'+s.c+'"><i></i>'+esc(s.u.s)+'</span>';}).join('')+'</div></div>'+
   '<div class="ux-verd">'+VR.map(function(r){var w=r[1]===null?[bo]:bests(r[1]);return '<div><span>'+r[0]+'</span><b>'+(w.length?w.map(function(j){return '<i style="background:'+S[j].c+'"></i>'+esc(S[j].u.s);}).join(' &amp; '):'Tie across all')+'</b></div>';}).join('')+'</div></div>'+
   '<div style="overflow-x:auto"><table class="ux-tbl"><thead><tr><th scope="col">Indicator</th>'+S.map(function(s){return '<th scope="col" style="--sc:'+s.c+'"><i></i>'+esc(s.u.s)+'</th>';}).join('')+'</tr></thead><tbody>'+
   '<tr><th scope="row">QS world rank</th>'+S.map(function(s){return '<td><div class="ux-cell'+(s===S[bo]?' win':'')+'"><em>'+s.u.w+(s===S[bo]?' <span class="best">Best</span>':'')+'</em></div></td>';}).join('')+'</tr>'+
   '<tr><th scope="row">Overall score</th>'+S.map(function(s){return '<td><div class="ux-cell'+(s===S[bo]?' win':'')+'" style="--sc:'+s.c+'"><em>'+s.u.o.toFixed(1)+'</em><span class="t"><b style="--w:'+s.u.o+'%"></b></span></div></td>';}).join('')+'</tr>'+
   LENS.map(function(L){return '<tr class="grp"><th colspan="'+(S.length+1)+'">'+L[0]+'</th></tr>'+L[1].map(function(k){var bw=bests(k);return '<tr><th scope="row">'+IL[k]+'</th>'+S.map(function(s,j){return '<td><div class="ux-cell'+(bw.indexOf(j)>-1?' win':'')+'" style="--sc:'+s.c+'"><em>'+s.u.v[k]+(bw.indexOf(j)>-1?' <span class="best">Best</span>':'')+'</em><span class="t"><b style="--w:'+s.u.v[k]+'%"></b></span></div></td>';}).join('')+'</tr>';}).join('');}).join('')+
   '<tr><th scope="row">Location</th>'+S.map(function(s){return '<td>'+esc(s.u.c)+', '+s.u.st+'</td>';}).join('')+'</tr><tr><th scope="row">Group of Eight</th>'+S.map(function(s){return '<td>'+(s.u.g8?'Yes':'No')+'</td>';}).join('')+'</tr>'+'<tr class="sl-row"><th scope="row">Your shortlist</th>'+S.map(function(s){return '<td>'+pickHtml(s.u.s,false)+'</td>';}).join('')+'</tr>'+
   '</tbody></table><p class="ux-note" style="margin-top:12px">Source: QS World University Rankings 2027. "Best" marks the highest score in each row; no badge means a tie across all.</p><div class="ux-acts" style="margin-top:16px"><a class="btn btn-pri" href="./#book" data-bookc="1">Get advice on these options <span aria-hidden="true">→</span></a></div></div></div>';
  m.hidden=false;lock(true);$('.x',m).focus();}
/* events */
$('#uxCity').addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;uxCity=b.dataset.c;$$('#uxCity button').forEach(function(x){x.setAttribute('aria-pressed',String(x===b));});uxRender();});
$('#uxG8').addEventListener('click',function(){uxG8=!uxG8;this.setAttribute('aria-pressed',String(uxG8));uxRender();});
$('#uxSort').addEventListener('change',function(){uxSort=this.value;uxRender();});
$('#uxQ').addEventListener('input',uxRender);
$('#uxGrid').addEventListener('click',function(e){var p=e.target.closest('[data-pick]');if(p){e.stopPropagation();shortlist.toggle(p.getAttribute('data-pick'));return;}var a=e.target.closest('[data-add]');if(a){e.stopPropagation();toggleSel(+a.dataset.add);return;}var c=e.target.closest('.ux-card');if(c)openUni(+c.dataset.i);});
$('#uxGrid').addEventListener('keydown',function(e){if((e.key==='Enter'||e.key===' ')&&e.target.classList.contains('ux-card')){e.preventDefault();openUni(+e.target.dataset.i);}});
if(FINE)$('#uxGrid').addEventListener('pointermove',function(e){var c=e.target.closest('.ux-card');if(!c)return;var r=c.getBoundingClientRect();c.style.setProperty('--mx',(e.clientX-r.left)+'px');c.style.setProperty('--my',(e.clientY-r.top)+'px');});
$('#uxSlots').addEventListener('click',function(e){var b=e.target.closest('[data-rm]');if(b)toggleSel(+b.dataset.rm);});
$('#uxGo').addEventListener('click',openCmp);
function modalClick(e){var t=e.target;var pk=t.closest('[data-pick]');if(pk){shortlist.toggle(pk.getAttribute('data-pick'));return;}if(t.closest('[data-close]')){closeAll();return;}var st=t.closest('[data-step]');if(st){var p=uxList.indexOf(uxCur)+(+st.dataset.step);if(p>=0&&p<uxList.length)openUni(uxList[p],true);return;}
  var a=t.closest('[data-add]');if(a){toggleSel(+a.dataset.add);return;}var rm=t.closest('[data-rm]');if(rm){toggleSel(+rm.dataset.rm);return;}
  var mp=t.closest('[data-map]');if(mp){var k=mp.dataset.map;closeAll();goMain('./?city='+k+'#cities','Back to the map','Flying you to '+(CN2[k]||'the city')+'…');return;}
  var bk=t.closest('[data-book]');if(bk){e.preventDefault();var u=UD[+bk.dataset.book];closeAll();goMain('./?uni='+encodeURIComponent(u.f)+'&ucity='+encodeURIComponent(u.c)+'#book','Free consultation','Taking you to the booking form…');return;}
  if(t.closest('[data-bookc]')){e.preventDefault();var nm=uxSel.map(function(s){return UD[s.i].f;}).join(', ');uxSel.forEach(function(s){shortlist.add(UD[s.i].s);});closeAll();goMain('./?cmp='+encodeURIComponent(nm)+'#book','Free consultation','Taking you to the booking form…');}}
$('#uxDrawer').addEventListener('click',modalClick);$('#uxModal').addEventListener('click',modalClick);$('#uxScrim').addEventListener('click',closeAll);
addEventListener('keydown',function(e){if(e.key==='Escape'&&(!$('#uxDrawer').hidden||!$('#uxModal').hidden))closeAll();});
var tip=$('#uxTip');
document.addEventListener('pointerover',function(e){var h=e.target.closest&&e.target.closest('[data-tip]');if(!h){tip.hidden=true;return;}var p=h.getAttribute('data-tip').split('|');tip.innerHTML='<b>'+esc(p[0])+'</b>'+esc(p[1])+': '+esc(p[2]);tip.hidden=false;});
document.addEventListener('pointermove',function(e){if(tip.hidden)return;tip.style.left=Math.min(innerWidth-250,e.clientX+14)+'px';tip.style.top=(e.clientY+14)+'px';});
document.body.insertAdjacentHTML('beforeend','<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><linearGradient id="uxg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#C8B6FF"/><stop offset=".6" stop-color="#7FB2FF"/><stop offset="1" stop-color="#E8735A"/></linearGradient></defs></svg>');
/* ---- University shortlist, as on irelandtutee.netlify.app/universities: one list of names in localStorage
   (tcShortlist), shared by the explorer's cards, details, comparison and tray, and by the main page's floating
   button and booking chips. Every change goes through here so they stay in step; other tabs (the explorer opens
   in its own tab) follow through the storage event. Listeners get (list, namesJustAdded). ---- */
var shortlist=(function(){var KEY='tcShortlist',MAX=20,fns=[];
 function clean(l){return Array.isArray(l)?l.filter(function(x){return typeof x==='string'&&x&&x.length<200;}).slice(0,MAX):[];}
 function load(){try{return clean(JSON.parse(localStorage.getItem(KEY)||'[]'));}catch(e){return [];}}
 var list=load();
 function emit(before){var added=list.filter(function(n){return before.indexOf(n)<0;}),gone=before.filter(function(n){return list.indexOf(n)<0;});if(!added.length&&!gone.length)return;fns.forEach(function(fn){fn(list.slice(),added);});}
 function save(next){var before=list;list=clean(next);try{if(list.length)localStorage.setItem(KEY,JSON.stringify(list));else localStorage.removeItem(KEY);}catch(e){/* storage off: this page still works */}emit(before);}
 addEventListener('storage',function(e){if(e.key!==KEY&&e.key!==null)return;var before=list;list=load();emit(before);});
 return {all:function(){return list.slice();},has:function(n){return list.indexOf(n)>-1;},
  add:function(n){if(list.indexOf(n)<0)save(list.concat([n]));},remove:function(n){save(list.filter(function(x){return x!==n;}));},
  toggle:function(n){if(list.indexOf(n)>-1)this.remove(n);else this.add(n);},clear:function(){save([]);},onChange:function(fn){fns.push(fn);}};})();
function slShort(n){return String(n).split(/,| - /)[0];}
function slIcon(id){return '<svg aria-hidden="true"><use href="#sl-'+id+'"/></svg>';}
/* restart a notice animation (clearing an earlier one, whose rule would otherwise win) */
function slReplay(el,cls){el.classList.remove('is-enter','is-bump','is-flip','is-settle');void el.offsetWidth;el.classList.add(cls);}
/* The floating shortlist (main page) and the explorer's tray announce changes the same way: a pop, a flipping
   count and a ripple on every add, the label reading "Added: <name>" for a moment, a small settle on a removal,
   and a soft glow every ~10 s until the visitor first clicks it. Returns the function to call with (list, added). */
function slNotice(box,countEl,paintLabel,entrance){var last=-1,timer=null,seen=false;
 try{seen=sessionStorage.getItem('tc_au_sl_seen')==='1';}catch(e){}
 box.addEventListener('click',function(){seen=true;box.classList.remove('is-idle');try{sessionStorage.setItem('tc_au_sl_seen','1');}catch(e){}});
 return function(list,added){var n=list.length,name=added&&added.length?added[added.length-1]:'',appearing=n>0&&last<=0;
  countEl.textContent=n;box.classList.toggle('is-idle',n>0&&!seen&&!SLRM);clearTimeout(timer);
  paintLabel(n,name);if(name)timer=setTimeout(function(){paintLabel(n,'');},2500);
  if(!SLRM){if(appearing&&entrance)slReplay(box,'is-enter');else if(name&&last>0){slReplay(box,'is-bump');slReplay(countEl,'is-flip');}else if(n&&n<last)slReplay(countEl,'is-settle');}
  last=n;};}
var SLSPRITE='<svg width="0" height="0" style="position:absolute" aria-hidden="true"><symbol id="sl-plus" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14M5 12h14"/></symbol><symbol id="sl-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></symbol><symbol id="sl-x" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18M6 6l12 12"/></symbol><symbol id="sl-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></symbol></svg>';
var SLRM=RM;
function pickLabel(on,lg){return on?'Shortlisted':(lg?'Add to My Shortlist':'Shortlist');}
function pickHtml(name,lg,n){var on=shortlist.has(name);return '<button type="button" class="ux-pick'+(lg?' ux-pick--lg':'')+'" data-pick="'+esc(name)+'" aria-pressed="'+on+'" aria-label="Shortlist '+esc(name)+'"'+(n!=null?' style="--i:'+(n%12)+'"':'')+'><i>'+slIcon(on?'check':'plus')+'</i>'+pickLabel(on,lg)+'</button>';}
/* only buttons whose state changed are redrawn, so the others' attention cue keeps its rhythm */
function paintPick(b){var on=shortlist.has(b.getAttribute('data-pick'));if(b.getAttribute('aria-pressed')===String(on))return;b.setAttribute('aria-pressed',on);b.innerHTML='<i>'+slIcon(on?'check':'plus')+'</i>'+pickLabel(on,b.classList.contains('ux-pick--lg'));var c=b.closest('.ux-card');if(c)c.classList.toggle('is-on',on);}
document.body.insertAdjacentHTML('beforeend',SLSPRITE+'<div class="sl-tray" id="slTray" inert><span class="sl-tray__count" id="slCount">0</span><div class="sl-tray__names" id="slNames" aria-live="polite"><small>0 universities shortlisted</small></div><button type="button" class="sl-tray__clear" id="slClear" aria-label="Clear shortlist">'+slIcon('x')+'</button><button type="button" class="sl-tray__go" id="slGo">Book Free Consultation '+slIcon('arrow')+'</button></div>');
var slTray=$('#slTray'),slNames=$('#slNames');
var slCue=slNotice(slTray,$('#slCount'),function(n,added){var L=shortlist.all();slNames.innerHTML=(added?'<span class="sl-tray__added">Added: '+esc(slShort(added))+'</span>':esc(L.slice(-2).join(', '))+(n>2?' +'+(n-2)+' more':''))+'<small>'+n+(n===1?' university':' universities')+' shortlisted</small>';},false);
function slPaint(added){var n=shortlist.all().length;slTray.classList.toggle('is-on',n>0);if(n)slTray.removeAttribute('inert');else slTray.setAttribute('inert','');document.body.classList.toggle('has-sl',n>0);slCue(shortlist.all(),added||[]);}
$('#slClear').addEventListener('click',function(){shortlist.clear();});
/* the shortlist is already saved: the main page's booking section shows it */
$('#slGo').addEventListener('click',function(){goMain('./#book-call','Free consultation','Taking you to the booking form…');});
shortlist.onChange(function(list,added){$$('[data-pick]').forEach(paintPick);slPaint(added);});
/* the attention cue pauses on cards that are off screen */
var slIO='IntersectionObserver' in window?new IntersectionObserver(function(es){es.forEach(function(e){e.target.classList.toggle('is-off',!e.isIntersecting);});}):null;
function slWatch(){if(!slIO)return;slIO.disconnect();$$('#uxGrid .ux-card').forEach(function(c){slIO.observe(c);});}
slPaint([]);
uxRender();uxTray();


/* deep links from the main page */
(function(){try{var sp=new URLSearchParams(location.search||window.__TUTEE_PARAMS||''),q=sp.get('q'),o=sp.get('open'),c=sp.get('city'),cmp=sp.get('cmp');
  if(c&&UXC.some(function(x){return x[0]===c;})){uxCity=c;$$('#uxCity button').forEach(function(x){x.setAttribute('aria-pressed',String(x.dataset.c===c));});}
  if(q){$('#uxQ').value=q;}
  uxRender();
  if(cmp){cmp.split(',').map(Number).filter(function(n){return UD[n];}).slice(0,3).forEach(function(n){uxSel.push({i:n,c:freeColor()});});uxRender();uxTray();if(uxSel.length>1)openCmp();}
  if(o!==null&&UD[+o]){openUni(+o);}
  }catch(_){}})();

})();
