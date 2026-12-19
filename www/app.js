(function(){var st=document.createElement('style');st.textContent=
':root{--bg:#f3f5fb;--cd:#fff;--tx:#12182b;--mu:#6b7390;--ac:#4f46e5;--br:#e6e9f5;--bad:#e11d48;--ok:#059669;--sh:0 4px 18px rgba(30,41,90,.07)}'+
'@media(prefers-color-scheme:dark){:root{--bg:#0e1222;--cd:#171c32;--tx:#eef0fb;--mu:#9aa3c4;--ac:#8b85ff;--br:#262d4d;--bad:#fb7185;--ok:#34d399;--sh:none}}'+
'body{font-family:-apple-system,system-ui,"Segoe UI",Roboto,sans-serif}h1{font-size:24px;font-weight:800;letter-spacing:-.3px}'+
'.c{border:0;border-radius:20px;box-shadow:var(--sh);padding:16px}'+
'input,select{border-radius:14px;padding:13px;border:1.5px solid var(--br);background:var(--cd)}input:focus,select:focus{outline:0;border-color:var(--ac)}'+
'button{border-radius:14px;padding:13px 18px;font-weight:600;background:linear-gradient(135deg,#6366f1,#4f46e5)}'+
'button.g{background:transparent;color:var(--ac);border:1.5px solid var(--br)}button.d{color:var(--bad)}'+
'nav{border:0;border-radius:22px 22px 0 0;box-shadow:0 -4px 20px rgba(30,41,90,.1)}nav a{display:flex;flex-direction:column;align-items:center;gap:2px;font-size:11px}nav a i{font-style:normal;font-size:20px}nav a.on{color:var(--ac)}nav a.on i{transform:scale(1.18)}'+
'.top{padding-top:14px}.top img{border:0;border-radius:14px;box-shadow:var(--sh)}'+
'.l.hero{margin-top:8px;padding:14px;border-radius:16px;background:linear-gradient(135deg,#6366f1,#4f46e5)}.l.hero b{color:#fff!important;font-size:20px}'+
'.pb{display:flex;height:10px;border-radius:6px;overflow:hidden;background:#6366f1;margin:8px 0}.pb i{display:block;background:var(--ok)}'+
'.lg{display:flex;gap:14px;font-size:12px;color:var(--mu);margin:6px 0}.lg s{display:inline-block;width:10px;height:10px;border-radius:3px;margin-right:4px}';
document.head.appendChild(st);var tm=document.querySelector('meta[name=theme-color]');if(tm)tm.content='#4f46e5'})();
var D=JSON.parse(localStorage.getItem('mebel_db')||'null')||{p:[],s:[],x:[]},T='s',EP=null,ES=null,PY=null,EM=null,SC=null,QS='',R={d:'',m:''};
if(!D.m)D.m=[];
function sv(){localStorage.setItem('mebel_db',JSON.stringify(D));qs2()}
function $(i){return document.getElementById(i)}
function M(n){return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,' ')}
function E(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function N(i){var v=parseFloat(String($(i).value).replace(/\s/g,'').replace(',','.'));return isNaN(v)?0:v}
function TC(z){return (z.tan||0)+(z.yk||0)}
function tot(s){return s.q*s.pr}
function dg(t){return String(t||'').replace(/\D/g,'')}
function k9(t){return dg(t).slice(-9)}
function p9(t){var d=dg(t);if(d.length>=12&&d.slice(0,3)=='998')d=d.slice(3);return d.slice(0,9)}
function fpv(t){var d=p9(t),r=d.slice(0,2);if(d.length>2)r+=' '+d.slice(2,5);if(d.length>5)r+=' '+d.slice(5,7);if(d.length>7)r+=' '+d.slice(7,9);return r}
function fp(el){el.value=fpv(el.value)}
function pok(t){return dg(t).length>=9}
function cu(i){return D.m.filter(function(c){return c.id==i})[0]}
function dup(t,ex){var d=k9(t);return D.m.some(function(c){return c.id!=ex&&(k9(c.t1)==d||k9(c.t2)==d)})}
function tl(t){var d=dg(t);return '<a style="color:var(--ac)" href="tel:'+(d.length>=9?'+998'+d.slice(-9):d)+'">'+E(fpv(t))+'</a>'}
function phs(c){return tl(c.t1)+' \u2022 '+tl(c.t2)}
function cl(s){var c=cu(s.mi);return c?'<div class="mu">Mijoz: '+(c.nom?E(c.nom)+' \u2022 ':'')+phs(c)+'</div>':''}
function cs(sel){return '<label>Mijoz</label><select id="mj" onchange="cnw()">'+'<option value=""'+(sel?'':' selected')+'>Mijozsiz</option>'+D.m.map(function(c){return '<option value="'+c.id+'"'+(c.id==sel?' selected':'')+'>'+(c.nom?E(c.nom)+' \u2022 ':'')+E(fpv(c.t1))+'</option>'}).join('')+'<option value="new">\uff0b Yangi mijoz</option></select><div id="nc" style="display:none"><label>Mijoz ismi (ixtiyoriy)</label><input id="mn"><label>Telefon 1 (majburiy)</label><input id="t1" type="tel" inputmode="tel" oninput="fp(this)" placeholder="99 876 54 32"><label>Telefon 2 (majburiy)</label><input id="t2" type="tel" inputmode="tel" oninput="fp(this)" placeholder="99 876 54 32"><label>Manzil (ixtiyoriy)</label><input id="ma"></div>'}
function cnw(){$('nc').style.display=$('mj').value=='new'?'block':'none'}
function ckv(n,a,b,ex){if(!pok(a)||!pok(b)){alert('Mijozning 2 ta telefon raqamini to\u2018liq yozing');return false}if(k9(a)==k9(b)){alert('Ikkita telefon raqam har xil bo\u2018lishi kerak');return false}if(dup(a,ex)||dup(b,ex)){alert('Bu raqam bilan mijoz bazada bor. Ro\u2018yxatdan tanlang');return false}return true}
function cget(){var v=$('mj').value;if(v=='')return 0;if(v!='new')return +v;var n=$('mn').value.trim(),a=$('t1').value.trim(),b=$('t2').value.trim();if(!ckv(n,a,b,0))return null;var c={id:Date.now(),nom:n,t1:a,t2:b,mn:$('ma').value.trim()};D.m.push(c);return c.id}
function ml0(){var q=QS.trim().toLowerCase(),qd2=dg(QS),L=D.m.slice().reverse().filter(function(c){return !q||(c.nom||'').toLowerCase().indexOf(q)>=0||(qd2&&(dg(c.t1).indexOf(qd2)>=0||dg(c.t2).indexOf(qd2)>=0))});return L.length?L.map(function(c){var n=0,u=0;D.s.forEach(function(x){if(x.mi==c.id){n++;u+=rm(x)}});return '<div class="it"><div><b>'+E(c.nom||'Ismsiz')+'</b><div class="mu">'+phs(c)+'</div>'+(c.mn?'<div class="mu">'+E(c.mn)+'</div>':'')+'<div class="mu">Sotuvlar: '+n+(u>0?' \u2022 <span class="n">qarz '+M(u)+'</span>':'')+'</div></div><div><button class="g" onclick="T=\'s\';SC='+c.id+';ES=null;PY=null;draw();scrollTo(0,0)">Sotuv</button><button class="g" onclick="EM='+c.id+';draw();scrollTo(0,0)">Tahrir</button>'+(own()?'<button class="g d" onclick="dm('+c.id+')">\u00d7</button>':'')+'</div></div>'}).join(''):'<span class="mu">Mijoz topilmadi</span>'}
function ml(){$('ml').innerHTML=ml0()}
function vm(){var e=EM?cu(EM):null;return '<h1>Mijozlar</h1><div class="c"><b>'+(e?'Mijozni tahrirlash':'Yangi mijoz')+'</b><label>Ism (ixtiyoriy)</label><input id="mn" value="'+E(e?e.nom:'')+'"><label>Telefon 1 (majburiy)</label><input id="t1" type="tel" inputmode="tel" oninput="fp(this)" placeholder="99 876 54 32" value="'+E(e?fpv(e.t1):'')+'"><label>Telefon 2 (majburiy)</label><input id="t2" type="tel" inputmode="tel" oninput="fp(this)" placeholder="99 876 54 32" value="'+E(e?fpv(e.t2):'')+'"><label>Manzil (ixtiyoriy)</label><input id="ma" value="'+E(e&&e.mn?e.mn:'')+'"><button onclick="sm()">'+(e?'Yangilash':'Qo\u2018shish')+'</button>'+(e?'<button class="g" onclick="EM=null;draw()">Bekor</button>':'')+'</div><div class="c"><input id="qs" placeholder="Qidirish: ism yoki telefon" value="'+E(QS)+'" oninput="QS=this.value;ml()"><div id="ml">'+ml0()+'</div></div>'}
function sm(){var n=$('mn').value.trim(),a=$('t1').value.trim(),b=$('t2').value.trim();if(!ckv(n,a,b,EM||0))return;var m=$('ma').value.trim();if(EM){var c=cu(EM);c.nom=n;c.t1=a;c.t2=b;c.mn=m}else D.m.push({id:Date.now(),nom:n,t1:a,t2:b,mn:m});sv();EM=null;draw()}
function dm(i){if(D.s.some(function(x){return x.mi==i})){alert('Bu mijozning sotuvlari bor, o\u2018chirib bo\u2018lmaydi');return}if(confirm('Mijoz o\u2018chirilsinmi?')){D.m=D.m.filter(function(c){return c.id!=i});sv();draw()}}
function pdv(s){if(!s.py)return tot(s);var v=0;s.py.forEach(function(p){v+=p.v});return v}
function rm(s){return Math.max(0,Math.round(tot(s)-pdv(s)))}
function G(v){return v===''||v==null?'':M(v)}
function fm(el){var p=el.selectionStart,v=el.value,d=v.slice(0,p).replace(/\D/g,'').length,r=v.replace(/\D/g,'').replace(/\B(?=(\d{3})+(?!\d))/g,' '),i=0,c=0;el.value=r;while(i<r.length&&c<d){if(r.charAt(i)!==' ')c++;i++}try{el.setSelectionRange(i,i)}catch(e){}}
function td(){var d=new Date();return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2)}
R.d=td();R.m=R.d.slice(0,7);
function S(pre){var r=0,c=0,x=0,u=0;D.s.forEach(function(s){if(s.d.indexOf(pre)==0){r+=s.q*s.pr;c+=s.q*s.c;u+=rm(s)}});D.x.forEach(function(a){if(a.d.indexOf(pre)==0)x+=a.v});return{r:r,c:c,g:r-c,x:x,n:r-c-x,u:u}}
function cls(v){return v>=0?'p':'n'}
var PT={n:'\uD83D\uDCB5 Naqd',k:'\uD83D\uDCB3 Karta'},IC={s:'\uD83E\uDDFE',m:'\uD83D\uDC65',p:'\uD83D\uDCE6',x:'\uD83D\uDCB8',h:'\uD83D\uDCCA'};
function pt(y){return y&&y.t=='k'?'k':'n'}
function psel(id,v){return '<label>To\u2018lov turi</label><select id="'+id+'"><option value="n"'+(v=='k'?'':' selected')+'>Naqd</option><option value="k"'+(v=='k'?' selected':'')+'>Karta</option></select>'}
function DM(pre){return new Date(+pre.slice(0,4),+pre.slice(5,7),0).getDate()}
function ptot(pre){var o={n:0,k:0};D.s.forEach(function(s){(s.py||[{d:s.d,v:tot(s)}]).forEach(function(y){if(y.d&&y.d.indexOf(pre)==0)o[pt(y)]+=y.v})});return o}
function pbar(o){var t=o.n+o.k,p=t?Math.round(o.n/t*100):0;return '<div class="pb"><i style="width:'+p+'%"></i></div><div class="l"><span>'+PT.n+'</span><span>'+M(o.n)+'</span></div><div class="l"><span>'+PT.k+'</span><span>'+M(o.k)+'</span></div>'}
function chm(pre){var n=DM(pre),r=[],g=[],i,mx=1;for(i=0;i<n;i++){r.push(0);g.push(0)}
 D.s.forEach(function(s){if(s.d.indexOf(pre)==0){var k=+s.d.slice(8,10)-1;if(k>=0&&k<n){r[k]+=s.q*s.pr;g[k]+=s.q*(s.pr-s.c)}}});
 r.forEach(function(v){if(v>mx)mx=v});
 var W=320,H=120,bw=W/n,h='<svg viewBox="0 0 '+W+' '+(H+16)+'" width="100%">';
 for(i=0;i<n;i++){var a=r[i]/mx*H,b=Math.max(0,g[i])/mx*H,x=i*bw+bw*.15,w=bw*.7;if(a>0)h+='<rect x="'+x+'" y="'+(H-a)+'" width="'+w+'" height="'+a+'" rx="2" fill="var(--ac)" opacity=".35"/>';if(b>0)h+='<rect x="'+x+'" y="'+(H-b)+'" width="'+w+'" height="'+b+'" rx="2" fill="var(--ok)"/>'}
 h+='<line x1="0" y1="'+H+'" x2="'+W+'" y2="'+H+'" stroke="var(--br)"/>';
 [1,Math.ceil(n/2),n].forEach(function(d){h+='<text x="'+((d-1)*bw+bw/2)+'" y="'+(H+12)+'" font-size="9" text-anchor="middle" fill="var(--mu)">'+d+'</text>'});
 return '<div class="lg"><span><s style="background:var(--ac);opacity:.4"></s>Tushum</span><span><s style="background:var(--ok)"></s>Foyda</span><span>Eng ko\u2018pi: '+M(mx>1?mx:0)+'</span></div>'+h+'</svg>'}
