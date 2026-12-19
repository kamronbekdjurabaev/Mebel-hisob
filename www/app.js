var D=JSON.parse(localStorage.getItem('mebel_db')||'null')||{p:[],s:[],x:[]},T='s',EP=null,R={d:'',m:''};
function sv(){localStorage.setItem('mebel_db',JSON.stringify(D))}
function $(i){return document.getElementById(i)}
function M(n){return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,' ')}
function E(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function N(i){var v=parseFloat(String($(i).value).replace(/\s/g,'').replace(',','.'));return isNaN(v)?0:v}
function TC(z){return (z.tan||0)+(z.yk||0)}
function G(v){return v===''||v==null?'':M(v)}
function fm(el){var p=el.selectionStart,v=el.value,d=v.slice(0,p).replace(/\D/g,'').length,r=v.replace(/\D/g,'').replace(/\B(?=(\d{3})+(?!\d))/g,' '),i=0,c=0;el.value=r;while(i<r.length&&c<d){if(r.charAt(i)!==' ')c++;i++}try{el.setSelectionRange(i,i)}catch(e){}}
function td(){var d=new Date();return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2)}
R.d=td();R.m=R.d.slice(0,7);
function S(pre){var r=0,c=0,x=0;D.s.forEach(function(s){if(s.d.indexOf(pre)==0){r+=s.q*s.pr;c+=s.q*s.c}});D.x.forEach(function(a){if(a.d.indexOf(pre)==0)x+=a.v});return{r:r,c:c,g:r-c,x:x,n:r-c-x}}
function cls(v){return v>=0?'p':'n'}
function box(t,o){return '<div class="c"><b>'+t+'</b>'+[['Tushum',o.r],['Tannarx',o.c],['Yalpi foyda',o.g],['Xarajat',o.x]].map(function(a){return '<div class="l"><span>'+a[0]+'</span><span>'+M(a[1])+'</span></div>'}).join('')+'<div class="l"><b>Sof foyda</b><b class="'+cls(o.n)+'">'+M(o.n)+' so\u2018m</b></div></div>'}
function go(t){T=t;EP=null;draw()}
function draw(){
 var tabs=[['s','Sotuv'],['p','Mahsulot'],['x','Xarajat'],['h','Hisobot']];
 $('nav').innerHTML=tabs.map(function(a){return '<a class="'+(T==a[0]?'on':'')+'" onclick="go(\''+a[0]+'\')">'+a[1]+'</a>'}).join('');
 var h='';
 if(T=='p'){var p=D.p.filter(function(z){return z.id==EP})[0]||{nom:'',tan:'',narx:'',yk:''};
  h='<h1>Mahsulotlar</h1><div class="c"><label>Nomi</label><input id="a" value="'+E(p.nom)+'"><label>Tannarx (so\u2018m)</label><input id="b" type="text" inputmode="numeric" oninput="fm(this)" value="'+G(p.tan)+'"><label>Yo\u2018l kira (1 dona uchun, so\u2018m)</label><input id="k" type="text" inputmode="numeric" oninput="fm(this)" value="'+G(p.yk)+'"><label>Sotuv narxi (so\u2018m)</label><input id="c" type="text" inputmode="numeric" oninput="fm(this)" value="'+G(p.narx)+'"><button onclick="sp()">'+(EP?'Yangilash':'Qo\u2018shish')+'</button></div><div class="c">'+(D.p.length?D.p.map(function(z){return '<div class="it"><div><b>'+E(z.nom)+'</b><div class="mu">Tannarx '+M(z.tan)+(z.yk?' + yo\u2018l kira '+M(z.yk)+' = '+M(TC(z)):'')+' \u2022 Narx '+M(z.narx)+' \u2022 Foyda '+M(z.narx-TC(z))+'</div></div><div><button class="g" onclick="EP='+z.id+';draw()">Tahrir</button><button class="g d" onclick="dp('+z.id+')">O\u2018chirish</button></div></div>'}).join(''):'<span class="mu">Hali mahsulot yo\u2018q</span>')+'</div>'}
 if(T=='s'){h='<h1>Sotuv</h1><div class="c">'+(D.p.length?'<label>Mahsulot</label><select id="a" onchange="pc()">'+D.p.map(function(z){return '<option value="'+z.id+'">'+E(z.nom)+'</option>'}).join('')+'</select><label>Soni</label><input id="b" type="number" inputmode="decimal" value="1"><label>Sotuv narxi (1 dona)</label><input id="c" type="text" inputmode="numeric" oninput="fm(this)" value="'+G(D.p[0].narx)+'"><label>Sana</label><input id="d" type="date" value="'+td()+'"><label>Izoh (ixtiyoriy)</label><input id="e" placeholder="Mijoz ismi, telefon, manzil...">'+'<button onclick="ss()">Sotuvni qayd etish</button>':'<span class="mu">Avval \u201cMahsulot\u201d bo\u2018limida mahsulot qo\u2018shing.</span>')+'</div><div class="c"><b>So\u2018nggi sotuvlar</b>'+D.s.slice().reverse().slice(0,30).map(function(s){return '<div class="it"><div>'+E(s.nom)+' \u00d7 '+s.q+'<div class="mu">'+s.d+' \u2022 foyda '+M((s.pr-s.c)*s.q)+'</div>'+(s.iz?'<div class="mu">\u270e '+E(s.iz)+'</div>':'')+'</div><div>'+M(s.pr*s.q)+'<br><button class="g d" onclick="ds('+s.id+')">\u00d7</button></div></div>'}).join('')+'</div>'}
 if(T=='x'){h='<h1>Xarajatlar</h1><div class="c"><label>Nomi (ijara, transport...)</label><input id="a"><label>Summa (so\u2018m)</label><input id="b" type="text" inputmode="numeric" oninput="fm(this)"><label>Sana</label><input id="d" type="date" value="'+td()+'"><button onclick="sx()">Qo\u2018shish</button></div><div class="c">'+D.x.slice().reverse().slice(0,40).map(function(a){return '<div class="it"><div>'+E(a.nom)+'<div class="mu">'+a.d+'</div></div><div>'+M(a.v)+'<br><button class="g d" onclick="dx('+a.id+')">\u00d7</button></div></div>'}).join('')+'</div>'}
 if(T=='h'){h='<h1>Hisobot</h1><div class="c"><label>Kun</label><input id="d" type="date" value="'+R.d+'" onchange="R.d=this.value;draw()"><label>Oy</label><input id="m" type="month" value="'+R.m+'" onchange="R.m=this.value;draw()"></div>'+box('Kunlik ('+R.d+')',S(R.d))+box('Oylik ('+R.m+')',S(R.m))+'<div class="c"><b>Oylik hisobotni yuborish</b><br><button class="g" onclick="xp()">PDF</button><button class="g" onclick="xe()">Excel</button></div>'}
 $('app').innerHTML=h;if(T=='s'&&D.p.length)pc()}
