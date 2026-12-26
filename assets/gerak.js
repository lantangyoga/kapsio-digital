(function(){
  if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  var D=document,S=D.getElementById('cerita');if(!S)return;
  var $=function(q){return S.querySelector(q)},$$=function(q){return [].slice.call(S.querySelectorAll(q))};
  var pita=D.querySelector('.pita>div'),lk=D.querySelector('.lk'),ai=D.querySelector('.ai ul'),cap=$$('.tiga>div:not(.rel)'),rel=$$('.rel i'),kotak=$('.kotak'),pang=$('.panggung');
  var telp=$('.telp'),reel=$('.reel'),sel=$$('.sel'),hitam=$('.hitam'),kam=$('.kamera'),jam=$('.kamera b'),klip=$$('.reel img'),kopi=$$('.situs img'),potong=$('.potong'),jarum=$('.jarum'),thp=$$('.tahap i'),tahap=$('.tahap'),situs=$('.situs'),kertas=$('.kertas'),garis=$$('.kertas p'),t1=$('.t1'),t2=$('.t2'),iklan=$('.iklan'),em=$('.iklan em'),psn=$$('.pesan'),lap=$('.laptop'),gl=$('.laptop span');
  var hidup=true,p=0,x=0,jadwal=0;
  var A=.52,B=.78,L=B-A; // batas langkah: konten, iklan, website
  function j(a,b){return Math.max(0,Math.min(1,(p-a)/(b-a)))}
  function h(t){return t*t*(3-2*t)}
  function s(a,b){return h(j(a,b))}
  function camp(a,b,t){return a+(b-a)*t}
  function set(e,tr,o){e.style.transform=tr;if(o!=null){e.style.opacity=o;e.style.visibility=o<=0?'hidden':'visible'}}
  function muncul(e,a,b){var t=s(a,a+.035),k=s(b,b+.04);set(e,'translateY('+(1-t)*34+'px) scale('+(.8+.2*t)+')',t*(1-k))}
  function warna(a,b,t){return 'rgb('+a.map(function(v,i){return Math.round(camp(v,b[i],t))})+')'}
  function ukur(){var r=pang.getBoundingClientRect();if(r.width)kotak.style.setProperty('--s',Math.min(1.12,r.width/470,r.height/590))}
  function gambar(){
    // langkah 1: skrip diketik, shooting, editing, lalu tayang di feed
    var tl=[[.004,.022],[.023,.035],[.04,.06],[.062,.082],[.088,.108]];
    garis.forEach(function(g,i){var t=j(tl[i][0],tl[i][1]);g.style.clipPath='inset(0 '+(100-t*100)+'% 0 0)';g.classList.toggle('ketik',t>0&&t<1)});
    var m=s(.13,.18);set(kertas,'translateY('+-m*90+'px) rotate('+camp(-3,-7,m)+'deg) scale('+camp(1,.8,m)+')',1-m);
    var e1=s(.285,.32)*(1-s(.43,.46)),f=s(.45,.49),ed=j(.315,.43),kk=p<.285?2:p<.43?Math.min(5,Math.floor(ed*6)):0;
    klip.forEach(function(e,i){e.style.opacity=i===kk?1:0});
    klip[2].style.transform=p<.285?'scale('+camp(1.24,1.34,j(.17,.285))+')':'';
    reel.style.left=77*f+'px';reel.style.top=237*f+'px';reel.style.width=camp(230,76,f)+'px';reel.style.height=camp(409,117,f)+'px';
    hitam.style.opacity=1-s(.45,.47);
    set(kam,'',1-s(.275,.295));var dt=Math.floor(j(.18,.285)*8);jam.dataset.d='00:0'+dt
    set(potong,'translateY('+(1-e1)*120+'px)',e1);jarum.style.transform='translateX('+ed*417+'px)';
    var ts=p<.15?0:p<.3?1:p<.445?2:3;thp.forEach(function(e,i){e.classList.toggle('on',i===ts)});set(tahap,'',1-s(A-.01,A+.02));
    sel.forEach(function(e,i){var t=s(.465+i*.003,.485+i*.003);set(e,'scale('+(.7+.3*t)+')',t)});
    muncul(t1,.488,A-.012);
    // langkah 2: konten diiklankan, chat masuk
    var a=s(A,A+.07),b=s(B-.02,B+.06),w=s(B+.02,B+.1);
    var dx=a*(1-b)*-104+w*142,dy=a*(1-b)*-6+w*66,ry=a*(1-b)*22,sk=1-a*(1-b)*.12-w*.3;
    set(telp,'translate('+dx+'px,'+(dy+(1-m)*90-e1*70)+'px) rotateY('+ry+'deg) scale('+(sk*(1-e1*.27))+')',m);telp.style.zIndex=w>.5?4:2;
    set(iklan,'translate('+((1-a)*260+b*260)+'px,'+(1-a)*40+'px) rotate('+((1-a)*9+b*7)+'deg)',Math.min(1,a*2)*(1-b));
    var kt=s(A+.33*L,A+.38*L)*(1-s(A+.38*L,A+.43*L));em.style.transform='scale('+(1-kt*.08)+')';em.style.filter='brightness('+(1-kt*.18)+')';
    psn.forEach(function(e,i){muncul(e,A+(.43+i*.1)*L,B-.03)});
    muncul(t2,A+.73*L,B-.03);
    // langkah 3: website perusahaan
    situs.style.opacity=w; 
    gl.style.transform='translateY('+-292*(s(B+.1,B+.125)+s(B+.155,B+.18))+'px)';
    var kp=p<B+.11?0:p<B+.16?1:2;kopi.forEach(function(e,i){e.style.opacity=i<=kp?1:0});
    set(lap,'translateY('+(1-w)*330+'px) scale('+camp(.86,1,w)+')',Math.min(1,w*1.6));
    S.style.setProperty('--bg',p<(A+B)/2?warna([255,255,255],[233,238,255],a):warna([233,238,255],[255,246,200],w));
    var n=p<A?0:p<B?1:2;cap.forEach(function(c,i){c.classList.toggle('on',i===n);c.classList.toggle('lewat',i<n)});
    [[0,A],[A,B],[B,1]].forEach(function(r,i){rel[i].style.setProperty('--i',j(r[0],r[1]))});
  }
  function target(){var r=S.getBoundingClientRect();return Math.max(0,Math.min(1,-r.top/Math.max(1,r.height-innerHeight)))}
  function langkah(){
    jadwal=0;if(!hidup)return;
    var t=target(),y=scrollY,lagi=false;
    if(Math.abs(t-p)>.0004){p+=(t-p)*.16;lagi=true}else p=t;
    gambar();
    if(pita){if(Math.abs(y-x)>.4){x+=(y-x)*.16;lagi=true}else x=y;var sisa=pita.scrollWidth-innerWidth;pita.style.transform='translateX('+-Math.min(sisa,40+x*.85)+'px)'}
    [lk,ai].forEach(function(u){if(!u)return;var q=u.getBoundingClientRect(),v=Math.max(0,Math.min(1,(innerHeight*.72-q.top)/q.height));u.style.setProperty('--g',v);[].forEach.call(u.children,function(l,i){l.classList.toggle('on',v>i/u.children.length*.86+.03)})});
    if(lagi)minta();
  }
  function minta(){if(!jadwal)jadwal=requestAnimationFrame(langkah)}
  // angka naik satu kali saat pertama terlihat
  var angka=[].slice.call(D.querySelectorAll('.kpi b')).filter(function(e){return /\d/.test(e.textContent)}).map(function(e){return {e:e,t:e.textContent}});
  var io='IntersectionObserver' in window?new IntersectionObserver(function(l){l.forEach(function(o){if(!o.isIntersecting)return;io.unobserve(o.target);var a=angka.filter(function(k){return k.e===o.target})[0],c=a.t.match(/[\d.,]*\d/)[0],d=(c.split(',')[1]||'').length,n=parseFloat(c.replace(/\./g,'').replace(',','.')),m0=performance.now();
    (function l2(w){if(!hidup)return;var t=Math.min(1,Math.max(0,(w-m0)/1000)),v=n*(1-Math.pow(1-t,3));a.e.textContent=t<1?a.t.replace(c,v.toLocaleString('id-ID',{minimumFractionDigits:d,maximumFractionDigits:d})):a.t;if(t<1)requestAnimationFrame(l2)})(m0)})},{threshold:.6}):null;
  if(io)angka.forEach(function(a){io.observe(a.e)});
  function mati(){hidup=false;angka.forEach(function(a){a.e.textContent=a.t});S.classList.remove('jalan');D.body.classList.remove('gulir');if(pita)pita.style.transform=''}
  // mode edit: semua gerakan berhenti supaya tulisan gampang diketik
  new MutationObserver(function(){if(hidup&&D.body.classList.contains('sunting'))mati()}).observe(D.body,{attributes:true,attributeFilter:['class']});
  if(D.body.classList.contains('sunting'))return;
  S.classList.add('jalan');D.body.classList.add('gulir');ukur();p=target();x=scrollY;
  addEventListener('scroll',minta,{passive:true});addEventListener('resize',function(){ukur();minta()});addEventListener('load',function(){ukur();minta()});minta();
})();