function box(t,o){return '<div class="c"><b>'+t+'</b>'+[['Tushum',o.r],['Tannarx',o.c],['Yalpi foyda',o.g],['Xarajat',o.x]].map(function(a){return '<div class="l"><span>'+a[0]+'</span><span>'+M(a[1])+'</span></div>'}).join('')+'<div class="l hero"><b>Sof foyda</b><b class="'+cls(o.n)+'">'+M(o.n)+' so\u2018m</b></div><div class="l"><span>Qolgan qarz</span><span class="'+(o.u>0?'n':'')+'">'+M(o.u)+'</span></div></div>'}
function go(t){T=t;EP=null;ES=null;PY=null;EM=null;SC=null;draw()}
function draw(){
 SY.pending=false;
 if(on()&&!SES){$('nav').innerHTML='';$('app').innerHTML=vl();ui();return}
 if(!own()&&'smax'.indexOf(T)<0)T='s';
 var tabs=[['s','Sotuv'],['m','Mijozlar'],['p','Mahsulot'],['x','Xarajat'],['h','Hisobot']];if(!own())tabs=[tabs[0],tabs[1],tabs[3]];
 $('nav').innerHTML=tabs.map(function(a){return '<a class="'+(T==a[0]?'on':'')+'" onclick="go(\''+a[0]+'\')"><i>'+IC[a[0]]+'</i>'+a[1]+'</a>'}).join('');
 var h='';
 if(T=='p'){var p=D.p.filter(function(z){return z.id==EP})[0]||{nom:'',tan:'',narx:'',yk:''};
  h='<h1>Mahsulotlar</h1><div class="c"><label>Nomi</label><input id="a" value="'+E(p.nom)+'"><label>Tannarx (so\u2018m)</label><input id="b" type="text" inputmode="numeric" oninput="fm(this)" value="'+G(p.tan)+'"><label>Yo\u2018l kira (1 dona uchun, so\u2018m)</label><input id="k" type="text" inputmode="numeric" oninput="fm(this)" value="'+G(p.yk)+'"><label>Sotuv narxi (so\u2018m)</label><input id="c" type="text" inputmode="numeric" oninput="fm(this)" value="'+G(p.narx)+'"><button onclick="sp()">'+(EP?'Yangilash':'Qo\u2018shish')+'</button></div><div class="c">'+(D.p.length?D.p.map(function(z){return '<div class="it"><div><b>'+E(z.nom)+'</b><div class="mu">Tannarx '+M(z.tan)+(z.yk?' + yo\u2018l kira '+M(z.yk)+' = '+M(TC(z)):'')+' \u2022 Narx '+M(z.narx)+' \u2022 Foyda '+M(z.narx-TC(z))+'</div></div><div><button class="g" onclick="EP='+z.id+';draw()">Tahrir</button><button class="g d" onclick="dp('+z.id+')">O\u2018chirish</button></div></div>'}).join(''):'<span class="mu">Hali mahsulot yo\u2018q</span>')+'</div>'}
 if(T=='s')h=vs();
 if(T=='m')h=vm();
 if(T=='a'&&SES)h=va();
 if(T=='x'){h='<h1>Xarajatlar</h1><div class="c"><label>Nomi (ijara, transport...)</label><input id="a"><label>Summa (so\u2018m)</label><input id="b" type="text" inputmode="numeric" oninput="fm(this)"><label>Sana</label><input id="d" type="date" value="'+td()+'"><button onclick="sx()">Qo\u2018shish</button></div><div class="c">'+D.x.filter(function(a){return own()||a.by==(SES&&SES.nom)}).reverse().slice(0,40).map(function(a){return '<div class="it"><div>'+E(a.nom)+'<div class="mu">'+a.d+(own()&&a.by?' \u2022 '+E(a.by):'')+'</div></div><div>'+M(a.v)+(own()?'<br><button class="g d" onclick="dx('+a.id+')">\u00d7</button>':'')+'</div></div>'}).join('')+'</div>'}
 if(T=='h'){h='<h1>Hisobot</h1><div class="c"><label>Kun</label><input id="d" type="date" value="'+R.d+'" onchange="R.d=this.value;draw()"><label>Oy</label><input id="m" type="month" value="'+R.m+'" onchange="R.m=this.value;draw()"></div>'+box('Kunlik ('+R.d+')',S(R.d))+box('Oylik ('+R.m+')',S(R.m))+'<div class="c"><b>Kunlar bo\u2018yicha ('+R.m+')</b>'+chm(R.m)+'</div><div class="c"><b>To\u2018lov turlari</b><div class="mu">Oy ('+R.m+')</div>'+pbar(ptot(R.m))+'<div class="mu" style="margin-top:10px">Kun ('+R.d+')</div>'+pbar(ptot(R.d))+'</div>'+qd()+'<div class="c"><b>Oylik hisobotni yuborish</b><br><button class="g" onclick="xp()">PDF</button><button class="g" onclick="xe()">Excel</button></div>'}
 $('app').innerHTML=h;if(T=='s'&&D.p.length&&!ES)pc();ui()}
