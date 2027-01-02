// ondel-particles.js — Ambiente de partículas de la portada (diseno Ondel,
// aprobado por Daniel Sanchez Andrade el 2 ene 2027). Canvas fijo de fondo,
// solo en la pagina principal: las particulas forman figuras que mutan en
// ciclo barajado, se disuelven entre una y otra y reaccionan al cursor.
// Sin ningun rotulo, boton ni contador visible asociado.
(function(){
  "use strict";
  var canvas0 = document.getElementById("ondel-particles");
  if(!canvas0) return;
/* ---------- partículas: íconos de las cosas de Daniel, en orden aleatorio ---------- */
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var canvas = document.getElementById("ondel-particles");
  var ctx = canvas.getContext("2d");
  var W = 0, H = 0, DPR = 1;
  function rnd(a,b){ return a + Math.random()*(b-a); }
  function pickW(list){
    var tot=0,i; for(i=0;i<list.length;i++) tot+=list[i].w;
    var r=Math.random()*tot; for(i=0;i<list.length;i++){ r-=list[i].w; if(r<=0) return list[i].fn; }
    return list[list.length-1].fn;
  }
  function buildShape(N, samplers){
    var x=new Float32Array(N), y=new Float32Array(N), s=new Float32Array(N);
    for(var i=0;i<N;i++){ var fn=pickW(samplers); var p=fn(); x[i]=p[0]; y[i]=p[1]; s[i]=p.length>2?p[2]:rnd(.35,1); }
    return {x:x,y:y,s:s};
  }
  function seg(x1,y1,x2,y2,w,sh){
    return function(){ var t=Math.random(); var j=((Math.random()+Math.random())-1)*w; var dx=x2-x1, dy=y2-y1, L=Math.hypot(dx,dy)||1; var nx=-dy/L, ny=dx/L; return [x1+dx*t+nx*j, y1+dy*t+ny*j, sh!=null?sh*rnd(.75,1.15):rnd(.55,1)]; };
  }
  function arc(cx,cy,r,a0,a1,w,sh){
    return function(){ var a=rnd(a0,a1); var rr=r+((Math.random()+Math.random())-1)*w; return [cx+Math.cos(a)*rr, cy+Math.sin(a)*rr, sh!=null?sh*rnd(.75,1.15):rnd(.55,1)]; };
  }
  function disc(cx,cy,r,sh){
    return function(){ var a=rnd(0,Math.PI*2), rr=Math.sqrt(Math.random())*r; return [cx+Math.cos(a)*rr, cy+Math.sin(a)*rr, sh!=null?sh*rnd(.6,1.1):rnd(.3,.85)]; };
  }
  function ring(cx,cy,r,w,sh){ return arc(cx,cy,r,0,Math.PI*2,w,sh); }

  function genHeart(N){
    /* Corazón anatómico: masa ventricular irregular y asimétrica, ancha en la base
       y con el ápex abajo a la izquierda; grandes vasos emergen por arriba. */
    function massInterior(){
      var v=Math.pow(Math.random(),0.85);
      var y=-0.28+v*1.18;
      var cx=0.08-0.28*v;
      var w;
      if(v<0.6) w=0.52-0.12*v+0.05*Math.sin(v*5.2);
      else w=0.45*(1-((v-0.6)/0.4)*0.85);
      var u=(Math.random()*2-1);
      var x=cx+u*w*(0.85+0.15*Math.random());
      if(v<0.12 && Math.abs(x-cx)<0.12) y+=0.06*Math.random();
      return [x,y,0.45+(1-v)*0.25+Math.random()*0.2];
    }
    function massOutline(){
      var pts=[[0.02,-0.32],[0.28,-0.36],[0.48,-0.18],[0.52,0.08],[0.44,0.34],[0.28,0.58],[0.02,0.78],[-0.20,0.90],[-0.32,0.68],[-0.44,0.40],[-0.50,0.10],[-0.46,-0.14],[-0.28,-0.30],[-0.10,-0.26]];
      var i=Math.floor(Math.random()*pts.length);
      var a=pts[i], b=pts[(i+1)%pts.length], t=Math.random();
      var j=((Math.random()+Math.random())-1)*0.035;
      return [a[0]+(b[0]-a[0])*t+j, a[1]+(b[1]-a[1])*t+j*0.6, rnd(0.85,1)];
    }
    function coronary(){
      var t=Math.random();
      return [0.05-0.22*t+((Math.random()+Math.random())-1)*0.04, -0.20+1.0*t, rnd(0.25,0.5)];
    }
    return buildShape(N,[
      {w:44, fn:massInterior},
      {w:20, fn:massOutline},
      {w:5,  fn:coronary},
      {w:8,  fn:disc(0.32,-0.08,0.20,0.6)},
      {w:6,  fn:disc(-0.28,0.18,0.22,0.55)},
      /* aorta ascendente, cayado y descendente */
      {w:7,  fn:seg(0.08,-0.32,0.10,-0.72,0.09,0.95)},
      {w:7,  fn:arc(-0.08,-0.72,0.18,-Math.PI*0.95,-0.05,0.07,0.95)},
      {w:5,  fn:seg(-0.26,-0.72,-0.28,-0.38,0.07,0.85)},
      {w:3,  fn:seg(-0.02,-0.88,-0.02,-1.00,0.035,0.9)},
      {w:3,  fn:seg(0.08,-0.86,0.12,-0.98,0.035,0.9)},
      /* tronco pulmonar que se bifurca a la izquierda */
      {w:7,  fn:seg(-0.16,-0.30,-0.34,-0.58,0.09,0.92)},
      {w:4,  fn:seg(-0.34,-0.58,-0.52,-0.52,0.05,0.85)},
      {w:4,  fn:seg(-0.34,-0.58,-0.44,-0.72,0.05,0.85)},
      /* vena cava superior (derecha, gruesa) e inferior (abajo) */
      {w:8,  fn:seg(0.36,-0.34,0.36,-0.82,0.10,0.95)},
      {w:3,  fn:disc(0.36,-0.82,0.09,0.9)},
      {w:4,  fn:seg(0.30,0.52,0.34,0.78,0.08,0.85)},
      /* venas pulmonares: muñones laterales */
      {w:3,  fn:seg(-0.46,-0.05,-0.62,-0.02,0.05,0.8)},
      {w:3,  fn:seg(0.50,0.02,0.64,0.06,0.05,0.8)}
    ]);
  }
  function genAntibody(N){
    return buildShape(N,[
      {w:20, fn:seg(0,.92,0,.08,.11,.95)},
      {w:20, fn:seg(0,.08,-.58,-.62,.11,.95)},
      {w:20, fn:seg(0,.08,.58,-.62,.11,.95)},
      {w:8,  fn:seg(-.58,-.62,-.72,-.86,.09,1)},
      {w:8,  fn:seg(.58,-.62,.72,-.86,.09,1)},
      {w:14, fn:ring(0,.02,.96,.025,.4)},
      {w:10, fn:disc(-.66,-.78,.11,.9)},
      {w:10, fn:disc(.66,-.78,.11,.9)}
    ]);
  }
  function genNeuron(N){
    /* UNA neurona anatómica: soma irregular con núcleo, dendritas que se
       ramifican varias veces afinándose, y un axón largo mielinizado
       que termina en botones sinápticos. */
    var samplers=[];
    function somaRad(a){ return 0.23*(0.86+0.18*Math.sin(a*3+1.2)+0.08*Math.sin(a*5)); }
    samplers.push({w:20, fn:function(){
      var a=rnd(0,Math.PI*2), rr=Math.sqrt(Math.random()), rad=somaRad(a);
      return [-0.18+Math.cos(a)*rad*rr, -0.02+Math.sin(a)*rad*rr*0.92, rnd(.5,.9)];
    }});
    samplers.push({w:9, fn:function(){
      var a=rnd(0,Math.PI*2), rad=somaRad(a);
      return [-0.18+Math.cos(a)*rad, -0.02+Math.sin(a)*rad*0.92, rnd(.85,1)];
    }});
    samplers.push({w:6, fn:disc(-0.19,-0.03,0.095,0.95)});
    samplers.push({w:3, fn:disc(-0.19,-0.03,0.038,1)});
    function addBranch(x,y,ang,len,wid,depth,wgt){
      var x2=x+Math.cos(ang)*len, y2=y+Math.sin(ang)*len;
      (function(sx,sy,ex,ey){
        samplers.push({w:wgt, fn:seg(sx,sy,ex,ey,wid, depth>=3?0.95:0.75)});
      })(x,y,x2,y2);
      if(depth<=0){ samplers.push({w:2, fn:disc(x2,y2,0.02,0.8)}); return; }
      if(Math.random()<0.78){
        addBranch(x2,y2,ang+rnd(0.25,0.55), len*rnd(0.62,0.78), wid*0.68, depth-1, wgt*0.7);
        addBranch(x2,y2,ang-rnd(0.25,0.55), len*rnd(0.62,0.78), wid*0.68, depth-1, wgt*0.7);
      } else {
        addBranch(x2,y2,ang+rnd(-0.3,0.3), len*0.75, wid*0.7, depth-1, wgt*0.7);
      }
    }
    var roots=[[-0.30,-0.16,-2.25],[-0.36,-0.06,-3.05],[-0.32,0.12,2.55],[-0.12,-0.22,-1.35],[-0.08,0.20,1.55],[-0.38,0.04,3.14]];
    roots.forEach(function(r){ addBranch(r[0],r[1],r[2], rnd(0.22,0.30), 0.055, 3, 9); });
    /* cono axónico y segmento inicial */
    samplers.push({w:7, fn:seg(-0.02,0.04,0.22,0.12,0.045,0.85)});
    /* vainas de mielina: segmentos gruesos separados por nodos de Ranvier */
    var sheaths=[[0.26,0.13,0.44,0.19],[0.50,0.21,0.67,0.28],[0.73,0.30,0.89,0.38]];
    sheaths.forEach(function(s){
      samplers.push({w:11, fn:seg(s[0],s[1],s[2],s[3],0.085,1)});
      samplers.push({w:5,  fn:seg(s[0],s[1],s[2],s[3],0.028,0.6)});
    });
    samplers.push({w:2, fn:disc(0.47,0.20,0.028,1)});
    samplers.push({w:2, fn:disc(0.70,0.29,0.028,1)});
    /* arborización terminal con botones sinápticos */
    samplers.push({w:5, fn:seg(0.89,0.38,0.96,0.40,0.025,0.8)});
    function addTerminal(ang,len){
      var x2=0.96+Math.cos(ang)*len, y2=0.40+Math.sin(ang)*len;
      samplers.push({w:5, fn:seg(0.96,0.40,x2,y2,0.022,0.8)});
      samplers.push({w:5, fn:disc(x2,y2,0.045,1)});
    }
    addTerminal(-0.55,0.14); addTerminal(0.05,0.15); addTerminal(0.60,0.14); addTerminal(1.05,0.11);
    return buildShape(N,samplers);
  }
  function genDNA(N){
    function strand(phase){
      return function(){ var yy=rnd(-.96,.96); var xx=Math.sin(yy*4.4+phase)*.46; var depth=(Math.cos(yy*4.4+phase)+1)/2; return [xx,yy,.3+depth*.7]; };
    }
    var samplers=[{w:36,fn:strand(0)},{w:36,fn:strand(Math.PI)}];
    for(var rI=0;rI<7;rI++){
      (function(yy){
        var x1=Math.sin(yy*4.4)*.46, x2=Math.sin(yy*4.4+Math.PI)*.46;
        samplers.push({w:5, fn:seg(x1,yy,x2,yy,.02,.55)});
      })(-0.84 + rI*0.28);
    }
    return buildShape(N,samplers);
  }
  function genScales(N){
    return buildShape(N,[
      {w:14, fn:seg(-.82,-.58,.82,-.58,.045,.95)},
      {w:16, fn:seg(0,-.58,0,.68,.055,.95)},
      {w:8,  fn:seg(-.38,.78,.38,.78,.05,.9)},
      {w:6,  fn:seg(-.2,.68,.2,.68,.04,.85)},
      {w:6,  fn:disc(0,-.72,.09,1)},
      {w:5,  fn:seg(0,-.68,0,-.58,.04,.9)},
      {w:7,  fn:seg(-.68,-.58,-.88,-.02,.02,.7)},
      {w:7,  fn:seg(-.68,-.58,-.48,-.02,.02,.7)},
      {w:10, fn:arc(-.68,.02,.22,0,Math.PI,.045,.9)},
      {w:7,  fn:seg(.68,-.58,.48,-.02,.02,.7)},
      {w:7,  fn:seg(.68,-.58,.88,-.02,.02,.7)},
      {w:10, fn:arc(.68,.02,.22,0,Math.PI,.045,.9)}
    ]);
  }
  function genMicroscope(N){
    return buildShape(N,[
      {w:20, fn:seg(.22,-.88,-.22,.02,.11,.95)},
      {w:8,  fn:seg(.22,-.88,.34,-.98,.06,.9)},
      {w:8,  fn:seg(-.22,.02,-.3,.16,.07,.9)},
      {w:14, fn:seg(.34,-.34,.4,.62,.07,.9)},
      {w:10, fn:seg(-.52,.28,.18,.28,.04,.85)},
      {w:10, fn:seg(-.68,.76,.52,.76,.06,.95)},
      {w:8,  fn:seg(.4,.62,.4,.76,.05,.85)},
      {w:8,  fn:disc(.48,.18,.1,.85)},
      {w:6,  fn:disc(-.18,.28,.06,1)},
      {w:6,  fn:seg(-.05,-.42,.12,-.2,.025,.6)}
    ]);
  }
  function genSenate(N){
    var samplers=[
      {w:16, fn:arc(0,-.28,.36,Math.PI,Math.PI*2,.03,.95)},
      {w:6,  fn:disc(0,-.28,.07,1)},
      {w:6,  fn:seg(0,-.72,0,-.64,.03,.9)},
      {w:12, fn:seg(-.88,-.18,.88,-.18,.045,.95)},
      {w:10, fn:seg(-.72,-.34,0,-.18,.03,.8)},
      {w:10, fn:seg(.72,-.34,0,-.18,.03,.8)},
      {w:10, fn:seg(-.92,.62,.92,.62,.04,.9)},
      {w:8,  fn:seg(-.98,.8,.98,.8,.04,.9)}
    ];
    [-.68,-.34,0,.34,.68].forEach(function(cx){
      samplers.push({w:11, fn:seg(cx,-.1,cx,.56,.055,.9)});
    });
    return buildShape(N,samplers);
  }

  var isMobile = window.matchMedia("(max-width: 760px)").matches;
  var N = isMobile ? 2400 : 4200;
  var shapes = [genHeart(N), genAntibody(N), genNeuron(N), genDNA(N), genScales(N), genMicroscope(N), genSenate(N)];
  function shuffled(shape){
    var idx=[]; for(var i=0;i<N;i++) idx.push(i);
    for(var i=N-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1)); var t=idx[i]; idx[i]=idx[j]; idx[j]=t; }
    var x=new Float32Array(N), y=new Float32Array(N), s=new Float32Array(N);
    for(var k=0;k<N;k++){ x[k]=shape.x[idx[k]]; y[k]=shape.y[idx[k]]; s[k]=shape.s[idx[k]]; }
    return {x:x,y:y,s:s};
  }
  shapes = shapes.map(shuffled);

  var px=new Float32Array(N), py=new Float32Array(N);
  var seed=new Float32Array(N), scatX=new Float32Array(N), scatY=new Float32Array(N), psz=new Float32Array(N);
  for(var i=0;i<N;i++){ seed[i]=rnd(0,Math.PI*2); var a=rnd(0,Math.PI*2), m=rnd(.1,.5); scatX[i]=Math.cos(a)*m; scatY[i]=Math.sin(a)*m; psz[i]=rnd(.7,1.9); }

  function lerp(a,b,t){ return a+(b-a)*t; }
  function shadeColor(t){
    var stops=[[38,84,160],[64,130,220],[110,175,245],[170,205,250],[215,232,255],[255,255,255]];
    var f=t*(stops.length-1), k=Math.min(stops.length-2, Math.floor(f)), u=f-k;
    return [Math.round(lerp(stops[k][0],stops[k+1][0],u)), Math.round(lerp(stops[k][1],stops[k+1][1],u)), Math.round(lerp(stops[k][2],stops[k+1][2],u))];
  }
  var sprites=[];
  for(var b=0;b<6;b++){
    var c=shadeColor(b/5), cv=document.createElement("canvas"); cv.width=cv.height=32;
    var g=cv.getContext("2d");
    var grad=g.createRadialGradient(16,16,0,16,16,16);
    grad.addColorStop(0,"rgba("+c[0]+","+c[1]+","+c[2]+",1)");
    grad.addColorStop(0.4,"rgba("+c[0]+","+c[1]+","+c[2]+",.85)");
    grad.addColorStop(1,"rgba("+c[0]+","+c[1]+","+c[2]+",0)");
    g.fillStyle=grad; g.fillRect(0,0,32,32);
    sprites.push(cv);
  }

  function stageFor(idx){
    if(isMobile) return {fx:.5,fy:.34,sc:.30};
    var pos=[{fx:.84,fy:.44,sc:.34},{fx:.13,fy:.46,sc:.34},{fx:.85,fy:.46,sc:.35},{fx:.13,fy:.44,sc:.33},{fx:.84,fy:.46,sc:.35},{fx:.85,fy:.46,sc:.34},{fx:.13,fy:.44,sc:.35}];
    return pos[idx]||pos[0];
  }

  var mouse={x:-9999,y:-9999};
  window.addEventListener("pointermove", function(e){ mouse.x=e.clientX; mouse.y=e.clientY; }, {passive:true});
  window.addEventListener("pointerleave", function(){ mouse.x=-9999; mouse.y=-9999; });

  function resize(){
    DPR = Math.min(window.devicePixelRatio||1, 1.6);
    W = window.innerWidth; H = window.innerHeight;
    canvas.width = W*DPR; canvas.height = H*DPR;
    ctx.setTransform(DPR,0,0,DPR,0,0);
    isMobile = W<=760;
  }
  window.addEventListener("resize", resize);
  resize();

  /* ciclo aleatorio: se forma, se sostiene, se disuelve y muta a la siguiente */
  function shuffledOrder(first){
    var arr=[]; for(var i=0;i<7;i++) arr.push(i);
    for(var i=arr.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1)); var t=arr[i]; arr[i]=arr[j]; arr[j]=t; }
    if(first!=null){ var k=arr.indexOf(first); var tmp=arr[0]; arr[0]=arr[k]; arr[k]=tmp; }
    return arr;
  }
  var HOLD = reduced ? 5200 : 3600;
  var TRANS = reduced ? 1 : 2100;
  var order = shuffledOrder(0);
  var orderPos = 0;
  var curShape = order[0];
  var nextShape = order[1];
  var cycleStart = performance.now();
  var st0 = stageFor(curShape);
  for(var i2=0;i2<N;i2++){ px[i2]=st0.fx*W + shapes[curShape].x[i2]*st0.sc*H; py[i2]=st0.fy*H + shapes[curShape].y[i2]*st0.sc*H; }

  function frame(now){
    var t = now*0.001;
    var elapsed = now - cycleStart;
    var blend = 0;
    if(reduced){
      if(elapsed >= HOLD){ curShape = nextShape; orderPos++; if(orderPos>=order.length-1){ order=shuffledOrder(curShape); orderPos=0; } nextShape = order[orderPos+1]; cycleStart = now; }
    } else if(elapsed >= HOLD + TRANS){
      curShape = nextShape;
      orderPos++;
      if(orderPos >= order.length-1){ order = shuffledOrder(curShape); orderPos = 0; }
      nextShape = order[orderPos+1];
      cycleStart = now;
      blend = 0;
    } else if(elapsed >= HOLD){
      var u = (elapsed - HOLD)/TRANS;
      blend = u*u*(3-2*u);
    }
    var dissolve = Math.sin(Math.min(1,Math.max(0,blend))*Math.PI);
    var A = shapes[curShape], B = shapes[nextShape];
    var sA = stageFor(curShape), sB = stageFor(nextShape);
    var fx = lerp(sA.fx, sB.fx, blend), fy = lerp(sA.fy, sB.fy, blend), sc = lerp(sA.sc, sB.sc, blend);
    var breathe = reduced ? 1 : 1 + Math.sin(t*0.55)*0.016;
    var cxp = fx*W, cyp = fy*H, unit = sc*H*breathe;
    ctx.clearRect(0,0,W,H);
    var R = 120, R2 = R*R;
    for(var i=0;i<N;i++){
      var tx = cxp + (lerp(A.x[i], B.x[i], blend) + scatX[i]*dissolve) * unit;
      var ty = cyp + (lerp(A.y[i], B.y[i], blend) + scatY[i]*dissolve) * unit;
      if(!reduced){
        tx += Math.sin(t*0.9 + seed[i])*2.1;
        ty += Math.cos(t*0.7 + seed[i]*1.7)*2.1;
      }
      var dx = px[i]-mouse.x, dy = py[i]-mouse.y, d2 = dx*dx+dy*dy;
      if(d2 < R2 && d2 > 0.01){
        var d = Math.sqrt(d2), f = (1 - d/R) * 30;
        tx += (dx/d)*f; ty += (dy/d)*f;
      }
      var k = reduced ? 1 : 0.075;
      px[i] += (tx-px[i])*k; py[i] += (ty-py[i])*k;
      var sh = Math.round(Math.min(1, Math.max(0, lerp(A.s[i], B.s[i], blend))) * 5);
      var sz = psz[i] * (isMobile? 4.4 : 5.4);
      ctx.drawImage(sprites[sh], px[i]-sz/2, py[i]-sz/2, sz, sz);
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