function pc(){var z=D.p.filter(function(q){return q.id==$('a').value})[0];if(z)$('c').value=M(z.narx)}
function sp(){var n=$('a').value.trim();if(!n){alert('Nomini yozing');return}var o={nom:n,tan:N('b'),yk:N('k'),narx:N('c')};if(EP){D.p.forEach(function(z){if(z.id==EP){z.nom=o.nom;z.tan=o.tan;z.yk=o.yk;z.narx=o.narx}})}else{o.id=Date.now();D.p.push(o)}sv();EP=null;draw()}
function dp(i){if(confirm('Mahsulot o\u2018chirilsinmi? Sotuvlar tarixi saqlanadi.')){D.p=D.p.filter(function(z){return z.id!=i});sv();draw()}}
function ss(){var z=D.p.filter(function(q){return q.id==$('a').value})[0],q=N('b');if(!z||q<=0){alert('Sonini kiriting');return}D.s.push({id:Date.now(),nom:z.nom,q:q,pr:N('c'),c:TC(z),d:$('d').value||td(),iz:$('e').value.trim()});sv();draw()}
function ds(i){if(confirm('Sotuv o\u2018chirilsinmi?')){D.s=D.s.filter(function(s){return s.id!=i});sv();draw()}}
function sx(){var n=$('a').value.trim(),v=N('b');if(!n||v<=0){alert('Nomi va summani kiriting');return}D.x.push({id:Date.now(),nom:n,v:v,d:$('d').value||td()});sv();draw()}
function dx(i){if(confirm('Xarajat o\u2018chirilsinmi?')){D.x=D.x.filter(function(a){return a.id!=i});sv();draw()}}
function out(name,b64){var C=window.Capacitor;if(C&&C.isNativePlatform&&C.isNativePlatform()){var P=C.Plugins;P.Filesystem.writeFile({path:name,data:b64,directory:'CACHE'}).then(function(r){return P.Share.share({title:name,url:r.uri})}).catch(function(e){alert('Xato: '+(e.message||e))})}else{var bin=atob(b64),u=new Uint8Array(bin.length);for(var i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);var f=new File([u],name,{type:name.slice(-3)=='pdf'?'application/pdf':'application/vnd.ms-excel'});if(navigator.canShare&&navigator.canShare({files:[f]})){navigator.share({files:[f],title:name}).catch(function(){})}else{var a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=name;a.click()}}}
function mo(){return{s:D.s.filter(function(s){return s.d.indexOf(R.m)==0}),x:D.x.filter(function(a){return a.d.indexOf(R.m)==0}),t:S(R.m)}}
function pad(s,n){s=String(s);return s.length>=n?s.slice(0,n):s+new Array(n-s.length+1).join(' ')}
function xp(){var o=mo(),t=o.t,L=['ARZON MEBEL - HISOBOT '+R.m,'','Tushum:      '+M(t.r),'Tannarx:     '+M(t.c),'Yalpi foyda: '+M(t.g),'Xarajat:     '+M(t.x),'SOF FOYDA:   '+M(t.n),'','SOTUVLAR','Sana       Mahsulot        Soni  Narx       Foyda'];
 o.s.forEach(function(s){L.push(s.d+' '+pad(s.nom,15)+' '+pad(s.q,5)+' '+pad(M(s.pr),10)+' '+M((s.pr-s.c)*s.q));if(s.iz)L.push('   Izoh: '+s.iz.slice(0,70))});L.push('','XARAJATLAR');o.x.forEach(function(a){L.push(a.d+' '+pad(a.nom,25)+' '+M(a.v))});
 L=L.map(function(l){return l.replace(/[^\x20-\x7e]/g,"'").replace(/([\\()])/g,'\\$1')});
 var per=52,pg=[];for(var i=0;i<L.length;i+=per)pg.push(L.slice(i,i+per));
 var s='%PDF-1.4\n',of=[],np=pg.length,kids=[];
 function add(i,b){of[i]=s.length;s+=i+' 0 obj\n'+b+'\nendobj\n'}
 for(var k=0;k<np;k++)kids.push((5+2*k)+' 0 R');
 add(1,'<</Type/Catalog/Pages 2 0 R>>');add(2,'<</Type/Pages/Kids['+kids.join(' ')+']/Count '+np+'>>');add(3,'<</Type/Font/Subtype/Type1/BaseFont/Courier>>');
 for(k=0;k<np;k++){var c='BT /F1 10 Tf 40 800 Td 14 TL\n'+pg[k].map(function(l){return '('+l+') Tj T*'}).join('\n')+'\nET';add(4+2*k,'<</Length '+c.length+'>>\nstream\n'+c+'\nendstream');add(5+2*k,'<</Type/Page/Parent 2 0 R/MediaBox[0 0 595 842]/Contents '+(4+2*k)+' 0 R/Resources<</Font<</F1 3 0 R>>>>>>')}
 var n=4+2*np,x=s.length;s+='xref\n0 '+n+'\n0000000000 65535 f \n';for(i=1;i<n;i++)s+=('0000000000'+of[i]).slice(-10)+' 00000 n \n';
 s+='trailer\n<</Size '+n+'/Root 1 0 R>>\nstartxref\n'+x+'\n%%EOF';out('arzon-mebel-hisobot-'+R.m+'.pdf',btoa(s))}