function pc(){var z=D.p.filter(function(q){return q.id==$('a').value})[0];if(z)$('c').value=M(z.narx)}
function sp(){var n=$('a').value.trim();if(!n){alert('Nomini yozing');return}var o={nom:n,tan:N('b'),yk:N('k'),narx:N('c')};if(EP){D.p.forEach(function(z){if(z.id==EP){z.nom=o.nom;z.tan=o.tan;z.yk=o.yk;z.narx=o.narx}})}else{o.id=Date.now();D.p.push(o)}sv();EP=null;draw()}
function dp(i){if(confirm('Mahsulot o\u2018chirilsinmi? Sotuvlar tarixi saqlanadi.')){D.p=D.p.filter(function(z){return z.id!=i});sv();draw()}}
function vs(){
 var e=ES?D.s.filter(function(s){return s.id==ES})[0]:null,h='<h1>Sotuv</h1>';
 if(PY){var ps=D.s.filter(function(s){return s.id==PY})[0];if(ps)h+='<div class="c"><b>To\u2018lov qo\u2018shish</b><div class="mu">'+E(ps.nom)+' \u00d7 '+ps.q+' \u2022 jami '+M(tot(ps))+' \u2022 qolgan '+M(rm(ps))+'</div><label>Summa (so\u2018m)</label><input id="pv" type="text" inputmode="numeric" oninput="fm(this)" value="'+G(rm(ps))+'">'+psel('ptp','n')+'<label>Sana</label><input id="pdt" type="date" value="'+td()+'"><button onclick="spy()">Saqlash</button><button class="g" onclick="PY=null;draw()">Bekor</button></div>'}
 h+='<div class="c">';
 if(e){h+='<b>Sotuvni tahrirlash</b><div class="mu">'+E(e.nom)+'</div>'+cs(e.mi)+'<label>Soni</label><input id="b" type="number" inputmode="decimal" value="'+e.q+'"><label>Sotuv narxi (1 dona)</label><input id="c" type="text" inputmode="numeric" oninput="fm(this)" value="'+G(e.pr)+'"><label>Jami to\u2018langan (zaklad + to\u2018lovlar)</label><input id="z" type="text" inputmode="numeric" oninput="fm(this)" value="'+G(pdv(e))+'">'+psel('pt',e.py&&e.py.length?pt(e.py[e.py.length-1]):'n')+'<label>Sana</label><input id="d" type="date" value="'+e.d+'"><label>Izoh</label><input id="e" value="'+E(e.iz||'')+'"><button onclick="us()">Saqlash</button><button class="g" onclick="ES=null;draw()">Bekor</button>'}
 else if(D.p.length){h+='<label>Mahsulot</label><select id="a" onchange="pc()">'+D.p.map(function(z){return '<option value="'+z.id+'">'+E(z.nom)+'</option>'}).join('')+'</select>'+cs(SC)+'<label>Soni</label><input id="b" type="number" inputmode="decimal" value="1"><label>Sotuv narxi (1 dona)</label><input id="c" type="text" inputmode="numeric" oninput="fm(this)" value="'+G(D.p[0].narx)+'"><label>Zaklad (oldindan to\u2018langan summa)</label><input id="z" type="text" inputmode="numeric" oninput="fm(this)" placeholder="Bo\u2018sh = to\u2018liq to\u2018langan">'+psel('pt','n')+'<label>Sana</label><input id="d" type="date" value="'+td()+'"><label>Izoh (ixtiyoriy)</label><input id="e" placeholder="Izoh yoki manzil"><button onclick="ss()">Sotuvni qayd etish</button>'}
 else h+='<span class="mu">Avval \u201cMahsulot\u201d bo\u2018limida mahsulot qo\u2018shing.</span>';
 h+='</div><div class="c"><b>So\u2018nggi sotuvlar</b>'+D.s.slice().reverse().slice(0,30).map(function(s){var r=rm(s),p=pdv(s),pl=(s.py&&s.py.length>0)?'<div class="mu">'+s.py.map(function(y){return y.d+': '+M(y.v)+' '+PT[pt(y)]}).join(' \u2022 ')+'</div>':'';return '<div class="it"><div>'+E(s.nom)+' \u00d7 '+s.q+'<div class="mu">'+s.d+(own()?' \u2022 foyda '+M((s.pr-s.c)*s.q):'')+(own()&&s.by?' \u2022 '+E(s.by):'')+'</div>'+cl(s)+'<div class="mu '+(r>0?'n':'')+'">'+(r>0?'To\u2018langan '+M(p)+' \u2022 qolgan '+M(r):'\u2713 to\u2018liq to\u2018langan')+'</div>'+pl+(s.iz?'<div class="mu">\u270e '+E(s.iz)+'</div>':'')+'</div><div>'+M(tot(s))+'<br><button class="g" onclick="ES='+s.id+';PY=null;draw();scrollTo(0,0)">Tahrir</button>'+(r>0?'<button class="g" onclick="PY='+s.id+';ES=null;draw();scrollTo(0,0)">To\u2018lov</button>':'')+(own()?'<button class="g d" onclick="ds('+s.id+')">\u00d7</button>':'')+'</div></div>'}).join('')+'</div>';
 return h}
function qd(){var db=D.s.filter(function(s){return rm(s)>0}),sm=0;db.forEach(function(s){sm+=rm(s)});return '<div class="c"><b>Qarzdorlar (qolgan summa)</b>'+(db.length?db.slice().reverse().map(function(s){return '<div class="it"><div>'+E(s.nom)+' \u00d7 '+s.q+'<div class="mu">'+s.d+(s.iz?' \u2022 '+E(s.iz):'')+'</div>'+cl(s)+'</div><div class="n">'+M(rm(s))+'<br><button class="g" onclick="T=\'s\';ES=null;PY='+s.id+';draw();scrollTo(0,0)">To\u2018lov</button></div></div>'}).join('')+'<div class="l"><b>Jami qarz</b><b class="n">'+M(sm)+'</b></div>':'<span class="mu">Qarz yo\u2018q</span>')+'</div>'}
function ss(){var z=D.p.filter(function(q){return q.id==$('a').value})[0],q=N('b');if(!z||q<=0){alert('Sonini kiriting');return}var pr=N('c'),dt=$('d').value||td(),tl=Math.round(q*pr),zv=$('z').value.trim(),pv=zv===''?tl:N('z');if(pv>tl){alert('Zaklad jami summadan oshmasligi kerak');return}var mi=cget();if(mi==null)return;D.s.push({id:Date.now(),nom:z.nom,q:q,pr:pr,c:TC(z),d:dt,iz:$('e').value.trim(),mi:mi,by:(SES&&SES.nom)||'',py:pv>0?[{i:nid(),d:dt,v:pv,t:$('pt').value}]:[]});sv();SC=null;draw()}
function us(){var e=D.s.filter(function(s){return s.id==ES})[0];if(!e)return;var q=N('b'),pr=N('c');if(q<=0){alert('Sonini kiriting');return}var dt=$('d').value||td(),tl=Math.round(q*pr),pv=N('z'),old=Math.round(pdv(e)),full=rm(e)==0;if(pv>tl){alert('To\u2018langan summa jami summadan oshmasligi kerak');return}var mi=cget();if(mi==null)return;var py;if(pv!=old){py=pv>0?[{i:nid(),d:dt,v:pv,t:$('pt').value}]:[]}else if(full){py=[{i:(e.py&&e.py[0]&&e.py[0].i)||nid(),d:(e.py&&e.py[0]?e.py[0].d:dt),v:tl,t:$('pt').value}]}else py=e.py||[];e.q=q;e.pr=pr;e.d=dt;e.iz=$('e').value.trim();e.mi=mi;e.py=py;sv();ES=null;draw()}
function spy(){var s=D.s.filter(function(x){return x.id==PY})[0];if(!s)return;var v=N('pv');if(v<=0){alert('Summani kiriting');return}if(v>rm(s)){alert('Summa qolgan qarzdan oshmasligi kerak');return}if(!s.py)s.py=[{i:nid(),d:s.d,v:Math.round(tot(s))}];s.py.push({i:nid(),d:$('pdt').value||td(),v:v,t:$('ptp').value});sv();PY=null;draw()}
function ds(i){if(confirm('Sotuv o\u2018chirilsinmi?')){D.s=D.s.filter(function(s){return s.id!=i});sv();draw()}}
function sx(){var n=$('a').value.trim(),v=N('b');if(!n||v<=0){alert('Nomi va summani kiriting');return}D.x.push({id:Date.now(),nom:n,v:v,d:$('d').value||td(),by:(SES&&SES.nom)||''});sv();draw()}
function dx(i){if(confirm('Xarajat o\u2018chirilsinmi?')){D.x=D.x.filter(function(a){return a.id!=i});sv();draw()}}
function out(name,b64){var C=window.Capacitor;if(C&&C.isNativePlatform&&C.isNativePlatform()){var P=C.Plugins;P.Filesystem.writeFile({path:name,data:b64,directory:'CACHE'}).then(function(r){return P.Share.share({title:name,url:r.uri})}).catch(function(e){alert('Xato: '+(e.message||e))})}else{var bin=atob(b64),u=new Uint8Array(bin.length);for(var i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);var f=new File([u],name,{type:name.slice(-3)=='pdf'?'application/pdf':'application/vnd.ms-excel'});if(navigator.canShare&&navigator.canShare({files:[f]})){navigator.share({files:[f],title:name}).catch(function(){})}else{var a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=name;a.click()}}}
function mo(){return{s:D.s.filter(function(s){return s.d.indexOf(R.m)==0}),x:D.x.filter(function(a){return a.d.indexOf(R.m)==0}),t:S(R.m)}}
function pad(s,n){s=String(s);return s.length>=n?s.slice(0,n):s+new Array(n-s.length+1).join(' ')}
function xp(){var o=mo(),t=o.t,L=['ARZON MEBEL - HISOBOT '+R.m,'','Tushum:      '+M(t.r),'Tannarx:     '+M(t.c),'Yalpi foyda: '+M(t.g),'Xarajat:     '+M(t.x),'SOF FOYDA:   '+M(t.n),'Qarz:        '+M(t.u),'','SOTUVLAR','Sana       Mahsulot        Soni  Narx       Foyda'];
 o.s.forEach(function(s){L.push(s.d+' '+pad(s.nom,15)+' '+pad(s.q,5)+' '+pad(M(s.pr),10)+' '+M((s.pr-s.c)*s.q)+(rm(s)>0?'  qarz '+M(rm(s)):''));var cc=cu(s.mi);if(cc)L.push('   Mijoz: '+(cc.nom||'').slice(0,30)+' '+cc.t1+' '+cc.t2);if(s.iz)L.push('   Izoh: '+s.iz.slice(0,70))});L.push('','XARAJATLAR');o.x.forEach(function(a){L.push(a.d+' '+pad(a.nom,25)+' '+M(a.v))});
 L=L.map(function(l){return l.replace(/[^\x20-\x7e]/g,"'").replace(/([\\()])/g,'\\$1')});
 var per=52,pg=[];for(var i=0;i<L.length;i+=per)pg.push(L.slice(i,i+per));
 var s='%PDF-1.4\n',of=[],np=pg.length,kids=[];
 function add(i,b){of[i]=s.length;s+=i+' 0 obj\n'+b+'\nendobj\n'}
 for(var k=0;k<np;k++)kids.push((5+2*k)+' 0 R');
 add(1,'<</Type/Catalog/Pages 2 0 R>>');add(2,'<</Type/Pages/Kids['+kids.join(' ')+']/Count '+np+'>>');add(3,'<</Type/Font/Subtype/Type1/BaseFont/Courier>>');
 for(k=0;k<np;k++){var c='BT /F1 10 Tf 40 800 Td 14 TL\n'+pg[k].map(function(l){return '('+l+') Tj T*'}).join('\n')+'\nET';add(4+2*k,'<</Length '+c.length+'>>\nstream\n'+c+'\nendstream');add(5+2*k,'<</Type/Page/Parent 2 0 R/MediaBox[0 0 595 842]/Contents '+(4+2*k)+' 0 R/Resources<</Font<</F1 3 0 R>>>>>>')}
 var n=4+2*np,x=s.length;s+='xref\n0 '+n+'\n0000000000 65535 f \n';for(i=1;i<n;i++)s+=('0000000000'+of[i]).slice(-10)+' 00000 n \n';
 s+='trailer\n<</Size '+n+'/Root 1 0 R>>\nstartxref\n'+x+'\n%%EOF';out('arzon-mebel-hisobot-'+R.m+'.pdf',btoa(s))}