function xe(){var o=mo(),t=o.t,h='<html><head><meta charset="utf-8"></head><body><table border="1"><tr><td colspan="5"><b>Arzon Mebel - hisobot '+R.m+'</b></td></tr><tr><td>Tushum</td><td>'+t.r+'</td></tr><tr><td>Tannarx</td><td>'+t.c+'</td></tr><tr><td>Yalpi foyda</td><td>'+t.g+'</td></tr><tr><td>Xarajat</td><td>'+t.x+'</td></tr><tr><td><b>Sof foyda</b></td><td><b>'+t.n+'</b></td></tr><tr></tr><tr><th>Sana</th><th>Mahsulot</th><th>Soni</th><th>Narx</th><th>Foyda</th><th>Izoh</th></tr>';
 o.s.forEach(function(s){h+='<tr><td>'+s.d+'</td><td>'+E(s.nom)+'</td><td>'+s.q+'</td><td>'+s.pr+'</td><td>'+(s.pr-s.c)*s.q+'</td><td>'+E(s.iz||'')+'</td></tr>'});h+='<tr></tr><tr><th>Sana</th><th>Xarajat</th><th>Summa</th></tr>';
 o.x.forEach(function(a){h+='<tr><td>'+a.d+'</td><td>'+E(a.nom)+'</td><td>'+a.v+'</td></tr>'});out('arzon-mebel-hisobot-'+R.m+'.xls',btoa(unescape(encodeURIComponent(h+'</table></body></html>'))))}
draw();
if('serviceWorker' in navigator&&!(window.Capacitor&&Capacitor.isNativePlatform&&Capacitor.isNativePlatform())){navigator.serviceWorker.register('sw.js').catch(function(){})}