function xe(){var o=mo(),t=o.t,h='<html><head><meta charset="utf-8"></head><body><table border="1"><tr><td colspan="5"><b>Arzon Mebel - hisobot '+R.m+'</b></td></tr><tr><td>Tushum</td><td>'+t.r+'</td></tr><tr><td>Tannarx</td><td>'+t.c+'</td></tr><tr><td>Yalpi foyda</td><td>'+t.g+'</td></tr><tr><td>Xarajat</td><td>'+t.x+'</td></tr><tr><td><b>Sof foyda</b></td><td><b>'+t.n+'</b></td></tr><tr><td>Qolgan qarz</td><td>'+t.u+'</td></tr><tr></tr><tr><th>Sana</th><th>Mahsulot</th><th>Soni</th><th>Narx</th><th>Foyda</th><th>To\u2018langan</th><th>Qolgan</th><th>Izoh</th><th>Mijoz</th><th>Tel 1</th><th>Tel 2</th></tr>';
 o.s.forEach(function(s){var cc=cu(s.mi);h+='<tr><td>'+s.d+'</td><td>'+E(s.nom)+'</td><td>'+s.q+'</td><td>'+s.pr+'</td><td>'+(s.pr-s.c)*s.q+'</td><td>'+Math.round(pdv(s))+'</td><td>'+rm(s)+'</td><td>'+E(s.iz||'')+'</td><td>'+E(cc?cc.nom:'')+'</td><td>'+E(cc?cc.t1:'')+'</td><td>'+E(cc?cc.t2:'')+'</td></tr>'});h+='<tr></tr><tr><th>Sana</th><th>Xarajat</th><th>Summa</th></tr>';
 o.x.forEach(function(a){h+='<tr><td>'+a.d+'</td><td>'+E(a.nom)+'</td><td>'+a.v+'</td></tr>'});out('arzon-mebel-hisobot-'+R.m+'.xls',btoa(unescape(encodeURIComponent(h+'</table></body></html>'))))}
/* ===== Server (Supabase) bilan sinxronlash ===== */
var SB=window.SB||{url:'',key:''};
var SES=null;try{SES=JSON.parse(localStorage.getItem('mebel_ses')||'null')}catch(e){}
var SY={busy:false,err:'',tm:null,pending:false,again:false};
function on(){return !!(SB.url&&SB.key)}
function own(){return !on()||!!(SES&&SES.role=='owner')}
function api(path,o){o=o||{};var h={apikey:SB.key,'Content-Type':'application/json'};if(SES&&!o.noauth)h.Authorization='Bearer '+SES.at;if(o.prefer)h.Prefer=o.prefer;return fetch(SB.url+path,{method:o.method||'GET',headers:h,body:o.body?JSON.stringify(o.body):undefined}).then(function(r){return r.text().then(function(t){var j=null;try{j=t?JSON.parse(t):null}catch(e){}if(!r.ok)throw{status:r.status,msg:(j&&(j.msg||j.message||j.error_description||j.error))||('HTTP '+r.status)};return j})})}
function tok(j){SES.at=j.access_token;SES.rt=j.refresh_token;SES.exp=Date.now()+j.expires_in*1000;SES.uid=j.user.id;SES.email=j.user.email;localStorage.setItem('mebel_ses',JSON.stringify(SES))}
function fresh(){if(SES.exp>Date.now()+60000)return Promise.resolve();return api('/auth/v1/token?grant_type=refresh_token',{method:'POST',noauth:1,body:{refresh_token:SES.rt}}).then(tok).catch(function(e){if(e.status==400||e.status==401){lo(true);alert('Seans tugadi. Qayta kiring.')}throw e})}
function vl(){return '<h1>Kirish</h1><div class="c"><label>Email</label><input id="le" type="email" inputmode="email" autocapitalize="off"><label>Parol</label><input id="lp" type="password"><button onclick="dl()">Kirish</button><div class="mu" style="margin-top:8px">Kirish uchun internet kerak. Keyingi safar internetsiz ham ishlaydi.</div></div>'}
function dl(){var e=$('le').value.trim(),p=$('lp').value;if(!e||!p){alert('Email va parolni kiriting');return}SES={};api('/auth/v1/token?grant_type=password',{method:'POST',noauth:1,body:{email:e,password:p}}).then(function(j){tok(j);return api('/rest/v1/profiles?select=role,nom&id=eq.'+SES.uid)}).then(function(r){if(!r||!r.length)throw{msg:'Bu hisobga rol berilmagan. Ega bilan bog\u2018laning.'};SES.role=r[0].role;SES.nom=r[0].nom||SES.email;localStorage.setItem('mebel_ses',JSON.stringify(SES));T='s';draw();sy()}).catch(function(er){SES=null;localStorage.removeItem('mebel_ses');alert('Kirib bo\u2018lmadi: '+(er.msg||er.message||er))})}
function lo(q){if(!q&&!confirm('Hisobdan chiqilsinmi?'))return;SES=null;localStorage.removeItem('mebel_ses');draw()}
function flat(ks){var o={};ks.forEach(function(k){D[k].forEach(function(r){o[k+':'+r.id]=r})});return o}
function snapG(){try{return JSON.parse(localStorage.getItem('mebel_snap')||'null')}catch(e){return null}}
function push(){var ks=own()?['p','s','x','m']:['s','m','x'],sn=snapG()||{},cur=flat(ks),rows=[],ns={},k;
 for(k in sn)if(ks.indexOf(k.charAt(0))<0)ns[k]=sn[k];
 for(k in cur){var js=JSON.stringify(cur[k]);ns[k]=js;if(sn[k]!==js){var a=k.split(':');rows.push({kind:a[0],id:+a[1],data:cur[k],del:false})}}
 for(k in sn){if(ks.indexOf(k.charAt(0))<0||k in cur)continue;var b=k.split(':');rows.push({kind:b[0],id:+b[1],data:{},del:true})}
 var pr=Promise.resolve();for(var i=0;i<rows.length;i+=200)(function(ch){pr=pr.then(function(){return api('/rest/v1/docs?on_conflict=kind,id',{method:'POST',prefer:'resolution=merge-duplicates,return=minimal',body:ch})})})(rows.slice(i,i+200));
 return pr.then(function(){localStorage.setItem('mebel_snap',JSON.stringify(ns))})}
function nid(){return Date.now()+'-'+Math.floor(Math.random()*100000)}
function mg(l,r){var m=JSON.parse(JSON.stringify(l)),k=function(p){return p.i||(p.d+'|'+p.v)},lc={},out=(m.py||[]).slice();out.forEach(function(p){lc[k(p)]=(lc[k(p)]||0)+1});(r.py||[]).forEach(function(p){var x=k(p);if(lc[x]>0)lc[x]--;else out.push(p)});m.py=out;return m}
function pull(first){var lu=first?null:localStorage.getItem('mebel_last'),sn=snapG()||{},ch=false;
 function page(){return api('/rest/v1/docs?select=kind,id,data,del,upd&order=upd.asc&limit=1000'+(lu?'&upd=gt.'+encodeURIComponent(lu):'')).then(function(rows){rows.forEach(function(r){lu=r.upd;var k=r.kind+':'+r.id,arr=D[r.kind];if(!arr)return;var i=-1;arr.forEach(function(x,j){if(x.id==r.id)i=j});var loc=i>=0?JSON.stringify(arr[i]):null;if(!first&&loc!==null&&sn[k]!==loc){if(r.kind=='s'&&!r.del){arr[i]=mg(arr[i],r.data);ch=true}return}if(r.del){if(i>=0){arr.splice(i,1);ch=true}delete sn[k]}else{if(i>=0)arr[i]=r.data;else arr.push(r.data);sn[k]=JSON.stringify(r.data);ch=true}});if(rows.length>=1000)return page()})}
 return page().then(function(){localStorage.setItem('mebel_snap',JSON.stringify(sn));if(lu)localStorage.setItem('mebel_last',lu);if(ch){localStorage.setItem('mebel_db',JSON.stringify(D));var a=document.activeElement;if(a&&(a.tagName=='INPUT'||a.tagName=='SELECT'))SY.pending=true;else draw()}})}
function sy(){if(!on()||!SES)return;if(SY.busy){SY.again=true;return}SY.busy=true;ui();
 fresh().then(function(){return pull(snapG()===null).then(push)}).then(function(){SY.err='';localStorage.setItem('mebel_syt',String(Date.now()))}).catch(function(e){SY.err=e.msg||e.message||String(e)}).then(function(){SY.busy=false;ui();if(T=='a'&&SES)draw();if(SY.again){SY.again=false;qs2()}})}
function qs2(){if(!on()||!SES)return;clearTimeout(SY.tm);SY.tm=setTimeout(sy,1500)}
function lt(){var t=+localStorage.getItem('mebel_syt');if(!t)return 'hali yo\u2018q';var d=new Date(t);return ('0'+d.getHours()).slice(-2)+':'+('0'+d.getMinutes()).slice(-2)}
function ui(){if(!on())return;var t=document.querySelector('.top');if(!t)return;var e=$('st');if(!e){e=document.createElement('a');e.id='st';e.style.cssText='margin-left:auto;font-size:12px;color:var(--mu);text-align:right';e.onclick=function(){if(SES){T='a';EM=ES=PY=EP=null;draw()}};t.appendChild(e)}
 e.innerHTML=SES?E(SES.nom||SES.email||'')+' \u2022 '+(own()?'Ega':'Xodim')+'<br>'+(SY.busy?'\u21bb sinxronlanmoqda':SY.err?'<span style="color:var(--bad)">\u26a0 sinxron xato</span>':'\u2713 '+lt()):''}
function va(){return '<h1>Hisob</h1><div class="c"><div class="l"><span>Foydalanuvchi</span><b>'+E(SES.nom||'')+'</b></div><div class="l"><span>Email</span><span>'+E(SES.email||'')+'</span></div><div class="l"><span>Rol</span><span>'+(own()?'Ega':'Xodim')+'</span></div><div class="l"><span>Oxirgi sinxron</span><span>'+lt()+'</span></div>'+(SY.err?'<div class="mu n">Xato: '+E(SY.err)+'</div>':'')+'<button onclick="sy()">Hozir sinxronlash</button><button class="g" onclick="lo()">Chiqish</button><button class="g" onclick="go(\'s\')">Orqaga</button></div>'}
function start(){if(!on())return;setInterval(function(){sy()},60000);window.addEventListener('online',function(){sy()});document.addEventListener('visibilitychange',function(){if(!document.hidden)sy()});ui();sy()}

draw();ui();
start();
if('serviceWorker' in navigator&&!(window.Capacitor&&Capacitor.isNativePlatform&&Capacitor.isNativePlatform())){navigator.serviceWorker.register('sw.js').catch(function(){})}
