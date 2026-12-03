/*! Gerado a partir de dashboard/components/shark_tank_entry.js com esbuild.
 * Inclui asciify-engine 4.34.1 (MIT, https://github.com/ayangabryl/asciify-engine). Licenca em dashboard/components/LICENSE-asciify-engine.txt */
var es=Object.defineProperty;var jr=(e,t)=>()=>(e&&(t=e(e=0)),t);var ts=(e,t)=>{for(var n in t)es(e,n,{get:t[n],enumerable:!0})};var Ei={};ts(Ei,{default:()=>ns});var ns,Ti=jr(()=>{ns=`"use strict";(()=>{var Oe=self,Ee={width:0,height:0,left:0,top:0,hidden:!1,reducedMotion:!1,darkScheme:!1};for(let e of["HTMLElement","HTMLImageElement","HTMLVideoElement","HTMLCanvasElement","Element"])typeof Oe[e]!="function"&&(Oe[e]=class{});var Hn=e=>({addEventListener(t,n){e.has(t)||e.set(t,new Set),e.get(t).add(n)},removeEventListener(t,n){e.get(t)?.delete(n)}}),Wr=(e,t,n)=>{for(let a of[...e.get(t)??[]])a(n)},uo=new Map,Xn={...Hn(uo),load:()=>Promise.resolve([]),check:()=>!0,ready:Promise.resolve(),announce(e){Wr(uo,"loadingdone",Object.assign(new Event("loadingdone"),{fontfaces:[{family:e}]}))}},zn=new Map;Oe.document={...Hn(zn),get hidden(){return Ee.hidden},fonts:Xn,documentElement:null,body:null,createElement(e){if(e==="canvas")return new OffscreenCanvas(1,1);throw new Error(\`A glyph field in a worker cannot create a <\${e}>.\`)}};var qn=e=>{Ee.hidden=e,Wr(zn,"visibilitychange",new Event("visibilitychange"))};Oe.window=self;typeof Oe.devicePixelRatio!="number"&&(Oe.devicePixelRatio=1);var Nn=new Map,fo=e=>/reduced-motion/.test(e)?Ee.reducedMotion:/color-scheme:\\s*dark/.test(e)?Ee.darkScheme:!1;Oe.matchMedia=e=>{let t=Nn.get(e);t||Nn.set(e,t={matches:fo(e),events:new Map});let n=t;return{media:e,get matches(){return n.matches},...Hn(n.events)}};var Vn=(e,t)=>{Ee.reducedMotion=e,Ee.darkScheme=t;for(let[n,a]of Nn){let i=fo(n);i!==a.matches&&(a.matches=i,Wr(a.events,"change",Object.assign(new Event("change"),{matches:i,media:n})))}},Or=new Set;Oe.ResizeObserver=class{constructor(e){this.callback=e}observe(){Or.add(this.callback)}unobserve(){Or.delete(this.callback)}disconnect(){Or.delete(this.callback)}};var Br=new Set,jn=null,ho=!0;Oe.IntersectionObserver=class{constructor(e){this.callback=e}observe(e){jn=e,Br.add(this.callback),queueMicrotask(()=>this.callback([{target:e,isIntersecting:ho}]))}unobserve(){Br.delete(this.callback)}disconnect(){Br.delete(this.callback)}};var $n=(e,t,n,a)=>{let i=e!==Ee.width||t!==Ee.height;if(Object.assign(Ee,{width:e,height:t,left:n,top:a}),i)for(let l of[...Or])l([{target:jn}])},Kn=e=>{ho=e;for(let t of[...Br])t([{target:jn,isIntersecting:e}])},mo=(e,t)=>{if(e==="pointerleave"){Wr(zn,"pointerleave",new Event("pointerleave"));return}let n=Object.assign(new Event(e),t,{composedPath:()=>[]});Oe.dispatchEvent(n)};typeof Oe.requestAnimationFrame!="function"&&(Oe.requestAnimationFrame=e=>setTimeout(()=>e(performance.now()),16),Oe.cancelAnimationFrame=e=>clearTimeout(e));function po(e){let t=e;return Object.defineProperties(t,{clientWidth:{get:()=>Ee.width,configurable:!0},clientHeight:{get:()=>Ee.height,configurable:!0},ownerDocument:{value:void 0,configurable:!0}}),t.getBoundingClientRect=()=>({left:Ee.left,top:Ee.top,x:Ee.left,y:Ee.top,width:Ee.width,height:Ee.height,right:Ee.left+Ee.width,bottom:Ee.top+Ee.height}),t.setAttribute=()=>{},t.removeAttribute=()=>{},t.dataset={},t.style={},e}var Yn=e=>Object.keys(e.params);function go(e){if(!e.length)return null;let t=e.map((l,c)=>{let o=Yn(l);return\`struct Fx\${c}Params{\${o.length?o.map(f=>\`float \${f};\`).join(""):"float unused;"}};\`}).join(\`
\`),n=(l,c)=>{let o=Yn(l),f=o.length?o.map((d,m)=>\`uFx[\${c*2+(m>>2)}].\${"xyzw"[m&3]}\`).join(","):"0.";return\`Fx\${c}Params params=Fx\${c}Params(\${f});\`},a={displace:["vec2 at=sampleAt;","sampleAt=at;"],shade:["vec3 color=rgb;vec3 ink=fxInk;float inkAmount=fxInkAmount;float glyph=fxGlyph;","fxInk=ink;fxInkAmount=inkAmount;fxGlyph=glyph;"]},i=l=>e.map((c,o)=>c[l]?\`{// effect "\${c.name}"
\${n(c,o)}\${a[l][0]}
\${c[l]}
\${a[l][1]}}\`:"").filter(Boolean).join(\`
\`);return{declarations:\`uniform vec4 uFx[8];
uniform vec4 uFxPointer;
uniform float uFxTime;
\${t}\`,displace:i("displace"),shade:i("shade")}}function bo(e,t=new Float32Array(32)){return t.fill(0),e.slice(0,4).forEach((n,a)=>{Yn(n).forEach((i,l)=>{t[a*8+l]=n.params[i]})}),t}var zi={none:3,flow:1,orb:2,drift:4,swell:5,caustics:6,contour:7,aurora:8,ripple:9,halo:10,interference:11,mesh:12,cascade:13,constellation:14},vo=e=>zi[e]??3,yo=\`#version 300 es
void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0.,1.);}\`,Eo=e=>e?\`
const float VSCALE=6.;
vec4 decodeFluid(vec4 t){return vec4((t.xy*2.-1.)*VSCALE,t.z,t.w);}
vec4 encodeFluid(vec4 v){return vec4(clamp(v.xy/VSCALE*.5+.5,0.,1.),clamp(v.z,0.,1.),1.);}\`:\`
vec4 decodeFluid(vec4 t){return t;}
vec4 encodeFluid(vec4 v){return vec4(v.xyz,1.);}\`,Mo=e=>\`#version 300 es
precision highp float;
precision highp sampler2D;
uniform sampler2D uPrevious;
uniform vec2 uSize;
uniform float uAspect, uDt, uDecay, uEnergyDecay, uRadius, uSplat;
uniform vec2 uFrom, uTo, uForce;
out vec4 outColor;
\${Eo(e)}
float segment(vec2 p,vec2 a,vec2 b){vec2 pa=p-a,ba=b-a;float h=clamp(dot(pa,ba)/max(dot(ba,ba),1e-8),0.,1.);return length(pa-ba*h);}
void main(){
  vec2 uv=gl_FragCoord.xy/uSize;
  vec4 here=decodeFluid(texture(uPrevious,uv));
  vec4 state=decodeFluid(texture(uPrevious,uv-uDt*here.xy*vec2(1./uAspect,1.)));
  state.xy*=exp(-uDt*uDecay);
  state.z*=exp(-uDt*uEnergyDecay);
  if(uSplat>.5){
    vec2 scale=vec2(uAspect,1.);
    float d=segment(uv*scale,uFrom*scale,uTo*scale);
    float g=exp(-d*d/(uRadius*uRadius));
    state.xy+=uForce*g;
    state.z=min(1.,state.z+g*min(1.,length(uForce)*.5+.08));
  }
  float speed=length(state.xy);
  if(speed>5.)state.xy*=5./speed;
  outColor=encodeFluid(state);
}\`,qi=e=>\`#version 300 es
precision highp float;
precision highp sampler2D;
uniform sampler2D uSource, uFluid;
uniform vec2 uResolution, uCell;
uniform float uCount, uBlend;
const float BAYER[16]=float[16](0.,8.,2.,10.,12.,4.,14.,6.,3.,11.,1.,9.,15.,7.,13.,5.);
uniform vec3 uRamp[6];
uniform float uRampCount;
// The gradient map: the tone run through the ramp's stops, evenly spaced, faintest first.
vec3 rampAt(float t){
  float x=clamp(t,0.,1.)*(uRampCount-1.);
  int i=int(min(floor(x),uRampCount-2.));
  vec3 a=uRamp[0],b=uRamp[1];
  for(int k=1;k<5;k++)if(k==i){a=uRamp[k];b=uRamp[k+1];}
  return mix(a,b,clamp(x-float(i),0.,1.));
}
uniform vec4 uSourceMap;
uniform int uScene;
uniform vec3 uInk, uHighlight;
uniform vec4 uBackground;
uniform float uBrightness, uContrast, uGamma, uInvert, uVignette, uSourceColor;
uniform float uRefraction, uGlow, uTime, uDrift, uFluidOn, uLod, uSaturation, uBackdrop, uShade, uHighlightAuto, uFluidMode;
uniform vec2 uFluidTexel;
uniform int uHoverMode;
uniform vec3 uLight;
uniform vec3 uTrail[12];
uniform float uLightRadius, uLightGain, uClock, uFlicker, uTrailAmount;
uniform sampler2D uTrailMap, uScope;
uniform float uScopeMode;
uniform vec2 uLevels;
// A moving source's levels, measured on the GPU (field-measure.ts), when uLevelsFromMap is set.
uniform sampler2D uLevelMap;
uniform float uLevelsFromMap;
// Shape sampling: each cell read in 3 by 5 parts and matched to the glyphs' own ink in those parts (see GlyphFieldOptions.sample).
uniform float uShapeOn, uShapeLod, uShapeTone, uShapeWindow, uShapeGate;
uniform sampler2D uShapes;
uniform int uMark;
uniform float uScale, uClearFeather, uClearShape, uOrder, uClearPointer;
// Text order by rows: each word's first glyph index and length, and how many words there are (0 reads the charset as one stream).
uniform vec2 uWords[8];
uniform float uWordCount;
uniform vec4 uClear;
uniform vec4 uPulse[4];
uniform sampler2D uTapMap;
uniform float uTapOn;
uniform sampler2D uClearMap;
uniform float uClearMapOn, uClearBend;
uniform vec2 uClearTexel;
layout(location=0) out vec4 outInk;
layout(location=1) out vec4 outUnder;
// The cell's light for bloom: its ink weighted by its tone, empty where the cell is blank. Only kept when bloom is on.
layout(location=2) out vec4 outGlow;
\${Eo(e)}
float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p),u=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),u.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),u.x),u.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*noise(p);p=p*2.03+vec2(1.7,9.2);a*=.5;}return v;}
vec3 generated(vec2 uv,float aspect){
  vec2 p=(uv-.5)*vec2(aspect,1.)*uScale;
  if(uScene==1){
    float t=uTime*.08;
    vec2 q=vec2(fbm(p*1.6+t),fbm(p*1.6-t+3.1));
    return vec3(smoothstep(.28,.86,fbm(p*1.8+q*1.6+vec2(t*.6,-t*.4))));
  }
  if(uScene==2){
    float r=.36,d=length(p),a=uTime*.25;
    vec3 l=normalize(vec3(cos(a)*.8,.55,sin(a)*.6+.6));
    if(d<r){
      vec3 n=normalize(vec3(p.x,-p.y,sqrt(r*r-d*d)));
      float diffuse=max(dot(n,l),0.),rim=pow(1.-n.z,2.5);
      float lon=atan(n.x,n.z)+uTime*.35,lat=asin(clamp(n.y,-1.,1.));
      float bands=.5+.25*sin(lat*14.)+.25*sin(lon*6.);
      return vec3(clamp(diffuse*.85+rim*.5+bands*.12,0.,1.));
    }
    return vec3(exp(-pow((d-r)*9.,2.))*.35);
  }
  if(uScene==4){
    // Drift: a few broad lobes that wander slowly. Built for halftone, where large soft shapes read best.
    float t=uTime*.045;
    vec2 q=p*1.15;
    vec2 w=vec2(fbm(q*.7+vec2(t,-t*.7)),fbm(q*.7+vec2(4.3-t*.8,t+1.7)));
    float n=fbm(q+w*1.3+vec2(t*.4,t*.25));
    return vec3(smoothstep(.36,.74,n));
  }
  if(uScene==5){
    // Swell: three crossing swells, the second bent by the first, so crests roll diagonally instead of pooling.
    float t=uTime;
    float s=sin((dot(p,vec2(.94,.33))/.95-t/9.)*6.2831853);
    float c=sin((dot(p,vec2(.6,-.8))/.58-t/13.)*6.2831853+s*.9);
    float k=sin((dot(p,vec2(-.29,.96))/.36+t/17.)*6.2831853);
    return vec3(smoothstep(.3,.9,.5+.5*(s*.5+c*.35+k*.15)));
  }
  // The kit's background scenes. Each starts a little way in, so a reduced-motion still is already composed.
  float t=uTime+40.,px=uCell.y/uResolution.y*uScale;
  if(uScene==6){
    // Caustics: light focused by a moving water surface. Two layers of warped sine waves drift against each other; each draws
    // smooth filaments along its zero line, about a character wide. Where they cross the light lifts a little, never to a blot.
    float tt=t*.12,a=0.,b=0.;
    for(int l=0;l<2;l++){
      float f=float(l),sc=5.4+f*2.4;
      vec2 q=(l==0?p:mat2(.8,-.6,.6,.8)*p)*sc;
      q+=vec2(sin(q.y*.45+tt*(1.+f*.3)),cos(q.x*.4-tt*(.8+f*.4)))*1.3;
      float v=sin(q.x+1.4*sin(q.y*.7+tt))+sin(q.y*1.1+1.2*sin(q.x*.8-tt*1.3))*.9;
      float wv=max(fwidth(v),1e-4);
      float line=(1.-smoothstep(.2,1.5,abs(v)/wv))*(l==0?.78:.62)+exp(-abs(v)/(wv*5.))*.16;
      if(l==0)a=line;else b=line;
    }
    float pulse=.85+.15*sin(tt*3.+p.x*1.7-p.y*1.1);
    float light=max(a,b)+.3*min(a,b);
    return vec3(clamp(light*light*pulse,0.,.78));
  }
  if(uScene==7){
    // Contour: a slow terrain read as survey lines about a character wide at any size; every fifth is an index line.
    float tt=t*.02;
    vec2 q=p*1.15+vec2(tt,-tt*.6);
    float h=noise(q)*.62+noise(q*2.07+3.1)*.27+noise(q*4.3-tt+7.)*.11;
    h+=.08*sin(tt*2.+p.x*.8);
    float k=h*13.,w=max(fwidth(k),1e-4),d=abs(fract(k+.5)-.5)/w;
    float major=mod(floor(k+.5),5.)<.5?1.:0.;
    return vec3((1.-smoothstep(.35,1.25-major*.25,d))*mix(.55,1.,major));
  }
  if(uScene==8){
    // Aurora: three curtains at different distances hang from the top. Far ones sit higher and dimmer; the nearest is tallest
    // and brightest. Each folds slowly and is brightest along its lower hem, fading upward. The rays are set per character
    // column, so the curtains read as vertical strokes at any stage size, from a small card to a phone.
    float tt=t*.05,a=0.,cw=uCell.x/uResolution.x;
    float col=floor(uv.x/cw+.5);
    for(int n=0;n<3;n++){
      float f=float(n),near=f/2.;
      float x=p.x*(1.3-near*.4)+f*3.7;
      float hem=-.28+near*.3+.16*sin(x*1.3+tt*(.9+f*.25)+f*2.)+.045*sin(x*3.4-tt*1.5+f);
      float d=hem-p.y;
      float body=d>0.?exp(-d/(.14+near*.26))*(.45+.55*exp(-d/.03)):exp(-d*d/.0002);
      float fold=.5+.5*sin(x*2.1+tt*.9+f*1.7+.7*sin(x*.8-tt*.6));
      float ray=mix(hash(vec2(col,f*7.1)),noise(vec2(col*.18+f*9.,tt*.7+f)),.55);
      float layer=clamp(body*(.1+.9*fold*fold)*(.2+.8*ray)*(.4+near*.6)*4.2,0.,1.);
      a=1.-(1.-a)*(1.-layer);
    }
    return vec3(smoothstep(.12,.9,a));
  }
  if(uScene==9){
    // Ripple: still water. Drops land here and there, each a few rings that widen and fade; the pointer drops its own.
    float tone=0.,g=.72;
    vec2 q=p/g,id=floor(q);
    for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){
      vec2 c=id+vec2(i,j),h=vec2(hash(c),hash(c+7.3));
      float period=5.+h.x*5.,age=fract(t*.3/period*4.+h.y);
      vec2 at=(c+.2+.6*h)*g;
      float d=length(p-at),r=age*.62;
      float rings=max(0.,cos((d-r)*34.))*exp(-pow((d-r)/.11,2.));
      tone+=rings*pow(1.-age,1.8)*smoothstep(0.,.06,age)*(.7+.3*h.x);
    }
    return vec3(clamp(tone*1.25,0.,1.));
  }
  if(uScene==10){
    // Halo: a slow breathing corona that frames the content, its rays turning. The ring fits the stage: wide on a desktop
    // hero, tall on a phone, so the whole halo stays on screen; the middle stays empty for a headline.
    vec2 r=vec2(min(.46,aspect*.4),min(.34,.36/max(aspect,.01)*.5+.2));
    vec2 e=p/r;
    float d=length(e),a=atan(e.y,e.x),tt=t*.07,k=min(r.x,r.y);
    float breathe=1.+.04*sin(tt*3.1);
    float rays=.5+.5*noise(vec2(a*3.2+tt,tt*.5))*(.6+.4*noise(vec2(a*7.-tt*1.2,3.+tt*.4)));
    float s=(d-breathe)*k;
    float rim=exp(-pow(s/.03,2.));
    float corona=exp(-max(0.,s)/(.1+.08*rays))*smoothstep(-.04,.015,s)*rays*smoothstep(.36,.12,s);
    return vec3(clamp(rim*(.55+.45*rays)+corona*.85,0.,1.));
  }
  if(uScene==11){
    // Interference: two ring grids from slowly orbiting centres. Where they cross, broad moire bands open and close.
    float tt=t*.05;
    vec2 a=vec2(-.3+.12*sin(tt),.07*cos(tt*1.3)),b=vec2(.3+.1*cos(tt*.8),-.06*sin(tt*1.1));
    float f=6.2831853/max(px*4.6,.004);
    float m=cos(length(p-a)*f)+cos(length(p-b)*f);
    return vec3(smoothstep(.7,2.,m));
  }
  if(uScene==12){
    // Mesh: four soft lights on slow Lissajous paths, a gradient mesh written in characters.
    float tt=t*.07,m=0.;
    for(int n=0;n<4;n++){
      float f=float(n)*1.7;
      vec2 c=vec2(.66*sin(tt*(.7+f*.13)+f),.34*cos(tt*(.9-f*.07)+f*1.3));
      float s=.3+.07*sin(tt+f);
      m+=exp(-dot(p-c,p-c)/(s*s))*(.8-float(n)*.1);
    }
    return vec3(smoothstep(.06,1.1,m));
  }
  if(uScene==13){
    // Cascade: streaks fall in three depths. Far ones are frequent, faint, short and slow; near ones rare, long, bright and
    // quick. Each has a bright head and a tail that fades behind it, and a column can carry two streaks at once.
    float tone=0.,cw=uCell.x/uResolution.x,ch=uCell.y/uResolution.y;
    float col=floor(uv.x/cw+.5);
    for(int n=0;n<3;n++){
      float f=float(n);
      for(int k=0;k<2;k++){
        float seed=f*13.1+float(k)*41.7,h=hash(vec2(col,seed));
        if(h<1.-(.5-f*.15))continue;
        float speed=(.045+f*.07)*(.75+.5*hash(vec2(col,seed+2.)));
        float tail=.12+f*.16,y=fract(t*speed+hash(vec2(col,seed+5.)))*(1.+tail*2.)-tail;
        float d=y-uv.y;
        if(d<0.||d>tail)continue;
        float head=d<ch*1.2?1.:0.;
        tone=max(tone,max(head*(.55+f*.22),pow(1.-d/tail,1.7)*(.28+f*.3)));
      }
    }
    return vec3(clamp(tone,0.,1.));
  }
  if(uScene==14){
    // Constellation: points wander in their own cells; neighbours close enough are linked by fine lines. Each point is a
    // bright core in a soft halo, so it reads at card size as well as full width.
    float g=.23,tt=t*.18;
    vec2 q=p/g,id=floor(q);
    vec2 pts[9];
    for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){
      vec2 c=id+vec2(i,j);
      float h=hash(c),k=hash(c+3.7);
      pts[(j+1)*3+i+1]=c+.5+.36*vec2(sin(tt*(.6+h)+h*6.28),cos(tt*(.5+k)+k*6.28));
    }
    float line=0.,star=0.,lw=max(px/g,.02);
    for(int n=0;n<9;n++){
      vec2 e=q-pts[n];
      float d2=dot(e,e),tw=.8+.2*sin(tt*3.+float(n)*1.7);
      star=max(star,max(exp(-d2/(lw*lw*1.6)),.38*exp(-d2/(lw*lw*7.)))*tw);
      for(int m=n+1;m<9;m++){
        vec2 a=pts[n],ba=pts[m]-a;
        float len=length(ba);
        if(len>1.35)continue;
        float hh=clamp(dot(q-a,ba)/dot(ba,ba),0.,1.);
        float d=length(q-a-ba*hh);
        line=max(line,(1.-smoothstep(lw*.3,lw*.75,d))*smoothstep(1.35,.6,len)*.72);
      }
    }
    return vec3(clamp(max(line,star),0.,1.));
  }
  return vec3(0.);
}
// The source's brightness to the field's tone: levels, contrast and brightness, gamma, invert.
float transfer(float tone){
  vec2 levels=uLevelsFromMap>.5?texelFetch(uLevelMap,ivec2(0),0).rg:uLevels;
  tone=clamp((tone-levels.x)/max(levels.y-levels.x,.01),0.,1.);
  tone=clamp((tone-.5)*uContrast+.5+uBrightness,0.,1.);
  tone=pow(tone,1./uGamma);
  return uInvert>.5?1.-tone:tone;
}
// Hover scope: 1 where the pointer response may act. The map holds the source's soft subject coverage in alpha.
float hoverScope(vec2 uv){
  if(uScopeMode<.5||uScene!=0)return 1.;
  vec2 s=uv*uSourceMap.xy+uSourceMap.zw;
  vec4 scope=texture(uScope,clamp(s,0.,1.));
  // Red set: a source with no subject to key (measured on the GPU), where every scope acts everywhere.
  if(scope.r>.5)return 1.;
  float c=(s.x<0.||s.y<0.||s.x>1.||s.y>1.)?0.:scope.a;
  return uScopeMode<1.5?c:1.-c;
}
void main(){
  vec2 cell=floor(gl_FragCoord.xy);
  vec2 uv=(cell+.5)*uCell/uResolution;
  float aspect=uResolution.x/uResolution.y;
  float hs=hoverScope(uv);
  vec4 fluid=vec4(0.);
  // lift: signed tone change. The solver's flow brightens one side of each eddy and opens the other into gaps.
  float lift=0.,wake=0.,bend=1.,swirl=0.,speed=0.;
  if(uFluidOn>.5){
    vec4 raw=texture(uFluid,vec2(uv.x,1.-uv.y));
    if(uFluidMode>.5){
      vec2 v=raw.xy*uFluidTexel*vec2(aspect,1.)*hs;
      fluid=vec4(v,0.,1.);
      swirl=clamp(dot(v,vec2(.4,.65))*uGlow*.32,-.65,.65);
      speed=clamp(length(v)*uGlow*.055,0.,.38);
      bend=.4;
    } else {
      fluid=decodeFluid(raw);
      fluid.xyz*=hs;
      wake=clamp(fluid.z*uGlow,0.,1.);
      lift=wake*.55;
    }
  }
  vec2 drift=uDrift*.006*vec2(sin(uv.y*5.3+uTime*.6),cos(uv.x*4.1-uTime*.5));
  vec2 sampleAt=uv-vec2(fluid.x/aspect,-fluid.y)*uRefraction*bend+drift;
  float keep=0.;
  if(uClearMapOn>0.){
    // Text-shaped clear map: quiet right behind the content, and the field leans away from its edges so it flows round them.
    keep=texture(uClearMap,uv).r;
    vec2 t=uClearTexel*1.5;
    vec2 g=vec2(texture(uClearMap,uv+vec2(t.x,0.)).r-texture(uClearMap,uv-vec2(t.x,0.)).r,texture(uClearMap,uv+vec2(0.,t.y)).r-texture(uClearMap,uv-vec2(0.,t.y)).r);
    sampleAt+=g*vec2(1./aspect,1.)*uClearBend;
  }
  float spot=0.;
  if(uHoverMode==4||uHoverMode==5){
    vec2 d=(uv-uLight.xy)*vec2(aspect,1.);
    float q2=dot(d,d)/(uLightRadius*uLightRadius*2.2);
    // Loupe: flat-topped zoom with a soft rim. Reveal: a soft spot in the source's colours.
    if(uHoverMode==4) sampleAt-=(uv-uLight.xy)*exp(-q2*q2)*.45*uLight.z*min(1.,uLightGain*1.6)*hs;
    else spot=exp(-q2*1.6)*uLight.z*min(1.,uLightGain*1.6)*hs;
  }
  vec3 rgb,glow=vec3(0.);
  float sub[15];float subMean=-1.,subLo=0.,subHi=0.;
  if(uScene==0){
    vec2 s=sampleAt*uSourceMap.xy+uSourceMap.zw;
    bool inside=!(s.x<0.||s.y<0.||s.x>1.||s.y>1.);
    rgb=inside?textureLod(uSource,s,uLod).rgb:vec3(0.);
    if(uShapeOn>.5){
      vec2 cu=uCell/uResolution;
      subMean=0.;subLo=1.;subHi=0.;
      for(int j=0;j<5;j++)for(int i=0;i<3;i++){
        vec2 o=(vec2((float(i)+.5)/3.,(float(j)+.5)/5.)-.5)*cu,ss=(sampleAt+o)*uSourceMap.xy+uSourceMap.zw;
        float v=(ss.x<0.||ss.y<0.||ss.x>1.||ss.y>1.)?transfer(0.):transfer(dot(textureLod(uSource,ss,uShapeLod).rgb,vec3(.2126,.7152,.0722)));
        sub[j*3+i]=v;subMean+=v;subLo=min(subLo,v);subHi=max(subHi,v);
      }
      subMean/=15.;
    }
    if(uBackdrop>0.){
      vec2 b=(uv-vec2(fluid.x/aspect,-fluid.y)*uRefraction*bend*.5)*uSourceMap.xy+uSourceMap.zw;
      glow=(b.x<0.||b.y<0.||b.x>1.||b.y>1.)?vec3(0.):textureLod(uSource,b,uLod+3.).rgb*uBackdrop;
    }
  } else rgb=generated(sampleAt,aspect);
  float tone=transfer(dot(rgb,vec3(.2126,.7152,.0722)));
  // Shape sampling takes its tone from its parts, so the character's ink matches the cell's.
  if(subMean>=0.)tone=subMean;
  float flick=0.,trailFold=0.;
  // Reveal: under the spot the characters take the source's own colour and a little more ink.
  if(spot>0.)lift=spot*.22;
  if(uHoverMode==2){
    // Lantern: a soft light and its fading tail lift the characters they pass. Nothing moves the image.
    vec2 ap=vec2(aspect,1.),d=(uv-uLight.xy)*ap;
    float r2=uLightRadius*uLightRadius,glowL=uLight.z*exp(-dot(d,d)/r2);
    for(int i=0;i<12;i++){vec2 e=(uv-uTrail[i].xy)*ap;glowL+=uTrail[i].z*exp(-dot(e,e)/(r2*.55));}
    glowL=min(glowL,1.)*hs;
    float grain=fract(sin(dot(cell,vec2(12.9898,78.233)))*43758.5453);
    lift=glowL*uLightGain*(.7+.6*grain);
    wake=glowL*.4;
    // A few letters at the light's rim step up the ramp and back, as if being retyped.
    flick=uFlicker*step(.9,fract(grain*13.7+floor(uClock*7.+grain*5.)*.37))*glowL*(1.-glowL)*4.;
  }
  if(uHoverMode==3){
    // Trail: the studio's ink field, as a 16-bit density. Sparse marks fill in, dense marks open up.
    vec4 ink=texture(uTrailMap,uv);
    float density=(ink.r*65280.+ink.g*255.)/65535.*uTrailAmount;
    float t=clamp(density/.38,0.,1.);
    trailFold=t*t*(3.-2.*t)*hs;
  }
  if(uFluidMode>.5&&uHoverMode==1){
    // Dark ground: any motion lights the characters. Lit ground: the flow lights one side of each eddy and opens the other.
    // A little cell-to-cell grain keeps the lit area a shimmer of letters rather than a solid block.
    float grain=fract(sin(dot(cell,vec2(12.9898,78.233)))*43758.5453);
    lift=mix(abs(swirl)*.5+speed,swirl+speed*.35,smoothstep(.12,.55,tone))*(.65+.7*grain);
    wake=clamp(lift*1.6,0.,1.);
  }
  // The resting tone, before the pointer's response: a clear zone may quiet the one and keep part of the other.
  float calm=tone;
  tone=clamp(tone+lift,0.,1.);
  tone+=(1.-2.*tone)*trailFold;
  // Pulses: rings sent by the interface (field.pulse()), e.g. on a save or a notification.
  for(int i=0;i<4;i++){
    if(uPulse[i].w<=0.)continue;
    float dist=length((uv-uPulse[i].xy)*vec2(aspect,1.)),front=uPulse[i].z*.95;
    float ring=exp(-pow((dist-front)/.1,2.))*uPulse[i].w*exp(-uPulse[i].z*.85);
    tone=clamp(tone+ring*.85,0.,1.);
  }
  if(uTapOn>0.){
    // A surface tap: a signed lift (16 bits) and a glint, worked out on the CPU over the photo's own medium.
    vec4 tap=texture(uTapMap,uv);
    float lift=(tap.r*65280.+tap.g*255.)/65535.*2.-1.;
    tone=clamp(tone+(lift*1.25+tap.b)*uTapOn,0.,1.);
  }
  tone*=1.-uVignette*smoothstep(.35,1.05,length((uv-.5)*vec2(min(aspect,1.8),1.)*2.));
  if(uClearMapOn>0.)tone*=1.-uClearMapOn*smoothstep(0.,1.,keep);
  if(uClear.z>0.){
    // Clear zone: the field fades out around content so text above it stays readable.
    vec2 half_=uClear.zw*.5*vec2(aspect,1.),q=(uv-uClear.xy-uClear.zw*.5)*vec2(aspect,1.);
    float dz;
    if(uClearShape>.5){vec2 e=abs(q)-half_;dz=length(max(e,0.))+min(max(e.x,e.y),0.);}
    else dz=(length(q/max(half_,vec2(1e-4)))-1.)*min(half_.x,half_.y);
    float keepZone=smoothstep(0.,uClearFeather,dz);
    tone=calm*keepZone+(tone-calm)*mix(keepZone,1.,uClearPointer);
  }
  // Blend: a shade between two characters takes the upper one in the share of cells a 4x4 Bayer pattern gives it.
  float level=tone*(uCount-1.),upper=fract(level)>=.5?1.:0.;
  if(uBlend>.5&&tone>.02&&tone<.98){
    ivec2 q=ivec2(mod(gl_FragCoord.xy,4.));
    upper=fract(level)>(BAYER[q.y*4+q.x]+.5)/16.?1.:0.;
  }
  if(subMean>=0.&&uOrder<.5&&tone>.008){
    // Shape: among the characters near the cell's tone, the one whose ink in each part best matches the cell's parts after the
    // hovers' lift. Each glyph's ink is scaled to its place on the ramp, so shape decides among glyphs and the ramp keeps the tone.
    float n=uCount-1.,d=tone-subMean,best=1e9,c0=floor(tone*n+.5);
    upper=0.;
    level=c0;
    // A cell without an edge in it keeps the character its tone gives: shape only decides where there is shape to follow.
    if(subHi-subLo>=uShapeGate)for(int k=-6;k<=6;k++){
      float g=c0+float(k);
      if(abs(float(k))>uShapeWindow||g<1.||g>n)continue;
      float r=g/n,scale=r/max(texelFetch(uShapes,ivec2(15,int(g)),0).r,.004),e=0.;
      for(int i=0;i<15;i++){float q=clamp(sub[i]+d,0.,1.)-texelFetch(uShapes,ivec2(i,int(g)),0).r*scale;e+=q*q;}
      e=e/15.+uShapeTone*(tone-r)*(tone-r);
      if(e<best){best=e;level=g;}
    }
  }
  float index=min(uCount-1.,floor(level)+upper+(flick>.5&&tone>.02?1.:0.));
  if(uOrder>1.5){
    // Scatter order: each cell keeps one character picked from the charset by a hash of its place, and the tone sets how
    // strongly it shows rather than which character it is, so a field of letters brightens and fades like a lit screen.
    index=tone>.008?1.+min(uCount-2.,floor(hash(cell*.731+vec2(19.17,3.71))*(uCount-1.))):0.;
  } else if(uOrder>.5){
    // Text order: the charset after its blank is read in sequence along each row, each row a few letters on, so words stay
    // legible. Every letter is there; the tone sets how strongly it shows, so the words fade out toward the field's quiet edges.
    float n=max(1.,uCount-1.);
    index=tone>.015?1.+mod(cell.x+cell.y*(floor(n*.38)+1.),n):0.;
    if(uWordCount>.5&&tone>.015){
      // One word a row, repeated with a space between, rows taking the words in turn and each a few letters along.
      int k=int(mod(cell.y,uWordCount));
      vec2 word=uWords[0];
      for(int i=1;i<8;i++)if(i==k)word=uWords[i];
      float at=mod(cell.x+cell.y*3.,word.y+1.);
      index=at<word.y?word.x+at:0.;
    }
  }
  vec3 hue=rgb/max(max(rgb.r,rgb.g),max(rgb.b,.03));
  hue=mix(vec3(dot(hue,vec3(.2126,.7152,.0722))),hue,uSaturation);
  vec3 base=uRampCount>1.5?rampAt(tone):uInk;
  vec3 ink=mix(base*mix(1.,.3+.7*tone,uRampCount>1.5?0.:uShade),clamp(hue*(.38+.62*tone),0.,1.),uSourceColor);
  // Scatter, text and inlay carry the tone in the ink's strength, which the pixel pass reads back as opacity or tile shade.
  if(uOrder>1.5||(uOrder>.5&&uMark==0)||uMark==17)ink=mix(uInk,hue,uSourceColor)*tone;
  vec3 lifted=uHighlightAuto>.5?ink/max(max(ink.r,ink.g),max(ink.b,.06)):uHighlight;
  ink=mix(ink,lifted,wake*.7);
  if(spot>0.)ink=mix(ink,clamp(rgb/max(max(rgb.r,rgb.g),max(rgb.b,.08))*(.45+.55*tone),0.,1.),spot);
  float underAlpha=max(uBackground.a,min(1.,max(glow.r,max(glow.g,glow.b))));
  vec3 under=min(uBackground.rgb*uBackground.a+glow,vec3(underAlpha));
  // Glyphs keep their atlas index, exact in 8 bits; the other marks keep the tone, and empty where the charset is blank.
  outInk=vec4(ink,uMark==0||uMark==17?index/255.:uMark==1?(tone>.003?tone:0.):index>0.?max(tone,1./255.):0.);
  outUnder=vec4(under,underAlpha);
  // Highlights carry most of the light, as a lens blooms: the tone squared, so mid tones glow a little and shadows not at all.
  float lit=outInk.a>0.?tone*tone:0.;
  outGlow=vec4(ink*lit,lit);
}\`,Nr=(e,t=[])=>{let n=qi(e),a=go(t);if(!a)return n;let i=(c,o,f,d=!1)=>{let m=c.indexOf(o);if(m<0||c.indexOf(o,m+1)>=0)throw new Error(\`The cell pass lost its effect anchor: \${o}\`);return d?c.slice(0,m)+f+c.slice(m):c.slice(0,m+o.length)+f+c.slice(m+o.length)},l=i(n,"void main(){",\`\${a.declarations}
\`,!0);return l=i(l,"float aspect=uResolution.x/uResolution.y;",\`
  vec2 pointer=uFxPointer.xy;float pointerOn=uFxPointer.z,motion=uFxPointer.w,time=uFxTime;
  vec3 fxInk=vec3(0.);float fxInkAmount=0.,fxGlyph=0.;\`),l=i(l,\`+drift;
\`,\`\${a.displace}
\`),l=i(l,"  tone*=1.-uVignette*",\`\${a.shade}
  tone=clamp(tone,0.,1.);
\`,!0),l=i(l,"+(flick>.5&&tone>.02?1.:0.));",\`
  if(tone>.008)index=clamp(index+floor(fxGlyph+.5),tone>.008?1.:0.,uCount-1.);\`),l=i(l,"ink=mix(ink,lifted,wake*.7);",\`
  ink=mix(ink,clamp(fxInk,0.,1.),clamp(fxInkAmount,0.,1.));\`),l},Vi=\`#version 300 es
precision highp float;
precision highp sampler2D;
uniform sampler2D uAtlas, uCells, uUnder;
uniform vec2 uResolution, uCell, uPitch;
uniform float uColumns, uDotScale, uSourceColor;
uniform vec2 uDir;
uniform int uMark;
// Inlay accents: share of tiles, letter shuffle span, a seed that steps a few times a second, charset length.
uniform vec4 uInlay;
// Line marks: pitch in cell heights, weight, the share of cells that sparkle.
uniform vec4 uLine;
uniform vec4 uFade;
// Finishing passes: bloom amount and radius in cells, scanlines, grain; chromatic split, curvature, time, rows per scanline pair.
uniform vec4 uPost, uPost2;
uniform sampler2D uGlow;
out vec4 outColor;
const float BAYER[16]=float[16](0.,8.,2.,10.,12.,4.,14.,6.,3.,11.,1.,9.,15.,7.,13.,5.);
uniform vec3 uRamp[6];
uniform float uRampCount;
// The gradient map: the tone run through the ramp's stops, evenly spaced, faintest first.
vec3 rampAt(float t){
  float x=clamp(t,0.,1.)*(uRampCount-1.);
  int i=int(min(floor(x),uRampCount-2.));
  vec3 a=uRamp[0],b=uRamp[1];
  for(int k=1;k<5;k++)if(k==i){a=uRamp[k];b=uRamp[k+1];}
  return mix(a,b,clamp(x-float(i),0.,1.));
}
// The Studio's print defaults: roughness .35, seed 7, registration .2 and its coral second ink. The screen angle is uDir (-35deg).
const float ROUGH=.35,SEED=7.;
const vec3 SECOND=vec3(.925,.404,.322);
float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
// Coverage of a signed distance given in device pixels.
float cover(float d){return clamp(.5-d,0.,1.);}
float box(vec2 p,vec2 lo,vec2 hi){vec2 a=clamp(p-lo,0.,1.)*clamp(hi-p,0.,1.);return a.x*a.y;}
float disc(vec2 p,vec2 c,float r){return r>.05?cover(length(p-c)-r):0.;}
float ellipse(vec2 p,vec2 c,vec2 r,float a){vec2 d=p-c;d=vec2(cos(a)*d.x+sin(a)*d.y,-sin(a)*d.x+cos(a)*d.y);float k=length(d/r);return cover((k-1.)*min(r.x,r.y));}
// World-anchored parallel cuts across direction d: period and width in cell heights, so lines run on from cell to cell.
float cuts(vec2 w,vec2 d,float period,float width,float px){
  if(width<=0.)return 0.;
  float proj=dot(vec2(-d.y,d.x),w);
  return cover((abs(fract(proj/period+.5)-.5)*period-width*.5)*px);
}
// Lays an ink over what is already down, multiplying where they overlap, as transparent inks do on paper.
void lay(inout vec3 rgb,inout float a,vec3 c,float k){
  float next=a+k*(1.-a);
  rgb=next>0.?(rgb*a*(1.-k)+mix(c,rgb*c,a)*k)/next:c;
  a=next;
}
vec4 drawAt(vec2 frag){
  vec2 DIR=uDir;
  // The pitch is the atlas cell, or a fractional one under cellFit 'fill', where each glyph sits centred in its stretched cell.
  vec2 cell=floor(frag/uPitch);
  vec4 ink=texelFetch(uCells,ivec2(cell),0),under=texelFetch(uUnder,ivec2(cell),0);
  vec2 local=frag-cell*uPitch;
  float coverage;
  vec3 rgb=ink.rgb;
  // Scatter and inlay: the cell's strength, read back from its ink, and the ink itself at full strength.
  float strength=1.;
  if(uFade.w>.5){
    float top=max(rgb.r,max(rgb.g,rgb.b));
    strength=uSourceColor>.5?top:clamp(top/max(max(uFade.r,max(uFade.g,uFade.b)),.004),0.,1.);
    rgb=uSourceColor>.5?rgb/max(top,.004):uFade.rgb;
  }
  if(uMark==0||uMark==17){
    float index=floor(ink.a*255.+.5);
    // Inlay shuffle: every tiled cell takes a letter from the upper charset, traded for a neighbour a few times a second, so a
    // tiled body flickers through its letters rather than banding by tone; the tile's shade still carries the tone.
    float hs=hash(cell*.917+uInlay.z*1.37);
    if(uMark==17&&uInlay.y>0.&&index>0.&&(index>=uInlay.w*.62||strength>=.2))index=clamp(max(index,ceil(uInlay.w*.62)+1.)+floor((hs-.5)*(2.*uInlay.y+1.)),ceil(uInlay.w*.62),uInlay.w-1.);
    ivec2 tile=ivec2(int(mod(index,uColumns)),int(floor(index/uColumns)));
    vec2 texel=floor(local-floor((uPitch-uCell)*.5));
    coverage=all(greaterThanEqual(texel,vec2(0.)))&&all(lessThan(texel,uCell))?texelFetch(uAtlas,tile*ivec2(uCell)+ivec2(texel),0).a:0.;
    if(uMark==17){
      // Inlay: a gapped tile in the ink, lighter the denser the cell, with its character set into it in a darker shade. Faint
      // cells keep only the character, so a shape's edge frays into specks; empty cells show a hairline grid.
      vec2 p=local+.5;
      float gap=max(1.,floor(min(uPitch.x,uPitch.y)*.08+.5));
      float plate=index>0.?smoothstep(.2,.32,strength)*box(p,vec2(0.),uPitch-gap):0.;
      // Tile and letter are the ink at two strengths over whatever ground lies below, so the inlay reads on light and dark pages:
      // the tile strengthens with the tone and the letter is cut back toward the ground.
      float face=(.18+.8*smoothstep(.05,.8,strength))*plate;
      // With shuffle on, tiles also vary a little in shade, as worn inlay does.
      if(uInlay.y>0.)face*=.8+.34*hs;
      float speck=coverage*min(1.,strength*6.)*(1.-plate);
      float grid=index>0.?0.:(1.-box(p,vec2(0.),uPitch-1.))*.035;
      float a=mix(face,face*.22,coverage*plate)+speck;
      // Accents: a few lit tiles carry a coloured letter, a tinted tile or a white glint, picked afresh with the seed.
      float ha=hash(cell*1.31+uInlay.z*.71+vec2(7.3,1.9));
      if(plate>0.&&ha<uInlay.x){
        float pick=hash(cell+uInlay.z*2.11+vec2(3.1,8.7));
        vec3 hue=pick<.16?vec3(.86,.27,.27):pick<.3?vec3(.92,.55,.2):pick<.42?vec3(.9,.78,.25):pick<.58?vec3(.35,.72,.38):pick<.72?vec3(.3,.72,.8):pick<.84?vec3(.32,.42,.92):vec3(.66,.42,.86);
        float kind=ha/uInlay.x;
        if(kind<.55){float k=coverage*plate;rgb=mix(rgb,hue,k);a=mix(a,1.,k);}
        else if(kind<.88){rgb=mix(rgb,hue,.55);}
        else{float k=coverage*plate;rgb=mix(rgb,vec3(1.),1.-k);a=mix(max(a,.96),face*.3,k);}
      }
      coverage=a>0.?a:grid;
    } else coverage*=strength;
  } else if(uMark==1){
    // Halftone: dot area follows tone, so midtones read true; edges are antialiased to one device pixel.
    float r=sqrt(ink.a)*min(uPitch.x,uPitch.y)*.5*uDotScale;
    coverage=ink.a>.003?clamp(r-length(local-uPitch*.5)+.5,0.,1.):0.;
  } else if(ink.a<=0.){
    coverage=0.;
  } else {
    float tone=ink.a,side=min(uPitch.x,uPitch.y);
    vec2 q=local/uPitch,c=uPitch*.5,p=local+.5;
    // Tiles fade with the tone in one ink, as the Studio's do; in source colour the colour already carries it.
    float fade=uSourceColor>.5?1.:tone,gap=max(.5,uPitch.x*.06),grain=hash(cell+SEED);
    vec2 w=(cell+q)*uPitch/uPitch.y;
    if(uMark==2)coverage=fade;
    else if(uMark==3)coverage=box(p,vec2(0.),uPitch-gap)*fade;
    else if(uMark==4){
      // Lego: a gapped brick, lit from above, with a raised stud ringed by its shadow.
      coverage=box(p,vec2(0.),uPitch-gap)*fade;
      rgb*=1.06-.14*q.y;
      float r=side*.28,d=length(local-c)-r,lit=clamp(dot(c-local,vec2(.6,.8))/r,-1.,1.);
      rgb=mix(rgb,mix(rgb,vec3(1.),.2+.12*lit),cover(d));
      rgb=mix(rgb,rgb*.72,cover(abs(d)-max(.5,side*.04)));
    } else if(uMark==5){
      // Voxel: an isometric cube; top, left and right faces at full, .72 and .42 strength.
      float h=.5*abs(q.x-.5);
      coverage=cover(-min(q.y-h,1.-h-q.y)*uPitch.y)*cover(-min(q.x,1.-q.x)*uPitch.x);
      coverage*=mix(q.x<.5?.72:.42,1.,cover((q.y-(.5-h))*uPitch.y))*fade;
    } else if(uMark==6){
      // Disco: a gapped mirror tile, its upper facet catching light and its lower in shade.
      coverage=box(p,vec2(0.),uPitch-gap)*fade;
      rgb=q.y<.35?mix(rgb,vec3(1.),.1+grain*.25):q.y>.65?rgb*.75:rgb;
    } else if(uMark==18){
      // Tick: a printed glow. A smooth wash carries the light; over it every cell holds one short upright tick whose strength
      // steps through four levels by a 4x4 ordered threshold, so the mid tones read as a crisp dither of ticks that brightens
      // toward the light and melts into the wash at its core. With a ramp the wash runs through it and the ticks sit a step up.
      ivec2 b=ivec2(mod(cell,4.));
      float th=(BAYER[b.y*4+b.x]+.5)/16.;
      float tw=max(1.,floor(uPitch.x*.28+.5)),tl=max(2.,floor(uPitch.y*.46+.5));
      vec2 lo=floor(c-vec2(tw,tl)*.5);
      float bar=box(p,lo,lo+vec2(tw,tl));
      float lvl=clamp(floor(tone*4.+th)/4.,0.,1.);
      float melt=1.-smoothstep(.7,.96,tone);
      float at=bar*melt*(.42+.58*lvl);
      bool ramped=uRampCount>1.5&&uSourceColor<.5;
      float aw=ramped?pow(smoothstep(.08,.88,tone),1.4):tone*tone*.92;
      vec3 W=ramped?rampAt(tone):rgb,T=ramped?rampAt(min(1.,lvl+.38)):rgb;
      float a=at+aw*(1.-at);
      rgb=a>0.?(T*at+W*aw*(1.-at))/a:W;
      coverage=a;
    } else if(uMark==19){
      // Bayer: one gapped square a cell, on or off by a 4x4 ordered threshold at two strengths, so a picture steps through
      // empty, half and full squares in the brand's tones, as pixel-dithered art does.
      ivec2 b=ivec2(mod(cell,4.));
      float th=(BAYER[b.y*4+b.x]+.5)/16.,g=max(1.,floor(min(uPitch.x,uPitch.y)*(1.-uDotScale)+.5));
      float lvl=tone>.5+th*.5?1.:tone>th*.5?.5:0.;
      // An empty cell keeps a small faint square, so the ground reads as a dot grid that the picture fills.
      vec2 d=floor(c-max(1.,floor(min(uPitch.x,uPitch.y)*.3))*.5);
      coverage=lvl>0.?box(p,vec2(0.),uPitch-g)*lvl:box(p,d,d+max(1.,floor(min(uPitch.x,uPitch.y)*.3)))*.35;
    } else if(uMark==7){
      // Dither: an ordered 4x4 Bayer screen at about five dots a cell, lit where the cell's tone passes the threshold.
      ivec2 b=ivec2(mod(floor(frag/max(1.,floor(side/5.))),4.));
      coverage=tone>(BAYER[b.y*4+b.x]+.5)/16.?1.:0.;
    } else if(uMark==8){
      // Hex: a flat-topped hexagon filling the cell.
      vec2 h=abs((local-c)/(uPitch*.49));
      coverage=cover(max(h.y-.866,h.x*.866+h.y*.5-.866)*side*.49)*fade;
    } else if(uMark==9){
      // LED: a round lamp with a soft halo and a specular glint, separated by an unlit matrix.
      float r=side*.39,d=length(local-c);
      coverage=max(cover(d-r),.3*exp(-pow(max(0.,d-r)/(side*.12),2.)))*fade;
      rgb=mix(rgb,vec3(1.),.35*disc(local,uPitch*vec2(.43,.4),side*.11));
    } else if(uMark==10){
      // CMYK: the cell's hue separated into offset cyan, magenta and yellow dots, each sized by its share of the tone. The
      // key screen carries the neutral share in the ink's own lightness, since a light ink on a dark page has no black.
      float top=max(rgb.r,max(rgb.g,rgb.b)),low=min(rgb.r,min(rgb.g,rgb.b));
      vec3 cmy=(top-rgb)/max(top,.001);
      float a=0.;vec3 col=vec3(1.);
      lay(col,a,vec3(top),disc(local,c,side*.48*sqrt(tone*low/max(top,.001))));
      lay(col,a,vec3(0.,1.,1.),disc(local,uPitch*vec2(.36,.36),side*.48*sqrt(tone*cmy.x)));
      lay(col,a,vec3(1.,0.,1.),disc(local,uPitch*vec2(.64,.36),side*.48*sqrt(tone*cmy.y)));
      lay(col,a,vec3(1.,1.,0.),disc(local,uPitch*vec2(.5,.66),side*.48*sqrt(tone*cmy.z)));
      rgb=col;coverage=a;
    } else if(uMark==11||uMark==16){
      // Stipple and pointillism: four jittered marks a cell, their size following the tone.
      coverage=0.;vec3 col=rgb;
      for(int m=0;m<4;m++){
        vec2 o=vec2(float(m%2),float(m/2));
        float j=hash(cell*2.+o+SEED),jy=hash(cell+o*11.+SEED+1.);
        vec2 at=((o+.5)/2.+(vec2(j,jy)-.5)*ROUGH*.28)*uPitch;
        float r=min(min(min(at.x,uPitch.x-at.x),min(at.y,uPitch.y-at.y)),side*min(.245,.21*sqrt(tone)*(1.-ROUGH*j*.35)));
        float k=uMark==11?disc(local,at,r):ellipse(local,at,vec2(r,r*.64),j*3.14159);
        if(uMark==16&&k>coverage)col=uSourceColor>.5?clamp(rgb+(j-.5)*ROUGH*.25*vec3(1.,-.4,-1.),0.,1.):rgb*(1.+(j-.5)*ROUGH*.5);
        coverage=max(coverage,k);
      }
      rgb=col;
    } else if(uMark==12||uMark==13){
      // Engraving and crosshatch: parallel cuts whose weight follows the tone; crossings join only in the darker tones.
      float cv=tone*(1.-ROUGH*grain*.3),px=uPitch.y,P=uLine.x,W=uLine.y*.72*P;
      coverage=cuts(w,DIR,P,min(.94*P,W*cv),px);
      if(uMark==13){
        coverage=max(coverage,cuts(w,vec2(-DIR.y,DIR.x),P,min(.94*P,W*max(0.,cv*1.5-.3)),px)*step(.2,cv));
        coverage=max(coverage,cuts(w,normalize(DIR+vec2(-DIR.y,DIR.x)),P,min(.94*P,W*max(0.,cv*2.-1.2)),px)*step(.6,cv));
      }
      // Sparkle: now and then a lit cell catches a small bright square, picked afresh a few times a second.
      if(uLine.z>0.&&tone>.2&&hash(cell*1.7+uInlay.z*.53)<uLine.z){float sq=max(1.,floor(side*.3+.5));vec2 lo=floor(c-sq*.5);float k=box(p,lo,lo+sq);coverage=max(coverage,k);rgb=mix(rgb,vec3(1.),k*.6);}
    } else if(uMark==14){
      // Woodblock: broad carved bands in five stepped weights, their edges wavering along the grain.
      float cv=ceil(tone*(1.-ROUGH*grain*.3)*5.)/5.,width=min(.94,.72*cv);
      float proj=dot(vec2(-DIR.y,DIR.x),w),line=floor(proj+.5),along=dot(DIR,w);
      float cut=sin(along*5.3+line*1.9+SEED)*.5+sin(along*13.1+line)*.25;
      coverage=cover((abs(proj-line)-width*.5*(1.+ROUGH*cut*.5))*uPitch.y);
    } else if(uMark==15){
      // Risograph: two offset screens, the main ink and the coral second ink, misregistered along the screen angle.
      float split=uSourceColor>.5?clamp(.5+(rgb.r-rgb.b)*.5,0.,1.):.5,r=side*min(.48,.44*sqrt(tone));
      float a=0.;vec3 col=rgb;
      lay(col,a,rgb,disc(local,c,r*sqrt(.35+(1.-split)*.65)));
      lay(col,a,SECOND,disc(local,c+DIR*.2*.38*side,r*sqrt(.3+split*.7)*(1.-ROUGH*hash(cell+SEED+13.)*.3)));
      rgb=col;coverage=a;
    } else coverage=0.;
  }
  return vec4(rgb*coverage+under.rgb*(1.-coverage),coverage+under.a*(1.-coverage));
}
void main(){
  vec2 frag=vec2(gl_FragCoord.x,uResolution.y-gl_FragCoord.y);
  if(uPost2.y>0.){
    // Curvature: the picture bows outward as on a tube, normalised so its corners stay near the frame; outside it is empty.
    vec2 q=frag/uResolution-.5;
    float k=uPost2.y*.5;
    q=q*(1.+k*dot(q,q)*vec2(1.,1.))/(1.+k*.5);
    frag=(q+.5)*uResolution;
    if(frag.x<0.||frag.y<0.||frag.x>=uResolution.x||frag.y>=uResolution.y){outColor=vec4(0.);return;}
  }
  vec4 c=drawAt(frag);
  if(uPost2.x>0.){
    // Chromatic split: red and blue drawn a little apart, more toward the edges.
    vec2 q=frag/uResolution-.5,d=q*dot(q,q)*uPost2.x*uResolution.y*.08+normalize(q+1e-5)*uPost2.x*1.5;
    vec4 r=drawAt(clamp(frag+d,vec2(0.),uResolution-1.)),b=drawAt(clamp(frag-d,vec2(0.),uResolution-1.));
    c=vec4(r.r,c.g,b.b,max(c.a,max(r.a,b.a)));
  }
  if(uPost.x>0.){
    // Bloom: the cells' light, blurred through its mip chain at two radii, laid over in screen-like fashion.
    vec2 uv=frag/uPitch/vec2(textureSize(uGlow,0));
    float l=log2(max(uPost.y,.5));
    vec3 g=textureLod(uGlow,uv,l).rgb*.55+textureLod(uGlow,uv,l+1.5).rgb*.45;
    vec3 add=g*uPost.x;
    c.rgb=c.rgb+add*(1.-c.rgb*.5);
    c.a=max(c.a,min(1.,max(add.r,max(add.g,add.b))));
  }
  if(uPost.z>0.){
    // Scanlines: two thin dark bands a text row, as on a tube.
    float s=.5-.5*cos(frag.y*6.2831853*uPost2.w/uPitch.y);
    c.rgb*=1.-uPost.z*.45*s;
  }
  if(uPost.w>0.){
    // Film grain, new each frame, in the drawn light only so a transparent ground stays clear.
    float n=hash(floor(frag)+fract(uPost2.z*7.13)*vec2(91.7,37.3))-.5;
    c.rgb=clamp(c.rgb+n*uPost.w*.22*c.a,0.,1.);
  }
  outColor=c;
}\`,xo=new Map;function fr(e,t=!1){let n=\`\${e}\${t?"p":""}\`,a=xo.get(n);return a||(a=Vi.replace("uniform int uMark;",\`const int uMark=\${e};\`),t||(a=a.replace("uniform vec4 uPost, uPost2;","const vec4 uPost=vec4(0.), uPost2=vec4(0.,0.,0.,2.);")),xo.set(n,a)),a}var yt=\`#version 300 es
precision highp float;
precision highp sampler2D;
uniform vec2 uTexel;
out vec4 outColor;
vec2 here(){return gl_FragCoord.xy*uTexel;}
\`,ji=yt+\`
uniform sampler2D uVelocity;
uniform vec2 uFrom, uTo, uForce;
uniform float uAspect, uRadius;
float segment(vec2 p,vec2 a,vec2 b){vec2 pa=p-a,ba=b-a;float h=clamp(dot(pa,ba)/max(dot(ba,ba),1e-8),0.,1.);return length(pa-ba*h);}
void main(){
  vec2 uv=here(),scale=vec2(uAspect,1.);
  float d=segment(uv*scale,uFrom*scale,uTo*scale);
  outColor=vec4(texture(uVelocity,uv).xy+uForce*exp(-d*d/(uRadius*uRadius)),0.,1.);
}\`,$i=yt+\`
uniform sampler2D uVelocity;
void main(){
  vec2 uv=here();
  float l=texture(uVelocity,uv-vec2(uTexel.x,0.)).y,r=texture(uVelocity,uv+vec2(uTexel.x,0.)).y;
  float t=texture(uVelocity,uv+vec2(0.,uTexel.y)).x,b=texture(uVelocity,uv-vec2(0.,uTexel.y)).x;
  outColor=vec4(.5*(r-l-t+b),0.,0.,1.);
}\`,Ki=yt+\`
uniform sampler2D uVelocity, uCurl;
uniform float uStrength, uDt;
void main(){
  vec2 uv=here();
  float l=texture(uCurl,uv-vec2(uTexel.x,0.)).x,r=texture(uCurl,uv+vec2(uTexel.x,0.)).x;
  float t=texture(uCurl,uv+vec2(0.,uTexel.y)).x,b=texture(uCurl,uv-vec2(0.,uTexel.y)).x,c=texture(uCurl,uv).x;
  vec2 force=.5*vec2(abs(t)-abs(b),abs(r)-abs(l));
  force=force/(length(force)+1e-4)*uStrength*c;
  force.y=-force.y;
  outColor=vec4(clamp(texture(uVelocity,uv).xy+force*uDt,-1000.,1000.),0.,1.);
}\`,Yi=yt+\`
uniform sampler2D uVelocity;
void main(){
  vec2 uv=here(),c=texture(uVelocity,uv).xy;
  float l=texture(uVelocity,uv-vec2(uTexel.x,0.)).x,r=texture(uVelocity,uv+vec2(uTexel.x,0.)).x;
  float t=texture(uVelocity,uv+vec2(0.,uTexel.y)).y,b=texture(uVelocity,uv-vec2(0.,uTexel.y)).y;
  if(uv.x-uTexel.x<0.)l=-c.x;
  if(uv.x+uTexel.x>1.)r=-c.x;
  if(uv.y+uTexel.y>1.)t=-c.y;
  if(uv.y-uTexel.y<0.)b=-c.y;
  outColor=vec4(.5*(r-l+t-b),0.,0.,1.);
}\`,Qi=yt+\`
uniform sampler2D uSource;
uniform float uAmount;
void main(){outColor=vec4(texture(uSource,here()).x*uAmount,0.,0.,1.);}\`,Zi=yt+\`
uniform sampler2D uPressure, uDivergence;
void main(){
  vec2 uv=here();
  float l=texture(uPressure,uv-vec2(uTexel.x,0.)).x,r=texture(uPressure,uv+vec2(uTexel.x,0.)).x;
  float t=texture(uPressure,uv+vec2(0.,uTexel.y)).x,b=texture(uPressure,uv-vec2(0.,uTexel.y)).x;
  outColor=vec4((l+r+b+t-texture(uDivergence,uv).x)*.25,0.,0.,1.);
}\`,Ji=yt+\`
uniform sampler2D uPressure, uVelocity;
void main(){
  vec2 uv=here();
  float l=texture(uPressure,uv-vec2(uTexel.x,0.)).x,r=texture(uPressure,uv+vec2(uTexel.x,0.)).x;
  float t=texture(uPressure,uv+vec2(0.,uTexel.y)).x,b=texture(uPressure,uv-vec2(0.,uTexel.y)).x;
  outColor=vec4(texture(uVelocity,uv).xy-vec2(r-l,t-b),0.,1.);
}\`,el=yt+\`
uniform sampler2D uVelocity;
uniform float uDt, uDissipation;
void main(){
  vec2 uv=here();
  vec2 back=uv-uDt*texture(uVelocity,uv).xy*uTexel;
  outColor=vec4(texture(uVelocity,back).xy/(1.+uDissipation*uDt),0.,1.);
}\`,tl=20;function To(e,t,n){let a={splat:t(ji),curl:t($i),vorticity:t(Ki),divergence:t(Yi),fade:t(Qi),pressure:t(Zi),gradient:t(Ji),advect:t(el)},i=Object.values(a),l=0,c=0,o=[],f=[],d=null,m=null,g=A=>{let r=e.createTexture();e.bindTexture(e.TEXTURE_2D,r),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,A),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,A),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texImage2D(e.TEXTURE_2D,0,e.RGBA16F,l,c,0,e.RGBA,e.HALF_FLOAT,null);let E=e.createFramebuffer();return e.bindFramebuffer(e.FRAMEBUFFER,E),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,r,0),e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE?(e.deleteFramebuffer(E),e.deleteTexture(r),null):(e.viewport(0,0,l,c),e.clearColor(0,0,0,1),e.clear(e.COLOR_BUFFER_BIT),{texture:r,buffer:E})},w=A=>{A&&(e.deleteTexture(A.texture),e.deleteFramebuffer(A.buffer))},T=()=>{[...o,...f,d,m].forEach(w),o=[],f=[],d=m=null},M=(A,r)=>{let E=A.locations;return e.useProgram(A.program),e.bindFramebuffer(e.FRAMEBUFFER,r.buffer),e.uniform2f(E.uTexel,1/l,1/c),E},x=(A,r,E,L)=>{e.activeTexture(e.TEXTURE0+E),e.bindTexture(e.TEXTURE_2D,L),e.uniform1i(A[r],E)},F=()=>e.drawArrays(e.TRIANGLES,0,3),v=A=>{let r=A[0];A[0]=A[1],A[1]=r};return{resize(A,r){T(),l=A,c=r;let E=[g(e.LINEAR),g(e.LINEAR),g(e.NEAREST),g(e.NEAREST),g(e.NEAREST),g(e.NEAREST)];return e.bindFramebuffer(e.FRAMEBUFFER,null),E.some(L=>!L)?(E.forEach(w),!1):(o=[E[0],E[1]],f=[E[2],E[3]],d=E[4],m=E[5],!0)},ready(){return i.every(n)},step(A,r){if(!o.length||!d||!m)return;e.viewport(0,0,l,c);let E;A&&(E=M(a.splat,o[1]),x(E,"uVelocity",0,o[0].texture),e.uniform2f(E.uFrom,A.from[0],A.from[1]),e.uniform2f(E.uTo,A.to[0],A.to[1]),e.uniform2f(E.uForce,A.force[0],A.force[1]),e.uniform1f(E.uAspect,r.aspect),e.uniform1f(E.uRadius,r.radius),F(),v(o)),r.curl>0&&(E=M(a.curl,m),x(E,"uVelocity",0,o[0].texture),F(),E=M(a.vorticity,o[1]),x(E,"uVelocity",0,o[0].texture),x(E,"uCurl",1,m.texture),e.uniform1f(E.uStrength,r.curl),e.uniform1f(E.uDt,r.dt),F(),v(o)),E=M(a.divergence,d),x(E,"uVelocity",0,o[0].texture),F(),E=M(a.fade,f[1]),x(E,"uSource",0,f[0].texture),e.uniform1f(E.uAmount,.8),F(),v(f);for(let L=0;L<tl;L++)E=M(a.pressure,f[1]),x(E,"uPressure",0,f[0].texture),x(E,"uDivergence",1,d.texture),F(),v(f);E=M(a.gradient,o[1]),x(E,"uPressure",0,f[0].texture),x(E,"uVelocity",1,o[0].texture),F(),v(o),E=M(a.advect,o[1]),x(E,"uVelocity",0,o[0].texture),e.uniform1f(E.uDt,r.dt),e.uniform1f(E.uDissipation,r.dissipation),F(),v(o),e.bindFramebuffer(e.FRAMEBUFFER,null)},get velocity(){return o[0]?.texture??null},get size(){return[l,c]},release:T,dispose(){T(),i.forEach(({program:A})=>e.deleteProgram(A))}}}function Hr(e,t,n){let a=0;for(;Math.max(e>>a,t>>a)>n&&e>>a+1>=1&&t>>a+1>=1;)a++;return{level:a,width:Math.max(1,e>>a),height:Math.max(1,t>>a)}}function Fo(e){let t=null,n=null,a=null,i=0,l=0,c=0,o=!1,f=null,d=-1;return{get pending(){return!!a},request(m,g,w,T){if(a||o||!g||!w)return!1;let M=Hr(g,w,T);try{t??(t=e.createFramebuffer()),n??(n=e.createBuffer());let x=e.getParameter(e.FRAMEBUFFER_BINDING);if(e.bindFramebuffer(e.FRAMEBUFFER,t),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,m,M.level),f!==m||d!==M.level){if(e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE)return e.bindFramebuffer(e.FRAMEBUFFER,x),o=!0,!1;f=m,d=M.level}let F=M.width*M.height*4;return e.bindBuffer(e.PIXEL_PACK_BUFFER,n),F!==i&&(e.bufferData(e.PIXEL_PACK_BUFFER,F,e.STREAM_READ),i=F),e.pixelStorei(e.PACK_ALIGNMENT,4),e.readPixels(0,0,M.width,M.height,e.RGBA,e.UNSIGNED_BYTE,0),e.bindBuffer(e.PIXEL_PACK_BUFFER,null),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,null,0),e.bindFramebuffer(e.FRAMEBUFFER,x),a=e.fenceSync(e.SYNC_GPU_COMMANDS_COMPLETE,0),e.flush(),l=M.width,c=M.height,!!a}catch{return o=!0,!1}},poll(){if(!a)return null;let m=e.clientWaitSync(a,0,0);if(m!==e.ALREADY_SIGNALED&&m!==e.CONDITION_SATISFIED)return m===e.WAIT_FAILED&&(e.deleteSync(a),a=null,o=!0),null;e.deleteSync(a),a=null;let g=new Uint8Array(l*c*4);return e.bindBuffer(e.PIXEL_PACK_BUFFER,n),e.getBufferSubData(e.PIXEL_PACK_BUFFER,0,g),e.bindBuffer(e.PIXEL_PACK_BUFFER,null),{data:g,width:l,height:c}},dispose(){a&&e.deleteSync(a),t&&e.deleteFramebuffer(t),n&&e.deleteBuffer(n),a=t=n=null}}}var rl=\`#version 300 es
void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0.,1.);}\`,wo=\`#version 300 es
precision highp float;
precision highp int;
uniform sampler2D uSource;
uniform int uLevel;
float lum(vec3 c){ return dot(c,vec3(.2126,.7152,.0722)); }
\`,nl=\`#version 300 es
precision highp float;
precision highp int;
uniform sampler2D uSource;
uniform int uLevel, uWidth;
void main(){
  vec4 c=texelFetch(uSource,ivec2(gl_VertexID%uWidth,gl_VertexID/uWidth),uLevel);
  float bin=floor(dot(c.rgb,vec3(.2126,.7152,.0722))*255.+.5);
  gl_Position=c.a*255.<8.?vec4(2.,2.,0.,1.):vec4((bin+.5)/128.-1.,0.,0.,1.);
  gl_PointSize=1.;
}\`,al=\`#version 300 es
precision highp float;
out vec4 o;
void main(){ o=vec4(1.); }\`,ol=\`#version 300 es
precision highp float;
uniform sampler2D uHistogram;
out vec4 o;
void main(){
  float count=0.;
  for(int v=0;v<256;v++)count+=texelFetch(uHistogram,ivec2(v,0),0).r;
  if(count<.5){o=vec4(0.,1.,0.,1.);return;}
  float low=1.,high=1.,seen=0.;bool lowFound=false;
  for(int v=0;v<256;v++){
    seen+=texelFetch(uHistogram,ivec2(v,0),0).r;
    if(!lowFound&&seen>=count*.02){low=float(v)/255.;lowFound=true;}
    if(seen>=count*.98){high=float(v)/255.;break;}
  }
  o=high-low<.08?vec4(0.,1.,0.,1.):vec4(low,high,0.,1.);
}\`,il=\`\${wo}
uniform ivec2 uSize;
out vec4 o;
void main(){
  int ring=max(1,int(floor(float(min(uSize.x,uSize.y))*.03+.5)));
  float clear=0.,sum=0.,square=0.,count=0.;
  for(int y=0;y<128;y++){
    if(y>=uSize.y)break;
    for(int x=0;x<128;x++){
      if(x>=uSize.x)break;
      vec4 c=texelFetch(uSource,ivec2(x,y),uLevel);
      if(c.a*255.<249.5)clear+=1.;
      if(x>=ring&&y>=ring&&x<uSize.x-ring&&y<uSize.y-ring)continue;
      float l=lum(c.rgb);sum+=l;square+=l*l;count+=1.;
    }
  }
  float ground=sum/max(1.,count);
  o=vec4(clear/float(uSize.x*uSize.y),ground,sqrt(max(0.,square/max(1.,count)-ground*ground)),1.);
}\`,ll=\`\${wo}
uniform sampler2D uStats;
out vec4 o;
void main(){
  vec4 stats=texelFetch(uStats,ivec2(0),0);
  vec4 c=texelFetch(uSource,ivec2(gl_FragCoord.xy),uLevel);
  if(stats.x>.01){o=vec4(0.,0.,0.,c.a);return;}
  if(stats.z>=.07){o=vec4(1.,0.,0.,1.);return;}
  float t=clamp((abs(lum(c.rgb)-stats.y)-.035)/.12,0.,1.);
  o=vec4(0.,0.,0.,t*t*(3.-2.*t));
}\`,sl=\`#version 300 es
precision highp float;
precision highp int;
uniform sampler2D uImage;
uniform ivec2 uStep;
uniform int uRadius;
out vec4 o;
void main(){
  ivec2 at=ivec2(gl_FragCoord.xy),last=textureSize(uImage,0)-1;
  float sum=0.,total=0.;
  for(int k=-16;k<=16;k++){
    if(k<-2*uRadius||k>2*uRadius)continue;
    float w=float(2*uRadius+1-abs(k));
    sum+=texelFetch(uImage,clamp(at+uStep*k,ivec2(0),last),0).a*w;total+=w;
  }
  o=vec4(texelFetch(uImage,at,0).r,0.,0.,sum/total);
}\`,Qn=new WeakMap,ko=e=>{Qn.delete(e)};function Ao(e){if(!e.getExtension("EXT_color_buffer_float")||!e.getExtension("EXT_float_blend"))return null;let t=(v,A=rl)=>{let r=(re,J)=>{let ne=e.createShader(re);return e.shaderSource(ne,J),e.compileShader(ne),ne},E=e.createProgram(),L=r(e.VERTEX_SHADER,A),Y=r(e.FRAGMENT_SHADER,v);if(e.attachShader(E,L),e.attachShader(E,Y),e.linkProgram(E),e.deleteShader(L),e.deleteShader(Y),!e.getProgramParameter(E,e.LINK_STATUS))return e.deleteProgram(E),null;let Q=new Map;return{program:E,at:re=>(Q.has(re)||Q.set(re,e.getUniformLocation(E,re)),Q.get(re))}},n=Qn.get(e);n||Qn.set(e,n=new Map);let a=n,i=(v,A)=>{let r=a.get(v);if(r)return r;let E=A();if(!E)throw new Error("The glyph field could not build its GPU measure.");return a.set(v,E),E},l=[],c=(v,A,r,E)=>{let L=e.createTexture(),Y=e.createFramebuffer();e.bindTexture(e.TEXTURE_2D,L);for(let[re,J]of[[e.TEXTURE_MIN_FILTER,E],[e.TEXTURE_MAG_FILTER,E],[e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE],[e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE]])e.texParameteri(e.TEXTURE_2D,re,J);let Q={texture:L,buffer:Y,width:0,height:0,format:v,type:A,base:r};return l.push(Q),Q},o=(v,A,r)=>{let E=v;v.width===A&&v.height===r||(v.width=A,v.height=r,e.bindTexture(e.TEXTURE_2D,v.texture),e.texImage2D(e.TEXTURE_2D,0,E.format,A,r,0,E.base,E.type,null),e.bindFramebuffer(e.FRAMEBUFFER,v.buffer),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,v.texture,0))},f=null,d=null,m=null,g=null,w=null,T=null,M=e.createVertexArray(),x=(v,A)=>{e.bindFramebuffer(e.FRAMEBUFFER,A.buffer),e.viewport(0,0,A.width,A.height),e.useProgram(v.program)},F=(v,A,r)=>{e.activeTexture(e.TEXTURE11),e.bindTexture(e.TEXTURE_2D,v),e.uniform1i(A.at(r),11)};return{get levels(){return d?.texture??null},get scope(){return T?.texture??null},measureLevels(v,A,r){let E=Hr(A,r,128),L=i("histogram",()=>t(al,nl)),Y=i("levels",()=>t(ol));f??(f=c(e.R32F,e.FLOAT,e.RED,e.NEAREST)),d??(d=c(e.RGBA32F,e.FLOAT,e.RGBA,e.NEAREST)),o(f,256,1),o(d,1,1),x(L,f),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT),F(v,L,"uSource"),e.uniform1i(L.at("uLevel"),E.level),e.uniform1i(L.at("uWidth"),E.width),e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE),e.bindVertexArray(M),e.drawArrays(e.POINTS,0,E.width*E.height),e.disable(e.BLEND),x(Y,d),F(f.texture,Y,"uHistogram"),e.drawArrays(e.TRIANGLES,0,3)},measureScope(v,A,r){let E=Hr(A,r,128),L=Math.min(128,E.width),Y=Math.min(128,E.height),Q=i("stats",()=>t(il)),re=i("subject",()=>t(ll)),J=i("blur",()=>t(sl));m??(m=c(e.RGBA32F,e.FLOAT,e.RGBA,e.NEAREST)),g??(g=c(e.RGBA8,e.UNSIGNED_BYTE,e.RGBA,e.NEAREST)),w??(w=c(e.RGBA8,e.UNSIGNED_BYTE,e.RGBA,e.NEAREST)),T??(T=c(e.RGBA8,e.UNSIGNED_BYTE,e.RGBA,e.LINEAR)),o(m,1,1),o(g,L,Y),o(w,L,Y),o(T,L,Y),e.bindVertexArray(M),x(Q,m),F(v,Q,"uSource"),e.uniform1i(Q.at("uLevel"),E.level),e.uniform2i(Q.at("uSize"),L,Y),e.drawArrays(e.TRIANGLES,0,3),x(re,g),F(v,re,"uSource"),e.uniform1i(re.at("uLevel"),E.level),e.activeTexture(e.TEXTURE12),e.bindTexture(e.TEXTURE_2D,m.texture),e.uniform1i(re.at("uStats"),12),e.drawArrays(e.TRIANGLES,0,3);let ne=Math.min(8,Math.max(1,Math.round(Math.min(L,Y)*.02)));x(J,w),F(g.texture,J,"uImage"),e.uniform2i(J.at("uStep"),1,0),e.uniform1i(J.at("uRadius"),ne),e.drawArrays(e.TRIANGLES,0,3),x(J,T),F(w.texture,J,"uImage"),e.uniform2i(J.at("uStep"),0,1),e.drawArrays(e.TRIANGLES,0,3)},dispose(){for(let v of l)e.deleteTexture(v.texture),e.deleteFramebuffer(v.buffer);M&&e.deleteVertexArray(M),l.length=0,f=d=m=g=w=T=null}}}var cl=\`#version 300 es
void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0.,1.);}\`,Yt=new Set,Ro=new Set,Et=0,ra=0,So=null,Vr=120,No=new Float64Array(Vr),Qt=0,Ho=(e=Qt)=>{let t=Math.min(e,Qt),n=new Array(t);for(let a=0;a<t;a++)n[a]=No[(pr-t+a)%Vr];return n},Kt=0,pr=0,mr=1,Xr=0,Lo=0;function ul(e){Et=0,Kt&&e>Kt&&(No[pr%Vr]=e-Kt,pr++,Qt<Vr&&Qt++),Kt=e,ra=performance.now();let t=Yt;Yt=Ro,Ro=t;for(let a of t)try{a(e)}catch(i){typeof console<"u"&&console.error(i)}t.clear(),Mt?.endFrame(e);let n=performance.now()-ra;if(Xr=Xr*.9+n*.1,e-Lo>500){Lo=e;let a=zo(),i=!!Mt?.overloaded;(Xr>a*.5||i)&&mr<3?mr++:Xr<a*.2&&!i&&mr>1&&mr--}Yt.size||(Kt=0)}var Xo=()=>mr;function aa(e){Yt.add(e),Et&&So!==requestAnimationFrame&&(Et=0),Et||(So=requestAnimationFrame,Et=requestAnimationFrame(ul))}function oa(e){Yt.delete(e),!Yt.size&&Et&&(cancelAnimationFrame(Et),Et=0,Kt=0)}var Co=1e3/60,_o=-1/0;function zo(){if(Qt<20)return 1e3/60;if(pr-_o<15)return Co;_o=pr;let e=Ho().sort((t,n)=>t-n);return Co=Math.min(1e3/60,Math.max(1e3/360,e[Math.floor(e.length*.2)]))}var gr=new Set,ia=new Set,la=new Set,qo=new Set,sa=new Set,Zn=!1,Po=null,Jn=null,ea=null,zr=null,Do=e=>{let t=null;for(let n of gr){if(n.target===window){(!n.near||n.near()||n.inside)&&n.move(e);continue}t??(t=e.composedPath()),t.includes(n.target)?(n.inside=!0,n.move(e)):n.inside&&(n.inside=!1,n.leave())}},fl=()=>{for(let e of gr)e.inside=!1,e.leave()},hl=()=>{for(let e of[...ia])e()},dl=()=>{for(let e of[...la])e()},Go=()=>{for(let e of[...qo])e()},ml=e=>{for(let t of[...sa])t(e)},pl=()=>typeof document>"u"?void 0:document.fonts;function Io(){let e=gr.size+ia.size+la.size+qo.size+sa.size>0;if(typeof document>"u"||(Po!==document&&(Zn=!1,Po=document,Jn=ea=null,zr=null),e===Zn))return;Zn=e;let t=e?"addEventListener":"removeEventListener";if(typeof window<"u"&&(window[t]?.("pointermove",Do,{capture:!0,passive:!0}),window[t]?.("pointerdown",Do,{capture:!0,passive:!0})),document[t]?.("pointerleave",fl),document[t]?.("visibilitychange",hl),pl()?.[t]?.("loadingdone",ml),Jn??(Jn=typeof matchMedia=="function"?matchMedia("(prefers-reduced-motion: reduce)"):null),ea??(ea=typeof matchMedia=="function"?matchMedia("(prefers-color-scheme: dark)"):null),Jn?.[t]?.("change",dl),ea?.[t]?.("change",Go),e){zr??(zr=typeof MutationObserver=="function"?new MutationObserver(Go):null);for(let n of[document.documentElement,document.body])n&&zr?.observe(n,{attributes:!0,attributeFilter:["class","data-theme","data-mode","style"]})}else zr?.disconnect()}var br=(e,t)=>(e.add(t),Io(),()=>{e.delete(t)&&Io()});function Vo(e){let t=e.target;if(typeof window>"u"||t===window||typeof document>"u")return br(gr,e);let n=t,a=n.getRootNode?.();if(n.ownerDocument===document&&(!a||a===document))return br(gr,e);let i=e.move,l=()=>e.leave();return n.addEventListener("pointermove",i,{passive:!0}),n.addEventListener("pointerdown",i,{passive:!0}),n.addEventListener("pointerleave",l),()=>{n.removeEventListener("pointermove",i),n.removeEventListener("pointerdown",i),n.removeEventListener("pointerleave",l)}}var jo=e=>br(ia,e),$o=e=>br(la,e);var Ko=e=>br(sa,e),hr=new Map,dr=null,ta=new Map,Yo=e=>t=>{for(let n of t)for(let a of[...e.get(n.target)??[]])a(n)},Qo=(e,t,n)=>{let a=e.get(t);return a?(a.add(n),!1):(e.set(t,new Set([n])),!0)},Zo=(e,t,n)=>{let a=e.get(t);return!a?.delete(n)||a.size?!1:(e.delete(t),!0)};function jr(e,t){return typeof ResizeObserver!="function"?()=>{}:(dr??(dr=new ResizeObserver(Yo(hr))),Qo(hr,e,t)?dr.observe(e):queueMicrotask(()=>{hr.get(e)?.has(t)&&t({target:e})}),()=>{Zo(hr,e,t)&&dr?.unobserve(e),hr.size||(dr?.disconnect(),dr=null)})}function Jo(e,t,n){if(typeof IntersectionObserver!="function")return()=>{};let a=ta.get(t);if(!a){let c=new Map;a={observer:new IntersectionObserver(Yo(c),{rootMargin:t}),watch:c},ta.set(t,a)}let{observer:i,watch:l}=a;return Qo(l,e,n)||i.unobserve(e),i.observe(e),()=>{Zo(l,e,n)&&i.unobserve(e),l.size||(i.disconnect(),ta.delete(t))}}var Uo=new WeakMap;function ca(e){let t=Uo.get(e);if(t)return t;let n={activeTexture:e.activeTexture.bind(e),bindTexture:e.bindTexture.bind(e),deleteTexture:e.deleteTexture.bind(e),useProgram:e.useProgram.bind(e),deleteProgram:e.deleteProgram.bind(e),bindFramebuffer:e.bindFramebuffer.bind(e),deleteFramebuffer:e.deleteFramebuffer.bind(e),viewport:e.viewport.bind(e),pixelStorei:e.pixelStorei.bind(e)},a=e.TEXTURE0,i=e.TEXTURE_2D,l=e.FRAMEBUFFER,c=[],o=-1,f,d,m="",g=new Map,w=()=>{c.length=0,o=-1,f=void 0,d=void 0,m="",g.clear()},T=e;return T.activeTexture=M=>{let x=M-a;x!==o&&(o=x,n.activeTexture(M))},T.bindTexture=(M,x)=>{if(M===i&&o>=0){if(c[o]===x)return;c[o]=x}else M===i&&(c.length=0);n.bindTexture(M,x)},T.deleteTexture=M=>{for(let x=0;x<c.length;x++)c[x]===M&&(c[x]=void 0);n.deleteTexture(M)},T.useProgram=M=>{M!==f&&(f=M,n.useProgram(M))},T.deleteProgram=M=>{M===f&&(f=void 0),n.deleteProgram(M)},T.bindFramebuffer=(M,x)=>{if(M===l){if(x===d)return;d=x}else d=void 0;n.bindFramebuffer(M,x)},T.deleteFramebuffer=M=>{M===d&&(d=void 0),n.deleteFramebuffer(M)},T.pixelStorei=(M,x)=>{g.get(M)!==x&&(g.set(M,x),n.pixelStorei(M,x))},T.viewport=(M,x,F,v)=>{let A=\`\${M},\${x},\${F},\${v}\`;A!==m&&(m=A,n.viewport(M,x,F,v))},Uo.set(e,w),w}var gl=3e3,Oo=256*1024*1024,bl=32,qr=[1,.85,.7,.58,.5],xr=class{constructor(t,n){this.gl=t;this.onChange=n;this.level=0;this.overloaded=!1;this.queries=[];this.open=null;this.drew=!1;this.gpuMs=[];this.cpuMs=[];this.changedAt=0;this.checkedAt=-1/0;this.frameNo=0;this.timer=t.getExtension("EXT_disjoint_timer_query_webgl2")}begin(){if(!this.drew&&(this.drew=!0,this.timer&&!this.open&&this.queries.length<4&&(this.frameNo++&7)===0)){let t=this.gl.createQuery();t&&(this.gl.beginQuery(this.timer.TIME_ELAPSED_EXT,t),this.open=t)}}end(t,n){let a=this.gl,i=this.timer;if(this.drew&&(this.cpuMs.push(n),this.cpuMs.length>60&&this.cpuMs.shift(),i&&this.open&&(a.endQuery(i.TIME_ELAPSED_EXT),this.queries.push({query:this.open,frame:t}),this.open=null)),this.drew=!1,i&&this.queries.length&&a.getQueryParameter(this.queries[0].query,a.QUERY_RESULT_AVAILABLE)){let l=a.getParameter(i.GPU_DISJOINT_EXT);for(;this.queries.length&&a.getQueryParameter(this.queries[0].query,a.QUERY_RESULT_AVAILABLE);){let{query:c}=this.queries.shift();l||(this.gpuMs.push(a.getQueryParameter(c,a.QUERY_RESULT)/1e6),this.gpuMs.length>60&&this.gpuMs.shift()),a.deleteQuery(c)}}this.adapt(t)}skip(){this.drew=!1}reset(){this.queries=[],this.open=null,this.gpuMs=[],this.cpuMs=[]}adapt(t){if(t-this.checkedAt<250)return;this.checkedAt=t;let n=zo(),a=this.gpuMs.length>=5&&Math.min(...this.gpuMs.slice(-5))>n*1.5,i=this.gpuMs.length>=10||a?this.gpuMs:null,l;if(i)l=i.slice().sort((o,f)=>o-f)[Math.floor(i.length*.75)]/n;else{if(Qt<30||this.cpuMs.length<10)return;let o=Ho(30).sort((d,m)=>d-m),f=this.cpuMs.slice().sort((d,m)=>d-m)[this.cpuMs.length>>1];l=o[Math.floor(o.length*.75)]/n>1.6&&f<n*.5?1:.5}if(this.overloaded=l>.8&&this.atMinimum,t-this.changedAt<(l>.8?800:4e3))return;let c=this.level;l>2?c=qr.length-1:l>.8&&c<qr.length-1?c++:l<.3&&c>0&&c--,c!==this.level&&(this.level=c,this.changedAt=t,this.gpuMs=[],this.cpuMs=[],this.onChange())}get scale(){return qr[this.level]}get atMinimum(){return this.level===qr.length-1}},na=class{constructor(){this.lost=!1;this.programs=new Map;this.atlases=new Map;this.vertex=null;this.vao=null;this.clients=new Set;this.parallel=null;this.lostTimer=0;this.renderer="";this.forgetState=()=>{};this.onLost=t=>{t.preventDefault(),this.lost=!0,this.forgetState(),this.reset();for(let n of[...this.clients])n.lost();clearTimeout(this.lostTimer),this.lostTimer=setTimeout(()=>{if(this.lost){this.canvas.removeEventListener?.("webglcontextlost",this.onLost),this.canvas.removeEventListener?.("webglcontextrestored",this.onRestored);try{this.create()}catch{return}this.restored()}},1e3)};this.onRestored=()=>{clearTimeout(this.lostTimer),this.lost=!1,this.forgetState(),this.restored()};this.idleTimer=0;this.create()}create(){let t=null,n=null,a={alpha:!0,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!0,preserveDrawingBuffer:!0,powerPreference:"high-performance"};if(typeof document<"u"&&(t=document.createElement("canvas"),n=t.getContext("webgl2",a)),!n&&typeof OffscreenCanvas=="function")try{t=new OffscreenCanvas(1,1),n=t.getContext("webgl2",a)}catch{n=null}if(!n||!t)throw new Error("WebGL2 is not available for the glyph field.");this.canvas=t,this.gl=n,this.forgetState=ca(n),this.lost=!1,t.width=t.height=1,this.parallel=n.getExtension("KHR_parallel_shader_compile");let i=this.frames?.level??0;this.frames=new xr(n,()=>{for(let o of[...this.clients])o.rescale()}),this.frames.level=i;let l=n.getExtension("WEBGL_debug_renderer_info");this.renderer=String(n.getParameter(l?l.UNMASKED_RENDERER_WEBGL:n.RENDERER)??""),t.addEventListener?.("webglcontextlost",this.onLost),t.addEventListener?.("webglcontextrestored",this.onRestored);let c=!n.getExtension("EXT_color_buffer_float")&&!n.getExtension("EXT_color_buffer_half_float");this.program(Nr(c)),this.program(fr(0))}restored(){for(let t of[...this.clients])t.restored()}reset(){this.programs.clear(),this.atlases.clear(),this.vertex=null,this.vao=null,this.frames.reset()}join(t){this.clients.add(t),clearTimeout(this.idleTimer)}leave(t){if(this.clients.delete(t),this.clients.size){this.fit();return}this.lost||(this.canvas.width=this.canvas.height=1,this.frames.level=0),clearTimeout(this.idleTimer),this.idleTimer=setTimeout(()=>{this.clients.size||this.dispose()},gl)}dispose(){if(clearTimeout(this.lostTimer),this.canvas.removeEventListener?.("webglcontextlost",this.onLost),this.canvas.removeEventListener?.("webglcontextrestored",this.onRestored),!this.lost)try{this.gl.getExtension("WEBGL_lose_context")?.loseContext()}catch{}this.reset(),Mt===this&&(Mt=null)}program(t){let n=this.programs.get(t);if(n)return n;let a=this.gl,i=(f,d)=>{let m=a.createShader(f);return a.shaderSource(m,d),a.compileShader(m),m};this.vertex??(this.vertex=i(a.VERTEX_SHADER,cl));let l=a.createProgram(),c=i(a.FRAGMENT_SHADER,t);a.attachShader(l,this.vertex),a.attachShader(l,c),a.linkProgram(l);let o={program:l,locations:null,fragment:c};return this.programs.set(t,o),o}linked(t,n=!1){if(t.locations)return!0;let a=this.gl;if(!n&&this.parallel&&!a.getProgramParameter(t.program,this.parallel.COMPLETION_STATUS_KHR))return!1;if(!a.getProgramParameter(t.program,a.LINK_STATUS)){if(a.isContextLost())return!1;throw new Error(t.fragment&&a.getShaderInfoLog(t.fragment)||a.getProgramInfoLog(t.program)||"Glyph field program failed to link.")}let i={};for(let l=a.getProgramParameter(t.program,a.ACTIVE_UNIFORMS)-1;l>=0;l--){let c=a.getActiveUniform(t.program,l).name.replace(/\\[0\\]$/,"");i[c]=a.getUniformLocation(t.program,c)}return t.locations=i,!0}get canCompileInParallel(){return!!this.parallel}vertexArray(){return this.vao??(this.vao=this.gl.createVertexArray())}atlas(t,n,a){let i=this.atlases.get(t);if(i)i.refs||(this.atlases.delete(t),this.atlases.set(t,i));else{let l=this.gl,c=l.createTexture();l.bindTexture(l.TEXTURE_2D,c);for(let[o,f]of[[l.TEXTURE_MIN_FILTER,l.NEAREST],[l.TEXTURE_MAG_FILTER,l.NEAREST],[l.TEXTURE_WRAP_S,l.CLAMP_TO_EDGE],[l.TEXTURE_WRAP_T,l.CLAMP_TO_EDGE]])l.texParameteri(l.TEXTURE_2D,o,f);i={key:t,texture:c,refs:0,final:!1,users:new Set,bytes:0},this.atlases.set(t,i),this.paintAtlas(i,n)}return i.refs++,i.users.add(a),i}hasAtlas(t){return this.atlases.has(t)}paintAtlas(t,n){let a=this.gl,{image:i,final:l}=n();a.bindTexture(a.TEXTURE_2D,t.texture),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,!1),a.texImage2D(a.TEXTURE_2D,0,a.RGBA8,a.RGBA,a.UNSIGNED_BYTE,i),t.bytes=i.width*i.height*4,t.final=l;for(let c of[...t.users])c()}releaseAtlas(t,n){!t||!t.users.delete(n)||--t.refs>0||this.evictAtlases()}evictAtlases(){let t=[...this.atlases.values()].filter(a=>!a.refs),n=t.length-bl;for(let a of t){if(n<=0&&!this.overBudget)break;n--,this.atlases.delete(a.key),this.lost||this.gl.deleteTexture(a.texture)}}fit(){if(this.lost)return;let t=1,n=1;for(let l of this.clients){let[c,o]=l.size();t=Math.max(t,c),n=Math.max(n,o)}let a=this.canvas,i=l=>Math.ceil(l/256)*256;a.width*a.height>i(t)*i(n)*2&&(a.width=i(t),a.height=i(n))}get bytes(){let t=this.canvas.width*this.canvas.height*4*2;for(let n of this.clients)t+=n.bytes();for(let n of this.atlases.values())t+=n.bytes;return t}get overBudget(){return this.bytes>Oo}get roomy(){return this.bytes<Oo*.85}begin(t,n){let a=this.canvas;if(a.width<t||a.height<n){let i=l=>Math.ceil(l/256)*256;a.width=Math.max(a.width,i(t)),a.height=Math.max(a.height,i(n))}this.frames.begin()}present(t,n,a){t.globalCompositeOperation="copy",t.imageSmoothingEnabled=!1,t.drawImage(this.canvas,0,this.canvas.height-a,n,a,0,0,n,a)}endFrame(t){if(this.lost){this.frames.skip();return}this.frames.end(t,performance.now()-ra)}get level(){return this.frames.level}get overloaded(){return this.frames.overloaded}get scale(){return this.frames.scale}get atMinimum(){return this.frames.atMinimum}},Mt=null,Bo=!1;function ei(){if(Mt||Bo)return Mt;try{Mt=new na}catch{Bo=!0}return Mt}var Wo=new WeakSet,ti=(e,t)=>{t?Wo.add(e):Wo.delete(e)};var xl=/^[\\u1100-\\u115f\\u2e80-\\ua4cf\\uac00-\\ud7a3\\uf900-\\ufaff\\ufe30-\\ufe4f\\uff00-\\uff60\\uffe0-\\uffe6]|^[\\u{20000}-\\u{3fffd}]/u,$r=e=>xl.test(e),ri='"Hiragino Sans", "Hiragino Kaku Gothic ProN", "Yu Gothic", YuGothic, "Noto Sans JP", "Noto Sans CJK JP", Meiryo, sans-serif';var Kr=class{constructor(t,n,a){this.previous=null;this.peak=0;this.width=t,this.height=n,this.span=a??Math.min(t,n);let i=t*n;this.pixels=new Uint8Array(i*4),this.signal=new Float32Array(i),this.offsetX=new Float32Array(i),this.offsetY=new Float32Array(i),this.driftX=new Float32Array(i),this.driftY=new Float32Array(i),this.u=new Float32Array(i),this.v=new Float32Array(i),this.ink=new Float32Array(i),this.a=new Float32Array(i),this.b=new Float32Array(i),this.c=new Float32Array(i),this.pressure=new Float32Array(i),this.pressureNext=new Float32Array(i),this.divergence=new Float32Array(i),this.curl=new Float32Array(i)}get active(){return this.peak>2e-4}clear(){for(let t of[this.u,this.v,this.ink,this.a,this.b,this.c,this.pressure,this.pressureNext,this.divergence,this.curl,this.signal,this.pixels,this.offsetX,this.offsetY,this.driftX,this.driftY])t.fill(0);this.previous=null,this.peak=0}leave(){this.previous=null}move(t,n,a,i=performance.now()){if(!Number.isFinite(t+n+a+i))return;t=Math.max(0,Math.min(1,t)),n=Math.max(0,Math.min(1,n)),a=Math.max(.1,Math.min(1,a));let l=this.previous;if(this.previous={x:t,y:n,time:i},!l)return;let c=(t-l.x)*(this.width-1),o=(n-l.y)*(this.height-1),f=Math.hypot(c,o);if(f<.001)return;let d=this.span,m=i>l.time?Math.max(1/240,(i-l.time)/1e3):1/60,g=Math.min(12,f/d/m),w=1-Math.exp(-g/2.2),T=d*(.022+a*.075)*(.65+w*.95),M=Math.min(128,Math.max(1,Math.ceil(f/(T*.4)))),x=f/T*(.32+w*.22)/M,F=c/f,v=o/f,A=-v,r=F,E=f*(2+w*18)/M;for(let L=0;L<M;L++){let Y=(L+.5)/M,Q=(l.x+(t-l.x)*Y)*(this.width-1),re=(l.y+(n-l.y)*Y)*(this.height-1),J=Math.max(1,Math.floor(Q-T*3)),ne=Math.min(this.width-2,Math.ceil(Q+T*3)),_=Math.max(1,Math.floor(re-T*3)),ee=Math.min(this.height-2,Math.ceil(re+T*3));for(let K=_;K<=ee;K++)for(let S=J;S<=ne;S++){let D=((S-Q)*F+(K-re)*v)/T,Z=((S-Q)*A+(K-re)*r)/T,q=Math.exp(-D*D*.65-Z*Z*1.7),C=K*this.width+S;this.ink[C]=1-(1-this.ink[C])*Math.exp(-q*x);let U=1-Z*Z*.55,H=D*Z*.7;this.u[C]=Math.max(-80,Math.min(80,this.u[C]+(F*U+A*H)*q*E)),this.v[C]=Math.max(-80,Math.min(80,this.v[C]+(v*U+r*H)*q*E))}}this.peak=1}read(t,n,a){n=Math.max(.5,Math.min(this.width-1.5,n)),a=Math.max(.5,Math.min(this.height-1.5,a));let i=n|0,l=a|0,c=n-i,o=a-l,f=l*this.width+i;return(t[f]*(1-c)+t[f+1]*c)*(1-o)+(t[f+this.width]*(1-c)+t[f+this.width+1]*c)*o}sample(t,n){return this.read(this.signal,t*(this.width-1),n*(this.height-1))}displacement(t,n,a){a[0]=this.read(this.offsetX,t*(this.width-1),n*(this.height-1)),a[1]=this.read(this.offsetY,t*(this.width-1),n*(this.height-1))}step(t){if(!this.active||!Number.isFinite(t))return;let n=Math.max(0,Math.min(.05,t)),a=this.width,i=this.height;for(;n>1e-7;){let l=Math.min(.016666666666666666,n);n-=l;let c=Math.exp(-1.9*l),o=Math.exp(-3.2*l);for(let d=1;d<i-1;d++)for(let m=1;m<a-1;m++){let g=d*a+m,w=Math.max(.5,Math.min(a-1.5,m-this.u[g]*l)),T=Math.max(.5,Math.min(i-1.5,d-this.v[g]*l)),M=w|0,x=T|0,F=w-M,v=T-x,A=x*a+M,r=(1-F)*(1-v),E=F*(1-v),L=(1-F)*v,Y=F*v;this.a[g]=(this.u[A]*r+this.u[A+1]*E+this.u[A+a]*L+this.u[A+a+1]*Y)*c,this.b[g]=(this.v[A]*r+this.v[A+1]*E+this.v[A+a]*L+this.v[A+a+1]*Y)*c,this.c[g]=(this.ink[A]*r+this.ink[A+1]*E+this.ink[A+a]*L+this.ink[A+a+1]*Y)*o}[this.u,this.a]=[this.a,this.u],[this.v,this.b]=[this.b,this.v],[this.ink,this.c]=[this.c,this.ink];for(let d=1;d<i-1;d++)for(let m=1;m<a-1;m++){let g=d*a+m;this.curl[g]=(this.v[g+1]-this.v[g-1]-this.u[g+a]+this.u[g-a])*.5}for(let d=1;d<i-1;d++)for(let m=1;m<a-1;m++){let g=d*a+m,w=Math.abs(this.curl[g+1])-Math.abs(this.curl[g-1]),T=Math.abs(this.curl[g+a])-Math.abs(this.curl[g-a]),M=Math.hypot(w,T)+1e-4,x=this.curl[g]*l*10,F=Math.hypot(this.u[g],this.v[g]);this.u[g]+=T/M*x,this.v[g]-=w/M*x;let v=Math.min(1,F/(Math.hypot(this.u[g],this.v[g])+1e-6));this.u[g]*=v,this.v[g]*=v,this.divergence[g]=-.5*(this.u[g+1]-this.u[g-1]+this.v[g+a]-this.v[g-a])}this.pressure.fill(0);for(let d=0;d<4;d++){for(let m=1;m<i-1;m++)for(let g=1;g<a-1;g++){let w=m*a+g;this.pressureNext[w]=(this.divergence[w]+this.pressure[w-1]+this.pressure[w+1]+this.pressure[w-a]+this.pressure[w+a])*.25}[this.pressure,this.pressureNext]=[this.pressureNext,this.pressure]}let f=0;for(let d=1;d<i-1;d++)for(let m=1;m<a-1;m++){let g=d*a+m;this.u[g]=Math.max(-80,Math.min(80,this.u[g]-(this.pressure[g+1]-this.pressure[g-1])*.5)),this.v[g]=Math.max(-80,Math.min(80,this.v[g]-(this.pressure[g+a]-this.pressure[g-a])*.5)),this.driftX[g]+=(this.u[g]*3.6-58*this.offsetX[g]-12*this.driftX[g])*l,this.driftY[g]+=(this.v[g]*3.6-58*this.offsetY[g]-12*this.driftY[g])*l,this.offsetX[g]=Math.max(-2,Math.min(2,this.offsetX[g]+this.driftX[g]*l)),this.offsetY[g]=Math.max(-2,Math.min(2,this.offsetY[g]+this.driftY[g]*l)),this.signal[g]=1-Math.exp(-Math.hypot(this.u[g],this.v[g])*.06-this.ink[g]*.16),f=Math.max(f,this.signal[g])}this.peak=f}if(!this.active){this.clear();return}for(let l=0;l<this.ink.length;l++){let c=Math.round(Math.min(1,this.signal[l])*65535);this.pixels[l*4]=c>>>8,this.pixels[l*4+1]=c&255,this.pixels[l*4+2]=Math.round(128+this.offsetX[l]*63.5),this.pixels[l*4+3]=Math.round(128+this.offsetY[l]*63.5)}}};var ni=e=>e==="subject"||e==="outside"?e:"all";function ye(e,t,n,a,i){if(!(i<1))for(let l=0;l<2;l++){for(let c=0;c<a;c++){let o=0,f=c*n;for(let d=-i;d<=i;d++)o+=e[f+Math.max(0,Math.min(n-1,d))];for(let d=0;d<n;d++)t[f+d]=o/(i*2+1),o+=e[f+Math.min(n-1,d+i+1)]-e[f+Math.max(0,d-i)]}for(let c=0;c<n;c++){let o=0;for(let f=-i;f<=i;f++)o+=t[Math.max(0,Math.min(a-1,f))*n+c];for(let f=0;f<a;f++)e[f*n+c]=o/(i*2+1),o+=t[Math.min(a-1,f+i+1)*n+c]-t[Math.max(0,f-i)*n+c]}}}var ua=new Float32Array(0);function Yr(e,t,n,a,i){let l=t*n,c=i&&i.width===t&&i.height===n?i:{width:t,height:n,subject:new Float32Array(l),depth:new Float32Array(l),key:"none"},{subject:o,depth:f}=c,d=0;for(let M=0;M<l;M++)e[M*4+3]<250&&d++;let m=M=>(e[M*4]*.2126+e[M*4+1]*.7152+e[M*4+2]*.0722)/255,g="none",w=0;if(d>l*.01)g="alpha";else if(a)g="mask";else{let M=0,x=0,F=0,v=Math.max(1,Math.round(Math.min(t,n)*.03));for(let r=0;r<n;r++)for(let E=0;E<t;E++){if(E>=v&&r>=v&&E<t-v&&r<n-v)continue;let L=m(r*t+E);M+=L,x+=L*L,F++}w=M/Math.max(1,F),Math.sqrt(Math.max(0,x/Math.max(1,F)-w*w))<.07&&(g="ground")}for(let M=0;M<l;M++){let x=e[M*4+3]/255,F=m(M),v=1;if(g==="alpha")v=x;else if(g==="ground"){let A=Math.max(0,Math.min(1,(Math.abs(F-w)-.035)/.12));v=A*A*(3-2*A)}o[M]=v*(a?Math.max(0,Math.min(1,a[M])):1),f[M]=F*x}c.key=g,ua.length<l&&(ua=new Float32Array(l));let T=ua;return ye(o,T,t,n,Math.max(1,Math.round(Math.min(t,n)*.02))),ye(f,T,t,n,Math.max(1,Math.round(Math.min(t,n)*.035))),c}var Gt=11,Be=e=>Math.max(0,Math.min(1,e)),G=(e,t,n)=>{let a=Be((n-e)/(t-e));return a*a*(3-2*a)};function je(e,t,n=256){let a=0;for(let o=0;o<e.length;o++)e[o]>a&&(a=e[o]);if(a<=0)return 0;let i=new Uint32Array(n);for(let o=0;o<e.length;o++)i[Math.min(n-1,Math.floor(Math.max(0,e[o])/a*n))]++;let l=0,c=e.length*t;for(let o=0;o<n;o++)if(l+=i[o],l>=c)return(o+1)/n*a;return a}var vl=12e3,da=class{constructor(t){this.n=t;this.arrays=[];this.next=0}take(t){this.next===this.arrays.length&&this.arrays.push(new Float32Array(this.n));let n=this.arrays[this.next++];return t?n.set(t):n.fill(0),n}reset(){this.next=0}},Qr=null;function yl(e,t,n,a,i,l,c,o,f){let d=i*l,m=f.take(),g=S=>(Dt(S,m,i,l,c),S),w=(S,D)=>{let Z=f.take();for(let q=0;q<d;q++)Z[q]=S[q]*D[q];return g(Z)},T=g(f.take(t)),M=g(f.take(n)),x=g(f.take(a)),F=g(f.take(e)),v=w(t,t),A=w(t,n),r=w(t,a),E=w(n,n),L=w(n,a),Y=w(a,a),Q=w(t,e),re=w(n,e),J=w(a,e),ne=f.take(),_=f.take(),ee=f.take(),K=f.take();for(let S=0;S<d;S++){let D=Q[S]-T[S]*F[S],Z=re[S]-M[S]*F[S],q=J[S]-x[S]*F[S],C=v[S]-T[S]*T[S]+o,U=A[S]-T[S]*M[S],H=r[S]-T[S]*x[S],te=E[S]-M[S]*M[S]+o,le=L[S]-M[S]*x[S],pe=Y[S]-x[S]*x[S]+o,De=te*pe-le*le,V=H*le-U*pe,ae=U*le-H*te,Re=C*pe-H*H,Me=U*H-C*le,xe=C*te-U*U,Le=C*De+U*V+H*ae,Te=Math.abs(Le)>1e-12?1/Le:0;ne[S]=(De*D+V*Z+ae*q)*Te,_[S]=(V*D+Re*Z+Me*q)*Te,ee[S]=(ae*D+Me*Z+xe*q)*Te,K[S]=F[S]-ne[S]*T[S]-_[S]*M[S]-ee[S]*x[S]}g(ne),g(_),g(ee),g(K);for(let S=0;S<d;S++)e[S]=ne[S]*t[S]+_[S]*n[S]+ee[S]*a[S]+K[S]}function Dt(e,t,n,a,i){let l=i*2+1;for(let c=0;c<a;c++){let o=c*n,f=0;for(let d=-i;d<=i;d++)f+=e[o+Math.max(0,Math.min(n-1,d))];for(let d=0;d<n;d++)t[o+d]=f/l,f+=e[o+Math.min(n-1,d+i+1)]-e[o+Math.max(0,d-i)]}for(let c=0;c<n;c++){let o=0;for(let f=-i;f<=i;f++)o+=t[Math.max(0,Math.min(a-1,f))*n+c];for(let f=0;f<a;f++)e[f*n+c]=o/l,o+=t[Math.min(a-1,f+i+1)*n+c]-t[Math.max(0,f-i)*n+c]}}function fa(e,t,n,a,i,l,c){let o=n*a,f=c.take(),d=c.take(t),m=c.take(e),g=c.take(),w=c.take();for(let T=0;T<o;T++)g[T]=t[T]*t[T],w[T]=t[T]*e[T];Dt(d,f,n,a,i),Dt(m,f,n,a,i),Dt(g,f,n,a,i),Dt(w,f,n,a,i);for(let T=0;T<o;T++){let M=(w[T]-d[T]*m[T])/(g[T]-d[T]*d[T]+l);g[T]=M,w[T]=m[T]-M*d[T]}Dt(g,f,n,a,i),Dt(w,f,n,a,i);for(let T=0;T<o;T++)e[T]=g[T]*t[T]+w[T]}function ha(e,t,n,a,i,l=2){for(let c=0;c<l;c++){for(let o=0;o<a;o++)for(let f=0;f<n;f++){let d=o*n+f,m=e[d];f>0&&(m=Math.max(m,Math.min(t[d],e[d-1]*i))),o>0&&(m=Math.max(m,Math.min(t[d],e[d-n]*i),f>0?Math.min(t[d],e[d-n-1]*i):0,f<n-1?Math.min(t[d],e[d-n+1]*i):0)),e[d]=m}for(let o=a-1;o>=0;o--)for(let f=n-1;f>=0;f--){let d=o*n+f,m=e[d];f<n-1&&(m=Math.max(m,Math.min(t[d],e[d+1]*i))),o<a-1&&(m=Math.max(m,Math.min(t[d],e[d+n]*i),f>0?Math.min(t[d],e[d+n-1]*i):0,f<n-1?Math.min(t[d],e[d+n+1]*i):0)),e[d]=m}}}function Zr(e,t,n,a,i){for(let l=0;l<a;l++)for(let c=0;c<n;c++){let o=1;for(let f=Math.max(0,c-i);f<=Math.min(n-1,c+i);f++)o=Math.min(o,e[l*n+f]);t[l*n+c]=o}for(let l=0;l<a;l++)for(let c=0;c<n;c++){let o=1;for(let f=Math.max(0,l-i);f<=Math.min(a-1,l+i);f++)o=Math.min(o,t[f*n+c]);e[l*n+c]=o}}function El(e,t,n,a,i){let l=n*a,c=Math.min(n,a),o=i.take(),f=i.take(),d=i.take(),m=i.take(),g=i.take();for(let h=0;h<l;h++){let P=e[h*4+3]/255;g[h]=P,o[h]=t[h*4]/255*P,f[h]=t[h*4+1]/255*P,d[h]=t[h*4+2]/255*P,m[h]=(e[h*4]*.299+e[h*4+1]*.587+e[h*4+2]*.114)/255*P}let w=i.take(),T=(h,P)=>{let R=i.take(h);return ye(R,w,n,a,P),R},M=Math.max(2,Math.round(c*.04)),x=Math.max(M+2,Math.round(c*.12)),F=Math.max(2,Math.round(c*.05)),v=T(m,1),A=T(m,M),r=T(m,x),E=i.take(),L=i.take(),Y=i.take(),Q=i.take(),re=i.take();for(let h=0;h<a;h++)for(let P=0;P<n;P++){let R=h*n+P;E[R]=Math.abs(m[R]-v[R]),L[R]=Math.abs(v[R]-A[R]),Y[R]=Math.abs(A[R]-r[R]),Q[R]=Math.abs(m[h*n+Math.min(n-1,P+1)]-m[h*n+Math.max(0,P-1)]),re[R]=Math.abs(m[Math.min(a-1,h+1)*n+P]-m[Math.max(0,h-1)*n+P])}ye(E,w,n,a,F),ye(L,w,n,a,F),ye(Y,w,n,a,F),ye(Q,w,n,a,2),ye(re,w,n,a,2);let J=Math.max(.01,je(E,.9)+je(L,.9)),ne=T(o,1),_=T(f,1),ee=T(d,1),K=i.take(),S=i.take(),D=i.take(),Z=0;for(let h=0;h<l;h++){let P=ne[h],R=_[h],ge=ee[h],ce=Math.max(P,R,ge),j=Math.min(P,R,ge),ue=ce-j;D[h]=ce,S[h]=ce>.001?ue/ce:0,Z+=ue;let me=0;ue>1e-4&&(me=ce===P?((R-ge)/ue+6)%6:ce===R?(ge-P)/ue+2:(P-R)/ue+4),K[h]=me*60}let q=G(.02,.07,Z/l),C=Math.max(2,Math.round(a*.06)),U=new Float32Array(a);for(let h=0;h<a;h++){let P=0;for(let R=0;R<n;R++)P+=E[h*n+R]+L[h*n+R];U[h]=P/n}let H=.5,te=0;for(let h=Math.max(C,Math.round(a*.12));h<=Math.min(a-C,Math.round(a*.88));h++){let P=0,R=0,ge=0,ce=0;for(let X=0;X<n;X++){let ie=0,fe=0,Ce=0,Se=0,Ge=0,Ie=0;for(let _e=1;_e<=C;_e++){let lt=(h-_e)*n+X,Ze=(h+_e-1)*n+X;ie+=ne[lt],fe+=_[lt],Ce+=ee[lt],Se+=ne[Ze],Ge+=_[Ze],Ie+=ee[Ze]}let ze=(Math.abs(ie-Se)+Math.abs(fe-Ge)+Math.abs(Ce-Ie))/C;P+=ze,R+=ze>.12?1:0}let j=Math.max(2,Math.round(a*.15)),ue=Math.max(0,h-j),me=Math.min(a,h+j);for(let X=ue;X<h;X++)ge+=U[X];for(let X=h;X<me;X++)ce+=U[X];ge/=h-ue,ce/=me-h;let I=G(-.05,.3,(ce-ge)/(ce+ge+1e-4)),B=G(.08,.35,P/n)*(R/n)*I;B>te&&(te=B,H=h/a)}let le=G(.15,.45,te),pe=i.take(),De=i.take(),V=i.take();for(let h=0;h<l;h++)pe[h]=Math.min(o[h],f[h],d[h]);Zr(pe,w,n,a,1),ye(pe,w,n,a,M);for(let h=0;h<l;h++)De[h]=L[h]+Y[h];let ae=0,Re=0,Me=0;for(let h=0;h<l;h++)ae+=ne[h],Re+=_[h],Me+=ee[h];ae/=l,Re/=l,Me/=l;let xe=T(ne,M),Le=T(_,M),Te=T(ee,M),$e=T(ne,x),tt=T(_,x),O=T(ee,x);for(let h=0;h<l;h++){let P=Math.hypot(xe[h]-ae,Le[h]-Re,Te[h]-Me),R=Math.hypot(xe[h]-$e[h],Le[h]-tt[h],Te[h]-O[h]);V[h]=(P+R*1.5)*(.4+.6*S[h]*q+.4*(1-q))}let ve=i.take(),He=i.take(),Ke=i.take(),de=i.take(),Ye=i.take(),Xe=i.take(),Fe=i.take(),rt=i.take(),ht=i.take(),nt=i.take();for(let h=0;h<a;h++)for(let P=0;P<n;P++)nt[h*n+P]=Math.abs(m[Math.min(a-1,h+1)*n+P]-m[Math.max(0,h-1)*n+P]);ye(nt,w,n,a,1);for(let h=0;h<a;h++)for(let P=0;P<n;P++){let R=h*n+P,ge=(h+.5)/a,ce=K[R],j=S[R]*q,ue=D[R],me=E[R]+L[R],I=G(175,200,ce)*(1-G(250,275,ce))*G(.08,.25,j),B=(1-G(45,65,ce)+G(290,330,ce))*G(.2,.45,j)*G(.3,.55,ue),X=(1-G(.15,.35,j))*G(.45,.7,ue)*le,ie=(1-G(.08,.2,ue))*le,fe=le>.3?1-G(H,H+.1,ge):1-G(.4,.8,ge),Ce=1-G(.02,.06,me),Se=1-G(.03,.09,me);He[R]=Math.max(I*Ce,ie*.7*(1-G(.008,.025,me)),B*Se*.9)*fe,Ke[R]=Math.max(He[R],X*Ce*fe),ve[R]=h===0?He[R]:0,de[R]=G(150,172,ce)*(1-G(232,250,ce))*G(.25,.45,j),Fe[R]=G(1.3,2.2,(Q[R]+.004)/(re[R]+.004))*G(.35,.55,v[R])*(1-G(.1,.18,S[R]*q))*G(.025,.07,me)*G(.025,.045,nt[R]);let Ge=1-G(.18,.4,j),Ie=G(.55,.8,ue)*G(.05,.12,me);Ye[R]=Math.max(de[R],Ge*.85,Ie*.8)}ha(ve,He,n,a,.995,1),ha(ve,Ke,n,a,.8,1);let dt=0;for(let h=0;h<l;h++)dt+=ve[h];let at=dt>l*.04&&le>.3;if(at)for(let h=0;h<a;h++)for(let P=0;P<n;P++)de[h*n+P]*=G(H,H+.05,(h+.5)/a);if(at){let h=i.take(),P=i.take(),R=i.take();for(let I=0;I<l;I++)h[I]=xe[I]*.299+Le[I]*.587+Te[I]*.114;for(let I=0;I<a;I++)for(let B=0;B<n;B++)P[I*n+B]=v[Math.min(a-1,I+1)*n+B]-v[Math.max(0,I-1)*n+B];let ge=new Uint8Array(l);for(let I=1;I<a-1;I++)for(let B=0;B<n;B++){let X=Math.abs(P[I*n+B]),ie=X>.03;for(let fe=-3;fe<=3&&ie;fe++)fe&&I+fe>=0&&I+fe<a&&Math.abs(P[(I+fe)*n+B])>X&&(ie=!1);ge[I*n+B]=ie?1:0}let ce=(I,B,X,ie=!0)=>{let fe=xe[B]+Le[B]+Te[B]+.05,Ce=xe[X]+Le[X]+Te[X]+.05,Se=Math.abs(xe[B]/fe-xe[X]/Ce)+Math.abs(Le[B]/fe-Le[X]/Ce)+Math.abs(Te[B]/fe-Te[X]/Ce),Ge=Math.min(Math.abs(K[B]-K[X]),360-Math.abs(K[B]-K[X])),Ie=Math.max(1-G(.1,.25,Se),(1-G(15,35,Ge))*G(.15,.3,Math.min(S[B],S[X]))),ze=Math.max(G(2,3,(re[B]+.004)/(Q[B]+.004))*G(.015,.04,E[B]+L[B])*G(.4,.55,E[B]/(E[B]+L[B]+1e-4)),1-G(.12,.25,h[B]));return Ie*(ie?ze:1)*(1-G(h[X]*.82+.02,h[X]*1.02+.05,h[B]))},j=0,ue=0;for(let I=Math.max(3,Math.round(a*Math.max(.25,H)));I<Math.round(a*.88);I++){let B=0;for(let ie=0;ie<n;ie++)(ge[(I-1)*n+ie]||ge[I*n+ie]||ge[(I+1)*n+ie])&&B++;if(B<n*.5)continue;let X=0;for(let ie=I+1;ie<Math.min(a,2*I);ie++)for(let fe=0;fe<n;fe++)X+=ce(I,ie*n+fe,(2*I-ie)*n+fe);X>ue&&(ue=X,j=I)}let me=G(.05,.1,ue/l);if(me>0)for(let I=j+1;I<Math.min(a,2*j);I++)for(let B=0;B<n;B++){let X=I*n+B;rt[X]=ce(j,X,(2*j-I)*n+B)*me,ht[X]=ce(j,X,(2*j-I)*n+B,!1)*me,R[X]=rt[X]}ye(R,w,n,a,1);for(let I=0;I<l;I++)rt[I]=Math.max(rt[I],R[I]),de[I]=Math.max(de[I],rt[I])}let ot=T(de,x);for(let h=0;h<l;h++)de[h]*=G(.15,.35,ot[h]);let Tr=T(de,M);for(let h=0;h<l;h++){de[h]*=1-He[h]*.8;let P=Math.min(Math.abs(K[h]-200),360-Math.abs(K[h]-200));Xe[h]=G(.28,.45,S[h]*q)*G(55,80,P)*(1-G(.3,.6,ht[h]))}let Fr=T(Xe,M);for(let h=0;h<l;h++)Xe[h]=Math.max(Xe[h]*(1-(1-G(.15,.3,Fr[h]))*G(.55,.7,D[h])*G(.5,.65,S[h])),1-g[h]),Ye[h]=Math.min(Math.max(Ye[h],ht[h]*.9),Math.max(de[h],G(.25,.6,Tr[h])))*(1-ve[h])*(1-Xe[h]);ha(de,Ye,n,a,.97);let Bt=i.take(Fe),it=Math.max(2,Math.round(a*.12));for(let h=0;h<n;h++){let P=0;for(let R=-it;R<=it;R++)P+=Fe[Math.max(0,Math.min(a-1,R))*n+h];for(let R=0;R<a;R++)Bt[R*n+h]=P/(it*2+1),P+=Fe[Math.min(a-1,R+it+1)*n+h]-Fe[Math.max(0,R-it)*n+h]}ye(Bt,w,n,a,1);for(let h=0;h<l;h++)Fe[h]=G(.2,.45,Bt[h])*G(.2,.5,Fe[h]+Bt[h]*.5)*(1-ve[h]);fa(ve,m,n,a,Math.max(2,Math.round(c*.04)),.002,i),fa(de,m,n,a,Math.max(2,Math.round(c*.04)),.002,i),fa(Fe,m,n,a,Math.max(2,Math.round(c*.03)),.002,i),ye(Xe,w,n,a,1);for(let h=0;h<l;h++)ve[h]=G(.3,.7,ve[h])*g[h],Fe[h]=G(.3,.7,Fe[h])*g[h]*(1-ve[h]),de[h]=G(.3,.7,de[h])*(1-ve[h])*(1-Fe[h])*(1-G(.15,.4,Xe[h]));Zr(ve,w,n,a,2),Zr(de,w,n,a,2),Zr(Fe,w,n,a,1),ye(ve,w,n,a,1),ye(de,w,n,a,1),ye(Fe,w,n,a,1);let Qe=1/Math.max(.02,je(V,.97)),tr=1/Math.max(.01,je(De,.9)),mt=je(pe,.97),se=je(pe,.1),Ve=G(.06,.25,mt-se),ke=i.take();for(let h=0;h<a;h++)for(let P=0;P<n;P++){let R=h*n+P,ge=(P+.5)/n,ce=(h+.5)/a,j=Math.max(ve[R],de[R]),ue=E[R]+L[R]+Y[R],me=Be(((E[R]+L[R]*.6)/(ue+.004)-.25)/.55)*.6+Be((E[R]+L[R])/J)*.4,I=G(.04,.35,ue/J)*(1-j),B=Be((pe[R]-se)/Math.max(.05,mt-se))*.55+(1-Be(De[R]*tr))*.25+Be((ee[R]-ne[R])*2+.3)*.2*q,X=Ve*G(.12,.35,A[R])*(.4+.6*le),ie=ce<H?.45:.45+.55*G(0,1,(ce-H)/Math.max(.15,1-H)),fe=le*ie+(1-le)*(.5+(ce-.5)*.4),Ce=E[R]/(E[R]+L[R]+1e-4),Se=G(.2,.7,(E[R]+L[R])/J)*(.35+.65*le)*(1-j),Ge=1-Be(Math.hypot((ge-.5)*1.2,ce-.52)*1.5),Ie=Be(V[R]*Qe)*(.55+.45*Ge),ze=.3*I,_e=.25*X,lt=.12+.45*le,Ze=.12*Se,st=.35*(1-.4*le)*(1-j);ke[R]=(ze*me+_e*(1-B)+lt*fe+Ze*Be(1.6-Ce*1.6)+st*Ie+.08*.5)/(ze+_e+lt+Ze+st+.08)*(1-.85*ve[R])*(1-.45*de[R]*(1-le))}let At=Yr(e,n,a);if(At.key!=="none")for(let h=0;h<l;h++)ke[h]=At.subject[h]*.7+ke[h]*.3;return ye(ke,w,n,a,Math.max(1,Math.round(c*.03))),yl(ke,ne,_,ee,n,a,Math.max(2,Math.round(c*.07)),.004,i),{depth:ke,water:de,sky:ve,falls:Fe}}function Jr(e,t,n,a,i,l,c){if(t===l&&n===c)return e[i*l+a];let o=Math.max(0,Math.min(t-1,(a+.5)*t/l-.5)),f=Math.max(0,Math.min(n-1,(i+.5)*n/c-.5)),d=Math.min(t-2,Math.floor(o)),m=Math.min(n-2,Math.floor(f)),g=o-d,w=f-m;if(d<0||m<0)return e[Math.round(f)*t+Math.round(o)];let T=m*t+d,M=T+t;return(e[T]*(1-g)+e[T+1]*g)*(1-w)+(e[M]*(1-g)+e[M+1]*g)*w}function ai(e,t,n,a,i=e){let l=t*n,c=a?.length===l*Gt?a:new Float32Array(l*Gt);if(!l)return c;let o=Math.min(t,n),f=new Float32Array(l),d=new Float32Array(l),m=new Float32Array(l),g=new Float32Array(l),w=new Float32Array(l),T=new Float32Array(l);for(let C=0;C<l;C++){let U=e[C*4+3]/255;f[C]=(e[C*4]*.299+e[C*4+1]*.587+e[C*4+2]*.114)/255*U}d.set(f),ye(d,T,t,n,Math.max(1,Math.round(o*.012))),m.set(f),ye(m,T,t,n,Math.max(1,Math.round(o*.03)));for(let C=0;C<l;C++){g[C]=Math.abs(f[C]-d[C]);let U=Math.max(0,f[C]-.55)/.45;w[C]=U*U}ye(g,T,t,n,Math.max(1,Math.round(o*.02)));let M=1/Math.max(.02,je(g,.95));ye(w,T,t,n,Math.max(1,Math.round(o*.05)));let x=1/Math.max(.03,je(w,.98)),F=Math.max(1,Math.ceil(Math.sqrt(l/vl))),v=Math.max(1,Math.floor(t/F)),A=Math.max(1,Math.floor(n/F)),r=v*A,E=e,L=i;if(F>1){let C=new Uint8ClampedArray(r*4),U=i===e?C:new Uint8ClampedArray(r*4);for(let H=0;H<A;H++)for(let te=0;te<v;te++){let le=[0,0,0,0,0,0,0];for(let V=H*F;V<(H+1)*F;V++)for(let ae=te*F;ae<(te+1)*F;ae++){let Re=(V*t+ae)*4;for(let Me=0;Me<4;Me++)le[Me]+=e[Re+Me];if(U!==C)for(let Me=0;Me<3;Me++)le[4+Me]+=i[Re+Me]}let pe=(H*v+te)*4,De=F*F;for(let V=0;V<4;V++)C[pe+V]=le[V]/De;if(U!==C){for(let V=0;V<3;V++)U[pe+V]=le[4+V]/De;U[pe+3]=C[pe+3]}}E=C,L=U}Qr?.n!==r&&(Qr=new da(r)),Qr.reset();let{depth:Y,water:Q,sky:re,falls:J}=El(E,L,v,A,Qr),ne=je(Y,.03),_=je(Y,.97),ee=Math.max(.05,_-ne),K=0,S=0,D=0,Z=new Float32Array(l);for(let C=0;C<n;C++)for(let U=0;U<t;U++){let H=C*t+U,te=H*Gt,le=Be((Jr(Y,v,A,U,C,t,n)-ne)/ee);c[te+1]=le,c[te+8]=Be(Jr(Q,v,A,U,C,t,n)),c[te+9]=Be(Jr(re,v,A,U,C,t,n)),c[te+10]=Be(Jr(J,v,A,U,C,t,n));let pe=le*le*le*(.25+f[H]);K+=(U+.5)/t*pe,S+=(C+.5)/n*pe,D+=pe,Z[H]=Math.hypot(m[C*t+Math.min(t-1,U+1)]-m[C*t+Math.max(0,U-1)],m[Math.min(n-1,C+1)*t+U]-m[Math.max(0,C-1)*t+U])}K=D>0?Math.max(.3,Math.min(.7,K/D)):.5,S=D>0?Math.max(.3,Math.min(.7,S/D)):.5;let q=1/Math.max(.004,je(Z,.97));for(let C=0;C<n;C++)for(let U=0;U<t;U++){let H=C*t+U,te=H*Gt,le=(m[C*t+Math.min(t-1,U+1)]-m[C*t+Math.max(0,U-1)])*q,pe=(m[Math.min(n-1,C+1)*t+U]-m[Math.max(0,C-1)*t+U])*q;c[te]=m[H],c[te+2]=Math.min(1,w[H]*x),c[te+3]=Math.min(1,g[H]*M),c[te+4]=Math.max(-1,Math.min(1,-le)),c[te+5]=Math.max(-1,Math.min(1,-pe)),c[te+6]=K,c[te+7]=S}return c}var Zt=(e,t,n)=>{let a=Math.max(0,Math.min(1,(n-e)/(t-e)));return a*a*(3-2*a)},en=class{constructor(t,n){this.base=40;this.mass=0;this.calm=0;this.drift=[0,0];this.fade=3;this.age=0;this.peak=0;this.front=0;this.live=!1;this.bins=new Uint32Array(64);this.spare=new Float32Array(0);this.cols=Math.max(3,t|0),this.rows=Math.max(3,n|0);let a=this.cols*this.rows;this.h=new Float32Array(a),this.p=new Float32Array(a),this.speed=new Float32Array(a).fill(1),this.damp=new Float32Array(a).fill(1),this.wall=new Float32Array(a),this.trace=new Float32Array(a)}clear(){this.h.fill(0),this.p.fill(0),this.trace.fill(0),this.live=!1,this.peak=0}drop(t,n,a=1,i=3){let{cols:l,rows:c,h:o,p:f}=this,d=Math.max(1,i),m=Math.ceil(d*3);for(let g=Math.max(1,Math.floor(n-m));g<Math.min(c-1,Math.ceil(n+m));g++)for(let w=Math.max(1,Math.floor(t-m));w<Math.min(l-1,Math.ceil(t+m));w++){let T=w-t,M=g-n,x=(T*T+M*M)/(d*d),F=a*(1-x)*Math.exp(-x),v=g*l+w;o[v]+=F,f[v]+=F}this.age=0,this.live=!0,this.peak=Math.max(this.peak,a),this.front=Math.max(this.front,a)}step(t,n=1){if(!this.live||!(t>0))return this.live;t=Math.min(.05,t),this.age+=t;let{cols:a,rows:i,speed:l,damp:c,wall:o,trace:f}=this,d=Math.max(0,this.base*n),m=0;for(let _=0;_<l.length;_++)l[_]>m&&(m=l[_]);let g=Math.max(1,Math.min(8,Math.ceil(d*t*Math.sqrt(m)/.6))),w=this.calm,T=t/g,M=d*T*(d*T),x=this.mass*T*T,F=this.h,v=this.p;for(let _=0;_<g;_++){for(let K=1;K<i-1;K++)for(let S=1,D=K*a+1;S<a-1;S++,D++){let Z=F[D],q=F[D-1]+F[D+1]+F[D-a]+F[D+a]-4*Z,C=f[D],U=C>.02?Math.max(0,1-Math.abs(Z)/C):0,H=w*U*U*T,te=1-Math.min(.5,c[D]*T+H);v[D]=(Z+(Z-v[D])*te+M*l[D]*q-x*Z)*(1-o[D])*(1-Math.min(.5,H*.5))}let ee=F;F=v,v=ee}this.h=F,this.p=v;let A=this.drift[0]*t,r=this.drift[1]*t;(A||r)&&(this.carry(F,A,r),this.carry(v,A,r));for(let _=0;_<a;_++)F[_]=F[a+_]*.5,F[(i-1)*a+_]=F[(i-2)*a+_]*.5;for(let _=0;_<i;_++)F[_*a]=F[_*a+1]*.5,F[_*a+a-1]=F[_*a+a-2]*.5;let E=Math.exp(-t*this.fade),L=0;for(let _=0;_<F.length;_++){let ee=Math.abs(F[_]);ee>L&&(L=ee);let K=f[_]*E;f[_]=ee>=K?ee:K<1e-4?0:K}this.peak=L;let Y=this.bins.fill(0),Q=L*.05,re=0;for(let _=0;_<F.length;_++)F[_]>Q&&(Y[Math.min(63,F[_]/L*64|0)]++,re++);let J=0,ne=63;for(;ne>0&&(J+=Y[ne],!(J>=re*.08));ne--);return this.front=Math.max(L*.15,(ne+1)/64*L),L<.004?(this.clear(),!1):!0}carry(t,n,a){let{cols:i,rows:l}=this;this.spare.length!==t.length&&(this.spare=new Float32Array(t.length));let c=this.spare;for(let o=0,f=0;o<l;o++){let d=Math.min(l-1.001,Math.max(0,o-a)),m=d|0,g=d-m;for(let w=0;w<i;w++,f++){let T=Math.min(i-1.001,Math.max(0,w-n)),M=T|0,x=T-M,F=m*i+M;c[f]=(t[F]*(1-x)+t[F+1]*x)*(1-g)+(t[F+i]*(1-x)+t[F+i+1]*x)*g}}t.set(c)}slope(t,n){let{h:a,cols:i}=this,l=a.length;return n[0]=(a[Math.min(l-1,t+1)]-a[Math.max(0,t-1)])*.5,n[1]=(a[Math.min(l-1,t+i)]-a[Math.max(0,t-i)])*.5,n}};function ii(e,t,n=[-.5,-.8],a=e.cols,i=e.rows){let{cols:l,rows:c,speed:o,damp:f,wall:d}=e,m=Gt;if(t.length!==a*i*m)return n;let g=0,w=0,T=0;for(let M=0,x=0;M<c;M++){let F=Math.min(i-1,M*i/c|0);for(let v=0;v<l;v++,x++){let A=Math.min(a-1,v*a/l|0),r=(F*a+A)*m,E=t[r+3],L=t[r+8],Y=t[r+9],Q=t[r+2],re=t[r+1],J=A<a-1?m:0,ne=A>0?-m:0,_=F<i-1?a*m:0,ee=F>0?-a*m:0,K=Math.hypot(t[r+1+J]-t[r+1+ne],t[r+1+_]-t[r+1+ee]),S=Math.hypot(t[r+4],t[r+5]),D=Math.max(L,Y*.9),Z=1-Zt(.2,.8,E),q=Math.max(.12,Math.max(D,.2+.65*Z)*(1-.45*Zt(.55,.95,re)*(1-L)));o[x]=q*q;let C=Math.max(0,1-D);f[x]=.9*L+1.6*Y*(1-L)+C*(1.4+6.5*Zt(.25,.9,E)),d[x]=Math.min(.4,.35*Zt(.12,.35,K)*(1-L*.6)+.1*Zt(.6,1,S)*(1-D)),g+=(v/(l-1)-.5)*Q,w+=(M/(c-1)-.5)*Q,T+=Q}}if(oi(o,l,c,2),oi(f,l,c,1),T>.5){let M=Math.hypot(g,w);M/T>.02&&(n[0]=g/M,n[1]=w/M)}return n}function oi(e,t,n,a){let i=new Float32Array(e.length);for(let l=0;l<2;l++){let c=l?i:e,o=l?e:i;for(let f=0;f<n;f++)for(let d=0;d<t;d++){let m=0,g=0;for(let w=-a;w<=a;w++){let T=l?d:d+w,M=l?f+w:f;T<0||M<0||T>=t||M>=n||(m+=c[M*t+T],g++)}o[f*t+d]=m/g}}}function li(e,t,n,a,i=1,l=e.cols,c=e.rows){let{cols:o,rows:f,h:d,trace:m}=e,g=Gt,w=i/Math.max(.01,e.front),T=n[0],M=n[1],x=t.length===l*c*g;for(let F=0,v=0;F<f;F++){let A=Math.min(c-1,F*c/f|0);for(let r=0;r<o;r++,v++){let E=d[v]*w,L=(A*l+Math.min(l-1,r*l/o|0))*g,Y=x?t[L+9]:0,Q=x?Math.max(t[L+8],.75*(1-Zt(.1,.45,t[L+3]))*(1-Y)):0,re=Math.max(0,1-Math.max(Q,Y)),J=(d[r<o-1?v+1:v]-d[r>0?v-1:v])*.5*w,ne=(d[F<f-1?v+o:v]-d[F>0?v-o:v])*.5*w,_=-J*6+(x?t[L+4]*.35:0),ee=-ne*6+(x?t[L+5]*.35:0),K=_*T+ee*M,S=Math.max(-1,Math.min(1,K)),D=E>0?E:E*.45,Z=Q*(D*.8+S*.4*Math.min(1,Math.abs(E)*4))+Y*(Math.min(1,m[v]*w)*.3+D*.15)+re*(D*.55+S*.25*Math.min(1,Math.abs(E)*4)),q=Q*Math.max(0,S)**3*Math.min(1,Math.max(0,E)*3)*.9+re*Math.max(0,S)**4*Math.min(1,Math.max(0,E)*3)*.25;Z=Math.max(-1,Math.min(1,Z));let C=Math.round(Z*32767+32768);a[v*4]=C>>>8,a[v*4+1]=C&255,a[v*4+2]=Math.round(Math.min(1,q)*255),a[v*4+3]=255}}return a}var Ml=["none","flow","orb","drift","swell","caustics","contour","aurora","ripple","halo","interference","mesh","cascade","constellation"],It=["glyph","dot","pixel","mosaic","lego","voxel","disco","dither","hex","led","cmyk","stipple","engraving","crosshatch","woodblock","risograph","pointillism","inlay","tick","bayer"],Tl=[{value:"fluid",label:"Fluid",description:"An ink-in-water wake that bends the image and swirls the characters."},{value:"lantern",label:"Lantern",description:"A soft light follows the pointer and lifts the characters it passes, without distortion."},{value:"trail",label:"Trail",description:"The Asciify Trail: in the wake, sparse characters fill in and dense ones open up, then settle. No distortion."},{value:"loupe",label:"Loupe",description:"A glass loupe glides after the pointer and magnifies the characters it covers."},{value:"reveal",label:"Reveal",description:"Under a soft spotlight the characters take the source image's own colours. Best over a photo or video in one ink."},{value:"none",label:"Off",description:"The field stays still under the pointer."}],Fl={radius:.13,strength:.5,trail:.45,follow:12},wl={bloom:0,bloomRadius:2,scanlines:0,grain:0,chroma:0,curvature:0},kl={strength:.55,radius:.45},ft={radius:.075,force:1,dissipation:1.6,refraction:.03,glow:.55,resolution:128,curl:24},Al={charset:" .,:-=+*#%@",cellSize:12,cellAspect:1,cellFit:"pixel",font:'ui-monospace, "SF Mono", Menlo, Consolas, monospace',fontWeight:500,glyphScale:.8,mark:"glyph",dotScale:.9,markAngle:-35,accents:0,shuffle:0,sample:"area",linePitch:.5,lineWeight:1,sparkle:0,textRepeat:"flow",glyphOrder:"tone",color:"ink",ink:"#f3ba32",highlight:"auto",background:"transparent",brightness:0,contrast:1,gamma:1,invert:!1,levels:"auto",blend:"auto",saturation:1.1,ramp:[],shade:.5,backdrop:0,fit:"cover",focus:{x:.5,y:.5},vignette:0,drift:0,scene:"flow",scale:1,clear:!1,speed:1,hover:"fluid",fluid:ft,lantern:Fl,trail:kl,post:wl,scope:"all",tap:"surface",maxPixelRatio:2,respectReducedMotion:!0},z=(e,t,n,a)=>typeof e=="number"&&Number.isFinite(e)?Math.min(n,Math.max(t,e)):a,rn=(e,t)=>typeof e=="string"&&/^#([\\da-f]{3}|[\\da-f]{6})$/i.test(e.trim())?e.trim().toLowerCase():t,si=/^[\\u0020-\\u007e\\u00a0-\\u02ff\\u0370-\\u0482\\u048a-\\u052f\\u2010-\\u20cf\\u2100-\\u2bff]*$/,tn;function Tt(e){return nn(e).slice()}var vr=new Map;function nn(e){let t=vr.get(e);if(t)return t;let n=Rl(e);return vr.size>=32&&vr.delete(vr.keys().next().value),vr.set(e,n),n}function Rl(e){if(!si.test(e)&&tn===void 0){let n=Intl.Segmenter;tn=n?new n(void 0,{granularity:"grapheme"}):null}return(tn&&!si.test(e)?Array.from(tn.segment(e),n=>n.segment):Array.from(e)).filter(n=>n!==\`
\`&&n!=="\\r"&&n!=="	").slice(0,256)}function Sl(e){let t=Tt(e).filter(n=>n.trim());return t.length>0&&t.filter($r).length*2>t.length}var Ll=(e,t,n)=>{let a=It.includes(e)?e:t;return(a==="glyph"||a==="inlay")&&Sl(n)},Cl=(e,t)=>{if(!Array.isArray(e))return t;let n=e.map(a=>rn(a,"")).filter(Boolean).slice(0,6);return n.length>=2?n:[]};function ma(e={},t=Al){let n=typeof e.charset=="string"&&Tt(e.charset).length>=2?e.charset:t.charset,a=t.fluid||ft,i=e.fluid===void 0?t.fluid:e.fluid,l=i===!1?!1:(()=>{let m=i===!0||!i?a:{...a,...i};return{radius:z(m.radius,.005,.5,ft.radius),force:z(m.force,0,8,ft.force),dissipation:z(m.dissipation,.05,20,ft.dissipation),refraction:z(m.refraction,0,.5,ft.refraction),glow:z(m.glow,0,2,ft.glow),resolution:Math.round(z(m.resolution,16,512,ft.resolution)),curl:z(m.curl,0,80,ft.curl)}})(),c=Ml.includes(e.scene)?e.scene:t.scene,o=!!e.clear&&typeof e.clear=="object"&&("element"in e.clear||"nodeType"in e.clear||"rects"in e.clear),f=e.clear===void 0||o?t.clear:e.clear,d=f?{x:z(f.x,-.5,1.5,.25),y:z(f.y,-.5,1.5,.3),width:z(f.width,0,2,.5),height:z(f.height,0,2,.4),feather:z(f.feather,.005,1,.12),shape:f.shape==="rect"?"rect":"ellipse",pointer:z(f.pointer,0,1,0)}:!1;return{charset:n,cellSize:z(e.cellSize,1,96,t.cellSize),cellAspect:Ll(e.mark,t.mark,n)?Math.max(1,z(e.cellAspect,.3,2,t.cellAspect)):z(e.cellAspect,.3,2,t.cellAspect),cellFit:e.cellFit==="fill"||e.cellFit==="pixel"?e.cellFit:t.cellFit,font:typeof e.font=="string"&&e.font.trim()?e.font:t.font,fontWeight:Math.round(z(e.fontWeight,100,900,t.fontWeight)),glyphScale:z(e.glyphScale,.3,1.6,t.glyphScale),mark:It.includes(e.mark)?e.mark:t.mark,dotScale:z(e.dotScale,.1,1.4,t.dotScale),markAngle:z(e.markAngle,-360,360,t.markAngle),accents:z(e.accents,0,.3,t.accents),shuffle:z(e.shuffle,0,4,t.shuffle),sample:e.sample==="point"||e.sample==="area"||e.sample==="shape"?e.sample:t.sample,linePitch:z(e.linePitch,.2,4,t.linePitch),lineWeight:z(e.lineWeight,.2,3,t.lineWeight),sparkle:z(e.sparkle,0,.05,t.sparkle),textRepeat:e.textRepeat==="row"||e.textRepeat==="flow"?e.textRepeat:t.textRepeat,glyphOrder:e.glyphOrder==="text"||e.glyphOrder==="tone"||e.glyphOrder==="scatter"?e.glyphOrder:t.glyphOrder,color:e.color==="source"||e.color==="ink"?e.color:t.color,ink:rn(e.ink,t.ink),highlight:e.highlight==="auto"?"auto":rn(e.highlight,t.highlight),ramp:Cl(e.ramp,t.ramp),background:e.background==="transparent"?"transparent":rn(e.background,t.background),brightness:z(e.brightness,-1,1,t.brightness),contrast:z(e.contrast,0,4,t.contrast),gamma:z(e.gamma,.2,5,t.gamma),invert:typeof e.invert=="boolean"?e.invert:t.invert,levels:e.levels==="none"||e.levels==="auto"?e.levels:t.levels,blend:e.blend==="auto"||e.blend==="coarse"||e.blend==="on"||e.blend==="off"?e.blend:t.blend,saturation:z(e.saturation,0,3,t.saturation),shade:z(e.shade,0,1,t.shade),backdrop:z(e.backdrop,0,1,t.backdrop),fit:e.fit==="contain"||e.fit==="cover"?e.fit:t.fit,focus:{x:z(e.focus?.x,0,1,t.focus.x),y:z(e.focus?.y,0,1,t.focus.y)},vignette:z(e.vignette,0,1,t.vignette),drift:z(e.drift,0,2,t.drift),scene:c,scale:z(e.scale,.2,6,t.scale),clear:d,speed:z(e.speed,0,5,t.speed),hover:Tl.some(m=>m.value===e.hover)?e.hover:t.hover,fluid:l,lantern:{radius:z(e.lantern?.radius,.02,.6,t.lantern.radius),strength:z(e.lantern?.strength,0,1.5,t.lantern.strength),trail:z(e.lantern?.trail,0,3,t.lantern.trail),follow:z(e.lantern?.follow,1,60,t.lantern.follow)},trail:{strength:z(e.trail?.strength,0,1,t.trail.strength),radius:z(e.trail?.radius,.1,1,t.trail.radius)},post:{bloom:z(e.post?.bloom,0,2,t.post.bloom),bloomRadius:z(e.post?.bloomRadius,.5,8,t.post.bloomRadius),scanlines:z(e.post?.scanlines,0,1,t.post.scanlines),grain:z(e.post?.grain,0,1,t.post.grain),chroma:z(e.post?.chroma,0,1,t.post.chroma),curvature:z(e.post?.curvature,0,1,t.post.curvature)},scope:e.scope===void 0?t.scope:ni(e.scope),tap:e.tap==="ring"||e.tap==="none"||e.tap==="surface"?e.tap:t.tap,maxPixelRatio:z(e.maxPixelRatio,.5,4,t.maxPixelRatio),respectReducedMotion:typeof e.respectReducedMotion=="boolean"?e.respectReducedMotion:t.respectReducedMotion}}function pa(e,t,n,a,i,l={x:.5,y:.5}){if(!(e>0&&t>0&&n>0&&a>0))return{scale:[1,1],offset:[0,0]};let c=e/t,o=n/a,f=o>c,d=i==="cover"?f?[c/o,1]:[1,o/c]:f?[1,o/c]:[c/o,1],m=i==="cover"?[(1-d[0])*l.x,(1-d[1])*l.y]:[(1-d[0])*.5,(1-d[1])*.5];return{scale:d,offset:m}}function ci(e,t,n,a,i,l,c=8){if(!(n>=16&&a>=16&&e>0&&t>0&&i>0))return 1;let o=l==="cover"?Math.min(e/n,t/a):Math.max(e/n,t/a),f=c/i/o;return f>.5?1:2**-Math.floor(Math.log2(1/f))}function ui(e,t,n,a,i,l,c){if(e!=="fill"||!(i>0&&l>0))return[c.width,c.height];let o=t*a,f=o*n;return[i/Math.max(1,Math.floor(i/f+1e-6)),l/Math.max(1,Math.floor(l/o+1e-6))]}function an(e,t,n,a){let i=Math.max(2,Math.round(e*n)),l=Math.max(2,Math.round(i*t)),c=Math.min(16,Math.max(1,a)),o=Math.ceil(a/c);return{width:l,height:i,columns:c,rows:o,atlasWidth:c*l,atlasHeight:o*i}}function yr(e){let t=e.replace("#",""),n=t.length===3?t.split("").map(i=>i+i).join(""):t,a=Number.parseInt(n,16);return Number.isFinite(a)&&n.length===6?[(a>>16&255)/255,(a>>8&255)/255,(a&255)/255]:[0,0,0]}function ga(e){let t=new Uint32Array(256),n=0;for(let c=0;c+3<e.length;c+=4)e[c+3]<8||(t[Math.round(.2126*e[c]+.7152*e[c+1]+.0722*e[c+2])]++,n++);if(!n)return[0,1];let a=c=>{let o=0;for(let f=0;f<256;f++)if(o+=t[f],o>=n*c)return f/255;return 1},i=a(.02),l=a(.98);return l-i<.08?[0,1]:[i,l]}var Jt=e=>e.hover==="fluid"&&!e.fluid?"none":e.hover;function fi(e,t,n=24,a=.12,i="ellipse"){return e.width>0&&e.height>0?{x:(t.left-n-e.left)/e.width,y:(t.top-n-e.top)/e.height,width:(t.width+n*2)/e.width,height:(t.height+n*2)/e.height,feather:a,shape:i}:!1}function hi(e){let t=Tt(e),n=[];for(let a=0;a<t.length&&n.length<16;){if(!t[a].trim()){a++;continue}let i=a;for(;a<t.length&&t[a].trim();)a++;n.push(i,a-i)}return n}function di(e,t,n=256){let a=Math.min(.16666666666666666,n/Math.max(1,e,t));return[Math.max(2,Math.round(e*a)),Math.max(2,Math.round(t*a))]}function mi(e,t,n,a,i=8,l=28,c=new Uint8Array(n*a)){let o=n*a;if(c.length!==o&&(c=new Uint8Array(o)),c.fill(0),!(t.width>0&&t.height>0)||!e.length)return c;let f=n/t.width,d=a/t.height,m=Math.max(0,Math.round(l/2.56*f)),g=i+l*.5;for(let x of e){if(!(x.width>0&&x.height>0))continue;let F=Math.max(0,Math.round((x.left-g-t.left)*f)),v=Math.min(n,Math.round((x.left+x.width+g-t.left)*f)),A=Math.max(0,Math.round((x.top-g-t.top)*d)),r=Math.min(a,Math.round((x.top+x.height+g-t.top)*d));for(let E=A;E<r;E++)c.fill(255,(a-1-E)*n+F,(a-1-E)*n+Math.max(F,v))}if(!m)return c;let w=new Float32Array(Math.max(n,a)),T=new Float32Array(Math.max(n,a)+1),M=(x,F,v)=>{for(let A=0;A<3;A++){for(let r=0;r<x;r++)w[r]=c[v+r*F];T[0]=0;for(let r=0;r<x;r++)T[r+1]=T[r]+w[r];for(let r=0;r<x;r++){let E=Math.max(0,r-m),L=Math.min(x,r+m+1);c[v+r*F]=Math.round((T[L]-T[E])/(L-E))}}};for(let x=0;x<a;x++)M(n,1,x*n);for(let x=0;x<n;x++)M(a,n,x);return c}var _l=20,Pl=3,Dl=.15,Gl=/\\.(mp4|webm|mov|m4v|ogv)(\\?|#|$)/i;var Il=()=>{let e=typeof navigator>"u"?void 0:navigator;return 1e3/(!!e&&(e.hardwareConcurrency>0&&e.hardwareConcurrency<=2||!!e.deviceMemory&&e.deviceMemory<=2||!!e.connection?.saveData)?30:60)-2},Ul=3840*2160;var pi=new WeakMap;function wt(e,t){let n=pi.get(e);(!n||n.length!==t.length)&&pi.set(e,n=new Float64Array(t.length).fill(NaN));let a=!1;for(let i=0;i<t.length;i++)n[i]!==t[i]&&(a=!0,n[i]=t[i]);return a}var Ol=[new Float64Array(1),new Float64Array(2),new Float64Array(3),new Float64Array(4)],Mr=(e,t,n,a)=>{let i=a!==void 0?4:n!==void 0?3:t!==void 0?2:1,l=Ol[i-1];return l[0]=e,i>1&&(l[1]=t),i>2&&(l[2]=n),i>3&&(l[3]=a),l},N=(e,t,n)=>{t&&wt(t,Mr(n))&&e.uniform1f(t,n)},Ae=(e,t,n)=>{t&&wt(t,Mr(n))&&e.uniform1i(t,n)},We=(e,t,n,a)=>{t&&wt(t,Mr(n,a))&&e.uniform2f(t,n,a)},Bl=(e,t,n,a,i)=>{t&&wt(t,Mr(n,a,i))&&e.uniform3f(t,n,a,i)},Ft=(e,t,n,a,i,l)=>{t&&wt(t,Mr(n,a,i,l))&&e.uniform4f(t,n,a,i,l)},Wl=(e,t,n)=>{t&&wt(t,n)&&e.uniform2fv(t,n)},Er=(e,t,n)=>{t&&wt(t,n)&&e.uniform3fv(t,n)},xa=(e,t,n)=>{t&&wt(t,n)&&e.uniform4fv(t,n)},va=0,Nl=2,Hl=1280*720,on={alpha:!0,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!0,powerPreference:"high-performance"},ya=(e,t)=>\`\${e.fontWeight} \${Math.max(1,t.height*e.glyphScale)}px \${e.font}\`,gi=(e,t)=>\`\${nn(e.charset).join("")}\\0\${ya(e,t)}\\0\${t.width}x\${t.height}x\${t.columns}\`;function Xl(e,t,n,a){let i=Math.min(globalThis.devicePixelRatio||1,e.maxPixelRatio,Math.sqrt(Ul/Math.max(1,t*n)));return a<1&&i>1?Math.max(1,i*a):i}var Ut={atlas:(e,t,n)=>xi(e,t,n),shapes:e=>zl(e)},bi=(e,t)=>gi(e,t);function xi(e,t,n){let a=Tt(e.charset),i=document.createElement("canvas");i.width=t.atlasWidth,i.height=t.atlasHeight;let l=i.getContext("2d");l.fillStyle="#fff",l.textAlign="center",l.textBaseline="alphabetic";let c=ya(e,t),o=Math.max(1,t.height*e.glyphScale),f=\`\${e.fontWeight} \${o}px \${ri}, \${e.font}\`;l.font=c;let d=l.measureText("M"),m=d.actualBoundingBoxAscent||t.height*e.glyphScale*.7,g=d.actualBoundingBoxDescent||0,w=(t.height+m-g)/2;a.forEach((x,F)=>{let v=F%t.columns*t.width+t.width/2,A=Math.floor(F/t.columns)*t.height+w,r=$r(x);if(l.save(),l.beginPath(),l.rect(v-t.width/2,A-w,t.width,t.height),l.clip(),r){l.font=f;let E=l.measureText(x),L=Math.max(E.width,(E.actualBoundingBoxLeft||0)+(E.actualBoundingBoxRight||0)),Y=(E.actualBoundingBoxAscent||o*.88)+(E.actualBoundingBoxDescent||o*.12),Q=Math.min(1,t.width*.94/Math.max(1,L),t.height*.94/Math.max(1,Y));l.translate(v,Math.floor(F/t.columns)*t.height+t.height/2),l.scale(Q,Q),l.translate(((E.actualBoundingBoxLeft||0)-(E.actualBoundingBoxRight||0))/2,((E.actualBoundingBoxAscent||o*.88)-(E.actualBoundingBoxDescent||o*.12))/2),l.fillText(x,0,0),l.font=c}else{let E=l.measureText(x).width;l.translate(v,A),E>t.width*.96&&l.scale(t.width*.96/E,1),l.fillText(x,0,0)}l.restore()});let T=!0,M=document.fonts;try{T=M?.check?M.check(c,a.join("")):!0}catch{}return n&&queueMicrotask(()=>{i.width=i.height=1}),{image:i,final:T}}function zl(e){let t=Tt(e.charset),n=new Uint8Array(t.length*16),a=an(60,e.cellAspect,1,t.length);try{let{image:i}=xi(e,a,!1),l=i,c=l.width,o=l.getContext("2d",{willReadFrequently:!0}).getImageData(0,0,l.width,l.height).data;l.width=l.height=1,t.forEach((f,d)=>{let m=d%a.columns*a.width,g=Math.floor(d/a.columns)*a.height,w=new Float64Array(15),T=new Float64Array(15),M=0;for(let x=0;x<a.height;x++)for(let F=0;F<a.width;F++){let v=o[((g+x)*c+m+F)*4+3]/255,A=Math.min(4,Math.floor(x*5/a.height))*3+Math.min(2,Math.floor(F*3/a.width));w[A]+=v,T[A]++,M+=v}for(let x=0;x<15;x++)n[d*16+x]=Math.round(255*w[x]/Math.max(1,T[x]));n[d*16+15]=Math.round(255*M/(a.width*a.height))})}catch{}return n}var ql=(e,t)=>e.length===t.length&&e.every((n,a)=>n===t[a]);function vi(e,t={}){let n=s=>typeof HTMLElement<"u"&&s instanceof HTMLElement,a=s=>{let u=s.clear;return i(u)?{element:null,rest:{...s,clear:!1}}:n(u)?{element:{element:u},rest:{...s,clear:void 0}}:u&&typeof u=="object"&&n(u.element)?{element:u,rest:{...s,clear:void 0}}:{element:null,rest:s}},i=s=>!!s&&typeof s=="object"&&"rects"in s,l=a(t).element,c=i(t.clear)?t.clear:null,o=ma(a(t).rest),f=t.onError,d=e.ownerDocument,m=!d||typeof document>"u"||d===document,g=t.context??"auto",w=()=>{let s=e.clientWidth||0,u=e.clientHeight||0,b=Math.min(globalThis.devicePixelRatio||1,o.maxPixelRatio);return s*u*b*b},M=!m||g==="own"||g==="auto"&&va<Nl&&w()>=Hl?e.getContext("webgl2",on):null,x=!M&&m?ei():null,F=x?e.getContext("2d",{alpha:!0}):null,v=!!(x&&F),A=v?x.gl:M??e.getContext("webgl2",on);if(!A)throw new Error("WebGL2 is not available for the glyph field.");let r=A;v||va++;let E=ca(r),L=v?null:r.getContextAttributes(),Y=!!L&&Object.keys(on).every(s=>L[s]===on[s]),Q=v?null:new xr(r,()=>{Lt()&&he()}),re=()=>v?x.frames:Q;v&&ti(e,!0),e.setAttribute("role","img"),e.setAttribute("aria-label",t.label??"ASCII artwork"),e.dataset.renderer="glyph-field";let J=!1,ne=v?null:r.getExtension("KHR_parallel_shader_compile"),_=null,ee=null,K=null,S,D,Z=null,q=null,C=[],U=[],H=null,te=!1,le=null,pe=null,De=[],V=0,ae=0,Re=1,Me=0,xe=an(o.cellSize,o.cellAspect,1,2),Le=2,Te=0,$e=0,tt=0,O=null,ve=!1,He=null,Ke=0,de=0,Ye=0,Xe=null,Fe=0,rt=0,ht=0,nt=!0,dt=0,at=[0,1],ot=-1/0,Tr=-1/0,Fr=!1,Bt=Il(),it=new Float32Array(16),Qe=!1,tr=0,mt=0,se=!0,Ve=!1,ke=!1,At=!1,h=!1,P=!0,R=(t.effects??[]).slice(0,4),ge=!!t.live,ce=[],j={target:null,at:[-1,-1],presence:0,data:new Float32Array(32)},ue=null,me=null,I=1/60,B=0,X=0,ie=[],fe=new Float32Array(16),Ce=()=>{if(!l)return;let{element:s,padding:u=32,feather:b=.16,shape:y="rect",pointer:p=0}=l,k=fi(e.getBoundingClientRect(),s.getBoundingClientRect(),u,b,y),$=k&&p>0?{...k,pointer:Math.min(1,Math.max(0,p))}:k,W=o.clear;JSON.stringify(W)!==JSON.stringify($)&&(o={...o,clear:$},se=!0)},Se=null,Ge=new Uint8Array(0),Ie=0,ze=0,_e=!1,lt=null,Ze=new Float64Array(0),st=!0,Ti=()=>{if(!c){_e&&(_e=!1,se=!0);return}let s=c.rects,u=typeof s=="function"?s():s;if(u===lt&&!st)return;lt=u;let b=e.getBoundingClientRect(),[y,p]=di(b.width,b.height),k=new Float64Array(u.length*4+6);k[0]=b.left,k[1]=b.top,k[2]=b.width,k[3]=b.height,k[4]=c.padding??8,k[5]=c.softness??28,u.forEach((W,oe)=>{k[6+oe*4]=W.left,k[7+oe*4]=W.top,k[8+oe*4]=W.width,k[9+oe*4]=W.height});let $=!st&&k.length===Ze.length&&k.every((W,oe)=>W===Ze[oe]);st=!1,!($&&_e)&&(Ze=k,Ge=mi(u,b,y,p,k[4],k[5],Ge),!ke&&(Se??(Se=Je(r.LINEAR)),r.bindTexture(r.TEXTURE_2D,Se),r.pixelStorei(r.UNPACK_ALIGNMENT,1),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),y!==Ie||p!==ze?r.texImage2D(r.TEXTURE_2D,0,r.R8,y,p,0,r.RED,r.UNSIGNED_BYTE,Ge):r.texSubImage2D(r.TEXTURE_2D,0,0,0,y,p,r.RED,r.UNSIGNED_BYTE,Ge),r.pixelStorei(r.UNPACK_ALIGNMENT,4),Ie=y,ze=p,_e=!0,se=!0))},Ta=()=>{se=!0,he()},Fa=!1,cn=()=>{let s=!!c&&typeof c.rects=="function"&&typeof window<"u"&&typeof window.addEventListener=="function";s!==Fa&&(Fa=s,s?window.addEventListener("scroll",Ta,{passive:!0,capture:!0}):window.removeEventListener("scroll",Ta,{capture:!0}))},un=s=>s==="lantern"||s==="loupe"||s==="reveal",we={target:null,at:null,strength:0,trail:[]},rr=new Float32Array(36),Ue=null,pt=null,wr=!1,wa=()=>{if(!V||!ae)return null;let s=V/ae,u=Math.round(s>=1?128:128*s),b=Math.round(s>=1?128/s:128);return(!Ue||Ue.width!==u||Ue.height!==b)&&(Ue=new Kr(u,b),pt||(pt=Je(r.LINEAR)),r.bindTexture(r.TEXTURE_2D,pt),r.texImage2D(r.TEXTURE_2D,0,r.RGBA8,u,b,0,r.RGBA,r.UNSIGNED_BYTE,Ue.pixels),wr=!0),Ue},Fi=s=>{let u=wa();return!u||!u.active?!1:(u.step(s),r.bindTexture(r.TEXTURE_2D,pt),r.texSubImage2D(r.TEXTURE_2D,0,0,0,u.width,u.height,r.RGBA,r.UNSIGNED_BYTE,u.pixels),wr=!0,!0)},be=null,Wt=null,fn=new Uint8Array(0),gt=!1,nr=null,Nt=null,hn=-1,ka=[-.5,-.8],kr=[0,0],Aa=()=>{if(!(!be||!O))try{if(Nt??(Nt=document.createElement("canvas").getContext("2d",{willReadFrequently:!0})),!Nt)return;let s=O instanceof HTMLVideoElement,u=s?be.cols>>1:be.cols,b=s?be.rows>>1:be.rows,y=Nt.canvas;y.width!==u||y.height!==b?(y.width=u,y.height=b):Nt.clearRect(0,0,u,b);let p=Ke||1,k=de||1;Nt.drawImage(O,et.offset[0]*p,et.offset[1]*k,et.scale[0]*p,et.scale[1]*k,0,0,u,b),nr=ai(Nt.getImageData(0,0,u,b).data,u,b,nr),kr[0]=u,kr[1]=b,ii(be,nr,ka,u,b)}catch{}},Ra=(s,u,b)=>{if(!V||!ae)return;let y=V/ae,p=Math.round(y>=1?128:128*y),k=Math.round(y>=1?128/y:128);(!be||be.cols!==p||be.rows!==k)&&(be=new en(p,k),nr=null,fn=new Uint8Array(p*k*4),Wt??(Wt=Je(r.LINEAR)),r.bindTexture(r.TEXTURE_2D,Wt),r.texImage2D(r.TEXTURE_2D,0,r.RGBA8,p,k,0,r.RGBA,r.UNSIGNED_BYTE,null)),be.base=Math.min(p,k)*1.1,be.mass=0,be.calm=7,be.fade=1.6,Aa(),hn=ht,be.drop(s*(p-1),u*(k-1),b,2.2),he()},wi=s=>{if(!be?.live||!Wt)return gt?(gt=!1,!0):!1;O instanceof HTMLVideoElement&&hn!==ht&&(Aa(),hn=ht),be.step(s,.45+.55*Math.exp(-be.age/.7));let u=Math.min(1,Math.exp(-(be.age-.9)/.5));return u<.02?(be.clear(),gt=!1,!0):(li(be,nr??new Float32Array(0),ka,fn,u,kr[0],kr[1]),r.bindTexture(r.TEXTURE_2D,Wt),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.texSubImage2D(r.TEXTURE_2D,0,0,0,be.cols,be.rows,r.RGBA,r.UNSIGNED_BYTE,fn),gt=!0,!0)},ki=(s,u)=>{let b=o.lantern,y=we.target;if(y){let k=we.at;if(!k)we.at=[y[0],y[1]];else if(bt())k[0]=y[0],k[1]=y[1];else{let oe=1-Math.exp(-b.follow*s);k[0]+=(y[0]-k[0])*oe,k[1]+=(y[1]-k[1])*oe}let $=we.at,W=we.trail[we.trail.length-1];b.trail>0&&(!W||u-W.born>28&&Math.hypot($[0]-W.x,$[1]-W.y)>.004)&&(we.trail.push({x:$[0],y:$[1],born:u}),we.trail.length>12&&we.trail.shift())}we.strength+=((y?1:0)-we.strength)*(1-Math.exp(-s*(y?9:5)));let p=we.trail;for(let k=p.length-1;k>=0;k--)b.trail>0&&u-p[k].born<b.trail*4e3||p.splice(k,1);rr.fill(0);for(let k=0;k<p.length;k++){let $=p[k];rr[k*3]=$.x,rr[k*3+1]=$.y,rr[k*3+2]=.55*Math.exp(-(u-$.born)/1e3/Math.max(.01,b.trail))}return we.strength>.003||p.length>0},dn=0,Sa=typeof matchMedia=="function"?matchMedia("(prefers-reduced-motion: reduce)"):null,La=!!Sa?.matches,bt=()=>o.respectReducedMotion&&La,mn,Ai=new Promise(s=>{mn=s}),Rt=!0,Ht=s=>f?.(s instanceof Error?s:new Error(String(s))),Ca=(s,u)=>{let b=r.createShader(s);return De.push(b),r.shaderSource(b,u),r.compileShader(b),b},ar=s=>{if(v)return x.program(s);pe??(pe=Ca(r.VERTEX_SHADER,yo));let u=r.createProgram(),b=Ca(r.FRAGMENT_SHADER,s);return r.attachShader(u,pe),r.attachShader(u,b),r.linkProgram(u),{program:u,locations:null,fragment:b}},Ar=(s,u=!1)=>{if(s.locations)return!0;if(v)return x.linked(s,u);let{program:b,fragment:y}=s;if(!u&&ne&&!r.getProgramParameter(b,ne.COMPLETION_STATUS_KHR))return!1;if(!r.getProgramParameter(b,r.LINK_STATUS)){if(r.isContextLost())return!1;throw new Error(r.getShaderInfoLog(y)||r.getProgramInfoLog(b)||"Glyph field program failed to link.")}let p={};for(let k=r.getProgramParameter(b,r.ACTIVE_UNIFORMS)-1;k>=0;k--){let $=r.getActiveUniform(b,k).name.replace(/\\[0\\]$/,"");p[$]=r.getUniformLocation(b,$)}return s.locations=p,!0},pn=(s=!1)=>{if(!_||!ee)return!1;try{if(!Ar(_,s))return!1}catch(u){if(!R.length)throw u;let b=R.map(y=>y.name).join(", ");return Ln([]),Sr(),Ht(new Error(\`Field effects (\${b}) did not compile, so the field draws without them. \${u instanceof Error?u.message:String(u)}\`)),!1}return Ar(ee,s)},Je=s=>{let u=r.createTexture();return r.bindTexture(r.TEXTURE_2D,u),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,s),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MAG_FILTER,s===r.LINEAR_MIPMAP_LINEAR?r.LINEAR:s),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE),u},gn=()=>{q&&(r.deleteTexture(q.ink),r.deleteTexture(q.under),r.deleteFramebuffer(q.buffer),q.glow&&r.deleteTexture(q.glow),q=null)},_a=()=>ui(o.cellFit,o.cellSize,o.cellAspect,Re,V,ae,xe),Ri=()=>{let[s,u]=_a(),b=Math.ceil(V/s-1e-4),y=Math.ceil(ae/u-1e-4),p=o.post.bloom>0;if(q&&q.columns===b&&q.rows===y&&!!q.glow===p)return q;gn();let k=()=>{let ut=Je(r.NEAREST);return r.texStorage2D(r.TEXTURE_2D,1,J?r.RGBA8:r.RGBA16F,b,y),ut},$=k(),W=k(),oe=r.createFramebuffer();r.bindFramebuffer(r.FRAMEBUFFER,oe),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,$,0),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT1,r.TEXTURE_2D,W,0);let qe=null;return p&&(qe=Je(r.LINEAR_MIPMAP_LINEAR),r.texStorage2D(r.TEXTURE_2D,Math.floor(Math.log2(Math.max(b,y)))+1,r.RGBA8,b,y),r.bindFramebuffer(r.FRAMEBUFFER,oe),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT2,r.TEXTURE_2D,qe,0)),r.drawBuffers(qe?[r.COLOR_ATTACHMENT0,r.COLOR_ATTACHMENT1,r.COLOR_ATTACHMENT2]:[r.COLOR_ATTACHMENT0,r.COLOR_ATTACHMENT1]),q={ink:$,under:W,glow:qe,buffer:oe,columns:b,rows:y}},bn=()=>!!o.fluid&&Jt(o)==="fluid",xn=()=>{H?.release(),te=!1,C.forEach(s=>r.deleteTexture(s)),U.forEach(s=>r.deleteFramebuffer(s)),C=[],U=[]};function Pa(){K&&!v&&r.deleteProgram(K.program),K=ar(Mo(J)),v?H?.release():H?.dispose(),H=J?null:To(r,ar,s=>Ar(s))}let Da=()=>{xn();let s=o.fluid;if(!s||!bn()||!V||!ae)return;K||Pa();let u=s.resolution,b=V/ae;if(Te=b>=1?u:Math.max(8,Math.round(u*b)),$e=b>=1?Math.max(8,Math.round(u/b)):u,te=!!H&&H.resize(Te,$e),te){tt=0;return}let y=()=>{xn();for(let p=0;p<2;p++){let k=Je(r.LINEAR);r.texImage2D(r.TEXTURE_2D,0,J?r.RGBA8:r.RGBA16F,Te,$e,0,r.RGBA,J?r.UNSIGNED_BYTE:r.HALF_FLOAT,null);let $=r.createFramebuffer();r.bindFramebuffer(r.FRAMEBUFFER,$),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,k,0),C.push(k),U.push($)}return r.checkFramebufferStatus(r.FRAMEBUFFER)===r.FRAMEBUFFER_COMPLETE};if(!y()){if(J)throw new Error("The glyph field could not allocate its fluid buffers.");J=!0,Sr(),Pa(),y()}for(let p of U)r.bindFramebuffer(r.FRAMEBUFFER,p),r.viewport(0,0,Te,$e),r.clearColor(J?.5:0,J?.5:0,0,1),r.clear(r.COLOR_BUFFER_BIT);r.bindFramebuffer(r.FRAMEBUFFER,null),tt=0},Rr=-1,or=!1,vn=s=>s.post.bloom>0||s.post.scanlines>0||s.post.grain>0||s.post.chroma>0||s.post.curvature>0;function Sr(){_&&!v&&r.deleteProgram(_.program),ee&&!v&&r.deleteProgram(ee.program),gn(),_=ar(Nr(J,R)),Rr=It.indexOf(o.mark),or=vn(o),ee=ar(fr(Rr,or)),(v?!x.canCompileInParallel:!ne)&&pn(!0)}let Ga=()=>ya(o,xe),yn=()=>{se=!0,he()},En=()=>gi(o,xe),Mn=()=>{if(Le=Tt(o.charset).length,xe=an(o.cellSize,o.cellAspect,Re,Le),Me=Re,v){let b=En();if(Z?.key!==b){let y=Z;Z=x.atlas(b,Tn,yn),x.releaseAtlas(y,yn),S=Z.texture}se=!0;return}let{image:u}=Tn();r.bindTexture(r.TEXTURE_2D,S),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.texImage2D(r.TEXTURE_2D,0,r.RGBA8,r.RGBA,r.UNSIGNED_BYTE,u),typeof u.getContext=="function"&&(u.width=u.height=1),se=!0};function Tn(){return Ut.atlas(o,xe,v)}let Ia=typeof document>"u"?void 0:document.fonts,Fn=()=>{if(!Ia?.load)return;let s=Ga();Ia.load(s,Tt(o.charset).join("")).then(()=>{if(!(Ve||ke||Ga()!==s)){if(_r++,!v){Mn(),he();return}Z&&!Z.final&&Z.key===En()&&x.paintAtlas(Z,Tn)}},()=>{})},Ua=s=>s.trim().replace(/^["']|["']$/g,"").toLowerCase(),Si=s=>{let u=s.fontfaces??[],b=o.font.split(",").map(Ua);u.some(y=>b.includes(Ua(y.family)))&&Fn()},wn=()=>{if(at=[0,1],Dr=!1,!(!O||o.levels==="none"))try{let s=document.createElement("canvas");s.width=s.height=64;let u=s.getContext("2d",{willReadFrequently:!0});O===Xe&&(u.imageSmoothingQuality="medium"),u.drawImage(O,0,0,64,64),at=ga(u.getImageData(0,0,64,64).data)}catch{at=[0,1]}},Xt=null,Lr=null,zt=!1,xt=-1/0,Cr=new Uint8Array(0),qt=null,kn=()=>{if(zt=!1,lr=!1,!O||o.scope==="all")return;let s=Ke||1,u=de||1,b=Math.max(8,Math.round(s>=u?96:96*s/u)),y=Math.max(8,Math.round(u>=s?96:96*u/s));try{if(qt??(qt=document.createElement("canvas").getContext("2d",{willReadFrequently:!0})),!qt)return;let p=qt.canvas;p.width!==b||p.height!==y?(p.width=b,p.height=y):qt.clearRect(0,0,b,y),qt.drawImage(O,0,0,b,y),Oa(qt.getImageData(0,0,b,y).data,b,y)}catch{return}},Oa=(s,u,b)=>{if(zt=!1,lr=!1,!(!O||o.scope==="all")&&(Lr=Yr(s,u,b,null,Lr),Lr.key!=="none")){Cr.length!==u*b*4&&(Cr=new Uint8Array(u*b*4));for(let y=0;y<u*b;y++)Cr[y*4+3]=Math.round(Lr.subject[y]*255);Xt??(Xt=Je(r.LINEAR)),r.bindTexture(r.TEXTURE_2D,Xt),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.texImage2D(r.TEXTURE_2D,0,r.RGBA8,u,b,0,r.RGBA,r.UNSIGNED_BYTE,Cr),zt=!0}},St=null,An="",_r=0,Ba="",Wa=null,Na=null,Ha=-1,vt=!1,Vt=null,ir={levels:!1,scope:!1},Pr=0,Rn=-1/0,ct,Dr=!1,lr=!1,Li=()=>{let s=Vt?.poll();s&&(ir.levels&&o.levels!=="none"&&(at=ga(s.data)),ir.scope&&Oa(s.data,s.width,s.height),(ir.levels||ir.scope)&&(se=!0))},Xa=null,za=0,qa=0,sr=()=>{if(!O)return;let s=performance.now(),u=O instanceof HTMLVideoElement||ge;u&&ct===void 0&&(ct=Ao(r));let b=u&&!!ct;u&&!b&&Li(),Pr++;let y=Pr-Rn>=8,p=!u||ot===-1/0?"now":s-ot>1500&&y&&o.levels!=="none"?"later":null,k=!u||xt===-1/0?"now":s-xt>160&&y&&o.scope!=="all"&&o.hover!=="none"?"later":null;!b&&p==="now"&&(wn(),ot=s),!b&&k==="now"&&(kn(),xt=s),r.bindTexture(r.TEXTURE_2D,D),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1);try{let $=O,W=$.videoWidth||$.naturalWidth||$.width,oe=$.videoHeight||$.naturalHeight||$.height;if(Xa===D&&za===W&&qa===oe&&W&&oe?r.texSubImage2D(r.TEXTURE_2D,0,0,0,r.RGBA,r.UNSIGNED_BYTE,O):(r.texImage2D(r.TEXTURE_2D,0,r.RGBA8,r.RGBA,r.UNSIGNED_BYTE,O),Xa=D,za=W,qa=oe),u?vt=!0:(r.generateMipmap(r.TEXTURE_2D),vt=!1),rt=W*oe*4*4/3,b){let jt=!!p&&o.levels!=="none",ur=!!k&&o.scope!=="all"&&o.hover!=="none";(jt||ur)&&(vt&&(r.generateMipmap(r.TEXTURE_2D),vt=!1),jt&&(ct.measureLevels(D,W,oe),Dr=!0),ur&&(ct.measureScope(D,W,oe),lr=!0,zt=!0),Rn=Pr,se=!0),p&&(ot=s),k&&(xt=s);return}let qe=p==="later",ut=k==="later";(qe||ut)&&!Vt?.pending&&(Vt??(Vt=Fo(r)),vt&&(r.generateMipmap(r.TEXTURE_2D),vt=!1),Vt.request(D,W,oe,128)?(ir={levels:qe,scope:ut},Rn=Pr,qe&&(ot=s),ut&&(xt=s)):(qe&&(wn(),ot=s),ut&&(kn(),xt=s)))}catch($){Ht($)}},Va=()=>{Vt=null,St=null,An="",J=!r.getExtension("EXT_color_buffer_float")&&!r.getExtension("EXT_color_buffer_half_float"),Sr(),le=v?x.vertexArray():r.createVertexArray(),v||(S=Je(r.NEAREST)),D=Je(r.LINEAR_MIPMAP_LINEAR),r.bindTexture(r.TEXTURE_2D,D),r.texImage2D(r.TEXTURE_2D,0,r.RGBA8,1,1,0,r.RGBA,r.UNSIGNED_BYTE,new Uint8Array([0,0,0,255])),r.generateMipmap(r.TEXTURE_2D),V=ae=0,Me=0,Lt(),Fn(),O&&sr()};function Lt(){let s=e.clientWidth||e.clientHeight?{width:e.clientWidth,height:e.clientHeight}:e.getBoundingClientRect();Fr=!s.width||!s.height;let u=Xl(o,s.width,s.height,re().scale),b=Math.max(1,Math.round(s.width*u)),y=Math.max(1,Math.round(s.height*u));if(b===V&&y===ae&&u===Re)return!1;let p=!V||Math.abs(b/y-V/ae)>.01;return Re=u,V=b,ae=y,e.width=V,e.height=ae,Me!==Re&&Mn(),(p||bn()&&!C.length&&!te)&&Da(),se=!0,!0}let Ci=()=>h||X>=2&&!(O instanceof HTMLVideoElement)?!1:O instanceof HTMLVideoElement&&!O.paused&&!O.ended?!0:bt()?!1:!O&&o.scene!=="none"||o.drift>0||o.post.grain>0||R.some(u=>u.animate),_i=(s,u)=>{let b=o.fluid;if(!b||!U.length&&!te||(te?!H?.ready():!K||!Ar(K)))return;let y=V/ae,p=me;if(me=null,te&&H){let oe=5200*b.force*(bt()?.35:1);p&&(dn=u+Math.min(9,6/Math.max(.3,b.dissipation))*1e3),H.step(p?{from:p.from,to:p.to,force:[(p.to[0]-p.from[0])*oe,(p.to[1]-p.from[1])*oe]}:null,{dt:Math.min(s,1/60),radius:b.radius*1.1,curl:b.curl,dissipation:b.dissipation,aspect:y});return}let k=0,$=0;if(p){let oe=(bt()?1:3)*b.force;k=(p.to[0]-p.from[0])*y*oe*4,$=(p.to[1]-p.from[1])*oe*4,dn=u+7/Math.min(b.dissipation,b.dissipation*1.1)*1e3}let W=K.locations;r.bindFramebuffer(r.FRAMEBUFFER,U[1-tt]),r.viewport(0,0,Te,$e),r.useProgram(K.program),r.activeTexture(r.TEXTURE0),r.bindTexture(r.TEXTURE_2D,C[tt]),Ae(r,W.uPrevious,0),We(r,W.uSize,Te,$e),N(r,W.uAspect,y),N(r,W.uDt,s),N(r,W.uDecay,b.dissipation),N(r,W.uEnergyDecay,b.dissipation*1.1),N(r,W.uRadius,b.radius),N(r,W.uSplat,p?1:0),We(r,W.uFrom,p?.from[0]??0,p?.from[1]??0),We(r,W.uTo,p?.to[0]??0,p?.to[1]??0),We(r,W.uForce,k,$),r.drawArrays(r.TRIANGLES,0,3),tt=1-tt},ja=null,Gr=new Float32Array(18),cr=[0,0,0],$a=[1,1,1],Ka=[0,0,0,0],et=pa(1,1,1,1,"cover"),Ya=null,Qa=0,Za=0,Ja=0,eo=0,Pi=()=>{ja!==o&&(ja=o,cr=yr(o.ink),$a=yr(o.highlight==="auto"?"#ffffff":o.highlight),Ka=o.background==="transparent"?[0,0,0,0]:[...yr(o.background),1],Gr.fill(0),o.ramp.forEach((s,u)=>Gr.set(yr(s),u*3))),(Ya!==o||Qa!==V||Za!==ae||Ja!==Ke||eo!==de)&&(Ya=o,Qa=V,Za=ae,Ja=Ke,eo=de,et=pa(V,ae,Ke||1,de||1,o.fit,o.focus))},to=()=>{Pi(),v?x.begin(V,ae):Q.begin();let s=o.fluid,u=O&&Fe?xe.height/ae*Fe*et.scale[1]:1,b=o.sample==="point"?0:Math.max(0,Math.log2(Math.max(1,u))-.5);vt&&O&&(b>0||o.backdrop>0)&&(r.activeTexture(r.TEXTURE0),r.bindTexture(r.TEXTURE_2D,D),r.generateMipmap(r.TEXTURE_2D),vt=!1);let y=Ri(),p=_.locations,k=ee.locations,$=Jt(o),W=!bt();r.bindFramebuffer(r.FRAMEBUFFER,y.buffer),r.viewport(0,0,y.columns,y.rows),r.useProgram(_.program),r.activeTexture(r.TEXTURE0),r.bindTexture(r.TEXTURE_2D,D),Ae(r,p.uSource,0),r.activeTexture(r.TEXTURE2),r.bindTexture(r.TEXTURE_2D,(te?H?.velocity:C[tt])??D),Ae(r,p.uFluid,2),r.activeTexture(r.TEXTURE3),r.bindTexture(r.TEXTURE_2D,pt??D),Ae(r,p.uTrailMap,3),r.activeTexture(r.TEXTURE6),r.bindTexture(r.TEXTURE_2D,(lr?ct?.scope:Xt)??D),Ae(r,p.uScope,6);let oe=Dr&&O&&o.levels==="auto"?ct?.levels??null:null;r.activeTexture(r.TEXTURE11),r.bindTexture(r.TEXTURE_2D,oe??D),Ae(r,p.uLevelMap,11),N(r,p.uLevelsFromMap,oe?1:0),r.activeTexture(r.TEXTURE7),r.bindTexture(r.TEXTURE_2D,Wt??D),Ae(r,p.uTapMap,7),N(r,p.uTapOn,gt&&O&&ve?1:0),N(r,p.uScopeMode,zt&&o.scope!=="all"?o.scope==="subject"?1:2:0),N(r,p.uFluidMode,te?1:0),Ae(r,p.uHoverMode,$==="fluid"?1:$==="lantern"?2:$==="trail"&&wr?3:$==="loupe"?4:$==="reveal"?5:0),N(r,p.uTrailAmount,o.trail.strength),Bl(r,p.uLight,we.at?.[0]??-1,we.at?.[1]??-1,un($)?we.strength:0),Er(r,p.uTrail,rr),N(r,p.uLightRadius,o.lantern.radius),N(r,p.uLightGain,o.lantern.strength),N(r,p.uClock,performance.now()/1e3),N(r,p.uFlicker,W?1:0),We(r,p.uFluidTexel,1/Math.max(1,Te),1/Math.max(1,$e)),We(r,p.uResolution,V,ae);let[qe,ut]=_a();We(r,p.uCell,qe,ut),N(r,p.uCount,Le),N(r,p.uBlend,o.blend==="on"||Le<=9&&(o.blend==="coarse"||o.blend==="auto"&&ve)?1:0),Ft(r,p.uSourceMap,et.scale[0],et.scale[1],et.offset[0],et.offset[1]),Ae(r,p.uScene,O?0:vo(o.scene)),Ae(r,p.uMark,It.indexOf(o.mark)),N(r,p.uOrder,o.glyphOrder==="text"?1:o.glyphOrder==="scatter"&&o.mark==="glyph"?2:0);let jt=o.sample==="shape"&&!!O&&o.mark==="glyph"&&o.glyphOrder!=="text"&&o.glyphOrder!=="scatter"&&xe.height>=8;if(jt){(Wa!==o||Na!==xe||Ha!==_r)&&(Wa=o,Na=xe,Ha=_r,Ba=\`\${En()}|\${_r}\`);let _t=Ba;if(An!==_t||!St){An=_t;let Pt=Ut.shapes(o);r.activeTexture(r.TEXTURE9),St??(St=Je(r.NEAREST)),r.bindTexture(r.TEXTURE_2D,St),r.pixelStorei(r.UNPACK_ALIGNMENT,1),r.texImage2D(r.TEXTURE_2D,0,r.R8,16,Math.max(1,Pt.length/16),0,r.RED,r.UNSIGNED_BYTE,Pt),r.pixelStorei(r.UNPACK_ALIGNMENT,4)}}r.activeTexture(r.TEXTURE9),r.bindTexture(r.TEXTURE_2D,jt&&St||D),Ae(r,p.uShapes,9),N(r,p.uShapeOn,jt?1:0),N(r,p.uShapeLod,Math.max(0,Math.log2(Math.max(1,u/5))-.5)),N(r,p.uShapeTone,_l),N(r,p.uShapeWindow,Pl),N(r,p.uShapeGate,Dl);let ur=o.glyphOrder==="text"&&o.textRepeat==="row"?hi(o.charset):[];it.fill(0),it.set(ur),Wl(r,p.uWords,it),N(r,p.uWordCount,ur.length/2),N(r,p.uScale,o.scale);let Pe=o.clear;Ft(r,p.uClear,Pe?Pe.x:0,Pe?Pe.y:0,Pe?Pe.width:0,Pe?Pe.height:0),N(r,p.uClearFeather,Pe?Pe.feather:.1),N(r,p.uClearShape,Pe&&Pe.shape==="rect"?1:0),N(r,p.uClearPointer,Pe?Pe.pointer??0:0),r.activeTexture(r.TEXTURE8),r.bindTexture(r.TEXTURE_2D,Se??D),Ae(r,p.uClearMap,8);let co=_e&&!!c&&!!Se;N(r,p.uClearMapOn,co?Math.min(1,Math.max(0,c.strength??.85)):0),N(r,p.uClearBend,co?Math.min(1,Math.max(0,c.bend??.5))*.035:0),We(r,p.uClearTexel,1/Math.max(1,Ie),1/Math.max(1,ze));let Xi=performance.now();fe.fill(0);for(let _t=0;_t<ie.length;_t++){let Pt=ie[_t],Ur=_t*4;fe[Ur]=Pt.x,fe[Ur+1]=Pt.y,fe[Ur+2]=(Xi-Pt.born)/1e3,fe[Ur+3]=Pt.strength}xa(r,p.uPulse,fe),Er(r,p.uInk,cr),Er(r,p.uRamp,Gr),N(r,p.uRampCount,o.color==="source"?0:o.ramp.length),Er(r,p.uHighlight,$a),N(r,p.uHighlightAuto,o.highlight==="auto"?1:0),xa(r,p.uBackground,Ka),N(r,p.uBrightness,o.brightness),N(r,p.uContrast,o.contrast),N(r,p.uGamma,o.gamma),N(r,p.uInvert,o.invert?1:0),N(r,p.uVignette,o.vignette),N(r,p.uSourceColor,o.color==="source"?1:0),N(r,p.uRefraction,s?s.refraction*(W?1:.25):0),N(r,p.uGlow,s?s.glow:0),N(r,p.uTime,mt),N(r,p.uDrift,W?o.drift:0),N(r,p.uFluidOn,s&&$==="fluid"&&(C.length||te)?1:0),N(r,p.uLod,b),N(r,p.uSaturation,o.saturation),N(r,p.uShade,o.shade),N(r,p.uBackdrop,O?o.backdrop:0),We(r,p.uLevels,O&&o.levels==="auto"?at[0]:0,O&&o.levels==="auto"?at[1]:1),R.length&&Gi(_.locations),r.bindVertexArray(le),r.drawArrays(r.TRIANGLES,0,3),y.glow&&(r.activeTexture(r.TEXTURE10),r.bindTexture(r.TEXTURE_2D,y.glow),r.generateMipmap(r.TEXTURE_2D)),r.bindFramebuffer(r.FRAMEBUFFER,null),r.viewport(0,0,V,ae),r.useProgram(ee.program),r.activeTexture(r.TEXTURE1),r.bindTexture(r.TEXTURE_2D,S),Ae(r,k.uAtlas,1),r.activeTexture(r.TEXTURE4),r.bindTexture(r.TEXTURE_2D,y.ink),Ae(r,k.uCells,4),r.activeTexture(r.TEXTURE5),r.bindTexture(r.TEXTURE_2D,y.under),Ae(r,k.uUnder,5),We(r,k.uResolution,V,ae),We(r,k.uCell,xe.width,xe.height),We(r,k.uPitch,qe,ut),N(r,k.uColumns,xe.columns),N(r,k.uDotScale,o.dotScale),We(r,k.uDir,Math.cos(o.markAngle*Math.PI/180),Math.sin(o.markAngle*Math.PI/180)),Ae(r,k.uMark,It.indexOf(o.mark)),Ft(r,k.uLine,o.linePitch,o.lineWeight,o.sparkle,0),Ft(r,k.uInlay,o.accents,o.shuffle,Math.floor(mt*7),nn(o.charset).length),N(r,k.uSourceColor,o.color==="source"?1:0),Er(r,k.uRamp,Gr),N(r,k.uRampCount,o.color==="source"?0:o.ramp.length),Ft(r,k.uFade,cr[0],cr[1],cr[2],o.mark==="inlay"||o.glyphOrder!=="tone"&&o.mark==="glyph"?1:0);let $t=o.post;r.activeTexture(r.TEXTURE10),r.bindTexture(r.TEXTURE_2D,y.glow??D),Ae(r,k.uGlow,10),Ft(r,k.uPost,y.glow?$t.bloom:0,$t.bloomRadius,$t.scanlines,$t.grain),Ft(r,k.uPost2,$t.chroma,$t.curvature,mt,2),r.drawArrays(r.TRIANGLES,0,3),v&&x.present(F,V,ae)},Sn=typeof document<"u"&&document.hidden,ro=()=>!Ve&&!ke&&!At&&!Fr&&(P||Rt)&&!Sn;function Ln(s){ce.forEach(b=>b()),R=s.slice(0,4);let u=()=>{se=!0,he()};ce=R.map(b=>b.subscribe(u)),R.length||(j.target=null,j.presence=0)}function Di(s){let u=j.target&&!h?1:0,b=!1;if(j.target){j.presence===0&&(j.at=[...j.target]);let y=1-Math.exp(-s/.035),p=j.target[0]-j.at[0],k=j.target[1]-j.at[1];Math.abs(p)+Math.abs(k)>1e-4&&(j.at=[j.at[0]+p*y,j.at[1]+k*y],b=!0)}if(j.presence!==u){let y=s/.15;j.presence=u>j.presence?Math.min(u,j.presence+y):Math.max(u,j.presence-y),b=!0}return b}function Gi(s){xa(r,s.uFx,bo(R,j.data)),Ft(r,s.uFxPointer,j.at[0],j.at[1],j.presence,bt()?0:1),N(r,s.uFxTime,mt)}Ln(R);let Ir=s=>{if(Qe=!1,!ro())return;let u=performance.now(),b=(s-tr)/1e3,y=Math.min(1/30,Math.max(1/480,b));tr=s,I=I*.9+Math.min(b,.25)*.1,B=I>1/24?B+1:0;try{re().overloaded&&X<2&&B>10&&(X=2),B>45&&X<2&&re().atMinimum&&(B=0,X++,X===1&&Re>1?(o={...o,maxPixelRatio:1},Lt()):X=2);let p=pn(),k=Ci();k&&(mt+=y*o.speed),ge&&O&&!(O instanceof HTMLVideoElement)&&!h&&(sr(),se=!0),O instanceof HTMLVideoElement&&O.readyState>=2&&nt&&("requestVideoFrameCallback"in O?nt=!1:nt=!0,sr(),ht++,se=!0);let $=Jt(o),W=$==="fluid"&&(me!==null||s<dn);if(W?_i(y,s):me=null,un($)&&(W=ki(y,s)||W),$==="trail"){let oe=!!Ue?.active;W=Fi(y)||W,oe&&!Ue?.active&&(se=!0)}if((be?.live||gt)&&(W=wi(y)||W,gt||(se=!0)),R.length&&Di(y)&&(W=!0),ie.length){for(let oe=ie.length-1;oe>=0;oe--)s-ie[oe].born>=2400&&ie.splice(oe,1);W=!0,ie.length||(se=!0)}c&&Ti(),p&&(W||se||k&&s-Tr>=Bt*Xo())&&(to(),Tr=s,se=!1,Rt&&(!Ye||O)&&(Rt=!1,mn())),(k||W||me||!p||ge&&O&&!h)&&(Qe=!0,aa(Ir)),Q&&!ke&&Q.end(s,performance.now()-u)}catch(p){At=!0,Ht(p)}};function he(){Qe||!ro()||(tr=performance.now(),Qe=!0,aa(Ir))}let Cn=(s,u)=>{let b=e.getBoundingClientRect();if(!b.width||!b.height)return null;let y=(s-b.left)/b.width,p=(u-b.top)/b.height;return y<-.05||y>1.05||p<-.05||p>1.05?null:[y,1-p]},_n=s=>{R.length&&!h&&(j.target=s?[s[0],1-s[1]]:null,he());let u=Jt(o);if(u==="none"||h){ue=null,we.target=null;return}if(un(u)){we.target=s?[s[0],1-s[1]]:null,ue=null,he();return}if(u==="trail"){let b=wa();if(!b)return;s?b.move(s[0],1-s[1],o.trail.radius,performance.now()):b.leave(),ue=null,he();return}if(!s){ue=null;return}ue&&(me=me?{from:me.from,to:s}:{from:ue,to:s}),ue=s,he()},Ii=s=>{s.type==="pointerdown"&&Oi(s);let u=Cn(s.clientX,s.clientY);no===window&&(ao.inside=!!u),_n(u)},Ui=()=>{ue=null,Ue?.leave(),j.target&&(j.target=null,he()),we.target&&(we.target=null,he())},no=t.interactionTarget??window,ao={target:no,move:Ii,leave:Ui,near:()=>P},Ct=[Vo(ao)];function Oi(s){if(o.tap==="none"||!O||!ve||h||Ve||bt()||s.button!==0||typeof Element<"u"&&s.target instanceof Element&&s.target.closest("button, a, input, select, summary, textarea, label"))return;let u=Cn(s.clientX,s.clientY);!u||u[0]<0||u[0]>1||u[1]<0||u[1]>1||(o.tap==="surface"?Ra(u[0],1-u[1],1):(ie=[...ie,{x:u[0],y:1-u[1],born:performance.now(),strength:1}].slice(-4),he()))}let Pn=()=>{let s=Lt();Ce(),c&&(st=!0,se=!0),(s||se)&&he()},Dn=l?jr(l.element,Pn):()=>{};Ct.push(jr(e,Pn),()=>Dn()),Ct.push(Jo(e,"25% 0px",s=>{P=s.isIntersecting,P&&(se=!0,he())})),Ct.push(jo(()=>{Sn=document.hidden,Sn||(se=!0,he())})),Ct.push($o(()=>{La=!!Sa?.matches,se=!0,he()})),Ct.push(Ko(Si)),cn(),Ct.push(()=>{c=null,cn()});let Gn=s=>{s?.preventDefault(),ke=!0,v||E(),Qe&&oa(Ir),Qe=!1},In=()=>{ke=!1,v?r=x.gl:E(),Q?.reset(),De.length=0,pe=null,Z=null,_=ee=K=null,q=null,C=[],U=[],H=null,te=!1,pt=null,Ue=null,wr=!1,Xt=null,zt=!1,Wt=null,be=null,gt=!1,ko(r),ct=void 0,Dr=lr=!1,Se=null,_e=!1,Ie=ze=0,st=!0;try{Va(),se=!0,he()}catch(s){Ht(s)}},oo={lost:()=>Gn(),restored:In,rescale:()=>{Lt()&&he()},size:()=>[V,ae],bytes:()=>{let s=J?4:8;return V*ae*4+rt+(q?q.columns*q.rows*(s*2+(q.glow?16/3:0)):0)+Te*$e*s*(te?6:C.length)+(Ue?Ue.width*Ue.height*4:0)}};v?x.join(oo):(e.addEventListener("webglcontextlost",Gn),e.addEventListener("webglcontextrestored",In));let Un=()=>{He&&(He.pause(),He.removeAttribute("src"),He.load(),He=null),dt&&O instanceof HTMLVideoElement&&"cancelVideoFrameCallback"in O&&O.cancelVideoFrameCallback(dt),dt=0},On=()=>{Xe?.close(),Xe=null},Bi=s=>{let u=s;if(!u.requestVideoFrameCallback)return;let b=()=>{Ve||O!==s||(nt=!0,he(),dt=u.requestVideoFrameCallback(b))};dt=u.requestVideoFrameCallback(b)},Wi=async s=>{let u=await createImageBitmap(s,{premultiplyAlpha:"none"}),b=[u.width,u.height],y=ci(u.width,u.height,V,ae,xe.height,o.fit);if(y===1)return{element:u,owned:!0,natural:b};try{return{element:await createImageBitmap(u,{resizeWidth:Math.max(1,Math.round(u.width*y)),resizeHeight:Math.max(1,Math.round(u.height*y)),resizeQuality:"medium",premultiplyAlpha:"none"}),owned:!0,natural:b}}finally{u.close()}},Bn=s=>new Promise((u,b)=>{let y=new Image;y.crossOrigin="anonymous",y.decoding="async",y.onload=()=>u({element:y,owned:!1}),y.onerror=()=>b(new Error("The glyph field could not load this image.")),y.src=s}),Ni=async s=>{if(typeof s!="string")return s instanceof HTMLImageElement&&!s.complete?s.decode().then(()=>({element:s,owned:!1})):s instanceof HTMLVideoElement&&s.readyState<2?new Promise((y,p)=>{s.addEventListener("loadeddata",()=>y({element:s,owned:!1}),{once:!0}),s.addEventListener("error",()=>p(new Error("The glyph field could not load this video.")),{once:!0})}):{element:s,owned:!1};if(Gl.test(s))return new Promise((y,p)=>{let k=document.createElement("video");k.crossOrigin="anonymous",k.muted=!0,k.loop=!0,k.playsInline=!0,k.preload="auto",k.addEventListener("loadeddata",()=>{k.play().catch(()=>{}),y({element:k,owned:!0})},{once:!0}),k.addEventListener("error",()=>p(new Error("The glyph field could not load this video.")),{once:!0}),k.src=s});if(typeof createImageBitmap!="function"||typeof fetch!="function")return Bn(s);let u;try{u=await(await fetch(s).then(y=>{if(!y.ok)throw new Error("The glyph field could not load this image.");return y})).blob()}catch(y){if(y instanceof Error&&y.message.startsWith("The glyph field"))throw y;return Bn(s)}if(!/svg/i.test(u.type))try{return await Wi(u)}catch{}let b=URL.createObjectURL(u);try{return await Bn(b)}finally{URL.revokeObjectURL(b)}},io=(s,u,b)=>{let{element:y,owned:p}=s;if(Ve||b!==Ye){p&&y instanceof HTMLVideoElement?(y.pause(),y.removeAttribute("src"),y.load()):p&&y.close();return}y!==O&&(Un(),On()),He=p&&y instanceof HTMLVideoElement?y:null,p&&!(y instanceof HTMLVideoElement)&&(Xe=y);let k=y!==O;O=y,ve=typeof u=="string"||u instanceof HTMLImageElement||u instanceof HTMLVideoElement,Fe=y instanceof HTMLVideoElement?y.videoHeight:y instanceof HTMLImageElement?y.naturalHeight:y.height,Ke=s.natural?.[0]??(y instanceof HTMLVideoElement?y.videoWidth:y instanceof HTMLImageElement?y.naturalWidth:y.width),de=s.natural?.[1]??Fe,nt=!0,k&&(ot=xt=-1/0),y instanceof HTMLVideoElement&&k&&Bi(y),ke||sr(),se=!0,he()},lo=(s,u)=>{Rt&&s===Ye&&(Rt=!1,mn()),Ht(u)},Hi=s=>typeof s!="string"&&!(s instanceof HTMLImageElement&&!s.complete)&&!(s instanceof HTMLVideoElement&&s.readyState<2),Wn=s=>{let u=++Ye;if(!s)return Un(),On(),O=null,Ke=de=Fe=rt=0,ve=!1,se=!0,he(),Promise.resolve();if(Hi(s)){try{io({element:s,owned:!1},s,u)}catch(b){lo(u,b)}return Promise.resolve()}return Ni(s).then(b=>io(b,s,u),b=>lo(u,b))};Va(),Ce();let so=t.source??null;return so?(Ye=1,Wn(so)):he(),{canvas:e,ready:Ai,get settings(){return o},update(s){let u=o,{element:b,rest:y}=a(s);if("clear"in s&&l?.element!==b?.element?(Dn(),l=b,Dn=b?jr(b.element,Pn):()=>{}):"clear"in s&&(l=b),"clear"in s){let $=i(s.clear)?s.clear:null;$!==c&&(c=$,st=!0,se=!0,cn(),he())}o=ma(b?{...y,clear:o.clear}:y,o),Ce(),s.label&&e.setAttribute("aria-label",s.label),o.maxPixelRatio!==u.maxPixelRatio&&Lt(),(o.charset!==u.charset||o.cellSize!==u.cellSize||o.cellAspect!==u.cellAspect||o.font!==u.font||o.fontWeight!==u.fontWeight||o.glyphScale!==u.glyphScale)&&(Mn(),Fn()),o.levels!==u.levels&&wn(),o.scope!==u.scope&&!ke&&(kn(),xt=performance.now()),((!!u.fluid&&Jt(u)==="fluid")!==bn()||o.fluid&&u.fluid&&o.fluid.resolution!==u.fluid.resolution)&&Da(),"source"in s&&Wn(s.source??null),"live"in s&&(ge=!!s.live),"effects"in s&&!ql(s.effects??[],R)?(Ln(s.effects??[]),ke||Sr()):(o.mark!==u.mark||vn(o)!==or)&&!ke&&(ee&&!v&&r.deleteProgram(ee.program),Rr=It.indexOf(o.mark),or=vn(o),ee=ar(fr(Rr,or))),se=!0,he()},setSource:Wn,pointer(s,u=0){if(s===null){_n(null);return}let b=e.getBoundingClientRect();_n(Cn(b.left+s,b.top+u))},redraw(){if(!(Ve||ke||At||!V))try{pn(!(Rt&&(v?x.canCompileInParallel:ne)))&&(ge&&O&&!(O instanceof HTMLVideoElement)&&sr(),to(),Rt||(se=!1))}catch(s){At=!0,Ht(s)}},pulse(s={}){if(Ve||bt())return;let u=e.getBoundingClientRect();if(!u.width||!u.height)return;let b=s.x??u.width/2,y=s.y??u.height/2;if(s.element){let k=s.element.getBoundingClientRect();b=k.left+k.width/2-u.left,y=k.top+k.height/2-u.top}let p=Math.max(0,Math.min(2,s.strength??1));if(o.tap==="surface"&&O&&ve){Ra(b/u.width,y/u.height,p);return}ie=[...ie,{x:b/u.width,y:y/u.height,born:performance.now(),strength:p}].slice(-4),he()},play(){h=!1,O instanceof HTMLVideoElement&&O.play().catch(()=>{}),se=!0,he()},pause(){h=!0,O instanceof HTMLVideoElement&&O.pause()},resize(){Lt()&&he()},destroy(){if(!Ve){if(Ve=!0,v||va--,Qe&&oa(Ir),Qe=!1,Ct.forEach(s=>s()),ce.forEach(s=>s()),v?x.leave(oo):(e.removeEventListener("webglcontextlost",Gn),e.removeEventListener("webglcontextrestored",In)),Un(),On(),O=null,!ke)if(xn(),gn(),r.deleteTexture(D),pt&&r.deleteTexture(pt),Xt&&r.deleteTexture(Xt),Vt?.dispose(),ct?.dispose(),St&&r.deleteTexture(St),Se&&r.deleteTexture(Se),v)x.releaseAtlas(Z,yn),H?.release();else{r.deleteTexture(S);for(let s of[_,ee,K])s&&r.deleteProgram(s.program);H?.dispose(),De.forEach(s=>r.deleteShader(s)),le&&r.deleteVertexArray(le),Y&&r.getExtension("WEBGL_lose_context")?.loseContext()}Z=null}}}}var kt=(e,t=[])=>self.postMessage(e,t),Ne=null,Ot=null,yi=null,er=!1,ln=new Map,Mi=new Map,sn=new Set,Vl=e=>\`\${e.charset}\\0\${e.fontWeight} \${e.font}\\0\${e.glyphScale}\`,jl=Ut.atlas,$l=Ut.shapes;Ut.atlas=(e,t,n)=>{let a=bi(e,t),i=ln.get(a);return i?{image:i,final:!0}:(sn.has(a)||(sn.add(a),kt({type:"atlas",key:a,settings:e,layout:t})),{...jl(e,t,n),final:!1})};Ut.shapes=e=>{let t=Vl(e),n=Mi.get(t);return n||(sn.has(\`shapes:\${t}\`)||(sn.add(\`shapes:\${t}\`),kt({type:"shapes",key:t,settings:e})),$l(e))};var Ei=()=>{let e=Ne?.settings.font.split(",")[0]?.trim().replace(/^["']|["']$/g,"");e&&Xn.announce(e)},Kl=e=>{let t="displayWidth"in e?e.displayWidth:e.width,n="displayHeight"in e?e.displayHeight:e.height;Ot??(Ot=new OffscreenCanvas(t,n)),(Ot.width!==t||Ot.height!==n)&&(Ot.width=t,Ot.height=n),yi??(yi=Ot.getContext("2d")),yi?.drawImage(e,0,0),e.close()};self.onmessage=({data:e})=>{try{switch(e.type){case"init":{self.devicePixelRatio=e.ratio,$n(...e.box),qn(e.hidden),Vn(e.reducedMotion,e.darkScheme),Kn(e.visible),er=e.streaming;let t=po(e.canvas);Ne=vi(t,{...e.options,context:"own",live:er,source:e.url??null,onError:n=>kt({type:"error",message:n.message})}),Ne.ready.then(()=>kt({type:"ready"}),n=>kt({type:"error",message:String(n?.message??n)}));break}case"box":$n(...e.box);break;case"visible":Kn(e.value);break;case"hidden":qn(e.value);break;case"media":Vn(e.reducedMotion,e.darkScheme);break;case"ratio":self.devicePixelRatio=e.value,Ne?.resize();break;case"pointer":mo(e.event,{clientX:e.clientX,clientY:e.clientY,pointerType:e.pointerType,buttons:e.buttons});break;case"frame":{if(Kl(e.frame),Ma||(Ma=!0,requestAnimationFrame(()=>requestAnimationFrame(()=>{Ma=!1,kt({type:"took"})}))),!Ne)break;e.streaming!==er&&(er=e.streaming,Ne.update({live:er})),(!er||!Ea)&&(Ne.setSource(Ot),Ea=!0);break}case"url":Ea=!1,Ne?.setSource(e.url);break;case"update":Ne?.update(e.options);break;case"call":{Ne?.[e.method]?.apply(Ne,e.args);break}case"atlas":ln.set(e.key,e.image),Ei();break;case"shapes":Mi.set(e.key,e.data),Ei();break;case"destroy":Ne?.destroy(),Ne=null;for(let t of ln.values())t.close();ln.clear(),self.close();break}}catch(t){kt({type:"error",message:String(t?.message??t)})}};var Ea=!1,Ma=!1;kt({type:"loaded"});})();
`});function rs(e){if(!e.length)return null;let t=e.map((o,i)=>{let c=lo(o);return`struct Fx${i}Params{${c.length?c.map(l=>`float ${l};`).join(""):"float unused;"}};`}).join(`
`),n={displace:["vec2 at=sampleAt;","sampleAt=at;"],shade:["vec3 color=rgb;vec3 ink=fxInk;float inkAmount=fxInkAmount;float glyph=fxGlyph;","fxInk=ink;fxInkAmount=inkAmount;fxGlyph=glyph;"]},r=o=>e.map((i,c)=>i[o]?`{// effect "${i.name}"
${((l,f)=>{let u=lo(l),h=u.length?u.map((y,x)=>`uFx[${2*f+(x>>2)}].${"xyzw"[3&x]}`).join(","):"0.";return`Fx${f}Params params=Fx${f}Params(${h});`})(i,c)}${n[o][0]}
${i[o]}
${n[o][1]}}`:"").filter(Boolean).join(`
`);return{declarations:`uniform vec4 uFx[8];
uniform vec4 uFxPointer;
uniform float uFxTime;
${t}`,displace:r("displace"),shade:r("shade")}}function so(e,t=!1){let n=`${e}${t?"p":""}`,r=ki.get(n);return r||(r=os.replace("uniform int uMark;",`const int uMark=${e};`),t||(r=r.replace("uniform vec4 uPost, uPost2;","const vec4 uPost=vec4(0.), uPost2=vec4(0.,0.,0.,2.);")),ki.set(n,r)),r}function Ja(e,t,n){let r=0;for(;Math.max(e>>r,t>>r)>n&&e>>r+1>=1&&t>>r+1>=1;)r++;return{level:r,width:Math.max(1,e>>r),height:Math.max(1,t>>r)}}function gs(e){pn=0,Hn&&e>Hn&&(Yi[Tr%la]=e-Hn,Tr++,Vn<la&&Vn++),Hn=e,co=performance.now();let t=Wn;Wn=Ri,Ri=t;for(let r of t)try{r(e)}catch(o){typeof console<"u"&&console.error(o)}t.clear(),Zt?.endFrame(e);let n=performance.now()-co;if($r=.9*$r+.1*n,e-Fi>500){Fi=e;let r=Qi(),o=!!Zt?.overloaded;($r>.5*r||o)&&Er<3?Er++:$r<.2*r&&!o&&Er>1&&Er--}Wn.size||(Hn=0)}function Pn(e){Wn.add(e),pn&&Ai!==requestAnimationFrame&&(pn=0),pn||(Ai=requestAnimationFrame,pn=requestAnimationFrame(gs))}function Cn(e){Wn.delete(e),!Wn.size&&pn&&(cancelAnimationFrame(pn),pn=0,Hn=0)}function Qi(){if(Vn<20)return 1e3/60;if(Tr-Li<15)return Si;Li=Tr;let e=Ki().sort((t,n)=>t-n);return Si=Math.min(1e3/60,Math.max(1e3/360,e[Math.floor(.2*e.length)]))}function Di(){let e=kr.size+ho.size+fo.size+mo.size+po.size>0;if(typeof document>"u"||(_i!==document&&(eo=!1,_i=document,Yr=Kr=null,gr=null),e===eo))return;eo=e;let t=e?"addEventListener":"removeEventListener";if(typeof window<"u"&&(window[t]?.("pointermove",Pi,{capture:!0,passive:!0}),window[t]?.("pointerdown",Pi,{capture:!0,passive:!0})),document[t]?.("pointerleave",vs),document[t]?.("visibilitychange",xs),(typeof document>"u"?void 0:document.fonts)?.[t]?.("loadingdone",Ms),Yr??(Yr=typeof matchMedia=="function"?matchMedia("(prefers-reduced-motion: reduce)"):null),Kr??(Kr=typeof matchMedia=="function"?matchMedia("(prefers-color-scheme: dark)"):null),Yr?.[t]?.("change",ys),Kr?.[t]?.("change",Ci),e){gr??(gr=typeof MutationObserver=="function"?new MutationObserver(Ci):null);for(let n of[document.documentElement,document.body])n&&gr?.observe(n,{attributes:!0,attributeFilter:["class","data-theme","data-mode","style"]})}else gr?.disconnect()}function go(e){let t=e.target;if(typeof window>"u"||t===window||typeof document>"u")return jn(kr,e);let n=t,r=n.getRootNode?.();if(n.ownerDocument===document&&(!r||r===document))return jn(kr,e);let o=e.move,i=()=>e.leave();return n.addEventListener("pointermove",o,{passive:!0}),n.addEventListener("pointerdown",o,{passive:!0}),n.addEventListener("pointerleave",i),()=>{n.removeEventListener("pointermove",o),n.removeEventListener("pointerdown",o),n.removeEventListener("pointerleave",i)}}function oa(e,t){return typeof ResizeObserver!="function"?()=>{}:(Xn??(Xn=new ResizeObserver(Ji(vr))),Zi(vr,e,t)?Xn.observe(e):queueMicrotask(()=>{vr.get(e)?.has(t)&&t({target:e})}),()=>{el(vr,e,t)&&Xn?.unobserve(e),vr.size||(Xn?.disconnect(),Xn=null)})}function tl(e,t,n){if(typeof IntersectionObserver!="function")return()=>{};let r=to.get(t);if(!r){let c=new Map;r={observer:new IntersectionObserver(Ji(c),{rootMargin:t}),watch:c},to.set(t,r)}let{observer:o,watch:i}=r;return Zi(i,e,n)||o.unobserve(e),o.observe(e),()=>{el(i,e,n)&&o.unobserve(e),i.size||(o.disconnect(),to.delete(t))}}function nl(e){let t=Ui.get(e);if(t)return t;let n={activeTexture:e.activeTexture.bind(e),bindTexture:e.bindTexture.bind(e),deleteTexture:e.deleteTexture.bind(e),useProgram:e.useProgram.bind(e),deleteProgram:e.deleteProgram.bind(e),bindFramebuffer:e.bindFramebuffer.bind(e),deleteFramebuffer:e.deleteFramebuffer.bind(e),viewport:e.viewport.bind(e),pixelStorei:e.pixelStorei.bind(e)},r=e.TEXTURE0,o=e.TEXTURE_2D,i=e.FRAMEBUFFER,c=[],l,f,u=-1,h="",y=new Map,x=()=>{c.length=0,u=-1,l=void 0,f=void 0,h="",y.clear()},m=e;return m.activeTexture=d=>{let g=d-r;g!==u&&(u=g,n.activeTexture(d))},m.bindTexture=(d,g)=>{if(d===o&&u>=0){if(c[u]===g)return;c[u]=g}else d===o&&(c.length=0);n.bindTexture(d,g)},m.deleteTexture=d=>{for(let g=0;g<c.length;g++)c[g]===d&&(c[g]=void 0);n.deleteTexture(d)},m.useProgram=d=>{d!==l&&(l=d,n.useProgram(d))},m.deleteProgram=d=>{d===l&&(l=void 0),n.deleteProgram(d)},m.bindFramebuffer=(d,g)=>{if(d===i){if(g===f)return;f=g}else f=void 0;n.bindFramebuffer(d,g)},m.deleteFramebuffer=d=>{d===f&&(f=void 0),n.deleteFramebuffer(d)},m.pixelStorei=(d,g)=>{y.get(d)!==g&&(y.set(d,g),n.pixelStorei(d,g))},m.viewport=(d,g,D,a)=>{let Z=`${d},${g},${D},${a}`;Z!==h&&(h=Z,n.viewport(d,g,D,a))},Ui.set(e,x),x}function xo(){if(Zt||Ii)return Zt;try{Zt=new ws}catch{Ii=!0}return Zt}function Ze(e,t,n,r,o){if(!(o<1))for(let i=0;i<2;i++){for(let c=0;c<r;c++){let l=0,f=c*n;for(let u=-o;u<=o;u++)l+=e[f+Math.max(0,Math.min(n-1,u))];for(let u=0;u<n;u++)t[f+u]=l/(2*o+1),l+=e[f+Math.min(n-1,u+o+1)]-e[f+Math.max(0,u-o)]}for(let c=0;c<n;c++){let l=0;for(let f=-o;f<=o;f++)l+=t[Math.max(0,Math.min(r-1,f))*n+c];for(let f=0;f<r;f++)e[f*n+c]=l/(2*o+1),l+=t[Math.min(r-1,f+o+1)*n+c]-t[Math.max(0,f-o)*n+c]}}}function sl(e,t,n,r,o){let i=t*n,c=o&&o.width===t&&o.height===n?o:{width:t,height:n,subject:new Float32Array(i),depth:new Float32Array(i),key:"none"},{subject:l,depth:f}=c,u=0;for(let d=0;d<i;d++)e[4*d+3]<250&&u++;let h=d=>(.2126*e[4*d]+.7152*e[4*d+1]+.0722*e[4*d+2])/255,y="none",x=0;if(u>.01*i)y="alpha";else if(r)y="mask";else{let d=0,g=0,D=0,a=Math.max(1,Math.round(.03*Math.min(t,n)));for(let Z=0;Z<n;Z++)for(let Ae=0;Ae<t;Ae++){if(Ae>=a&&Z>=a&&Ae<t-a&&Z<n-a)continue;let W=h(Z*t+Ae);d+=W,g+=W*W,D++}x=d/Math.max(1,D),Math.sqrt(Math.max(0,g/Math.max(1,D)-x*x))<.07&&(y="ground")}for(let d=0;d<i;d++){let g=e[4*d+3]/255,D=h(d),a=1;if(y==="alpha")a=g;else if(y==="ground"){let Z=Math.max(0,Math.min(1,(Math.abs(D-x)-.035)/.12));a=Z*Z*(3-2*Z)}l[d]=a*(r?Math.max(0,Math.min(1,r[d])):1),f[d]=D*g}c.key=y,no.length<i&&(no=new Float32Array(i));let m=no;return Ze(l,m,t,n,Math.max(1,Math.round(.02*Math.min(t,n)))),Ze(f,m,t,n,Math.max(1,Math.round(.035*Math.min(t,n)))),c}function It(e,t,n=256){let r=0;for(let l=0;l<e.length;l++)e[l]>r&&(r=e[l]);if(r<=0)return 0;let o=new Uint32Array(n);for(let l=0;l<e.length;l++)o[Math.min(n-1,Math.floor(Math.max(0,e[l])/r*n))]++;let i=0,c=e.length*t;for(let l=0;l<n;l++)if(i+=o[l],i>=c)return(l+1)/n*r;return r}function _n(e,t,n,r,o){let i=2*o+1;for(let c=0;c<r;c++){let l=c*n,f=0;for(let u=-o;u<=o;u++)f+=e[l+Math.max(0,Math.min(n-1,u))];for(let u=0;u<n;u++)t[l+u]=f/i,f+=e[l+Math.min(n-1,u+o+1)]-e[l+Math.max(0,u-o)]}for(let c=0;c<n;c++){let l=0;for(let f=-o;f<=o;f++)l+=t[Math.max(0,Math.min(r-1,f))*n+c];for(let f=0;f<r;f++)e[f*n+c]=l/i,l+=t[Math.min(r-1,f+o+1)*n+c]-t[Math.max(0,f-o)*n+c]}}function ro(e,t,n,r,o,i,c){let l=n*r,f=c.take(),u=c.take(t),h=c.take(e),y=c.take(),x=c.take();for(let m=0;m<l;m++)y[m]=t[m]*t[m],x[m]=t[m]*e[m];_n(u,f,n,r,o),_n(h,f,n,r,o),_n(y,f,n,r,o),_n(x,f,n,r,o);for(let m=0;m<l;m++){let d=(x[m]-u[m]*h[m])/(y[m]-u[m]*u[m]+i);y[m]=d,x[m]=h[m]-d*u[m]}_n(y,f,n,r,o),_n(x,f,n,r,o);for(let m=0;m<l;m++)e[m]=y[m]*t[m]+x[m]}function ao(e,t,n,r,o,i=2){for(let c=0;c<i;c++){for(let l=0;l<r;l++)for(let f=0;f<n;f++){let u=l*n+f,h=e[u];f>0&&(h=Math.max(h,Math.min(t[u],e[u-1]*o))),l>0&&(h=Math.max(h,Math.min(t[u],e[u-n]*o),f>0?Math.min(t[u],e[u-n-1]*o):0,f<n-1?Math.min(t[u],e[u-n+1]*o):0)),e[u]=h}for(let l=r-1;l>=0;l--)for(let f=n-1;f>=0;f--){let u=l*n+f,h=e[u];f<n-1&&(h=Math.max(h,Math.min(t[u],e[u+1]*o))),l<r-1&&(h=Math.max(h,Math.min(t[u],e[u+n]*o),f>0?Math.min(t[u],e[u+n-1]*o):0,f<n-1?Math.min(t[u],e[u+n+1]*o):0)),e[u]=h}}}function Zr(e,t,n,r,o){for(let i=0;i<r;i++)for(let c=0;c<n;c++){let l=1;for(let f=Math.max(0,c-o);f<=Math.min(n-1,c+o);f++)l=Math.min(l,e[i*n+f]);t[i*n+c]=l}for(let i=0;i<r;i++)for(let c=0;c<n;c++){let l=1;for(let f=Math.max(0,i-o);f<=Math.min(r-1,i+o);f++)l=Math.min(l,t[f*n+c]);e[i*n+c]=l}}function Rs(e,t,n,r,o){let i=n*r,c=Math.min(n,r),l=o.take(),f=o.take(),u=o.take(),h=o.take(),y=o.take();for(let p=0;p<i;p++){let q=e[4*p+3]/255;y[p]=q,l[p]=t[4*p]/255*q,f[p]=t[4*p+1]/255*q,u[p]=t[4*p+2]/255*q,h[p]=(.299*e[4*p]+.587*e[4*p+1]+.114*e[4*p+2])/255*q}let x=o.take(),m=(p,q)=>{let P=o.take(p);return Ze(P,x,n,r,q),P},d=Math.max(2,Math.round(.04*c)),g=Math.max(d+2,Math.round(.12*c)),D=Math.max(2,Math.round(.05*c)),a=m(h,1),Z=m(h,d),Ae=m(h,g),W=o.take(),ae=o.take(),B=o.take(),j=o.take(),he=o.take();for(let p=0;p<r;p++)for(let q=0;q<n;q++){let P=p*n+q;W[P]=Math.abs(h[P]-a[P]),ae[P]=Math.abs(a[P]-Z[P]),B[P]=Math.abs(Z[P]-Ae[P]),j[P]=Math.abs(h[p*n+Math.min(n-1,q+1)]-h[p*n+Math.max(0,q-1)]),he[P]=Math.abs(h[Math.min(r-1,p+1)*n+q]-h[Math.max(0,p-1)*n+q])}Ze(W,x,n,r,D),Ze(ae,x,n,r,D),Ze(B,x,n,r,D),Ze(j,x,n,r,2),Ze(he,x,n,r,2);let $=Math.max(.01,It(W,.9)+It(ae,.9)),A=m(l,1),Y=m(f,1),N=m(u,1),F=o.take(),L=o.take(),U=o.take(),ve=0;for(let p=0;p<i;p++){let q=A[p],P=Y[p],de=N[p],Ce=Math.max(q,P,de),De=Ce-Math.min(q,P,de);U[p]=Ce,L[p]=Ce>.001?De/Ce:0,ve+=De;let je=0;De>1e-4&&(je=Ce===q?((P-de)/De+6)%6:Ce===P?(de-q)/De+2:(q-P)/De+4),F[p]=60*je}let xe=se(.02,.07,ve/i),Se=Math.max(2,Math.round(.06*r)),Te=new Float32Array(r);for(let p=0;p<r;p++){let q=0;for(let P=0;P<n;P++)q+=W[p*n+P]+ae[p*n+P];Te[p]=q/n}let _e=.5,we=0;for(let p=Math.max(Se,Math.round(.12*r));p<=Math.min(r-Se,Math.round(.88*r));p++){let q=0,P=0,de=0,Ce=0;for(let ye=0;ye<n;ye++){let Ue=0,Fe=0,$e=0,et=0,tt=0,Qe=0;for(let yt=1;yt<=Se;yt++){let ht=(p-yt)*n+ye,Xt=(p+yt-1)*n+ye;Ue+=A[ht],Fe+=Y[ht],$e+=N[ht],et+=A[Xt],tt+=Y[Xt],Qe+=N[Xt]}let St=(Math.abs(Ue-et)+Math.abs(Fe-tt)+Math.abs($e-Qe))/Se;q+=St,P+=St>.12?1:0}let De=Math.max(2,Math.round(.15*r)),je=Math.max(0,p-De),We=Math.min(r,p+De);for(let ye=je;ye<p;ye++)de+=Te[ye];for(let ye=p;ye<We;ye++)Ce+=Te[ye];de/=p-je,Ce/=We-p;let H=se(-.05,.3,(Ce-de)/(Ce+de+1e-4)),ne=se(.08,.35,q/n)*(P/n)*H;ne>we&&(we=ne,_e=p/r)}let pe=se(.15,.45,we),oe=o.take(),k=o.take(),K=o.take();for(let p=0;p<i;p++)oe[p]=Math.min(l[p],f[p],u[p]);Zr(oe,x,n,r,1),Ze(oe,x,n,r,d);for(let p=0;p<i;p++)k[p]=ae[p]+B[p];let be=0,ue=0,Pe=0;for(let p=0;p<i;p++)be+=A[p],ue+=Y[p],Pe+=N[p];be/=i,ue/=i,Pe/=i;let Ge=m(A,d),qe=m(Y,d),Ye=m(N,d),ie=m(A,g),an=m(Y,g),on=m(N,g);for(let p=0;p<i;p++){let q=Math.hypot(Ge[p]-be,qe[p]-ue,Ye[p]-Pe),P=Math.hypot(Ge[p]-ie[p],qe[p]-an[p],Ye[p]-on[p]);K[p]=(q+1.5*P)*(.4+.6*L[p]*xe+.4*(1-xe))}let He=o.take(),vt=o.take(),ln=o.take(),ze=o.take(),Bt=o.take(),Ct=o.take(),nt=o.take(),Nt=o.take(),jt=o.take(),Ot=o.take();for(let p=0;p<r;p++)for(let q=0;q<n;q++)Ot[p*n+q]=Math.abs(h[Math.min(r-1,p+1)*n+q]-h[Math.max(0,p-1)*n+q]);Ze(Ot,x,n,r,1);for(let p=0;p<r;p++)for(let q=0;q<n;q++){let P=p*n+q,de=(p+.5)/r,Ce=F[P],De=L[P]*xe,je=U[P],We=W[P]+ae[P],H=se(175,200,Ce)*(1-se(250,275,Ce))*se(.08,.25,De),ne=(1-se(45,65,Ce)+se(290,330,Ce))*se(.2,.45,De)*se(.3,.55,je),ye=(1-se(.15,.35,De))*se(.45,.7,je)*pe,Ue=(1-se(.08,.2,je))*pe,Fe=pe>.3?1-se(_e,_e+.1,de):1-se(.4,.8,de),$e=1-se(.02,.06,We),et=1-se(.03,.09,We);vt[P]=Math.max(H*$e,.7*Ue*(1-se(.008,.025,We)),ne*et*.9)*Fe,ln[P]=Math.max(vt[P],ye*$e*Fe),He[P]=p===0?vt[P]:0,ze[P]=se(150,172,Ce)*(1-se(232,250,Ce))*se(.25,.45,De),nt[P]=se(1.3,2.2,(j[P]+.004)/(he[P]+.004))*se(.35,.55,a[P])*(1-se(.1,.18,L[P]*xe))*se(.025,.07,We)*se(.025,.045,Ot[P]);let tt=1-se(.18,.4,De),Qe=se(.55,.8,je)*se(.05,.12,We);Bt[P]=Math.max(ze[P],.85*tt,.8*Qe)}ao(He,vt,n,r,.995,1),ao(He,ln,n,r,.8,1);let Gt=0;for(let p=0;p<i;p++)Gt+=He[p];let tr=Gt>.04*i&&pe>.3;if(tr)for(let p=0;p<r;p++)for(let q=0;q<n;q++)ze[p*n+q]*=se(_e,_e+.05,(p+.5)/r);if(tr){let p=o.take(),q=o.take(),P=o.take();for(let H=0;H<i;H++)p[H]=.299*Ge[H]+.587*qe[H]+.114*Ye[H];for(let H=0;H<r;H++)for(let ne=0;ne<n;ne++)q[H*n+ne]=a[Math.min(r-1,H+1)*n+ne]-a[Math.max(0,H-1)*n+ne];let de=new Uint8Array(i);for(let H=1;H<r-1;H++)for(let ne=0;ne<n;ne++){let ye=Math.abs(q[H*n+ne]),Ue=ye>.03;for(let Fe=-3;Fe<=3&&Ue;Fe++)Fe&&H+Fe>=0&&H+Fe<r&&Math.abs(q[(H+Fe)*n+ne])>ye&&(Ue=!1);de[H*n+ne]=Ue?1:0}let Ce=(H,ne,ye,Ue=!0)=>{let Fe=Ge[ne]+qe[ne]+Ye[ne]+.05,$e=Ge[ye]+qe[ye]+Ye[ye]+.05,et=Math.abs(Ge[ne]/Fe-Ge[ye]/$e)+Math.abs(qe[ne]/Fe-qe[ye]/$e)+Math.abs(Ye[ne]/Fe-Ye[ye]/$e),tt=Math.min(Math.abs(F[ne]-F[ye]),360-Math.abs(F[ne]-F[ye])),Qe=Math.max(1-se(.1,.25,et),(1-se(15,35,tt))*se(.15,.3,Math.min(L[ne],L[ye]))),St=Math.max(se(2,3,(he[ne]+.004)/(j[ne]+.004))*se(.015,.04,W[ne]+ae[ne])*se(.4,.55,W[ne]/(W[ne]+ae[ne]+1e-4)),1-se(.12,.25,p[ne]));return Qe*(Ue?St:1)*(1-se(.82*p[ye]+.02,1.02*p[ye]+.05,p[ne]))},De=0,je=0;for(let H=Math.max(3,Math.round(r*Math.max(.25,_e)));H<Math.round(.88*r);H++){let ne=0;for(let Ue=0;Ue<n;Ue++)(de[(H-1)*n+Ue]||de[H*n+Ue]||de[(H+1)*n+Ue])&&ne++;if(ne<.5*n)continue;let ye=0;for(let Ue=H+1;Ue<Math.min(r,2*H);Ue++)for(let Fe=0;Fe<n;Fe++)ye+=Ce(H,Ue*n+Fe,(2*H-Ue)*n+Fe);ye>je&&(je=ye,De=H)}let We=se(.05,.1,je/i);if(We>0)for(let H=De+1;H<Math.min(r,2*De);H++)for(let ne=0;ne<n;ne++){let ye=H*n+ne;Nt[ye]=Ce(De,ye,(2*De-H)*n+ne)*We,jt[ye]=Ce(De,ye,(2*De-H)*n+ne,!1)*We,P[ye]=Nt[ye]}Ze(P,x,n,r,1);for(let H=0;H<i;H++)Nt[H]=Math.max(Nt[H],P[H]),ze[H]=Math.max(ze[H],Nt[H])}let Pr=m(ze,g);for(let p=0;p<i;p++)ze[p]*=se(.15,.35,Pr[p]);let wa=m(ze,d);for(let p=0;p<i;p++){ze[p]*=1-.8*vt[p];let q=Math.min(Math.abs(F[p]-200),360-Math.abs(F[p]-200));Ct[p]=se(.28,.45,L[p]*xe)*se(55,80,q)*(1-se(.3,.6,jt[p]))}let nr=m(Ct,d);for(let p=0;p<i;p++)Ct[p]=Math.max(Ct[p]*(1-(1-se(.15,.3,nr[p]))*se(.55,.7,U[p])*se(.5,.65,L[p])),1-y[p]),Bt[p]=Math.min(Math.max(Bt[p],.9*jt[p]),Math.max(ze[p],se(.25,.6,wa[p])))*(1-He[p])*(1-Ct[p]);ao(ze,Bt,n,r,.97);let xt=o.take(nt),$t=Math.max(2,Math.round(.12*r));for(let p=0;p<n;p++){let q=0;for(let P=-$t;P<=$t;P++)q+=nt[Math.max(0,Math.min(r-1,P))*n+p];for(let P=0;P<r;P++)xt[P*n+p]=q/(2*$t+1),q+=nt[Math.min(r-1,P+$t+1)*n+p]-nt[Math.max(0,P-$t)*n+p]}Ze(xt,x,n,r,1);for(let p=0;p<i;p++)nt[p]=se(.2,.45,xt[p])*se(.2,.5,nt[p]+.5*xt[p])*(1-He[p]);ro(He,h,n,r,Math.max(2,Math.round(.04*c)),.002,o),ro(ze,h,n,r,Math.max(2,Math.round(.04*c)),.002,o),ro(nt,h,n,r,Math.max(2,Math.round(.03*c)),.002,o),Ze(Ct,x,n,r,1);for(let p=0;p<i;p++)He[p]=se(.3,.7,He[p])*y[p],nt[p]=se(.3,.7,nt[p])*y[p]*(1-He[p]),ze[p]=se(.3,.7,ze[p])*(1-He[p])*(1-nt[p])*(1-se(.15,.4,Ct[p]));Zr(He,x,n,r,2),Zr(ze,x,n,r,2),Zr(nt,x,n,r,1),Ze(He,x,n,r,1),Ze(ze,x,n,r,1),Ze(nt,x,n,r,1);let Mn=1/Math.max(.02,It(K,.97)),Ie=1/Math.max(.01,It(k,.9)),Ft=It(oe,.97),lt=It(oe,.1),Dn=se(.06,.25,Ft-lt),st=o.take();for(let p=0;p<r;p++)for(let q=0;q<n;q++){let P=p*n+q,de=(q+.5)/n,Ce=(p+.5)/r,De=Math.max(He[P],ze[P]),je=W[P]+ae[P]+B[P],We=.6*kt(((W[P]+.6*ae[P])/(je+.004)-.25)/.55)+.4*kt((W[P]+ae[P])/$),H=se(.04,.35,je/$)*(1-De),ne=.55*kt((oe[P]-lt)/Math.max(.05,Ft-lt))+.25*(1-kt(k[P]*Ie))+.2*kt(2*(N[P]-A[P])+.3)*xe,ye=Dn*se(.12,.35,Z[P])*(.4+.6*pe),Ue=pe*(Ce<_e?.45:.45+.55*se(0,1,(Ce-_e)/Math.max(.15,1-_e)))+(1-pe)*(.5+.4*(Ce-.5)),Fe=W[P]/(W[P]+ae[P]+1e-4),$e=se(.2,.7,(W[P]+ae[P])/$)*(.35+.65*pe)*(1-De),et=1-kt(1.5*Math.hypot(1.2*(de-.5),Ce-.52)),tt=kt(K[P]*Mn)*(.55+.45*et),Qe=.3*H,St=.25*ye,yt=.12+.45*pe,ht=.12*$e,Xt=.35*(1-.4*pe)*(1-De);st[P]=(Qe*We+St*(1-ne)+yt*Ue+ht*kt(1.6-1.6*Fe)+Xt*tt+.04)/(Qe+St+yt+ht+Xt+.08)*(1-.85*He[P])*(1-.45*ze[P]*(1-pe))}let bn=sl(e,n,r);if(bn.key!=="none")for(let p=0;p<i;p++)st[p]=.7*bn.subject[p]+.3*st[p];return Ze(st,x,n,r,Math.max(1,Math.round(.03*c))),(function(p,q,P,de,Ce,De,je,We,H){let ne=Ce*De,ye=H.take(),Ue=le=>(_n(le,ye,Ce,De,je),le),Fe=(le,Be)=>{let dt=H.take();for(let bt=0;bt<ne;bt++)dt[bt]=le[bt]*Be[bt];return Ue(dt)},$e=Ue(H.take(q)),et=Ue(H.take(P)),tt=Ue(H.take(de)),Qe=Ue(H.take(p)),St=Fe(q,q),yt=Fe(q,P),ht=Fe(q,de),Xt=Fe(P,P),Cr=Fe(P,de),Dr=Fe(de,de),rr=Fe(q,p),ar=Fe(P,p),Ke=Fe(de,p),qt=H.take(),at=H.take(),Mt=H.take(),sn=H.take();for(let le=0;le<ne;le++){let Be=rr[le]-$e[le]*Qe[le],dt=ar[le]-et[le]*Qe[le],bt=Ke[le]-tt[le]*Qe[le],wt=St[le]-$e[le]*$e[le]+We,Lt=yt[le]-$e[le]*et[le],mt=ht[le]-$e[le]*tt[le],wn=Xt[le]-et[le]*et[le]+We,cn=Cr[le]-et[le]*tt[le],un=Dr[le]-tt[le]*tt[le]+We,or=wn*un-cn*cn,Un=mt*cn-Lt*un,ir=Lt*cn-mt*wn,lr=wt*un-mt*mt,sr=Lt*mt-wt*cn,Ur=wt*wn-Lt*Lt,Dt=wt*or+Lt*Un+mt*ir,En=Math.abs(Dt)>1e-12?1/Dt:0;qt[le]=(or*Be+Un*dt+ir*bt)*En,at[le]=(Un*Be+lr*dt+sr*bt)*En,Mt[le]=(ir*Be+sr*dt+Ur*bt)*En,sn[le]=Qe[le]-qt[le]*$e[le]-at[le]*et[le]-Mt[le]*tt[le]}Ue(qt),Ue(at),Ue(Mt),Ue(sn);for(let le=0;le<ne;le++)p[le]=qt[le]*q[le]+at[le]*P[le]+Mt[le]*de[le]+sn[le]})(st,A,Y,N,n,r,Math.max(2,Math.round(.07*c)),.004,o),{depth:st,water:ze,sky:He,falls:nt}}function ea(e,t,n,r,o,i,c){if(t===i&&n===c)return e[o*i+r];let l=Math.max(0,Math.min(t-1,(r+.5)*t/i-.5)),f=Math.max(0,Math.min(n-1,(o+.5)*n/c-.5)),u=Math.min(t-2,Math.floor(l)),h=Math.min(n-2,Math.floor(f)),y=l-u,x=f-h;if(u<0||h<0)return e[Math.round(f)*t+Math.round(l)];let m=h*t+u,d=m+t;return(e[m]*(1-y)+e[m+1]*y)*(1-x)+(e[d]*(1-y)+e[d+1]*y)*x}function Bi(e,t,n,r){let o=new Float32Array(e.length);for(let i=0;i<2;i++){let c=i?o:e,l=i?e:o;for(let f=0;f<n;f++)for(let u=0;u<t;u++){let h=0,y=0;for(let x=-r;x<=r;x++){let m=i?u:u+x,d=i?f+x:f;m<0||d<0||m>=t||d>=n||(h+=c[d*t+m],y++)}l[f*t+u]=h/y}}}function gn(e){return yo(e).slice()}function yo(e){let t=yr.get(e);if(t)return t;let n=(function(r){if(!Ni.test(r)&&ta===void 0){let i=Intl.Segmenter;ta=i?new i(void 0,{granularity:"grapheme"}):null}return(ta&&!Ni.test(r)?Array.from(ta.segment(r),i=>i.segment):Array.from(r)).filter(i=>i!==`
`&&i!=="\r"&&i!=="	").slice(0,256)})(e);return yr.size>=32&&yr.delete(yr.keys().next().value),yr.set(e,n),n}function Ds(e){let t=gn(e).filter(n=>n.trim());return t.length>0&&2*t.filter(ll).length>t.length}function Rr(e={},t=Cs){let n=typeof e.charset=="string"&&gn(e.charset).length>=2?e.charset:t.charset,r=t.fluid||Jt,o=e.fluid===void 0?t.fluid:e.fluid,i=o!==!1&&(()=>{let y=o!==!0&&o?{...r,...o}:r;return{radius:Me(y.radius,.005,.5,Jt.radius),force:Me(y.force,0,8,Jt.force),dissipation:Me(y.dissipation,.05,20,Jt.dissipation),refraction:Me(y.refraction,0,.5,Jt.refraction),glow:Me(y.glow,0,2,Jt.glow),resolution:Math.round(Me(y.resolution,16,512,Jt.resolution)),curl:Me(y.curl,0,80,Jt.curl)}})(),c=Fs.includes(e.scene)?e.scene:t.scene,l=!!e.clear&&typeof e.clear=="object"&&("element"in e.clear||"nodeType"in e.clear||"rects"in e.clear),f=e.clear===void 0||l?t.clear:e.clear,u=!!f&&{x:Me(f.x,-.5,1.5,.25),y:Me(f.y,-.5,1.5,.3),width:Me(f.width,0,2,.5),height:Me(f.height,0,2,.4),feather:Me(f.feather,.005,1,.12),shape:f.shape==="rect"?"rect":"ellipse",pointer:Me(f.pointer,0,1,0)};return{charset:n,cellSize:Me(e.cellSize,1,96,t.cellSize),cellAspect:Us(e.mark,t.mark,n)?Math.max(1,Me(e.cellAspect,.3,2,t.cellAspect)):Me(e.cellAspect,.3,2,t.cellAspect),cellFit:e.cellFit==="fill"||e.cellFit==="pixel"?e.cellFit:t.cellFit,font:typeof e.font=="string"&&e.font.trim()?e.font:t.font,fontWeight:Math.round(Me(e.fontWeight,100,900,t.fontWeight)),glyphScale:Me(e.glyphScale,.3,1.6,t.glyphScale),mark:zn.includes(e.mark)?e.mark:t.mark,dotScale:Me(e.dotScale,.1,1.4,t.dotScale),markAngle:Me(e.markAngle,-360,360,t.markAngle),accents:Me(e.accents,0,.3,t.accents),shuffle:Me(e.shuffle,0,4,t.shuffle),sample:e.sample==="point"||e.sample==="area"||e.sample==="shape"?e.sample:t.sample,linePitch:Me(e.linePitch,.2,4,t.linePitch),lineWeight:Me(e.lineWeight,.2,3,t.lineWeight),sparkle:Me(e.sparkle,0,.05,t.sparkle),textRepeat:e.textRepeat==="row"||e.textRepeat==="flow"?e.textRepeat:t.textRepeat,glyphOrder:e.glyphOrder==="text"||e.glyphOrder==="tone"||e.glyphOrder==="scatter"?e.glyphOrder:t.glyphOrder,color:e.color==="source"||e.color==="ink"?e.color:t.color,ink:ia(e.ink,t.ink),highlight:e.highlight==="auto"?"auto":ia(e.highlight,t.highlight),ramp:Is(e.ramp,t.ramp),background:e.background==="transparent"?"transparent":ia(e.background,t.background),brightness:Me(e.brightness,-1,1,t.brightness),contrast:Me(e.contrast,0,4,t.contrast),gamma:Me(e.gamma,.2,5,t.gamma),invert:typeof e.invert=="boolean"?e.invert:t.invert,levels:e.levels==="none"||e.levels==="auto"?e.levels:t.levels,blend:e.blend==="auto"||e.blend==="coarse"||e.blend==="on"||e.blend==="off"?e.blend:t.blend,saturation:Me(e.saturation,0,3,t.saturation),shade:Me(e.shade,0,1,t.shade),backdrop:Me(e.backdrop,0,1,t.backdrop),fit:e.fit==="contain"||e.fit==="cover"?e.fit:t.fit,focus:{x:Me(e.focus?.x,0,1,t.focus.x),y:Me(e.focus?.y,0,1,t.focus.y)},vignette:Me(e.vignette,0,1,t.vignette),drift:Me(e.drift,0,2,t.drift),scene:c,scale:Me(e.scale,.2,6,t.scale),clear:u,speed:Me(e.speed,0,5,t.speed),hover:Ss.some(y=>y.value===e.hover)?e.hover:t.hover,fluid:i,lantern:{radius:Me(e.lantern?.radius,.02,.6,t.lantern.radius),strength:Me(e.lantern?.strength,0,1.5,t.lantern.strength),trail:Me(e.lantern?.trail,0,3,t.lantern.trail),follow:Me(e.lantern?.follow,1,60,t.lantern.follow)},trail:{strength:Me(e.trail?.strength,0,1,t.trail.strength),radius:Me(e.trail?.radius,.1,1,t.trail.radius)},post:{bloom:Me(e.post?.bloom,0,2,t.post.bloom),bloomRadius:Me(e.post?.bloomRadius,.5,8,t.post.bloomRadius),scanlines:Me(e.post?.scanlines,0,1,t.post.scanlines),grain:Me(e.post?.grain,0,1,t.post.grain),chroma:Me(e.post?.chroma,0,1,t.post.chroma),curvature:Me(e.post?.curvature,0,1,t.post.curvature)},scope:e.scope===void 0?t.scope:(h=e.scope,h==="subject"||h==="outside"?h:"all"),tap:e.tap==="ring"||e.tap==="none"||e.tap==="surface"?e.tap:t.tap,maxPixelRatio:Me(e.maxPixelRatio,.5,4,t.maxPixelRatio),respectReducedMotion:typeof e.respectReducedMotion=="boolean"?e.respectReducedMotion:t.respectReducedMotion};var h}function Oi(e,t,n,r,o,i={x:.5,y:.5}){if(!(e>0&&t>0&&n>0&&r>0))return{scale:[1,1],offset:[0,0]};let c=e/t,l=n/r,f=l>c,u=o==="cover"?f?[c/l,1]:[1,l/c]:f?[1,l/c]:[c/l,1];return{scale:u,offset:o==="cover"?[(1-u[0])*i.x,(1-u[1])*i.y]:[.5*(1-u[0]),.5*(1-u[1])]}}function sa(e,t,n,r){let o=Math.max(2,Math.round(e*n)),i=Math.max(2,Math.round(o*t)),c=Math.min(16,Math.max(1,r)),l=Math.ceil(r/c);return{width:i,height:o,columns:c,rows:l,atlasWidth:c*i,atlasHeight:l*o}}function na(e){let t=e.replace("#",""),n=t.length===3?t.split("").map(o=>o+o).join(""):t,r=Number.parseInt(n,16);return Number.isFinite(r)&&n.length===6?[(r>>16&255)/255,(r>>8&255)/255,(255&r)/255]:[0,0,0]}function Gi(e){let t=new Uint32Array(256),n=0;for(let c=0;c+3<e.length;c+=4)e[c+3]<8||(t[Math.round(.2126*e[c]+.7152*e[c+1]+.0722*e[c+2])]++,n++);if(!n)return[0,1];let r=c=>{let l=0;for(let f=0;f<256;f++)if(l+=t[f],l>=n*c)return f/255;return 1},o=r(.02),i=r(.98);return i-o<.08?[0,1]:[o,i]}function Bs(e,t,n=24,r=.12,o="ellipse"){return e.width>0&&e.height>0&&{x:(t.left-n-e.left)/e.width,y:(t.top-n-e.top)/e.height,width:(t.width+2*n)/e.width,height:(t.height+2*n)/e.height,feather:r,shape:o}}function Os(){if(Ln)return Ln;if(typeof document>"u"||globalThis.WebGL2RenderingContext===void 0)return Ln="none";try{let e=xo();if(e)return Ln=Xi.test(e.renderer)?"software":"gpu";let t=document.createElement("canvas").getContext("webgl2");if(!t)return Ln="none";let n=t.getExtension("WEBGL_debug_renderer_info"),r=String(t.getParameter(n?n.UNMASKED_RENDERER_WEBGL:t.RENDERER)??"");return t.getExtension("WEBGL_lose_context")?.loseContext(),Ln=Xi.test(r)?"software":"gpu"}catch{return Ln="none"}}function vn(e,t){let n=qi.get(e);n&&n.length===t.length||qi.set(e,n=new Float64Array(t.length).fill(NaN));let r=!1;for(let o=0;o<t.length;o++)n[o]!==t[o]&&(r=!0,n[o]=t[o]);return r}function ul(e,t,n,r){let o=Math.min(globalThis.devicePixelRatio||1,e.maxPixelRatio,Math.sqrt(8294400/Math.max(1,t*n)));return r<1&&o>1?Math.max(1,o*r):o}function ha(e,t,n){let r=gn(e.charset),o=document.createElement("canvas");o.width=t.atlasWidth,o.height=t.atlasHeight;let i=o.getContext("2d");i.fillStyle="#fff",i.textAlign="center",i.textBaseline="alphabetic";let c=Mo(e,t),l=Math.max(1,t.height*e.glyphScale),f=`${e.fontWeight} ${l}px "Hiragino Sans", "Hiragino Kaku Gothic ProN", "Yu Gothic", YuGothic, "Noto Sans JP", "Noto Sans CJK JP", Meiryo, sans-serif, ${e.font}`;i.font=c;let u=i.measureText("M"),h=u.actualBoundingBoxAscent||t.height*e.glyphScale*.7,y=u.actualBoundingBoxDescent||0,x=(t.height+h-y)/2;r.forEach((g,D)=>{let a=D%t.columns*t.width+t.width/2,Z=Math.floor(D/t.columns)*t.height+x,Ae=ll(g);if(i.save(),i.beginPath(),i.rect(a-t.width/2,Z-x,t.width,t.height),i.clip(),Ae){i.font=f;let W=i.measureText(g),ae=Math.max(W.width,(W.actualBoundingBoxLeft||0)+(W.actualBoundingBoxRight||0)),B=(W.actualBoundingBoxAscent||.88*l)+(W.actualBoundingBoxDescent||.12*l),j=Math.min(1,.94*t.width/Math.max(1,ae),.94*t.height/Math.max(1,B));i.translate(a,Math.floor(D/t.columns)*t.height+t.height/2),i.scale(j,j),i.translate(((W.actualBoundingBoxLeft||0)-(W.actualBoundingBoxRight||0))/2,((W.actualBoundingBoxAscent||.88*l)-(W.actualBoundingBoxDescent||.12*l))/2),i.fillText(g,0,0),i.font=c}else{let W=i.measureText(g).width;i.translate(a,Z),W>.96*t.width&&i.scale(.96*t.width/W,1),i.fillText(g,0,0)}i.restore()});let m=!0,d=document.fonts;try{m=!d?.check||d.check(c,r.join(""))}catch{}return n&&queueMicrotask(()=>{o.width=o.height=1}),{image:o,final:m}}function hl(e){let t=gn(e.charset),n=new Uint8Array(16*t.length),r=sa(60,e.cellAspect,1,t.length);try{let{image:o}=ha(e,r,!1),i=o,c=i.width,l=i.getContext("2d",{willReadFrequently:!0}).getImageData(0,0,i.width,i.height).data;i.width=i.height=1,t.forEach((f,u)=>{let h=u%r.columns*r.width,y=Math.floor(u/r.columns)*r.height,x=new Float64Array(15),m=new Float64Array(15),d=0;for(let g=0;g<r.height;g++)for(let D=0;D<r.width;D++){let a=l[4*((y+g)*c+h+D)+3]/255,Z=3*Math.min(4,Math.floor(5*g/r.height))+Math.min(2,Math.floor(3*D/r.width));x[Z]+=a,m[Z]++,d+=a}for(let g=0;g<15;g++)n[16*u+g]=Math.round(255*x[g]/Math.max(1,m[g]));n[16*u+15]=Math.round(255*d/(r.width*r.height))})}catch{}return n}function fl(e,t={}){if(typeof document>"u"||e.ownerDocument!==document)return!1;let n=e.clientWidth,r=e.clientHeight;if(!n||!r)return!1;let o=xo();if(!o||o.lost)return!1;let{clear:i,source:c,interactionTarget:l,onError:f,label:u,...h}=t,y=Rr(h),x=sa(y.cellSize,y.cellAspect,ul(y,n,r,o.scale),gn(y.charset).length),m=cl(y,x);if(o.hasAtlas(m))return!1;try{o.releaseAtlas(o.atlas(m,()=>ha(y,x,!0),Hi),Hi)}catch{return!1}return!0}function dl(e={}){let t=Os();return t==="gpu"||t==="software"&&!!e.allowSoftware}function ml(e,t={}){let n=s=>typeof HTMLElement<"u"&&s instanceof HTMLElement,r=s=>{let M=s.clear;return o(M)?{element:null,rest:{...s,clear:!1}}:n(M)?{element:{element:M},rest:{...s,clear:void 0}}:M&&typeof M=="object"&&n(M.element)?{element:M,rest:{...s,clear:void 0}}:{element:null,rest:s}},o=s=>!!s&&typeof s=="object"&&"rects"in s,i=r(t).element,c=o(t.clear)?t.clear:null,l=Rr(r(t).rest),f=t.onError,u=e.ownerDocument,h=!u||typeof document>"u"||u===document,y=t.context??"auto",x=!h||y==="own"||y==="auto"&&io<2&&(()=>{let s=e.clientWidth||0,M=e.clientHeight||0,b=Math.min(globalThis.devicePixelRatio||1,l.maxPixelRatio);return s*M*b*b})()>=921600?e.getContext("webgl2",ra):null,m=!x&&h?xo():null,d=m?e.getContext("2d",{alpha:!0}):null,g=!(!m||!d),D=g?m.gl:x??e.getContext("webgl2",ra);if(!D)throw new Error("WebGL2 is not available for the glyph field.");let a=D;g||io++;let Z=nl(a),Ae=g?null:a.getContextAttributes(),W=!!Ae&&Object.keys(ra).every(s=>Ae[s]===ra[s]),ae=g?null:new rl(a,()=>{Fn()&&Xe()}),B=()=>g?m.frames:ae;g&&(s=>{ol.add(s)})(e),e.setAttribute("role","img"),e.setAttribute("aria-label",t.label??"ASCII artwork"),e.dataset.renderer="glyph-field";let j=!1,he=g?null:a.getExtension("KHR_parallel_shader_compile"),$,A,Y=null,N=null,F=null,L=null,U=null,ve=[],xe=[],Se=null,Te=!1,_e=null,we=null,pe=[],oe=0,k=0,K=1,be=0,ue=sa(l.cellSize,l.cellAspect,1,2),Pe=2,Ge=0,qe=0,Ye=0,ie=null,an=!1,on=null,He=0,vt=0,ln=0,ze=null,Bt=0,Ct=0,nt=0,Nt=!0,jt=0,Ot=[0,1],Gt=-1/0,tr=-1/0,Pr=!1,wa=(()=>{let s=typeof navigator>"u"?void 0:navigator;return 1e3/(s&&(s.hardwareConcurrency>0&&s.hardwareConcurrency<=2||s.deviceMemory&&s.deviceMemory<=2||s.connection?.saveData)?30:60)-2})(),nr=new Float32Array(16),xt=!1,$t=0,Mn=0,Ie=!0,Ft=!1,lt=!1,Dn=!1,st=!1,bn=!0,p=(t.effects??[]).slice(0,4),q=!!t.live,P=[],de={target:null,at:[-1,-1],presence:0,data:new Float32Array(32)},Ce=null,De=null,je=1/60,We=0,H=0,ne=[],ye=new Float32Array(16),Ue=()=>{if(!i)return;let{element:s,padding:M=32,feather:b=.16,shape:w="rect",pointer:E=0}=i,S=Bs(e.getBoundingClientRect(),s.getBoundingClientRect(),M,b,w),v=S&&E>0?{...S,pointer:Math.min(1,Math.max(0,E))}:S,T=l.clear;JSON.stringify(T)!==JSON.stringify(v)&&(l={...l,clear:v},Ie=!0)},Fe=null,$e=new Uint8Array(0),et=0,tt=0,Qe=!1,St=null,yt=new Float64Array(0),ht=!0,Xt=()=>{if(!c)return void(Qe&&(Qe=!1,Ie=!0));let s=c.rects,M=typeof s=="function"?s():s;if(M===St&&!ht)return;St=M;let b=e.getBoundingClientRect(),[w,E]=(function(T,C,Q=256){let I=Math.min(.16666666666666666,Q/Math.max(1,T,C));return[Math.max(2,Math.round(T*I)),Math.max(2,Math.round(C*I))]})(b.width,b.height),S=new Float64Array(4*M.length+6);S[0]=b.left,S[1]=b.top,S[2]=b.width,S[3]=b.height,S[4]=c.padding??8,S[5]=c.softness??28,M.forEach((T,C)=>{S[6+4*C]=T.left,S[7+4*C]=T.top,S[8+4*C]=T.width,S[9+4*C]=T.height});let v=!ht&&S.length===yt.length&&S.every((T,C)=>T===yt[C]);ht=!1,v&&Qe||(yt=S,$e=(function(T,C,Q,I,R=8,O=28,V=new Uint8Array(Q*I)){let z=Q*I;if(V.length!==z&&(V=new Uint8Array(z)),V.fill(0),!(C.width>0&&C.height>0&&T.length))return V;let me=Q/C.width,ce=I/C.height,Le=Math.max(0,Math.round(O/2.56*me)),G=R+.5*O;for(let X of T){if(!(X.width>0&&X.height>0))continue;let J=Math.max(0,Math.round((X.left-G-C.left)*me)),Ee=Math.min(Q,Math.round((X.left+X.width+G-C.left)*me)),fe=Math.max(0,Math.round((X.top-G-C.top)*ce)),re=Math.min(I,Math.round((X.top+X.height+G-C.top)*ce));for(let Re=fe;Re<re;Re++)V.fill(255,(I-1-Re)*Q+J,(I-1-Re)*Q+Math.max(J,Ee))}if(!Le)return V;let ee=new Float32Array(Math.max(Q,I)),_=new Float32Array(Math.max(Q,I)+1),te=(X,J,Ee)=>{for(let fe=0;fe<3;fe++){for(let re=0;re<X;re++)ee[re]=V[Ee+re*J];_[0]=0;for(let re=0;re<X;re++)_[re+1]=_[re]+ee[re];for(let re=0;re<X;re++){let Re=Math.max(0,re-Le),Oe=Math.min(X,re+Le+1);V[Ee+re*J]=Math.round((_[Oe]-_[Re])/(Oe-Re))}}};for(let X=0;X<I;X++)te(Q,1,X*Q);for(let X=0;X<Q;X++)te(I,Q,X);return V})(M,b,w,E,S[4],S[5],$e),lt||(Fe??(Fe=Ht(a.LINEAR)),a.bindTexture(a.TEXTURE_2D,Fe),a.pixelStorei(a.UNPACK_ALIGNMENT,1),a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,!1),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),w!==et||E!==tt?a.texImage2D(a.TEXTURE_2D,0,a.R8,w,E,0,a.RED,a.UNSIGNED_BYTE,$e):a.texSubImage2D(a.TEXTURE_2D,0,0,0,w,E,a.RED,a.UNSIGNED_BYTE,$e),a.pixelStorei(a.UNPACK_ALIGNMENT,4),et=w,tt=E,Qe=!0,Ie=!0))},Cr=()=>{Ie=!0,Xe()},Dr=!1,rr=()=>{let s=!!c&&typeof c.rects=="function"&&typeof window<"u"&&typeof window.addEventListener=="function";s!==Dr&&(Dr=s,s?window.addEventListener("scroll",Cr,{passive:!0,capture:!0}):window.removeEventListener("scroll",Cr,{capture:!0}))},ar=s=>s==="lantern"||s==="loupe"||s==="reveal",Ke={target:null,at:null,strength:0,trail:[]},qt=new Float32Array(36),at=null,Mt=null,sn=!1,le=()=>{if(!oe||!k)return null;let s=oe/k,M=Math.round(s>=1?128:128*s),b=Math.round(s>=1?128/s:128);return at&&at.width===M&&at.height===b||(at=new Ts(M,b),Mt||(Mt=Ht(a.LINEAR)),a.bindTexture(a.TEXTURE_2D,Mt),a.texImage2D(a.TEXTURE_2D,0,a.RGBA8,M,b,0,a.RGBA,a.UNSIGNED_BYTE,at.pixels),sn=!0),at},Be=null,dt=null,bt=new Uint8Array(0),wt=!1,Lt=null,mt=null,wn=-1,cn=[-.5,-.8],un=[0,0],or=()=>{if(Be&&ie)try{if(mt??(mt=document.createElement("canvas").getContext("2d",{willReadFrequently:!0})),!mt)return;let s=ie instanceof HTMLVideoElement,M=s?Be.cols>>1:Be.cols,b=s?Be.rows>>1:Be.rows,w=mt.canvas;w.width!==M||w.height!==b?(w.width=M,w.height=b):mt.clearRect(0,0,M,b);let E=He||1,S=vt||1;mt.drawImage(ie,zt.offset[0]*E,zt.offset[1]*S,zt.scale[0]*E,zt.scale[1]*S,0,0,M,b),Lt=(function(v,T,C,Q,I=v){let R=T*C,O=Q?.length===R*xr?Q:new Float32Array(R*xr);if(!R)return O;let V=Math.min(T,C),z=new Float32Array(R),me=new Float32Array(R),ce=new Float32Array(R),Le=new Float32Array(R),G=new Float32Array(R),ee=new Float32Array(R);for(let ke=0;ke<R;ke++){let Ne=v[4*ke+3]/255;z[ke]=(.299*v[4*ke]+.587*v[4*ke+1]+.114*v[4*ke+2])/255*Ne}me.set(z),Ze(me,ee,T,C,Math.max(1,Math.round(.012*V))),ce.set(z),Ze(ce,ee,T,C,Math.max(1,Math.round(.03*V)));for(let ke=0;ke<R;ke++){Le[ke]=Math.abs(z[ke]-me[ke]);let Ne=Math.max(0,z[ke]-.55)/.45;G[ke]=Ne*Ne}Ze(Le,ee,T,C,Math.max(1,Math.round(.02*V)));let _=1/Math.max(.02,It(Le,.95));Ze(G,ee,T,C,Math.max(1,Math.round(.05*V)));let te=1/Math.max(.03,It(G,.98)),X=Math.max(1,Math.ceil(Math.sqrt(R/12e3))),J=Math.max(1,Math.floor(T/X)),Ee=Math.max(1,Math.floor(C/X)),fe=J*Ee,re=v,Re=I;if(X>1){let ke=new Uint8ClampedArray(4*fe),Ne=I===v?ke:new Uint8ClampedArray(4*fe);for(let pt=0;pt<Ee;pt++)for(let ot=0;ot<J;ot++){let Ut=[0,0,0,0,0,0,0];for(let Et=pt*X;Et<(pt+1)*X;Et++)for(let Qa=ot*X;Qa<(ot+1)*X;Qa++){let wi=4*(Et*T+Qa);for(let Qt=0;Qt<4;Qt++)Ut[Qt]+=v[wi+Qt];if(Ne!==ke)for(let Qt=0;Qt<3;Qt++)Ut[4+Qt]+=I[wi+Qt]}let Wt=4*(pt*J+ot),bi=X*X;for(let Et=0;Et<4;Et++)ke[Wt+Et]=Ut[Et]/bi;if(Ne!==ke){for(let Et=0;Et<3;Et++)Ne[Wt+Et]=Ut[4+Et]/bi;Ne[Wt+3]=ke[Wt+3]}}re=ke,Re=Ne}Jr?.n!==fe&&(Jr=new ks(fe)),Jr.reset();let{depth:Oe,water:Ve,sky:Je,falls:rt}=Rs(re,Re,J,Ee,Jr),_t=It(Oe,.03),Nn=It(Oe,.97),Ka=Math.max(.05,Nn-_t),On=0,Gn=0,Kt=0,Vr=new Float32Array(R);for(let ke=0;ke<C;ke++)for(let Ne=0;Ne<T;Ne++){let pt=ke*T+Ne,ot=pt*xr,Ut=kt((ea(Oe,J,Ee,Ne,ke,T,C)-_t)/Ka);O[ot+1]=Ut,O[ot+8]=kt(ea(Ve,J,Ee,Ne,ke,T,C)),O[ot+9]=kt(ea(Je,J,Ee,Ne,ke,T,C)),O[ot+10]=kt(ea(rt,J,Ee,Ne,ke,T,C));let Wt=Ut*Ut*Ut*(.25+z[pt]);On+=(Ne+.5)/T*Wt,Gn+=(ke+.5)/C*Wt,Kt+=Wt,Vr[pt]=Math.hypot(ce[ke*T+Math.min(T-1,Ne+1)]-ce[ke*T+Math.max(0,Ne-1)],ce[Math.min(C-1,ke+1)*T+Ne]-ce[Math.max(0,ke-1)*T+Ne])}On=Kt>0?Math.max(.3,Math.min(.7,On/Kt)):.5,Gn=Kt>0?Math.max(.3,Math.min(.7,Gn/Kt)):.5;let pr=1/Math.max(.004,It(Vr,.97));for(let ke=0;ke<C;ke++)for(let Ne=0;Ne<T;Ne++){let pt=ke*T+Ne,ot=pt*xr,Ut=(ce[ke*T+Math.min(T-1,Ne+1)]-ce[ke*T+Math.max(0,Ne-1)])*pr,Wt=(ce[Math.min(C-1,ke+1)*T+Ne]-ce[Math.max(0,ke-1)*T+Ne])*pr;O[ot]=ce[pt],O[ot+2]=Math.min(1,G[pt]*te),O[ot+3]=Math.min(1,Le[pt]*_),O[ot+4]=Math.max(-1,Math.min(1,-Ut)),O[ot+5]=Math.max(-1,Math.min(1,-Wt)),O[ot+6]=On,O[ot+7]=Gn}return O})(mt.getImageData(0,0,M,b).data,M,b,Lt),un[0]=M,un[1]=b,(function(v,T,C=[-.5,-.8],Q=v.cols,I=v.rows){let{cols:R,rows:O,speed:V,damp:z,wall:me}=v,ce=xr;if(T.length!==Q*I*ce)return C;let Le=0,G=0,ee=0;for(let _=0,te=0;_<O;_++){let X=Math.min(I-1,_*I/O|0);for(let J=0;J<R;J++,te++){let Ee=Math.min(Q-1,J*Q/R|0),fe=(X*Q+Ee)*ce,re=T[fe+3],Re=T[fe+8],Oe=T[fe+9],Ve=T[fe+2],Je=T[fe+1],rt=Ee<Q-1?ce:0,_t=Ee>0?-ce:0,Nn=X<I-1?Q*ce:0,Ka=X>0?-Q*ce:0,On=Math.hypot(T[fe+1+rt]-T[fe+1+_t],T[fe+1+Nn]-T[fe+1+Ka]),Gn=Math.hypot(T[fe+4],T[fe+5]),Kt=Math.max(Re,.9*Oe),Vr=1-qn(.2,.8,re),pr=Math.max(.12,Math.max(Kt,.2+.65*Vr)*(1-.45*qn(.55,.95,Je)*(1-Re)));V[te]=pr*pr;let ke=Math.max(0,1-Kt);z[te]=.9*Re+1.6*Oe*(1-Re)+ke*(1.4+6.5*qn(.25,.9,re)),me[te]=Math.min(.4,.35*qn(.12,.35,On)*(1-.6*Re)+.1*qn(.6,1,Gn)*(1-Kt)),Le+=(J/(R-1)-.5)*Ve,G+=(_/(O-1)-.5)*Ve,ee+=Ve}}if(Bi(V,R,O,2),Bi(z,R,O,1),ee>.5){let _=Math.hypot(Le,G);_/ee>.02&&(C[0]=Le/_,C[1]=G/_)}})(Be,Lt,cn,M,b)}catch{}},Un=(s,M,b)=>{if(!oe||!k)return;let w=oe/k,E=Math.round(w>=1?128:128*w),S=Math.round(w>=1?128/w:128);Be&&Be.cols===E&&Be.rows===S||(Be=new As(E,S),Lt=null,bt=new Uint8Array(E*S*4),dt??(dt=Ht(a.LINEAR)),a.bindTexture(a.TEXTURE_2D,dt),a.texImage2D(a.TEXTURE_2D,0,a.RGBA8,E,S,0,a.RGBA,a.UNSIGNED_BYTE,null)),Be.base=1.1*Math.min(E,S),Be.mass=0,Be.calm=7,Be.fade=1.6,or(),wn=nt,Be.drop(s*(E-1),M*(S-1),b,2.2),Xe()},ir=s=>{if(!Be?.live||!dt)return!!wt&&(wt=!1,!0);ie instanceof HTMLVideoElement&&wn!==nt&&(or(),wn=nt),Be.step(s,.45+.55*Math.exp(-Be.age/.7));let M=Math.min(1,Math.exp(-(Be.age-.9)/.5));return M<.02?(Be.clear(),wt=!1,!0):((function(b,w,E,S,v=1,T=b.cols,C=b.rows){let{cols:Q,rows:I,h:R,trace:O}=b,V=v/Math.max(.01,b.front),z=E[0],me=E[1],ce=w.length===T*C*11;for(let Le=0,G=0;Le<I;Le++){let ee=Math.min(C-1,Le*C/I|0);for(let _=0;_<Q;_++,G++){let te=R[G]*V,X=11*(ee*T+Math.min(T-1,_*T/Q|0)),J=ce?w[X+9]:0,Ee=ce?Math.max(w[X+8],.75*(1-qn(.1,.45,w[X+3]))*(1-J)):0,fe=Math.max(0,1-Math.max(Ee,J)),re=.5*(R[_<Q-1?G+1:G]-R[_>0?G-1:G])*V,Re=.5*(R[Le<I-1?G+Q:G]-R[Le>0?G-Q:G])*V,Oe=(6*-re+(ce?.35*w[X+4]:0))*z+(6*-Re+(ce?.35*w[X+5]:0))*me,Ve=Math.max(-1,Math.min(1,Oe)),Je=te>0?te:.45*te,rt=Ee*(.8*Je+.4*Ve*Math.min(1,4*Math.abs(te)))+J*(.3*Math.min(1,O[G]*V)+.15*Je)+fe*(.55*Je+.25*Ve*Math.min(1,4*Math.abs(te))),_t=Ee*Math.max(0,Ve)**3*Math.min(1,3*Math.max(0,te))*.9+fe*Math.max(0,Ve)**4*Math.min(1,3*Math.max(0,te))*.25;rt=Math.max(-1,Math.min(1,rt));let Nn=Math.round(32767*rt+32768);S[4*G]=Nn>>>8,S[4*G+1]=255&Nn,S[4*G+2]=Math.round(255*Math.min(1,_t)),S[4*G+3]=255}}})(Be,Lt??new Float32Array(0),cn,bt,M,un[0],un[1]),a.bindTexture(a.TEXTURE_2D,dt),a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,!1),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),a.texSubImage2D(a.TEXTURE_2D,0,0,0,Be.cols,Be.rows,a.RGBA,a.UNSIGNED_BYTE,bt),wt=!0,!0)},lr=0,sr=typeof matchMedia=="function"?matchMedia("(prefers-reduced-motion: reduce)"):null,Ur=!!sr?.matches,Dt=()=>l.respectReducedMotion&&Ur,En,Jl=new Promise(s=>{En=s}),Tn=!0,In=s=>f?.(s instanceof Error?s:new Error(String(s))),zo=(s,M)=>{let b=a.createShader(s);return pe.push(b),a.shaderSource(b,M),a.compileShader(b),b},cr=s=>{if(g)return m.program(s);we??(we=zo(a.VERTEX_SHADER,`#version 300 es
void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0.,1.);}`));let M=a.createProgram(),b=zo(a.FRAGMENT_SHADER,s);return a.attachShader(M,we),a.attachShader(M,b),a.linkProgram(M),{program:M,locations:null,fragment:b}},Ir=(s,M=!1)=>{if(s.locations)return!0;if(g)return m.linked(s,M);let{program:b,fragment:w}=s;if(!M&&he&&!a.getProgramParameter(b,he.COMPLETION_STATUS_KHR))return!1;if(!a.getProgramParameter(b,a.LINK_STATUS)){if(a.isContextLost())return!1;throw new Error(a.getShaderInfoLog(w)||a.getProgramInfoLog(b)||"Glyph field program failed to link.")}let E={};for(let S=a.getProgramParameter(b,a.ACTIVE_UNIFORMS)-1;S>=0;S--){let v=a.getActiveUniform(b,S).name.replace(/\[0\]$/,"");E[v]=a.getUniformLocation(b,v)}return s.locations=E,!0},Ea=(s=!1)=>{if(!Y||!N)return!1;try{if(!Ir(Y,s))return!1}catch(M){if(!p.length)throw M;let b=p.map(w=>w.name).join(", ");return Oa([]),Nr(),In(new Error(`Field effects (${b}) did not compile, so the field draws without them. ${M instanceof Error?M.message:String(M)}`)),!1}return Ir(N,s)},Ht=s=>{let M=a.createTexture();return a.bindTexture(a.TEXTURE_2D,M),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,s),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,s===a.LINEAR_MIPMAP_LINEAR?a.LINEAR:s),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE),M},Ta=()=>{U&&(a.deleteTexture(U.ink),a.deleteTexture(U.under),a.deleteFramebuffer(U.buffer),U.glow&&a.deleteTexture(U.glow),U=null)},Wo=()=>(function(s,M,b,w,E,S,v){if(s!=="fill"||!(E>0&&S>0))return[v.width,v.height];let T=M*w,C=T*b;return[E/Math.max(1,Math.floor(E/C+1e-6)),S/Math.max(1,Math.floor(S/T+1e-6))]})(l.cellFit,l.cellSize,l.cellAspect,K,oe,k,ue),ka=()=>!!l.fluid&&Mr(l)==="fluid",Ra=()=>{Se?.release(),Te=!1,ve.forEach(s=>a.deleteTexture(s)),xe.forEach(s=>a.deleteFramebuffer(s)),ve=[],xe=[]};function Vo(){F&&!g&&a.deleteProgram(F.program),F=cr((s=>`#version 300 es
precision highp float;
precision highp sampler2D;
uniform sampler2D uPrevious;
uniform vec2 uSize;
uniform float uAspect, uDt, uDecay, uEnergyDecay, uRadius, uSplat;
uniform vec2 uFrom, uTo, uForce;
out vec4 outColor;
${Vi(s)}
float segment(vec2 p,vec2 a,vec2 b){vec2 pa=p-a,ba=b-a;float h=clamp(dot(pa,ba)/max(dot(ba,ba),1e-8),0.,1.);return length(pa-ba*h);}
void main(){
  vec2 uv=gl_FragCoord.xy/uSize;
  vec4 here=decodeFluid(texture(uPrevious,uv));
  vec4 state=decodeFluid(texture(uPrevious,uv-uDt*here.xy*vec2(1./uAspect,1.)));
  state.xy*=exp(-uDt*uDecay);
  state.z*=exp(-uDt*uEnergyDecay);
  if(uSplat>.5){
    vec2 scale=vec2(uAspect,1.);
    float d=segment(uv*scale,uFrom*scale,uTo*scale);
    float g=exp(-d*d/(uRadius*uRadius));
    state.xy+=uForce*g;
    state.z=min(1.,state.z+g*min(1.,length(uForce)*.5+.08));
  }
  float speed=length(state.xy);
  if(speed>5.)state.xy*=5./speed;
  outColor=encodeFluid(state);
}`)(j)),g?Se?.release():Se?.dispose(),Se=j?null:(function(s,M,b){let w={splat:M(is),curl:M(ls),vorticity:M(ss),divergence:M(cs),fade:M(us),pressure:M(hs),gradient:M(fs),advect:M(ds)},E=Object.values(w),S=0,v=0,T=[],C=[],Q=null,I=null,R=G=>{let ee=s.createTexture();s.bindTexture(s.TEXTURE_2D,ee),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,G),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MAG_FILTER,G),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),s.texImage2D(s.TEXTURE_2D,0,s.RGBA16F,S,v,0,s.RGBA,s.HALF_FLOAT,null);let _=s.createFramebuffer();return s.bindFramebuffer(s.FRAMEBUFFER,_),s.framebufferTexture2D(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ee,0),s.checkFramebufferStatus(s.FRAMEBUFFER)!==s.FRAMEBUFFER_COMPLETE?(s.deleteFramebuffer(_),s.deleteTexture(ee),null):(s.viewport(0,0,S,v),s.clearColor(0,0,0,1),s.clear(s.COLOR_BUFFER_BIT),{texture:ee,buffer:_})},O=G=>{G&&(s.deleteTexture(G.texture),s.deleteFramebuffer(G.buffer))},V=()=>{[...T,...C,Q,I].forEach(O),T=[],C=[],Q=I=null},z=(G,ee)=>{let _=G.locations;return s.useProgram(G.program),s.bindFramebuffer(s.FRAMEBUFFER,ee.buffer),s.uniform2f(_.uTexel,1/S,1/v),_},me=(G,ee,_,te)=>{s.activeTexture(s.TEXTURE0+_),s.bindTexture(s.TEXTURE_2D,te),s.uniform1i(G[ee],_)},ce=()=>s.drawArrays(s.TRIANGLES,0,3),Le=G=>{let ee=G[0];G[0]=G[1],G[1]=ee};return{resize(G,ee){V(),S=G,v=ee;let _=[R(s.LINEAR),R(s.LINEAR),R(s.NEAREST),R(s.NEAREST),R(s.NEAREST),R(s.NEAREST)];return s.bindFramebuffer(s.FRAMEBUFFER,null),_.some(te=>!te)?(_.forEach(O),!1):(T=[_[0],_[1]],C=[_[2],_[3]],Q=_[4],I=_[5],!0)},ready:()=>E.every(b),step(G,ee){if(!T.length||!Q||!I)return;let _;s.viewport(0,0,S,v),G&&(_=z(w.splat,T[1]),me(_,"uVelocity",0,T[0].texture),s.uniform2f(_.uFrom,G.from[0],G.from[1]),s.uniform2f(_.uTo,G.to[0],G.to[1]),s.uniform2f(_.uForce,G.force[0],G.force[1]),s.uniform1f(_.uAspect,ee.aspect),s.uniform1f(_.uRadius,ee.radius),ce(),Le(T)),ee.curl>0&&(_=z(w.curl,I),me(_,"uVelocity",0,T[0].texture),ce(),_=z(w.vorticity,T[1]),me(_,"uVelocity",0,T[0].texture),me(_,"uCurl",1,I.texture),s.uniform1f(_.uStrength,ee.curl),s.uniform1f(_.uDt,ee.dt),ce(),Le(T)),_=z(w.divergence,Q),me(_,"uVelocity",0,T[0].texture),ce(),_=z(w.fade,C[1]),me(_,"uSource",0,C[0].texture),s.uniform1f(_.uAmount,.8),ce(),Le(C);for(let te=0;te<20;te++)_=z(w.pressure,C[1]),me(_,"uPressure",0,C[0].texture),me(_,"uDivergence",1,Q.texture),ce(),Le(C);_=z(w.gradient,T[1]),me(_,"uPressure",0,C[0].texture),me(_,"uVelocity",1,T[0].texture),ce(),Le(T),_=z(w.advect,T[1]),me(_,"uVelocity",0,T[0].texture),s.uniform1f(_.uDt,ee.dt),s.uniform1f(_.uDissipation,ee.dissipation),ce(),Le(T),s.bindFramebuffer(s.FRAMEBUFFER,null)},get velocity(){return T[0]?.texture??null},get size(){return[S,v]},release:V,dispose(){V(),E.forEach(({program:G})=>s.deleteProgram(G))}}})(a,cr,s=>Ir(s))}let jo=()=>{Ra();let s=l.fluid;if(!(s&&ka()&&oe&&k))return;F||Vo();let M=s.resolution,b=oe/k;if(Ge=b>=1?M:Math.max(8,Math.round(M*b)),qe=b>=1?Math.max(8,Math.round(M/b)):M,Te=!!Se&&Se.resize(Ge,qe),Te)return void(Ye=0);let w=()=>{Ra();for(let E=0;E<2;E++){let S=Ht(a.LINEAR);a.texImage2D(a.TEXTURE_2D,0,j?a.RGBA8:a.RGBA16F,Ge,qe,0,a.RGBA,j?a.UNSIGNED_BYTE:a.HALF_FLOAT,null);let v=a.createFramebuffer();a.bindFramebuffer(a.FRAMEBUFFER,v),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,S,0),ve.push(S),xe.push(v)}return a.checkFramebufferStatus(a.FRAMEBUFFER)===a.FRAMEBUFFER_COMPLETE};if(!w()){if(j)throw new Error("The glyph field could not allocate its fluid buffers.");j=!0,Nr(),Vo(),w()}for(let E of xe)a.bindFramebuffer(a.FRAMEBUFFER,E),a.viewport(0,0,Ge,qe),a.clearColor(j?.5:0,j?.5:0,0,1),a.clear(a.COLOR_BUFFER_BIT);a.bindFramebuffer(a.FRAMEBUFFER,null),Ye=0},Br=-1,ur=!1,Aa=s=>s.post.bloom>0||s.post.scanlines>0||s.post.grain>0||s.post.chroma>0||s.post.curvature>0;function Nr(){Y&&!g&&a.deleteProgram(Y.program),N&&!g&&a.deleteProgram(N.program),Ta(),Y=cr(ji(j,p)),Br=zn.indexOf(l.mark),ur=Aa(l),N=cr(so(Br,ur)),(g?m.canCompileInParallel:he)||Ea(!0)}let $o=()=>Mo(l,ue),Fa=()=>{Ie=!0,Xe()},Sa=()=>cl(l,ue),La=()=>{if(Pe=gn(l.charset).length,ue=sa(l.cellSize,l.cellAspect,K,Pe),be=K,g){let b=Sa();if(L?.key!==b){let w=L;L=m.atlas(b,_a,Fa),m.releaseAtlas(w,Fa),$=L.texture}return void(Ie=!0)}let{image:M}=_a();a.bindTexture(a.TEXTURE_2D,$),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),a.texImage2D(a.TEXTURE_2D,0,a.RGBA8,a.RGBA,a.UNSIGNED_BYTE,M),typeof M.getContext=="function"&&(M.width=M.height=1),Ie=!0};function _a(){return Xs(l,ue,g)}let Yo=typeof document>"u"?void 0:document.fonts,Pa=()=>{if(!Yo?.load)return;let s=$o();Yo.load(s,gn(l.charset).join("")).then(()=>{if(!Ft&&!lt&&$o()===s){if(Xr++,!g)return La(),void Xe();L&&!L.final&&L.key===Sa()&&m.paintAtlas(L,_a)}},()=>{})},Ko=s=>s.trim().replace(/^["']|["']$/g,"").toLowerCase(),Ca=()=>{if(Ot=[0,1],Hr=!1,ie&&l.levels!=="none")try{let s=document.createElement("canvas");s.width=s.height=64;let M=s.getContext("2d",{willReadFrequently:!0});ie===ze&&(M.imageSmoothingQuality="medium"),M.drawImage(ie,0,0,64,64),Ot=Gi(M.getImageData(0,0,64,64).data)}catch{Ot=[0,1]}},kn=null,Or=null,Bn=!1,hn=-1/0,Gr=new Uint8Array(0),Rn=null,Da=()=>{if(Bn=!1,fr=!1,!ie||l.scope==="all")return;let s=He||1,M=vt||1,b=Math.max(8,Math.round(s>=M?96:96*s/M)),w=Math.max(8,Math.round(M>=s?96:96*M/s));try{if(Rn??(Rn=document.createElement("canvas").getContext("2d",{willReadFrequently:!0})),!Rn)return;let E=Rn.canvas;E.width!==b||E.height!==w?(E.width=b,E.height=w):Rn.clearRect(0,0,b,w),Rn.drawImage(ie,0,0,b,w),Qo(Rn.getImageData(0,0,b,w).data,b,w)}catch{return}},Qo=(s,M,b)=>{if(Bn=!1,fr=!1,ie&&l.scope!=="all"&&(Or=sl(s,M,b,null,Or),Or.key!=="none")){Gr.length!==M*b*4&&(Gr=new Uint8Array(M*b*4));for(let w=0;w<M*b;w++)Gr[4*w+3]=Math.round(255*Or.subject[w]);kn??(kn=Ht(a.LINEAR)),a.bindTexture(a.TEXTURE_2D,kn),a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,!1),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),a.texImage2D(a.TEXTURE_2D,0,a.RGBA8,M,b,0,a.RGBA,a.UNSIGNED_BYTE,Gr),Bn=!0}},Yt,fn=null,Ua="",Xr=0,Ia="",Jo=null,Zo=null,ei=-1,dn=!1,An=null,hr={levels:!1,scope:!1},qr=0,Ba=-1/0,Hr=!1,fr=!1,ti=null,ni=0,ri=0,dr=()=>{if(!ie)return;let s=performance.now(),M=ie instanceof HTMLVideoElement||q;M&&Yt===void 0&&(Yt=(function(v){if(!v.getExtension("EXT_color_buffer_float")||!v.getExtension("EXT_float_blend"))return null;let T=(J,Ee=`#version 300 es
void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0.,1.);}`)=>{let fe=(Je,rt)=>{let _t=v.createShader(Je);return v.shaderSource(_t,rt),v.compileShader(_t),_t},re=v.createProgram(),Re=fe(v.VERTEX_SHADER,Ee),Oe=fe(v.FRAGMENT_SHADER,J);if(v.attachShader(re,Re),v.attachShader(re,Oe),v.linkProgram(re),v.deleteShader(Re),v.deleteShader(Oe),!v.getProgramParameter(re,v.LINK_STATUS))return v.deleteProgram(re),null;let Ve=new Map;return{program:re,at:Je=>(Ve.has(Je)||Ve.set(Je,v.getUniformLocation(re,Je)),Ve.get(Je))}},C=Za.get(v);C||Za.set(v,C=new Map);let Q=C,I=(J,Ee)=>{let fe=Q.get(J);if(fe)return fe;let re=Ee();if(!re)throw new Error("The glyph field could not build its GPU measure.");return Q.set(J,re),re},R=[],O=(J,Ee,fe,re)=>{let Re=v.createTexture(),Oe=v.createFramebuffer();v.bindTexture(v.TEXTURE_2D,Re);for(let[Je,rt]of[[v.TEXTURE_MIN_FILTER,re],[v.TEXTURE_MAG_FILTER,re],[v.TEXTURE_WRAP_S,v.CLAMP_TO_EDGE],[v.TEXTURE_WRAP_T,v.CLAMP_TO_EDGE]])v.texParameteri(v.TEXTURE_2D,Je,rt);let Ve={texture:Re,buffer:Oe,width:0,height:0,format:J,type:Ee,base:fe};return R.push(Ve),Ve},V=(J,Ee,fe)=>{let re=J;J.width===Ee&&J.height===fe||(J.width=Ee,J.height=fe,v.bindTexture(v.TEXTURE_2D,J.texture),v.texImage2D(v.TEXTURE_2D,0,re.format,Ee,fe,0,re.base,re.type,null),v.bindFramebuffer(v.FRAMEBUFFER,J.buffer),v.framebufferTexture2D(v.FRAMEBUFFER,v.COLOR_ATTACHMENT0,v.TEXTURE_2D,J.texture,0))},z=null,me=null,ce=null,Le=null,G=null,ee=null,_=v.createVertexArray(),te=(J,Ee)=>{v.bindFramebuffer(v.FRAMEBUFFER,Ee.buffer),v.viewport(0,0,Ee.width,Ee.height),v.useProgram(J.program)},X=(J,Ee,fe)=>{v.activeTexture(v.TEXTURE11),v.bindTexture(v.TEXTURE_2D,J),v.uniform1i(Ee.at(fe),11)};return{get levels(){return me?.texture??null},get scope(){return ee?.texture??null},measureLevels(J,Ee,fe){let re=Ja(Ee,fe,128),Re=I("histogram",()=>T(`#version 300 es
precision highp float;
out vec4 o;
void main(){ o=vec4(1.); }`,`#version 300 es
precision highp float;
precision highp int;
uniform sampler2D uSource;
uniform int uLevel, uWidth;
void main(){
  vec4 c=texelFetch(uSource,ivec2(gl_VertexID%uWidth,gl_VertexID/uWidth),uLevel);
  float bin=floor(dot(c.rgb,vec3(.2126,.7152,.0722))*255.+.5);
  gl_Position=c.a*255.<8.?vec4(2.,2.,0.,1.):vec4((bin+.5)/128.-1.,0.,0.,1.);
  gl_PointSize=1.;
}`)),Oe=I("levels",()=>T(`#version 300 es
precision highp float;
uniform sampler2D uHistogram;
out vec4 o;
void main(){
  float count=0.;
  for(int v=0;v<256;v++)count+=texelFetch(uHistogram,ivec2(v,0),0).r;
  if(count<.5){o=vec4(0.,1.,0.,1.);return;}
  float low=1.,high=1.,seen=0.;bool lowFound=false;
  for(int v=0;v<256;v++){
    seen+=texelFetch(uHistogram,ivec2(v,0),0).r;
    if(!lowFound&&seen>=count*.02){low=float(v)/255.;lowFound=true;}
    if(seen>=count*.98){high=float(v)/255.;break;}
  }
  o=high-low<.08?vec4(0.,1.,0.,1.):vec4(low,high,0.,1.);
}`));z??(z=O(v.R32F,v.FLOAT,v.RED,v.NEAREST)),me??(me=O(v.RGBA32F,v.FLOAT,v.RGBA,v.NEAREST)),V(z,256,1),V(me,1,1),te(Re,z),v.clearColor(0,0,0,0),v.clear(v.COLOR_BUFFER_BIT),X(J,Re,"uSource"),v.uniform1i(Re.at("uLevel"),re.level),v.uniform1i(Re.at("uWidth"),re.width),v.enable(v.BLEND),v.blendFunc(v.ONE,v.ONE),v.bindVertexArray(_),v.drawArrays(v.POINTS,0,re.width*re.height),v.disable(v.BLEND),te(Oe,me),X(z.texture,Oe,"uHistogram"),v.drawArrays(v.TRIANGLES,0,3)},measureScope(J,Ee,fe){let re=Ja(Ee,fe,128),Re=Math.min(128,re.width),Oe=Math.min(128,re.height),Ve=I("stats",()=>T(ms)),Je=I("subject",()=>T(ps)),rt=I("blur",()=>T(`#version 300 es
precision highp float;
precision highp int;
uniform sampler2D uImage;
uniform ivec2 uStep;
uniform int uRadius;
out vec4 o;
void main(){
  ivec2 at=ivec2(gl_FragCoord.xy),last=textureSize(uImage,0)-1;
  float sum=0.,total=0.;
  for(int k=-16;k<=16;k++){
    if(k<-2*uRadius||k>2*uRadius)continue;
    float w=float(2*uRadius+1-abs(k));
    sum+=texelFetch(uImage,clamp(at+uStep*k,ivec2(0),last),0).a*w;total+=w;
  }
  o=vec4(texelFetch(uImage,at,0).r,0.,0.,sum/total);
}`));ce??(ce=O(v.RGBA32F,v.FLOAT,v.RGBA,v.NEAREST)),Le??(Le=O(v.RGBA8,v.UNSIGNED_BYTE,v.RGBA,v.NEAREST)),G??(G=O(v.RGBA8,v.UNSIGNED_BYTE,v.RGBA,v.NEAREST)),ee??(ee=O(v.RGBA8,v.UNSIGNED_BYTE,v.RGBA,v.LINEAR)),V(ce,1,1),V(Le,Re,Oe),V(G,Re,Oe),V(ee,Re,Oe),v.bindVertexArray(_),te(Ve,ce),X(J,Ve,"uSource"),v.uniform1i(Ve.at("uLevel"),re.level),v.uniform2i(Ve.at("uSize"),Re,Oe),v.drawArrays(v.TRIANGLES,0,3),te(Je,Le),X(J,Je,"uSource"),v.uniform1i(Je.at("uLevel"),re.level),v.activeTexture(v.TEXTURE12),v.bindTexture(v.TEXTURE_2D,ce.texture),v.uniform1i(Je.at("uStats"),12),v.drawArrays(v.TRIANGLES,0,3);let _t=Math.min(8,Math.max(1,Math.round(.02*Math.min(Re,Oe))));te(rt,G),X(Le.texture,rt,"uImage"),v.uniform2i(rt.at("uStep"),1,0),v.uniform1i(rt.at("uRadius"),_t),v.drawArrays(v.TRIANGLES,0,3),te(rt,ee),X(G.texture,rt,"uImage"),v.uniform2i(rt.at("uStep"),0,1),v.drawArrays(v.TRIANGLES,0,3)},dispose(){for(let J of R)v.deleteTexture(J.texture),v.deleteFramebuffer(J.buffer);_&&v.deleteVertexArray(_),R.length=0,z=me=ce=Le=G=ee=null}}})(a));let b=M&&!!Yt;M&&!b&&(()=>{let v=An?.poll();v&&(hr.levels&&l.levels!=="none"&&(Ot=Gi(v.data)),hr.scope&&Qo(v.data,v.width,v.height),(hr.levels||hr.scope)&&(Ie=!0))})(),qr++;let w=qr-Ba>=8,E=M&&Gt!==-1/0?s-Gt>1500&&w&&l.levels!=="none"?"later":null:"now",S=M&&hn!==-1/0?s-hn>160&&w&&l.scope!=="all"&&l.hover!=="none"?"later":null:"now";b||E!=="now"||(Ca(),Gt=s),b||S!=="now"||(Da(),hn=s),a.bindTexture(a.TEXTURE_2D,A),a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,!1),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1);try{let v=ie,T=v.videoWidth||v.naturalWidth||v.width,C=v.videoHeight||v.naturalHeight||v.height;if(ti===A&&ni===T&&ri===C&&T&&C?a.texSubImage2D(a.TEXTURE_2D,0,0,0,a.RGBA,a.UNSIGNED_BYTE,ie):(a.texImage2D(a.TEXTURE_2D,0,a.RGBA8,a.RGBA,a.UNSIGNED_BYTE,ie),ti=A,ni=T,ri=C),M?dn=!0:(a.generateMipmap(a.TEXTURE_2D),dn=!1),Ct=T*C*4*4/3,b){let R=!!E&&l.levels!=="none",O=!!S&&l.scope!=="all"&&l.hover!=="none";return(R||O)&&(dn&&(a.generateMipmap(a.TEXTURE_2D),dn=!1),R&&(Yt.measureLevels(A,T,C),Hr=!0),O&&(Yt.measureScope(A,T,C),fr=!0,Bn=!0),Ba=qr,Ie=!0),E&&(Gt=s),void(S&&(hn=s))}let Q=E==="later",I=S==="later";!Q&&!I||An?.pending||(An??(An=(function(R){let O=null,V=null,z=null,me=0,ce=0,Le=0,G=!1,ee=null,_=-1;return{get pending(){return!!z},request(te,X,J,Ee){if(z||G||!X||!J)return!1;let fe=Ja(X,J,Ee);try{O??(O=R.createFramebuffer()),V??(V=R.createBuffer());let re=R.getParameter(R.FRAMEBUFFER_BINDING);if(R.bindFramebuffer(R.FRAMEBUFFER,O),R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,te,fe.level),ee!==te||_!==fe.level){if(R.checkFramebufferStatus(R.FRAMEBUFFER)!==R.FRAMEBUFFER_COMPLETE)return R.bindFramebuffer(R.FRAMEBUFFER,re),G=!0,!1;ee=te,_=fe.level}let Re=fe.width*fe.height*4;return R.bindBuffer(R.PIXEL_PACK_BUFFER,V),Re!==me&&(R.bufferData(R.PIXEL_PACK_BUFFER,Re,R.STREAM_READ),me=Re),R.pixelStorei(R.PACK_ALIGNMENT,4),R.readPixels(0,0,fe.width,fe.height,R.RGBA,R.UNSIGNED_BYTE,0),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,null,0),R.bindFramebuffer(R.FRAMEBUFFER,re),z=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0),R.flush(),ce=fe.width,Le=fe.height,!!z}catch{return G=!0,!1}},poll(){if(!z)return null;let te=R.clientWaitSync(z,0,0);if(te!==R.ALREADY_SIGNALED&&te!==R.CONDITION_SATISFIED)return te===R.WAIT_FAILED&&(R.deleteSync(z),z=null,G=!0),null;R.deleteSync(z),z=null;let X=new Uint8Array(ce*Le*4);return R.bindBuffer(R.PIXEL_PACK_BUFFER,V),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,X),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),{data:X,width:ce,height:Le}},dispose(){z&&R.deleteSync(z),O&&R.deleteFramebuffer(O),V&&R.deleteBuffer(V),z=O=V=null}}})(a)),dn&&(a.generateMipmap(a.TEXTURE_2D),dn=!1),An.request(A,T,C,128)?(hr={levels:Q,scope:I},Ba=qr,Q&&(Gt=s),I&&(hn=s)):(Q&&(Ca(),Gt=s),I&&(Da(),hn=s)))}catch(v){In(v)}},ai=()=>{An=null,fn=null,Ua="",j=!a.getExtension("EXT_color_buffer_float")&&!a.getExtension("EXT_color_buffer_half_float"),Nr(),_e=g?m.vertexArray():a.createVertexArray(),g||($=Ht(a.NEAREST)),A=Ht(a.LINEAR_MIPMAP_LINEAR),a.bindTexture(a.TEXTURE_2D,A),a.texImage2D(a.TEXTURE_2D,0,a.RGBA8,1,1,0,a.RGBA,a.UNSIGNED_BYTE,new Uint8Array([0,0,0,255])),a.generateMipmap(a.TEXTURE_2D),oe=k=0,be=0,Fn(),Pa(),ie&&dr()};function Fn(){let s=e.clientWidth||e.clientHeight?{width:e.clientWidth,height:e.clientHeight}:e.getBoundingClientRect();Pr=!s.width||!s.height;let M=ul(l,s.width,s.height,B().scale),b=Math.max(1,Math.round(s.width*M)),w=Math.max(1,Math.round(s.height*M));if(b===oe&&w===k&&M===K)return!1;let E=!oe||Math.abs(b/w-oe/k)>.01;return K=M,oe=b,k=w,e.width=oe,e.height=k,be!==K&&La(),(E||ka()&&!ve.length&&!Te)&&jo(),Ie=!0,!0}let oi=null,zr=new Float32Array(18),mr=[0,0,0],ii=[1,1,1],li=[0,0,0,0],zt=Oi(1,1,1,1,"cover"),si=null,ci=0,ui=0,hi=0,fi=0,di=()=>{oi!==l&&(oi=l,mr=na(l.ink),ii=na(l.highlight==="auto"?"#ffffff":l.highlight),li=l.background==="transparent"?[0,0,0,0]:[...na(l.background),1],zr.fill(0),l.ramp.forEach((ee,_)=>zr.set(na(ee),3*_))),si===l&&ci===oe&&ui===k&&hi===He&&fi===vt||(si=l,ci=oe,ui=k,hi=He,fi=vt,zt=Oi(oe,k,He||1,vt||1,l.fit,l.focus)),g?m.begin(oe,k):ae.begin();let s=l.fluid,M=ie&&Bt?ue.height/k*Bt*zt.scale[1]:1,b=l.sample==="point"?0:Math.max(0,Math.log2(Math.max(1,M))-.5);dn&&ie&&(b>0||l.backdrop>0)&&(a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,A),a.generateMipmap(a.TEXTURE_2D),dn=!1);let w=(()=>{let[ee,_]=Wo(),te=Math.ceil(oe/ee-1e-4),X=Math.ceil(k/_-1e-4),J=l.post.bloom>0;if(U&&U.columns===te&&U.rows===X&&!!U.glow===J)return U;Ta();let Ee=()=>{let Ve=Ht(a.NEAREST);return a.texStorage2D(a.TEXTURE_2D,1,j?a.RGBA8:a.RGBA16F,te,X),Ve},fe=Ee(),re=Ee(),Re=a.createFramebuffer();a.bindFramebuffer(a.FRAMEBUFFER,Re),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,fe,0),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT1,a.TEXTURE_2D,re,0);let Oe=null;return J&&(Oe=Ht(a.LINEAR_MIPMAP_LINEAR),a.texStorage2D(a.TEXTURE_2D,Math.floor(Math.log2(Math.max(te,X)))+1,a.RGBA8,te,X),a.bindFramebuffer(a.FRAMEBUFFER,Re),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT2,a.TEXTURE_2D,Oe,0)),a.drawBuffers(Oe?[a.COLOR_ATTACHMENT0,a.COLOR_ATTACHMENT1,a.COLOR_ATTACHMENT2]:[a.COLOR_ATTACHMENT0,a.COLOR_ATTACHMENT1]),U={ink:fe,under:re,glow:Oe,buffer:Re,columns:te,rows:X}})(),E=Y.locations,S=N.locations,v=Mr(l),T=!Dt();a.bindFramebuffer(a.FRAMEBUFFER,w.buffer),a.viewport(0,0,w.columns,w.rows),a.useProgram(Y.program),a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,A),it(a,E.uSource,0),a.activeTexture(a.TEXTURE2),a.bindTexture(a.TEXTURE_2D,(Te?Se?.velocity:ve[Ye])??A),it(a,E.uFluid,2),a.activeTexture(a.TEXTURE3),a.bindTexture(a.TEXTURE_2D,Mt??A),it(a,E.uTrailMap,3),a.activeTexture(a.TEXTURE6),a.bindTexture(a.TEXTURE_2D,(fr?Yt?.scope:kn)??A),it(a,E.uScope,6);let C=Hr&&ie&&l.levels==="auto"?Yt?.levels??null:null;a.activeTexture(a.TEXTURE11),a.bindTexture(a.TEXTURE_2D,C??A),it(a,E.uLevelMap,11),ge(a,E.uLevelsFromMap,C?1:0),a.activeTexture(a.TEXTURE7),a.bindTexture(a.TEXTURE_2D,dt??A),it(a,E.uTapMap,7),ge(a,E.uTapOn,wt&&ie&&an?1:0),ge(a,E.uScopeMode,Bn&&l.scope!=="all"?l.scope==="subject"?1:2:0),ge(a,E.uFluidMode,Te?1:0),it(a,E.uHoverMode,v==="fluid"?1:v==="lantern"?2:v==="trail"&&sn?3:v==="loupe"?4:v==="reveal"?5:0),ge(a,E.uTrailAmount,l.trail.strength),((ee,_,te,X,J)=>{_&&vn(_,Ar(te,X,J))&&ee.uniform3f(_,te,X,J)})(a,E.uLight,Ke.at?.[0]??-1,Ke.at?.[1]??-1,ar(v)?Ke.strength:0),br(a,E.uTrail,qt),ge(a,E.uLightRadius,l.lantern.radius),ge(a,E.uLightGain,l.lantern.strength),ge(a,E.uClock,performance.now()/1e3),ge(a,E.uFlicker,T?1:0),Tt(a,E.uFluidTexel,1/Math.max(1,Ge),1/Math.max(1,qe)),Tt(a,E.uResolution,oe,k);let[Q,I]=Wo();var R;Tt(a,E.uCell,Q,I),ge(a,E.uCount,Pe),ge(a,E.uBlend,l.blend==="on"||Pe<=9&&(l.blend==="coarse"||l.blend==="auto"&&an)?1:0),mn(a,E.uSourceMap,zt.scale[0],zt.scale[1],zt.offset[0],zt.offset[1]),it(a,E.uScene,ie?0:(R=l.scene,as[R]??3)),it(a,E.uMark,zn.indexOf(l.mark)),ge(a,E.uOrder,l.glyphOrder==="text"?1:l.glyphOrder==="scatter"&&l.mark==="glyph"?2:0);let O=l.sample==="shape"&&!!ie&&l.mark==="glyph"&&l.glyphOrder!=="text"&&l.glyphOrder!=="scatter"&&ue.height>=8;if(O&&(Jo===l&&Zo===ue&&ei===Xr||(Jo=l,Zo=ue,ei=Xr,Ia=`${Sa()}|${Xr}`),Ua!==Ia||!fn)){Ua=Ia;let ee=qs(l);a.activeTexture(a.TEXTURE9),fn??(fn=Ht(a.NEAREST)),a.bindTexture(a.TEXTURE_2D,fn),a.pixelStorei(a.UNPACK_ALIGNMENT,1),a.texImage2D(a.TEXTURE_2D,0,a.R8,16,Math.max(1,ee.length/16),0,a.RED,a.UNSIGNED_BYTE,ee),a.pixelStorei(a.UNPACK_ALIGNMENT,4)}a.activeTexture(a.TEXTURE9),a.bindTexture(a.TEXTURE_2D,O&&fn||A),it(a,E.uShapes,9),ge(a,E.uShapeOn,O?1:0),ge(a,E.uShapeLod,Math.max(0,Math.log2(Math.max(1,M/5))-.5)),ge(a,E.uShapeTone,20),ge(a,E.uShapeWindow,3),ge(a,E.uShapeGate,.15);let V=l.glyphOrder==="text"&&l.textRepeat==="row"?(function(ee){let _=gn(ee),te=[];for(let X=0;X<_.length&&te.length<16;){if(!_[X].trim()){X++;continue}let J=X;for(;X<_.length&&_[X].trim();)X++;te.push(J,X-J)}return te})(l.charset):[];nr.fill(0),nr.set(V),((ee,_,te)=>{_&&vn(_,te)&&ee.uniform2fv(_,te)})(a,E.uWords,nr),ge(a,E.uWordCount,V.length/2),ge(a,E.uScale,l.scale);let z=l.clear;mn(a,E.uClear,z?z.x:0,z?z.y:0,z?z.width:0,z?z.height:0),ge(a,E.uClearFeather,z?z.feather:.1),ge(a,E.uClearShape,z&&z.shape==="rect"?1:0),ge(a,E.uClearPointer,z?z.pointer??0:0),a.activeTexture(a.TEXTURE8),a.bindTexture(a.TEXTURE_2D,Fe??A),it(a,E.uClearMap,8);let me=Qe&&!!c&&!!Fe;ge(a,E.uClearMapOn,me?Math.min(1,Math.max(0,c.strength??.85)):0),ge(a,E.uClearBend,me?.035*Math.min(1,Math.max(0,c.bend??.5)):0),Tt(a,E.uClearTexel,1/Math.max(1,et),1/Math.max(1,tt));let ce=performance.now();ye.fill(0);for(let ee=0;ee<ne.length;ee++){let _=ne[ee],te=4*ee;ye[te]=_.x,ye[te+1]=_.y,ye[te+2]=(ce-_.born)/1e3,ye[te+3]=_.strength}var Le;oo(a,E.uPulse,ye),br(a,E.uInk,mr),br(a,E.uRamp,zr),ge(a,E.uRampCount,l.color==="source"?0:l.ramp.length),br(a,E.uHighlight,ii),ge(a,E.uHighlightAuto,l.highlight==="auto"?1:0),oo(a,E.uBackground,li),ge(a,E.uBrightness,l.brightness),ge(a,E.uContrast,l.contrast),ge(a,E.uGamma,l.gamma),ge(a,E.uInvert,l.invert?1:0),ge(a,E.uVignette,l.vignette),ge(a,E.uSourceColor,l.color==="source"?1:0),ge(a,E.uRefraction,s?s.refraction*(T?1:.25):0),ge(a,E.uGlow,s?s.glow:0),ge(a,E.uTime,Mn),ge(a,E.uDrift,T?l.drift:0),ge(a,E.uFluidOn,s&&v==="fluid"&&(ve.length||Te)?1:0),ge(a,E.uLod,b),ge(a,E.uSaturation,l.saturation),ge(a,E.uShade,l.shade),ge(a,E.uBackdrop,ie?l.backdrop:0),Tt(a,E.uLevels,ie&&l.levels==="auto"?Ot[0]:0,ie&&l.levels==="auto"?Ot[1]:1),p.length&&(Le=Y.locations,oo(a,Le.uFx,(function(ee,_=new Float32Array(32)){return _.fill(0),ee.slice(0,4).forEach((te,X)=>{lo(te).forEach((J,Ee)=>{_[8*X+Ee]=te.params[J]})}),_})(p,de.data)),mn(a,Le.uFxPointer,de.at[0],de.at[1],de.presence,Dt()?0:1),ge(a,Le.uFxTime,Mn)),a.bindVertexArray(_e),a.drawArrays(a.TRIANGLES,0,3),w.glow&&(a.activeTexture(a.TEXTURE10),a.bindTexture(a.TEXTURE_2D,w.glow),a.generateMipmap(a.TEXTURE_2D)),a.bindFramebuffer(a.FRAMEBUFFER,null),a.viewport(0,0,oe,k),a.useProgram(N.program),a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,$),it(a,S.uAtlas,1),a.activeTexture(a.TEXTURE4),a.bindTexture(a.TEXTURE_2D,w.ink),it(a,S.uCells,4),a.activeTexture(a.TEXTURE5),a.bindTexture(a.TEXTURE_2D,w.under),it(a,S.uUnder,5),Tt(a,S.uResolution,oe,k),Tt(a,S.uCell,ue.width,ue.height),Tt(a,S.uPitch,Q,I),ge(a,S.uColumns,ue.columns),ge(a,S.uDotScale,l.dotScale),Tt(a,S.uDir,Math.cos(l.markAngle*Math.PI/180),Math.sin(l.markAngle*Math.PI/180)),it(a,S.uMark,zn.indexOf(l.mark)),mn(a,S.uLine,l.linePitch,l.lineWeight,l.sparkle,0),mn(a,S.uInlay,l.accents,l.shuffle,Math.floor(7*Mn),yo(l.charset).length),ge(a,S.uSourceColor,l.color==="source"?1:0),br(a,S.uRamp,zr),ge(a,S.uRampCount,l.color==="source"?0:l.ramp.length),mn(a,S.uFade,mr[0],mr[1],mr[2],l.mark==="inlay"||l.glyphOrder!=="tone"&&l.mark==="glyph"?1:0);let G=l.post;a.activeTexture(a.TEXTURE10),a.bindTexture(a.TEXTURE_2D,w.glow??A),it(a,S.uGlow,10),mn(a,S.uPost,w.glow?G.bloom:0,G.bloomRadius,G.scanlines,G.grain),mn(a,S.uPost2,G.chroma,G.curvature,Mn,2),a.drawArrays(a.TRIANGLES,0,3),g&&m.present(d,oe,k)},Na=typeof document<"u"&&document.hidden,mi=()=>!Ft&&!lt&&!Dn&&!Pr&&(bn||Tn)&&!Na;function Oa(s){P.forEach(b=>b()),p=s.slice(0,4);let M=()=>{Ie=!0,Xe()};P=p.map(b=>b.subscribe(M)),p.length||(de.target=null,de.presence=0)}Oa(p);let Wr=s=>{if(xt=!1,!mi())return;let M=performance.now(),b=(s-$t)/1e3,w=Math.min(1/30,Math.max(1/480,b));$t=s,je=.9*je+.1*Math.min(b,.25),We=je>1/24?We+1:0;try{B().overloaded&&H<2&&We>10&&(H=2),We>45&&H<2&&B().atMinimum&&(We=0,H++,H===1&&K>1?(l={...l,maxPixelRatio:1},Fn()):H=2);let E=Ea(),S=!st&&(!(H>=2)||ie instanceof HTMLVideoElement)&&(!(!(ie instanceof HTMLVideoElement)||ie.paused||ie.ended)||!Dt()&&(!ie&&l.scene!=="none"||l.drift>0||l.post.grain>0||p.some(C=>C.animate)));S&&(Mn+=w*l.speed),!q||!ie||ie instanceof HTMLVideoElement||st||(dr(),Ie=!0),ie instanceof HTMLVideoElement&&ie.readyState>=2&&Nt&&(Nt=!("requestVideoFrameCallback"in ie),dr(),nt++,Ie=!0);let v=Mr(l),T=v==="fluid"&&(De!==null||s<lr);if(T?((C,Q)=>{let I=l.fluid;if(!I||!xe.length&&!Te||(Te?!Se?.ready():!F||!Ir(F)))return;let R=oe/k,O=De;if(De=null,Te&&Se){let ce=5200*I.force*(Dt()?.35:1);return O&&(lr=Q+1e3*Math.min(9,6/Math.max(.3,I.dissipation))),void Se.step(O?{from:O.from,to:O.to,force:[(O.to[0]-O.from[0])*ce,(O.to[1]-O.from[1])*ce]}:null,{dt:Math.min(C,1/60),radius:1.1*I.radius,curl:I.curl,dissipation:I.dissipation,aspect:R})}let V=0,z=0;if(O){let ce=(Dt()?1:3)*I.force;V=(O.to[0]-O.from[0])*R*ce*4,z=(O.to[1]-O.from[1])*ce*4,lr=Q+7/Math.min(I.dissipation,1.1*I.dissipation)*1e3}let me=F.locations;a.bindFramebuffer(a.FRAMEBUFFER,xe[1-Ye]),a.viewport(0,0,Ge,qe),a.useProgram(F.program),a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,ve[Ye]),it(a,me.uPrevious,0),Tt(a,me.uSize,Ge,qe),ge(a,me.uAspect,R),ge(a,me.uDt,C),ge(a,me.uDecay,I.dissipation),ge(a,me.uEnergyDecay,1.1*I.dissipation),ge(a,me.uRadius,I.radius),ge(a,me.uSplat,O?1:0),Tt(a,me.uFrom,O?.from[0]??0,O?.from[1]??0),Tt(a,me.uTo,O?.to[0]??0,O?.to[1]??0),Tt(a,me.uForce,V,z),a.drawArrays(a.TRIANGLES,0,3),Ye=1-Ye})(w,s):De=null,ar(v)&&(T=((C,Q)=>{let I=l.lantern,R=Ke.target;if(R){let V=Ke.at;if(V)if(Dt())V[0]=R[0],V[1]=R[1];else{let ce=1-Math.exp(-I.follow*C);V[0]+=(R[0]-V[0])*ce,V[1]+=(R[1]-V[1])*ce}else Ke.at=[R[0],R[1]];let z=Ke.at,me=Ke.trail[Ke.trail.length-1];I.trail>0&&(!me||Q-me.born>28&&Math.hypot(z[0]-me.x,z[1]-me.y)>.004)&&(Ke.trail.push({x:z[0],y:z[1],born:Q}),Ke.trail.length>12&&Ke.trail.shift())}Ke.strength+=((R?1:0)-Ke.strength)*(1-Math.exp(-C*(R?9:5)));let O=Ke.trail;for(let V=O.length-1;V>=0;V--)I.trail>0&&Q-O[V].born<4e3*I.trail||O.splice(V,1);qt.fill(0);for(let V=0;V<O.length;V++){let z=O[V];qt[3*V]=z.x,qt[3*V+1]=z.y,qt[3*V+2]=.55*Math.exp(-(Q-z.born)/1e3/Math.max(.01,I.trail))}return Ke.strength>.003||O.length>0})(w,s)||T),v==="trail"){let C=!!at?.active;T=(Q=>{let I=le();return!(!I||!I.active||(I.step(Q),a.bindTexture(a.TEXTURE_2D,Mt),a.texSubImage2D(a.TEXTURE_2D,0,0,0,I.width,I.height,a.RGBA,a.UNSIGNED_BYTE,I.pixels),sn=!0,0))})(w)||T,C&&!at?.active&&(Ie=!0)}if((Be?.live||wt)&&(T=ir(w)||T,wt||(Ie=!0)),p.length&&(function(C){let Q=de.target&&!st?1:0,I=!1;if(de.target){de.presence===0&&(de.at=[...de.target]);let R=1-Math.exp(-C/.035),O=de.target[0]-de.at[0],V=de.target[1]-de.at[1];Math.abs(O)+Math.abs(V)>1e-4&&(de.at=[de.at[0]+O*R,de.at[1]+V*R],I=!0)}if(de.presence!==Q){let R=C/.15;de.presence=Q>de.presence?Math.min(Q,de.presence+R):Math.max(Q,de.presence-R),I=!0}return I})(w)&&(T=!0),ne.length){for(let C=ne.length-1;C>=0;C--)s-ne[C].born>=2400&&ne.splice(C,1);T=!0,ne.length||(Ie=!0)}c&&Xt(),E&&(T||Ie||S&&s-tr>=wa*uo())&&(di(),tr=s,Ie=!1,!Tn||ln&&!ie||(Tn=!1,En())),(S||T||De||!E||q&&ie&&!st)&&(xt=!0,Pn(Wr)),ae&&!lt&&ae.end(s,performance.now()-M)}catch(E){Dn=!0,In(E)}};function Xe(){!xt&&mi()&&($t=performance.now(),xt=!0,Pn(Wr))}let Ga=(s,M)=>{let b=e.getBoundingClientRect();if(!b.width||!b.height)return null;let w=(s-b.left)/b.width,E=(M-b.top)/b.height;return w<-.05||w>1.05||E<-.05||E>1.05?null:[w,1-E]},Xa=s=>{p.length&&!st&&(de.target=s?[s[0],1-s[1]]:null,Xe());let M=Mr(l);if(M==="none"||st)return Ce=null,void(Ke.target=null);if(ar(M))return Ke.target=s?[s[0],1-s[1]]:null,Ce=null,void Xe();if(M==="trail"){let b=le();return b?(s?b.move(s[0],1-s[1],l.trail.radius,performance.now()):b.leave(),Ce=null,void Xe()):void 0}s?(Ce&&(De=De?{from:De.from,to:s}:{from:Ce,to:s}),Ce=s,Xe()):Ce=null},pi=t.interactionTarget??window,gi={target:pi,move:s=>{s.type==="pointerdown"&&(function(b){if(l.tap==="none"||!ie||!an||st||Ft||Dt()||b.button!==0||typeof Element<"u"&&b.target instanceof Element&&b.target.closest("button, a, input, select, summary, textarea, label"))return;let w=Ga(b.clientX,b.clientY);!w||w[0]<0||w[0]>1||w[1]<0||w[1]>1||(l.tap==="surface"?Un(w[0],1-w[1],1):(ne=[...ne,{x:w[0],y:1-w[1],born:performance.now(),strength:1}].slice(-4),Xe()))})(s);let M=Ga(s.clientX,s.clientY);pi===window&&(gi.inside=!!M),Xa(M)},leave:()=>{Ce=null,at?.leave(),de.target&&(de.target=null,Xe()),Ke.target&&(Ke.target=null,Xe())},near:()=>bn},Sn=[go(gi)],qa=()=>{let s=Fn();Ue(),c&&(ht=!0,Ie=!0),(s||Ie)&&Xe()},Ha=i?oa(i.element,qa):()=>{};Sn.push(oa(e,qa),()=>Ha()),Sn.push(tl(e,"25% 0px",s=>{bn=s.isIntersecting,bn&&(Ie=!0,Xe())})),Sn.push(ca(()=>{Na=document.hidden,Na||(Ie=!0,Xe())})),Sn.push(ua(()=>{Ur=!!sr?.matches,Ie=!0,Xe()})),Sn.push(jn(po,s=>{let M=s.fontfaces??[],b=l.font.split(",").map(Ko);M.some(w=>b.includes(Ko(w.family)))&&Pa()})),rr(),Sn.push(()=>{c=null,rr()});let za=s=>{s?.preventDefault(),lt=!0,g||Z(),xt&&Cn(Wr),xt=!1},Wa=()=>{lt=!1,g?a=m.gl:Z(),ae?.reset(),pe.length=0,we=null,L=null,Y=N=F=null,U=null,ve=[],xe=[],Se=null,Te=!1,Mt=null,at=null,sn=!1,kn=null,Bn=!1,dt=null,Be=null,wt=!1,(s=>{Za.delete(s)})(a),Yt=void 0,Hr=fr=!1,Fe=null,Qe=!1,et=tt=0,ht=!0;try{ai(),Ie=!0,Xe()}catch(s){In(s)}},vi={lost:()=>za(),restored:Wa,rescale:()=>{Fn()&&Xe()},size:()=>[oe,k],bytes:()=>{let s=j?4:8;return oe*k*4+Ct+(U?U.columns*U.rows*(2*s+(U.glow?16/3:0)):0)+Ge*qe*s*(Te?6:ve.length)+(at?at.width*at.height*4:0)}};g?m.join(vi):(e.addEventListener("webglcontextlost",za),e.addEventListener("webglcontextrestored",Wa));let Va=()=>{on&&(on.pause(),on.removeAttribute("src"),on.load(),on=null),jt&&ie instanceof HTMLVideoElement&&"cancelVideoFrameCallback"in ie&&ie.cancelVideoFrameCallback(jt),jt=0},ja=()=>{ze?.close(),ze=null},Zl=async s=>{let M=await createImageBitmap(s,{premultiplyAlpha:"none"}),b=[M.width,M.height],w=(function(E,S,v,T,C,Q,I=8){if(!(v>=16&&T>=16&&E>0&&S>0&&C>0))return 1;let R=I/C/(Q==="cover"?Math.min(E/v,S/T):Math.max(E/v,S/T));return R>.5?1:2**-Math.floor(Math.log2(1/R))})(M.width,M.height,oe,k,ue.height,l.fit);if(w===1)return{element:M,owned:!0,natural:b};try{return{element:await createImageBitmap(M,{resizeWidth:Math.max(1,Math.round(M.width*w)),resizeHeight:Math.max(1,Math.round(M.height*w)),resizeQuality:"medium",premultiplyAlpha:"none"}),owned:!0,natural:b}}finally{M.close()}},$a=s=>new Promise((M,b)=>{let w=new Image;w.crossOrigin="anonymous",w.decoding="async",w.onload=()=>M({element:w,owned:!1}),w.onerror=()=>b(new Error("The glyph field could not load this image.")),w.src=s}),xi=(s,M,b)=>{let{element:w,owned:E}=s;if(Ft||b!==ln)return void(E&&w instanceof HTMLVideoElement?(w.pause(),w.removeAttribute("src"),w.load()):E&&w.close());w!==ie&&(Va(),ja()),on=E&&w instanceof HTMLVideoElement?w:null,!E||w instanceof HTMLVideoElement||(ze=w);let S=w!==ie;ie=w,an=typeof M=="string"||M instanceof HTMLImageElement||M instanceof HTMLVideoElement,Bt=w instanceof HTMLVideoElement?w.videoHeight:w instanceof HTMLImageElement?w.naturalHeight:w.height,He=s.natural?.[0]??(w instanceof HTMLVideoElement?w.videoWidth:w instanceof HTMLImageElement?w.naturalWidth:w.width),vt=s.natural?.[1]??Bt,Nt=!0,S&&(Gt=hn=-1/0),w instanceof HTMLVideoElement&&S&&(v=>{let T=v;if(!T.requestVideoFrameCallback)return;let C=()=>{Ft||ie!==v||(Nt=!0,Xe(),jt=T.requestVideoFrameCallback(C))};jt=T.requestVideoFrameCallback(C)})(w),lt||dr(),Ie=!0,Xe()},yi=(s,M)=>{Tn&&s===ln&&(Tn=!1,En()),In(M)},Ya=s=>{let M=++ln;if(!s)return Va(),ja(),ie=null,He=vt=Bt=Ct=0,an=!1,Ie=!0,Xe(),Promise.resolve();if((b=>!(typeof b=="string"||b instanceof HTMLImageElement&&!b.complete||b instanceof HTMLVideoElement&&b.readyState<2))(s)){try{xi({element:s,owned:!1},s,M)}catch(b){yi(M,b)}return Promise.resolve()}return(async b=>{if(typeof b!="string")return b instanceof HTMLImageElement&&!b.complete?b.decode().then(()=>({element:b,owned:!1})):b instanceof HTMLVideoElement&&b.readyState<2?new Promise((S,v)=>{b.addEventListener("loadeddata",()=>S({element:b,owned:!1}),{once:!0}),b.addEventListener("error",()=>v(new Error("The glyph field could not load this video.")),{once:!0})}):{element:b,owned:!1};if(Ns.test(b))return new Promise((S,v)=>{let T=document.createElement("video");T.crossOrigin="anonymous",T.muted=!0,T.loop=!0,T.playsInline=!0,T.preload="auto",T.addEventListener("loadeddata",()=>{T.play().catch(()=>{}),S({element:T,owned:!0})},{once:!0}),T.addEventListener("error",()=>v(new Error("The glyph field could not load this video.")),{once:!0}),T.src=b});if(typeof createImageBitmap!="function"||typeof fetch!="function")return $a(b);let w;try{w=await(await fetch(b).then(S=>{if(!S.ok)throw new Error("The glyph field could not load this image.");return S})).blob()}catch(S){if(S instanceof Error&&S.message.startsWith("The glyph field"))throw S;return $a(b)}if(!/svg/i.test(w.type))try{return await Zl(w)}catch{}let E=URL.createObjectURL(w);try{return await $a(E)}finally{URL.revokeObjectURL(E)}})(s).then(b=>xi(b,s,M),b=>yi(M,b))};ai(),Ue();let Mi=t.source??null;return Mi?(ln=1,Ya(Mi)):Xe(),{canvas:e,ready:Jl,get settings(){return l},update(s){let M=l,{element:b,rest:w}=r(s);if("clear"in s&&i?.element!==b?.element?(Ha(),i=b,Ha=b?oa(b.element,qa):()=>{}):"clear"in s&&(i=b),"clear"in s){let v=o(s.clear)?s.clear:null;v!==c&&(c=v,ht=!0,Ie=!0,rr(),Xe())}l=Rr(b?{...w,clear:l.clear}:w,l),Ue(),s.label&&e.setAttribute("aria-label",s.label),l.maxPixelRatio!==M.maxPixelRatio&&Fn(),l.charset===M.charset&&l.cellSize===M.cellSize&&l.cellAspect===M.cellAspect&&l.font===M.font&&l.fontWeight===M.fontWeight&&l.glyphScale===M.glyphScale||(La(),Pa()),l.levels!==M.levels&&Ca(),l.scope===M.scope||lt||(Da(),hn=performance.now());var E,S;((!!M.fluid&&Mr(M)==="fluid")!==ka()||l.fluid&&M.fluid&&l.fluid.resolution!==M.fluid.resolution)&&jo(),"source"in s&&Ya(s.source??null),"live"in s&&(q=!!s.live),"effects"in s&&(E=s.effects??[],S=p,E.length!==S.length||!E.every((v,T)=>v===S[T]))?(Oa(s.effects??[]),lt||Nr()):l.mark===M.mark&&Aa(l)===ur||lt||(N&&!g&&a.deleteProgram(N.program),Br=zn.indexOf(l.mark),ur=Aa(l),N=cr(so(Br,ur))),Ie=!0,Xe()},setSource:Ya,pointer(s,M=0){if(s===null)return void Xa(null);let b=e.getBoundingClientRect();Xa(Ga(b.left+s,b.top+M))},redraw(){if(!(Ft||lt||Dn)&&oe)try{Ea(!(Tn&&(g?m.canCompileInParallel:he)))&&(!q||!ie||ie instanceof HTMLVideoElement||dr(),di(),Tn||(Ie=!1))}catch(s){Dn=!0,In(s)}},pulse(s={}){if(Ft||Dt())return;let M=e.getBoundingClientRect();if(!M.width||!M.height)return;let b=s.x??M.width/2,w=s.y??M.height/2;if(s.element){let S=s.element.getBoundingClientRect();b=S.left+S.width/2-M.left,w=S.top+S.height/2-M.top}let E=Math.max(0,Math.min(2,s.strength??1));l.tap==="surface"&&ie&&an?Un(b/M.width,w/M.height,E):(ne=[...ne,{x:b/M.width,y:w/M.height,born:performance.now(),strength:E}].slice(-4),Xe())},play(){st=!1,ie instanceof HTMLVideoElement&&ie.play().catch(()=>{}),Ie=!0,Xe()},pause(){st=!0,ie instanceof HTMLVideoElement&&ie.pause()},resize(){Fn()&&Xe()},destroy(){if(!Ft){if(Ft=!0,g||io--,xt&&Cn(Wr),xt=!1,Sn.forEach(s=>s()),P.forEach(s=>s()),g?m.leave(vi):(e.removeEventListener("webglcontextlost",za),e.removeEventListener("webglcontextrestored",Wa)),Va(),ja(),ie=null,!lt)if(Ra(),Ta(),a.deleteTexture(A),Mt&&a.deleteTexture(Mt),kn&&a.deleteTexture(kn),An?.dispose(),Yt?.dispose(),fn&&a.deleteTexture(fn),Fe&&a.deleteTexture(Fe),g)m.releaseAtlas(L,Fa),Se?.release();else{a.deleteTexture($);for(let s of[Y,N,F])s&&a.deleteProgram(s.program);Se?.dispose(),pe.forEach(s=>a.deleteShader(s)),_e&&a.deleteVertexArray(_e),W&&a.getExtension("WEBGL_lose_context")?.loseContext()}L=null}}}}function zs(){if(wr!==void 0)return wr;try{let e=typeof OffscreenCanvas=="function"?new OffscreenCanvas(1,1).getContext("webgl2"):null;wr=typeof Worker=="function"&&typeof HTMLCanvasElement=="function"&&"transferControlToOffscreen"in HTMLCanvasElement.prototype&&typeof createImageBitmap=="function"&&typeof URL.createObjectURL=="function"&&!!e,e?.getExtension("WEBGL_lose_context")?.loseContext()}catch{wr=!1}return wr}function Wi(e){let t=e.clear,n=typeof HTMLElement=="function"&&(t instanceof HTMLElement||!!t&&typeof t=="object"&&t.element instanceof HTMLElement),r=!!t&&typeof t=="object"&&typeof t.rects=="function",o=e.interactionTarget;return!(e.effects?.length||n||r||o!=null&&o!==window)}function Ws(e,t){if(!zs()||!Wi(t))return null;let n={...t},r=Rr(aa(n)),o=null,i="",c=!1,l=!1,f=null,u=[],h=(k,K=[])=>{if(f||c)for(let be of K)be.close?.();else o&&l?o.postMessage(k,K):u.push({message:k,transfer:K})},y,x,m=new Promise((k,K)=>{y=k,x=K});m.catch(()=>{});let d=k=>{n.onError?n.onError(k):typeof console<"u"&&console.error(k)};e.setAttribute("role","img"),e.setAttribute("aria-label",n.label??"ASCII artwork"),e.dataset.renderer="glyph-field";let g=()=>{let k=e.getBoundingClientRect();return[e.clientWidth||k.width,e.clientHeight||k.height,k.left,k.top]},D=!0,a=()=>({reducedMotion:typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,darkScheme:typeof matchMedia=="function"&&matchMedia("(prefers-color-scheme: dark)").matches}),Z=!1,Ae=()=>{Z||(Z=!0,requestAnimationFrame(()=>{Z=!1,h({type:"box",box:g()})}))},W=[oa(e,Ae),tl(e,"25% 0px",k=>{D=k.isIntersecting,h({type:"visible",value:D})}),ca(()=>h({type:"hidden",value:document.hidden})),ua(()=>h({type:"media",...a()})),vo(()=>h({type:"media",...a()}))],ae=()=>Ae(),B=k=>h({type:"pointer",event:k.type,clientX:k.clientX,clientY:k.clientY,pointerType:k.pointerType,buttons:k.buttons}),j=()=>h({type:"pointer",event:"pointerleave",clientX:0,clientY:0});addEventListener("scroll",ae,{passive:!0,capture:!0}),addEventListener("resize",ae,{passive:!0}),addEventListener("pointermove",B,{passive:!0,capture:!0}),addEventListener("pointerdown",B,{passive:!0,capture:!0}),document.addEventListener("pointerleave",j),W.push(()=>{removeEventListener("scroll",ae,{capture:!0}),removeEventListener("resize",ae),removeEventListener("pointermove",B,{capture:!0}),removeEventListener("pointerdown",B,{capture:!0}),document.removeEventListener("pointerleave",j)});let he,$=null,A=0,Y=!1,N=!1,F=0,L=async(k,K,be)=>{let ue=await k;be!==A||c?ue.close():(K&&l&&!f&&(N=!0,F=performance.now()),h({type:"frame",frame:ue,streaming:K},[ue]))},U=(k,K)=>{if(Y||K!==A||N&&performance.now()-F<500||k instanceof HTMLVideoElement&&k.readyState<2)return;let be;Y=!0;try{be=k instanceof HTMLVideoElement&&typeof VideoFrame=="function"?new VideoFrame(k):createImageBitmap(k)}catch{return void(Y=!1)}L(be,!0,K).finally(()=>{Y=!1})},ve=()=>{$?.(),$=null},xe=(k,K)=>{let be=0,ue=!1,Pe=()=>{ue||(U(k,K),Ge())},Ge=()=>{be="requestVideoFrameCallback"in k?k.requestVideoFrameCallback(Pe):requestAnimationFrame(Pe)};Ge(),$=()=>{ue=!0,"cancelVideoFrameCallback"in k?k.cancelVideoFrameCallback(be):cancelAnimationFrame(be)}},Se=null,Te=()=>{Se&&(Se.pause(),Se.removeAttribute("src"),Se.load(),Se=null)},_e=null,we=async k=>{if(f)return f.setSource(k);let K=++A;if(ve(),Te(),_e=null,!k)return he=void 0,void h({type:"url",url:null});if(typeof k=="string"&&!Hs.test(k))return he=new URL(k,document.baseURI).href,void h({type:"url",url:he});if(he=void 0,typeof k=="string"){let be=document.createElement("video");return Object.assign(be,{crossOrigin:"anonymous",muted:!0,loop:!0,playsInline:!0,preload:"auto"}),await new Promise((ue,Pe)=>{be.addEventListener("loadeddata",()=>ue(),{once:!0}),be.addEventListener("error",()=>Pe(new Error("The glyph field could not load this video.")),{once:!0}),be.src=k}).catch(ue=>{d(ue)}),K!==A?(be.removeAttribute("src"),void be.load()):(Se=be,be.play().catch(()=>{}),void xe(be,K))}if(k instanceof HTMLVideoElement)xe(k,K);else if(k instanceof HTMLCanvasElement)n.live?(_e=k,((be,ue)=>{let Pe=0,Ge=()=>{Pe=requestAnimationFrame(Ge),D&&!document.hidden&&U(be,ue)};Pe=requestAnimationFrame(Ge),$=()=>cancelAnimationFrame(Pe)})(k,K)):await L(createImageBitmap(k),!1,K);else if(k instanceof HTMLImageElement){try{await k.decode()}catch{}await L(createImageBitmap(k),!1,K)}else await L(createImageBitmap(k),!1,K)},pe=()=>{if(!c&&!f){for(let{transfer:k}of u)for(let K of k)K.close?.();u.length=0;try{f=ml(e,{...n,worker:!1}),f.ready.then(y,x)}catch(k){x(k),d(k)}}};(zi??(zi=Promise.resolve().then(()=>(Ti(),Ei)).then(({default:k})=>k||null,()=>null))).then(k=>{if(c)return;if(!k)return void pe();try{i=URL.createObjectURL(new Blob([k],{type:"text/javascript"})),o=new Worker(i)}catch{return void pe()}let K=o,be=setTimeout(()=>{l||(K.terminate(),o=null,pe())},1e4);K.onerror=ue=>{ue.preventDefault(),l?d(new Error("The glyph field worker stopped.")):(clearTimeout(be),K.terminate(),o=null,pe())},K.onmessage=({data:ue})=>{if(ue.type==="loaded"){if(clearTimeout(be),c)return;let Pe;try{Pe=e.transferControlToOffscreen()}catch{return K.terminate(),o=null,void pe()}l=!0,K.postMessage({type:"init",canvas:Pe,options:aa(n),ratio:globalThis.devicePixelRatio||1,box:g(),hidden:document.hidden,visible:D,...a(),streaming:!!_e||!!$,url:he},[Pe]);for(let{message:Ge,transfer:qe}of u.splice(0))K.postMessage(Ge,qe)}else ue.type==="took"?N=!1:ue.type==="ready"?y():ue.type==="error"?d(new Error(String(ue.message))):ue.type!=="atlas"&&ue.type!=="shapes"||(async Pe=>{let Ge=document.fonts,qe=Pe.settings;try{await Ge?.load(`${qe.fontWeight} 16px ${qe.font}`,qe.charset)}catch{}if(!c&&!f)if(Pe.type==="atlas"&&Pe.layout){let{image:Ye}=ha(qe,Pe.layout,!1),ie=await createImageBitmap(Ye);Ye.width=Ye.height=1,h({type:"atlas",key:Pe.key,image:ie},[ie])}else{let Ye=hl(qe);h({type:"shapes",key:Pe.key,data:Ye},[Ye.buffer])}})(ue)}}),n.source!=null&&we(n.source);let oe=(k,...K)=>{f?f[k](...K):h({type:"call",method:k,args:K})};return{canvas:e,ready:m,get settings(){return f?f.settings:r},update(k){if(f)return void f.update(k);Wi({...n,...k})||d(new Error("This change needs the page (effects, an element clear zone or another interaction target); the field in a worker leaves it out.")),n={...n,...k},r=Rr(aa(n));let K=aa(k);h({type:"update",options:K}),"source"in k?we(k.source??null):"live"in k&&_e===null&&n.live&&we(n.source??null)},setSource:k=>(n={...n,source:k},we(k)),pointer(k,K){oe("pointer",k,K)},redraw(){_e&&(Y=!1,N=!1,U(_e,A)),oe("redraw")},pulse(k={}){let{element:K,...be}=k;if(K){let ue=K.getBoundingClientRect(),Pe=e.getBoundingClientRect();oe("pulse",{...be,x:ue.left+ue.width/2-Pe.left,y:ue.top+ue.height/2-Pe.top})}else oe("pulse",be)},play(){oe("play")},pause(){oe("pause")},resize(){f?f.resize():h({type:"box",box:g()})},destroy(){if(c)return;f&&f.destroy(),h({type:"destroy"}),c=!0,A++,ve(),Te(),W.forEach(K=>K());let k=o;k&&setTimeout(()=>k.terminate(),1e3),i&&URL.revokeObjectURL(i)}}}function pl(e,t={}){if(t.worker){let n=Ws(e,t);if(n)return n}return ml(e,t)}var lo,as,Vi,ji,os,ki,xn,is,ls,ss,cs,us,hs,fs,ds,$i,ms,ps,Za,Wn,Ri,pn,co,Ai,la,Yi,Vn,Ki,Hn,Tr,Er,$r,Fi,uo,Si,Li,kr,ho,fo,mo,po,eo,_i,Yr,Kr,gr,Pi,vs,xs,ys,Ci,Ms,jn,ca,ua,vo,vr,Xn,to,Ji,Zi,el,Ui,bs,Qr,rl,ws,Zt,Ii,al,ol,il,Es,ll,Ts,no,xr,kt,se,ks,Jr,qn,As,ta,Fs,zn,Ss,Ls,_s,Ps,Jt,Cs,Me,ia,Ni,yr,Us,Is,Mr,Ln,Ns,Xi,qi,Gs,Ar,ge,it,Tt,mn,br,oo,io,ra,Mo,cl,Xs,qs,Hi,wr,Hs,zi,aa,bo=jr(()=>{lo=e=>Object.keys(e.params);as={none:3,flow:1,orb:2,drift:4,swell:5,caustics:6,contour:7,aurora:8,ripple:9,halo:10,interference:11,mesh:12,cascade:13,constellation:14},Vi=e=>e?`
const float VSCALE=6.;
vec4 decodeFluid(vec4 t){return vec4((t.xy*2.-1.)*VSCALE,t.z,t.w);}
vec4 encodeFluid(vec4 v){return vec4(clamp(v.xy/VSCALE*.5+.5,0.,1.),clamp(v.z,0.,1.),1.);}`:`
vec4 decodeFluid(vec4 t){return t;}
vec4 encodeFluid(vec4 v){return vec4(v.xyz,1.);}`,ji=(e,t=[])=>{let n=(c=>`#version 300 es
precision highp float;
precision highp sampler2D;
uniform sampler2D uSource, uFluid;
uniform vec2 uResolution, uCell;
uniform float uCount, uBlend;
const float BAYER[16]=float[16](0.,8.,2.,10.,12.,4.,14.,6.,3.,11.,1.,9.,15.,7.,13.,5.);
uniform vec3 uRamp[6];
uniform float uRampCount;
// The gradient map: the tone run through the ramp's stops, evenly spaced, faintest first.
vec3 rampAt(float t){
  float x=clamp(t,0.,1.)*(uRampCount-1.);
  int i=int(min(floor(x),uRampCount-2.));
  vec3 a=uRamp[0],b=uRamp[1];
  for(int k=1;k<5;k++)if(k==i){a=uRamp[k];b=uRamp[k+1];}
  return mix(a,b,clamp(x-float(i),0.,1.));
}
uniform vec4 uSourceMap;
uniform int uScene;
uniform vec3 uInk, uHighlight;
uniform vec4 uBackground;
uniform float uBrightness, uContrast, uGamma, uInvert, uVignette, uSourceColor;
uniform float uRefraction, uGlow, uTime, uDrift, uFluidOn, uLod, uSaturation, uBackdrop, uShade, uHighlightAuto, uFluidMode;
uniform vec2 uFluidTexel;
uniform int uHoverMode;
uniform vec3 uLight;
uniform vec3 uTrail[12];
uniform float uLightRadius, uLightGain, uClock, uFlicker, uTrailAmount;
uniform sampler2D uTrailMap, uScope;
uniform float uScopeMode;
uniform vec2 uLevels;
// A moving source's levels, measured on the GPU (field-measure.ts), when uLevelsFromMap is set.
uniform sampler2D uLevelMap;
uniform float uLevelsFromMap;
// Shape sampling: each cell read in 3 by 5 parts and matched to the glyphs' own ink in those parts (see GlyphFieldOptions.sample).
uniform float uShapeOn, uShapeLod, uShapeTone, uShapeWindow, uShapeGate;
uniform sampler2D uShapes;
uniform int uMark;
uniform float uScale, uClearFeather, uClearShape, uOrder, uClearPointer;
// Text order by rows: each word's first glyph index and length, and how many words there are (0 reads the charset as one stream).
uniform vec2 uWords[8];
uniform float uWordCount;
uniform vec4 uClear;
uniform vec4 uPulse[4];
uniform sampler2D uTapMap;
uniform float uTapOn;
uniform sampler2D uClearMap;
uniform float uClearMapOn, uClearBend;
uniform vec2 uClearTexel;
layout(location=0) out vec4 outInk;
layout(location=1) out vec4 outUnder;
// The cell's light for bloom: its ink weighted by its tone, empty where the cell is blank. Only kept when bloom is on.
layout(location=2) out vec4 outGlow;
${Vi(c)}
float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p),u=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),u.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),u.x),u.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*noise(p);p=p*2.03+vec2(1.7,9.2);a*=.5;}return v;}
vec3 generated(vec2 uv,float aspect){
  vec2 p=(uv-.5)*vec2(aspect,1.)*uScale;
  if(uScene==1){
    float t=uTime*.08;
    vec2 q=vec2(fbm(p*1.6+t),fbm(p*1.6-t+3.1));
    return vec3(smoothstep(.28,.86,fbm(p*1.8+q*1.6+vec2(t*.6,-t*.4))));
  }
  if(uScene==2){
    float r=.36,d=length(p),a=uTime*.25;
    vec3 l=normalize(vec3(cos(a)*.8,.55,sin(a)*.6+.6));
    if(d<r){
      vec3 n=normalize(vec3(p.x,-p.y,sqrt(r*r-d*d)));
      float diffuse=max(dot(n,l),0.),rim=pow(1.-n.z,2.5);
      float lon=atan(n.x,n.z)+uTime*.35,lat=asin(clamp(n.y,-1.,1.));
      float bands=.5+.25*sin(lat*14.)+.25*sin(lon*6.);
      return vec3(clamp(diffuse*.85+rim*.5+bands*.12,0.,1.));
    }
    return vec3(exp(-pow((d-r)*9.,2.))*.35);
  }
  if(uScene==4){
    // Drift: a few broad lobes that wander slowly. Built for halftone, where large soft shapes read best.
    float t=uTime*.045;
    vec2 q=p*1.15;
    vec2 w=vec2(fbm(q*.7+vec2(t,-t*.7)),fbm(q*.7+vec2(4.3-t*.8,t+1.7)));
    float n=fbm(q+w*1.3+vec2(t*.4,t*.25));
    return vec3(smoothstep(.36,.74,n));
  }
  if(uScene==5){
    // Swell: three crossing swells, the second bent by the first, so crests roll diagonally instead of pooling.
    float t=uTime;
    float s=sin((dot(p,vec2(.94,.33))/.95-t/9.)*6.2831853);
    float c=sin((dot(p,vec2(.6,-.8))/.58-t/13.)*6.2831853+s*.9);
    float k=sin((dot(p,vec2(-.29,.96))/.36+t/17.)*6.2831853);
    return vec3(smoothstep(.3,.9,.5+.5*(s*.5+c*.35+k*.15)));
  }
  // The kit's background scenes. Each starts a little way in, so a reduced-motion still is already composed.
  float t=uTime+40.,px=uCell.y/uResolution.y*uScale;
  if(uScene==6){
    // Caustics: light focused by a moving water surface. Two layers of warped sine waves drift against each other; each draws
    // smooth filaments along its zero line, about a character wide. Where they cross the light lifts a little, never to a blot.
    float tt=t*.12,a=0.,b=0.;
    for(int l=0;l<2;l++){
      float f=float(l),sc=5.4+f*2.4;
      vec2 q=(l==0?p:mat2(.8,-.6,.6,.8)*p)*sc;
      q+=vec2(sin(q.y*.45+tt*(1.+f*.3)),cos(q.x*.4-tt*(.8+f*.4)))*1.3;
      float v=sin(q.x+1.4*sin(q.y*.7+tt))+sin(q.y*1.1+1.2*sin(q.x*.8-tt*1.3))*.9;
      float wv=max(fwidth(v),1e-4);
      float line=(1.-smoothstep(.2,1.5,abs(v)/wv))*(l==0?.78:.62)+exp(-abs(v)/(wv*5.))*.16;
      if(l==0)a=line;else b=line;
    }
    float pulse=.85+.15*sin(tt*3.+p.x*1.7-p.y*1.1);
    float light=max(a,b)+.3*min(a,b);
    return vec3(clamp(light*light*pulse,0.,.78));
  }
  if(uScene==7){
    // Contour: a slow terrain read as survey lines about a character wide at any size; every fifth is an index line.
    float tt=t*.02;
    vec2 q=p*1.15+vec2(tt,-tt*.6);
    float h=noise(q)*.62+noise(q*2.07+3.1)*.27+noise(q*4.3-tt+7.)*.11;
    h+=.08*sin(tt*2.+p.x*.8);
    float k=h*13.,w=max(fwidth(k),1e-4),d=abs(fract(k+.5)-.5)/w;
    float major=mod(floor(k+.5),5.)<.5?1.:0.;
    return vec3((1.-smoothstep(.35,1.25-major*.25,d))*mix(.55,1.,major));
  }
  if(uScene==8){
    // Aurora: three curtains at different distances hang from the top. Far ones sit higher and dimmer; the nearest is tallest
    // and brightest. Each folds slowly and is brightest along its lower hem, fading upward. The rays are set per character
    // column, so the curtains read as vertical strokes at any stage size, from a small card to a phone.
    float tt=t*.05,a=0.,cw=uCell.x/uResolution.x;
    float col=floor(uv.x/cw+.5);
    for(int n=0;n<3;n++){
      float f=float(n),near=f/2.;
      float x=p.x*(1.3-near*.4)+f*3.7;
      float hem=-.28+near*.3+.16*sin(x*1.3+tt*(.9+f*.25)+f*2.)+.045*sin(x*3.4-tt*1.5+f);
      float d=hem-p.y;
      float body=d>0.?exp(-d/(.14+near*.26))*(.45+.55*exp(-d/.03)):exp(-d*d/.0002);
      float fold=.5+.5*sin(x*2.1+tt*.9+f*1.7+.7*sin(x*.8-tt*.6));
      float ray=mix(hash(vec2(col,f*7.1)),noise(vec2(col*.18+f*9.,tt*.7+f)),.55);
      float layer=clamp(body*(.1+.9*fold*fold)*(.2+.8*ray)*(.4+near*.6)*4.2,0.,1.);
      a=1.-(1.-a)*(1.-layer);
    }
    return vec3(smoothstep(.12,.9,a));
  }
  if(uScene==9){
    // Ripple: still water. Drops land here and there, each a few rings that widen and fade; the pointer drops its own.
    float tone=0.,g=.72;
    vec2 q=p/g,id=floor(q);
    for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){
      vec2 c=id+vec2(i,j),h=vec2(hash(c),hash(c+7.3));
      float period=5.+h.x*5.,age=fract(t*.3/period*4.+h.y);
      vec2 at=(c+.2+.6*h)*g;
      float d=length(p-at),r=age*.62;
      float rings=max(0.,cos((d-r)*34.))*exp(-pow((d-r)/.11,2.));
      tone+=rings*pow(1.-age,1.8)*smoothstep(0.,.06,age)*(.7+.3*h.x);
    }
    return vec3(clamp(tone*1.25,0.,1.));
  }
  if(uScene==10){
    // Halo: a slow breathing corona that frames the content, its rays turning. The ring fits the stage: wide on a desktop
    // hero, tall on a phone, so the whole halo stays on screen; the middle stays empty for a headline.
    vec2 r=vec2(min(.46,aspect*.4),min(.34,.36/max(aspect,.01)*.5+.2));
    vec2 e=p/r;
    float d=length(e),a=atan(e.y,e.x),tt=t*.07,k=min(r.x,r.y);
    float breathe=1.+.04*sin(tt*3.1);
    float rays=.5+.5*noise(vec2(a*3.2+tt,tt*.5))*(.6+.4*noise(vec2(a*7.-tt*1.2,3.+tt*.4)));
    float s=(d-breathe)*k;
    float rim=exp(-pow(s/.03,2.));
    float corona=exp(-max(0.,s)/(.1+.08*rays))*smoothstep(-.04,.015,s)*rays*smoothstep(.36,.12,s);
    return vec3(clamp(rim*(.55+.45*rays)+corona*.85,0.,1.));
  }
  if(uScene==11){
    // Interference: two ring grids from slowly orbiting centres. Where they cross, broad moire bands open and close.
    float tt=t*.05;
    vec2 a=vec2(-.3+.12*sin(tt),.07*cos(tt*1.3)),b=vec2(.3+.1*cos(tt*.8),-.06*sin(tt*1.1));
    float f=6.2831853/max(px*4.6,.004);
    float m=cos(length(p-a)*f)+cos(length(p-b)*f);
    return vec3(smoothstep(.7,2.,m));
  }
  if(uScene==12){
    // Mesh: four soft lights on slow Lissajous paths, a gradient mesh written in characters.
    float tt=t*.07,m=0.;
    for(int n=0;n<4;n++){
      float f=float(n)*1.7;
      vec2 c=vec2(.66*sin(tt*(.7+f*.13)+f),.34*cos(tt*(.9-f*.07)+f*1.3));
      float s=.3+.07*sin(tt+f);
      m+=exp(-dot(p-c,p-c)/(s*s))*(.8-float(n)*.1);
    }
    return vec3(smoothstep(.06,1.1,m));
  }
  if(uScene==13){
    // Cascade: streaks fall in three depths. Far ones are frequent, faint, short and slow; near ones rare, long, bright and
    // quick. Each has a bright head and a tail that fades behind it, and a column can carry two streaks at once.
    float tone=0.,cw=uCell.x/uResolution.x,ch=uCell.y/uResolution.y;
    float col=floor(uv.x/cw+.5);
    for(int n=0;n<3;n++){
      float f=float(n);
      for(int k=0;k<2;k++){
        float seed=f*13.1+float(k)*41.7,h=hash(vec2(col,seed));
        if(h<1.-(.5-f*.15))continue;
        float speed=(.045+f*.07)*(.75+.5*hash(vec2(col,seed+2.)));
        float tail=.12+f*.16,y=fract(t*speed+hash(vec2(col,seed+5.)))*(1.+tail*2.)-tail;
        float d=y-uv.y;
        if(d<0.||d>tail)continue;
        float head=d<ch*1.2?1.:0.;
        tone=max(tone,max(head*(.55+f*.22),pow(1.-d/tail,1.7)*(.28+f*.3)));
      }
    }
    return vec3(clamp(tone,0.,1.));
  }
  if(uScene==14){
    // Constellation: points wander in their own cells; neighbours close enough are linked by fine lines. Each point is a
    // bright core in a soft halo, so it reads at card size as well as full width.
    float g=.23,tt=t*.18;
    vec2 q=p/g,id=floor(q);
    vec2 pts[9];
    for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){
      vec2 c=id+vec2(i,j);
      float h=hash(c),k=hash(c+3.7);
      pts[(j+1)*3+i+1]=c+.5+.36*vec2(sin(tt*(.6+h)+h*6.28),cos(tt*(.5+k)+k*6.28));
    }
    float line=0.,star=0.,lw=max(px/g,.02);
    for(int n=0;n<9;n++){
      vec2 e=q-pts[n];
      float d2=dot(e,e),tw=.8+.2*sin(tt*3.+float(n)*1.7);
      star=max(star,max(exp(-d2/(lw*lw*1.6)),.38*exp(-d2/(lw*lw*7.)))*tw);
      for(int m=n+1;m<9;m++){
        vec2 a=pts[n],ba=pts[m]-a;
        float len=length(ba);
        if(len>1.35)continue;
        float hh=clamp(dot(q-a,ba)/dot(ba,ba),0.,1.);
        float d=length(q-a-ba*hh);
        line=max(line,(1.-smoothstep(lw*.3,lw*.75,d))*smoothstep(1.35,.6,len)*.72);
      }
    }
    return vec3(clamp(max(line,star),0.,1.));
  }
  return vec3(0.);
}
// The source's brightness to the field's tone: levels, contrast and brightness, gamma, invert.
float transfer(float tone){
  vec2 levels=uLevelsFromMap>.5?texelFetch(uLevelMap,ivec2(0),0).rg:uLevels;
  tone=clamp((tone-levels.x)/max(levels.y-levels.x,.01),0.,1.);
  tone=clamp((tone-.5)*uContrast+.5+uBrightness,0.,1.);
  tone=pow(tone,1./uGamma);
  return uInvert>.5?1.-tone:tone;
}
// Hover scope: 1 where the pointer response may act. The map holds the source's soft subject coverage in alpha.
float hoverScope(vec2 uv){
  if(uScopeMode<.5||uScene!=0)return 1.;
  vec2 s=uv*uSourceMap.xy+uSourceMap.zw;
  vec4 scope=texture(uScope,clamp(s,0.,1.));
  // Red set: a source with no subject to key (measured on the GPU), where every scope acts everywhere.
  if(scope.r>.5)return 1.;
  float c=(s.x<0.||s.y<0.||s.x>1.||s.y>1.)?0.:scope.a;
  return uScopeMode<1.5?c:1.-c;
}
void main(){
  vec2 cell=floor(gl_FragCoord.xy);
  vec2 uv=(cell+.5)*uCell/uResolution;
  float aspect=uResolution.x/uResolution.y;
  float hs=hoverScope(uv);
  vec4 fluid=vec4(0.);
  // lift: signed tone change. The solver's flow brightens one side of each eddy and opens the other into gaps.
  float lift=0.,wake=0.,bend=1.,swirl=0.,speed=0.;
  if(uFluidOn>.5){
    vec4 raw=texture(uFluid,vec2(uv.x,1.-uv.y));
    if(uFluidMode>.5){
      vec2 v=raw.xy*uFluidTexel*vec2(aspect,1.)*hs;
      fluid=vec4(v,0.,1.);
      swirl=clamp(dot(v,vec2(.4,.65))*uGlow*.32,-.65,.65);
      speed=clamp(length(v)*uGlow*.055,0.,.38);
      bend=.4;
    } else {
      fluid=decodeFluid(raw);
      fluid.xyz*=hs;
      wake=clamp(fluid.z*uGlow,0.,1.);
      lift=wake*.55;
    }
  }
  vec2 drift=uDrift*.006*vec2(sin(uv.y*5.3+uTime*.6),cos(uv.x*4.1-uTime*.5));
  vec2 sampleAt=uv-vec2(fluid.x/aspect,-fluid.y)*uRefraction*bend+drift;
  float keep=0.;
  if(uClearMapOn>0.){
    // Text-shaped clear map: quiet right behind the content, and the field leans away from its edges so it flows round them.
    keep=texture(uClearMap,uv).r;
    vec2 t=uClearTexel*1.5;
    vec2 g=vec2(texture(uClearMap,uv+vec2(t.x,0.)).r-texture(uClearMap,uv-vec2(t.x,0.)).r,texture(uClearMap,uv+vec2(0.,t.y)).r-texture(uClearMap,uv-vec2(0.,t.y)).r);
    sampleAt+=g*vec2(1./aspect,1.)*uClearBend;
  }
  float spot=0.;
  if(uHoverMode==4||uHoverMode==5){
    vec2 d=(uv-uLight.xy)*vec2(aspect,1.);
    float q2=dot(d,d)/(uLightRadius*uLightRadius*2.2);
    // Loupe: flat-topped zoom with a soft rim. Reveal: a soft spot in the source's colours.
    if(uHoverMode==4) sampleAt-=(uv-uLight.xy)*exp(-q2*q2)*.45*uLight.z*min(1.,uLightGain*1.6)*hs;
    else spot=exp(-q2*1.6)*uLight.z*min(1.,uLightGain*1.6)*hs;
  }
  vec3 rgb,glow=vec3(0.);
  float sub[15];float subMean=-1.,subLo=0.,subHi=0.;
  if(uScene==0){
    vec2 s=sampleAt*uSourceMap.xy+uSourceMap.zw;
    bool inside=!(s.x<0.||s.y<0.||s.x>1.||s.y>1.);
    rgb=inside?textureLod(uSource,s,uLod).rgb:vec3(0.);
    if(uShapeOn>.5){
      vec2 cu=uCell/uResolution;
      subMean=0.;subLo=1.;subHi=0.;
      for(int j=0;j<5;j++)for(int i=0;i<3;i++){
        vec2 o=(vec2((float(i)+.5)/3.,(float(j)+.5)/5.)-.5)*cu,ss=(sampleAt+o)*uSourceMap.xy+uSourceMap.zw;
        float v=(ss.x<0.||ss.y<0.||ss.x>1.||ss.y>1.)?transfer(0.):transfer(dot(textureLod(uSource,ss,uShapeLod).rgb,vec3(.2126,.7152,.0722)));
        sub[j*3+i]=v;subMean+=v;subLo=min(subLo,v);subHi=max(subHi,v);
      }
      subMean/=15.;
    }
    if(uBackdrop>0.){
      vec2 b=(uv-vec2(fluid.x/aspect,-fluid.y)*uRefraction*bend*.5)*uSourceMap.xy+uSourceMap.zw;
      glow=(b.x<0.||b.y<0.||b.x>1.||b.y>1.)?vec3(0.):textureLod(uSource,b,uLod+3.).rgb*uBackdrop;
    }
  } else rgb=generated(sampleAt,aspect);
  float tone=transfer(dot(rgb,vec3(.2126,.7152,.0722)));
  // Shape sampling takes its tone from its parts, so the character's ink matches the cell's.
  if(subMean>=0.)tone=subMean;
  float flick=0.,trailFold=0.;
  // Reveal: under the spot the characters take the source's own colour and a little more ink.
  if(spot>0.)lift=spot*.22;
  if(uHoverMode==2){
    // Lantern: a soft light and its fading tail lift the characters they pass. Nothing moves the image.
    vec2 ap=vec2(aspect,1.),d=(uv-uLight.xy)*ap;
    float r2=uLightRadius*uLightRadius,glowL=uLight.z*exp(-dot(d,d)/r2);
    for(int i=0;i<12;i++){vec2 e=(uv-uTrail[i].xy)*ap;glowL+=uTrail[i].z*exp(-dot(e,e)/(r2*.55));}
    glowL=min(glowL,1.)*hs;
    float grain=fract(sin(dot(cell,vec2(12.9898,78.233)))*43758.5453);
    lift=glowL*uLightGain*(.7+.6*grain);
    wake=glowL*.4;
    // A few letters at the light's rim step up the ramp and back, as if being retyped.
    flick=uFlicker*step(.9,fract(grain*13.7+floor(uClock*7.+grain*5.)*.37))*glowL*(1.-glowL)*4.;
  }
  if(uHoverMode==3){
    // Trail: the studio's ink field, as a 16-bit density. Sparse marks fill in, dense marks open up.
    vec4 ink=texture(uTrailMap,uv);
    float density=(ink.r*65280.+ink.g*255.)/65535.*uTrailAmount;
    float t=clamp(density/.38,0.,1.);
    trailFold=t*t*(3.-2.*t)*hs;
  }
  if(uFluidMode>.5&&uHoverMode==1){
    // Dark ground: any motion lights the characters. Lit ground: the flow lights one side of each eddy and opens the other.
    // A little cell-to-cell grain keeps the lit area a shimmer of letters rather than a solid block.
    float grain=fract(sin(dot(cell,vec2(12.9898,78.233)))*43758.5453);
    lift=mix(abs(swirl)*.5+speed,swirl+speed*.35,smoothstep(.12,.55,tone))*(.65+.7*grain);
    wake=clamp(lift*1.6,0.,1.);
  }
  // The resting tone, before the pointer's response: a clear zone may quiet the one and keep part of the other.
  float calm=tone;
  tone=clamp(tone+lift,0.,1.);
  tone+=(1.-2.*tone)*trailFold;
  // Pulses: rings sent by the interface (field.pulse()), e.g. on a save or a notification.
  for(int i=0;i<4;i++){
    if(uPulse[i].w<=0.)continue;
    float dist=length((uv-uPulse[i].xy)*vec2(aspect,1.)),front=uPulse[i].z*.95;
    float ring=exp(-pow((dist-front)/.1,2.))*uPulse[i].w*exp(-uPulse[i].z*.85);
    tone=clamp(tone+ring*.85,0.,1.);
  }
  if(uTapOn>0.){
    // A surface tap: a signed lift (16 bits) and a glint, worked out on the CPU over the photo's own medium.
    vec4 tap=texture(uTapMap,uv);
    float lift=(tap.r*65280.+tap.g*255.)/65535.*2.-1.;
    tone=clamp(tone+(lift*1.25+tap.b)*uTapOn,0.,1.);
  }
  tone*=1.-uVignette*smoothstep(.35,1.05,length((uv-.5)*vec2(min(aspect,1.8),1.)*2.));
  if(uClearMapOn>0.)tone*=1.-uClearMapOn*smoothstep(0.,1.,keep);
  if(uClear.z>0.){
    // Clear zone: the field fades out around content so text above it stays readable.
    vec2 half_=uClear.zw*.5*vec2(aspect,1.),q=(uv-uClear.xy-uClear.zw*.5)*vec2(aspect,1.);
    float dz;
    if(uClearShape>.5){vec2 e=abs(q)-half_;dz=length(max(e,0.))+min(max(e.x,e.y),0.);}
    else dz=(length(q/max(half_,vec2(1e-4)))-1.)*min(half_.x,half_.y);
    float keepZone=smoothstep(0.,uClearFeather,dz);
    tone=calm*keepZone+(tone-calm)*mix(keepZone,1.,uClearPointer);
  }
  // Blend: a shade between two characters takes the upper one in the share of cells a 4x4 Bayer pattern gives it.
  float level=tone*(uCount-1.),upper=fract(level)>=.5?1.:0.;
  if(uBlend>.5&&tone>.02&&tone<.98){
    ivec2 q=ivec2(mod(gl_FragCoord.xy,4.));
    upper=fract(level)>(BAYER[q.y*4+q.x]+.5)/16.?1.:0.;
  }
  if(subMean>=0.&&uOrder<.5&&tone>.008){
    // Shape: among the characters near the cell's tone, the one whose ink in each part best matches the cell's parts after the
    // hovers' lift. Each glyph's ink is scaled to its place on the ramp, so shape decides among glyphs and the ramp keeps the tone.
    float n=uCount-1.,d=tone-subMean,best=1e9,c0=floor(tone*n+.5);
    upper=0.;
    level=c0;
    // A cell without an edge in it keeps the character its tone gives: shape only decides where there is shape to follow.
    if(subHi-subLo>=uShapeGate)for(int k=-6;k<=6;k++){
      float g=c0+float(k);
      if(abs(float(k))>uShapeWindow||g<1.||g>n)continue;
      float r=g/n,scale=r/max(texelFetch(uShapes,ivec2(15,int(g)),0).r,.004),e=0.;
      for(int i=0;i<15;i++){float q=clamp(sub[i]+d,0.,1.)-texelFetch(uShapes,ivec2(i,int(g)),0).r*scale;e+=q*q;}
      e=e/15.+uShapeTone*(tone-r)*(tone-r);
      if(e<best){best=e;level=g;}
    }
  }
  float index=min(uCount-1.,floor(level)+upper+(flick>.5&&tone>.02?1.:0.));
  if(uOrder>1.5){
    // Scatter order: each cell keeps one character picked from the charset by a hash of its place, and the tone sets how
    // strongly it shows rather than which character it is, so a field of letters brightens and fades like a lit screen.
    index=tone>.008?1.+min(uCount-2.,floor(hash(cell*.731+vec2(19.17,3.71))*(uCount-1.))):0.;
  } else if(uOrder>.5){
    // Text order: the charset after its blank is read in sequence along each row, each row a few letters on, so words stay
    // legible. Every letter is there; the tone sets how strongly it shows, so the words fade out toward the field's quiet edges.
    float n=max(1.,uCount-1.);
    index=tone>.015?1.+mod(cell.x+cell.y*(floor(n*.38)+1.),n):0.;
    if(uWordCount>.5&&tone>.015){
      // One word a row, repeated with a space between, rows taking the words in turn and each a few letters along.
      int k=int(mod(cell.y,uWordCount));
      vec2 word=uWords[0];
      for(int i=1;i<8;i++)if(i==k)word=uWords[i];
      float at=mod(cell.x+cell.y*3.,word.y+1.);
      index=at<word.y?word.x+at:0.;
    }
  }
  vec3 hue=rgb/max(max(rgb.r,rgb.g),max(rgb.b,.03));
  hue=mix(vec3(dot(hue,vec3(.2126,.7152,.0722))),hue,uSaturation);
  vec3 base=uRampCount>1.5?rampAt(tone):uInk;
  vec3 ink=mix(base*mix(1.,.3+.7*tone,uRampCount>1.5?0.:uShade),clamp(hue*(.38+.62*tone),0.,1.),uSourceColor);
  // Scatter, text and inlay carry the tone in the ink's strength, which the pixel pass reads back as opacity or tile shade.
  if(uOrder>1.5||(uOrder>.5&&uMark==0)||uMark==17)ink=mix(uInk,hue,uSourceColor)*tone;
  vec3 lifted=uHighlightAuto>.5?ink/max(max(ink.r,ink.g),max(ink.b,.06)):uHighlight;
  ink=mix(ink,lifted,wake*.7);
  if(spot>0.)ink=mix(ink,clamp(rgb/max(max(rgb.r,rgb.g),max(rgb.b,.08))*(.45+.55*tone),0.,1.),spot);
  float underAlpha=max(uBackground.a,min(1.,max(glow.r,max(glow.g,glow.b))));
  vec3 under=min(uBackground.rgb*uBackground.a+glow,vec3(underAlpha));
  // Glyphs keep their atlas index, exact in 8 bits; the other marks keep the tone, and empty where the charset is blank.
  outInk=vec4(ink,uMark==0||uMark==17?index/255.:uMark==1?(tone>.003?tone:0.):index>0.?max(tone,1./255.):0.);
  outUnder=vec4(under,underAlpha);
  // Highlights carry most of the light, as a lens blooms: the tone squared, so mid tones glow a little and shadows not at all.
  float lit=outInk.a>0.?tone*tone:0.;
  outGlow=vec4(ink*lit,lit);
}`)(e),r=rs(t);if(!r)return n;let o=(c,l,f,u=!1)=>{let h=c.indexOf(l);if(h<0||c.indexOf(l,h+1)>=0)throw new Error(`The cell pass lost its effect anchor: ${l}`);return u?c.slice(0,h)+f+c.slice(h):c.slice(0,h+l.length)+f+c.slice(h+l.length)},i=o(n,"void main(){",`${r.declarations}
`,!0);return i=o(i,"float aspect=uResolution.x/uResolution.y;",`
  vec2 pointer=uFxPointer.xy;float pointerOn=uFxPointer.z,motion=uFxPointer.w,time=uFxTime;
  vec3 fxInk=vec3(0.);float fxInkAmount=0.,fxGlyph=0.;`),i=o(i,`+drift;
`,`${r.displace}
`),i=o(i,"  tone*=1.-uVignette*",`${r.shade}
  tone=clamp(tone,0.,1.);
`,!0),i=o(i,"+(flick>.5&&tone>.02?1.:0.));",`
  if(tone>.008)index=clamp(index+floor(fxGlyph+.5),tone>.008?1.:0.,uCount-1.);`),i=o(i,"ink=mix(ink,lifted,wake*.7);",`
  ink=mix(ink,clamp(fxInk,0.,1.),clamp(fxInkAmount,0.,1.));`),i},os=`#version 300 es
precision highp float;
precision highp sampler2D;
uniform sampler2D uAtlas, uCells, uUnder;
uniform vec2 uResolution, uCell, uPitch;
uniform float uColumns, uDotScale, uSourceColor;
uniform vec2 uDir;
uniform int uMark;
// Inlay accents: share of tiles, letter shuffle span, a seed that steps a few times a second, charset length.
uniform vec4 uInlay;
// Line marks: pitch in cell heights, weight, the share of cells that sparkle.
uniform vec4 uLine;
uniform vec4 uFade;
// Finishing passes: bloom amount and radius in cells, scanlines, grain; chromatic split, curvature, time, rows per scanline pair.
uniform vec4 uPost, uPost2;
uniform sampler2D uGlow;
out vec4 outColor;
const float BAYER[16]=float[16](0.,8.,2.,10.,12.,4.,14.,6.,3.,11.,1.,9.,15.,7.,13.,5.);
uniform vec3 uRamp[6];
uniform float uRampCount;
// The gradient map: the tone run through the ramp's stops, evenly spaced, faintest first.
vec3 rampAt(float t){
  float x=clamp(t,0.,1.)*(uRampCount-1.);
  int i=int(min(floor(x),uRampCount-2.));
  vec3 a=uRamp[0],b=uRamp[1];
  for(int k=1;k<5;k++)if(k==i){a=uRamp[k];b=uRamp[k+1];}
  return mix(a,b,clamp(x-float(i),0.,1.));
}
// The Studio's print defaults: roughness .35, seed 7, registration .2 and its coral second ink. The screen angle is uDir (-35deg).
const float ROUGH=.35,SEED=7.;
const vec3 SECOND=vec3(.925,.404,.322);
float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
// Coverage of a signed distance given in device pixels.
float cover(float d){return clamp(.5-d,0.,1.);}
float box(vec2 p,vec2 lo,vec2 hi){vec2 a=clamp(p-lo,0.,1.)*clamp(hi-p,0.,1.);return a.x*a.y;}
float disc(vec2 p,vec2 c,float r){return r>.05?cover(length(p-c)-r):0.;}
float ellipse(vec2 p,vec2 c,vec2 r,float a){vec2 d=p-c;d=vec2(cos(a)*d.x+sin(a)*d.y,-sin(a)*d.x+cos(a)*d.y);float k=length(d/r);return cover((k-1.)*min(r.x,r.y));}
// World-anchored parallel cuts across direction d: period and width in cell heights, so lines run on from cell to cell.
float cuts(vec2 w,vec2 d,float period,float width,float px){
  if(width<=0.)return 0.;
  float proj=dot(vec2(-d.y,d.x),w);
  return cover((abs(fract(proj/period+.5)-.5)*period-width*.5)*px);
}
// Lays an ink over what is already down, multiplying where they overlap, as transparent inks do on paper.
void lay(inout vec3 rgb,inout float a,vec3 c,float k){
  float next=a+k*(1.-a);
  rgb=next>0.?(rgb*a*(1.-k)+mix(c,rgb*c,a)*k)/next:c;
  a=next;
}
vec4 drawAt(vec2 frag){
  vec2 DIR=uDir;
  // The pitch is the atlas cell, or a fractional one under cellFit 'fill', where each glyph sits centred in its stretched cell.
  vec2 cell=floor(frag/uPitch);
  vec4 ink=texelFetch(uCells,ivec2(cell),0),under=texelFetch(uUnder,ivec2(cell),0);
  vec2 local=frag-cell*uPitch;
  float coverage;
  vec3 rgb=ink.rgb;
  // Scatter and inlay: the cell's strength, read back from its ink, and the ink itself at full strength.
  float strength=1.;
  if(uFade.w>.5){
    float top=max(rgb.r,max(rgb.g,rgb.b));
    strength=uSourceColor>.5?top:clamp(top/max(max(uFade.r,max(uFade.g,uFade.b)),.004),0.,1.);
    rgb=uSourceColor>.5?rgb/max(top,.004):uFade.rgb;
  }
  if(uMark==0||uMark==17){
    float index=floor(ink.a*255.+.5);
    // Inlay shuffle: every tiled cell takes a letter from the upper charset, traded for a neighbour a few times a second, so a
    // tiled body flickers through its letters rather than banding by tone; the tile's shade still carries the tone.
    float hs=hash(cell*.917+uInlay.z*1.37);
    if(uMark==17&&uInlay.y>0.&&index>0.&&(index>=uInlay.w*.62||strength>=.2))index=clamp(max(index,ceil(uInlay.w*.62)+1.)+floor((hs-.5)*(2.*uInlay.y+1.)),ceil(uInlay.w*.62),uInlay.w-1.);
    ivec2 tile=ivec2(int(mod(index,uColumns)),int(floor(index/uColumns)));
    vec2 texel=floor(local-floor((uPitch-uCell)*.5));
    coverage=all(greaterThanEqual(texel,vec2(0.)))&&all(lessThan(texel,uCell))?texelFetch(uAtlas,tile*ivec2(uCell)+ivec2(texel),0).a:0.;
    if(uMark==17){
      // Inlay: a gapped tile in the ink, lighter the denser the cell, with its character set into it in a darker shade. Faint
      // cells keep only the character, so a shape's edge frays into specks; empty cells show a hairline grid.
      vec2 p=local+.5;
      float gap=max(1.,floor(min(uPitch.x,uPitch.y)*.08+.5));
      float plate=index>0.?smoothstep(.2,.32,strength)*box(p,vec2(0.),uPitch-gap):0.;
      // Tile and letter are the ink at two strengths over whatever ground lies below, so the inlay reads on light and dark pages:
      // the tile strengthens with the tone and the letter is cut back toward the ground.
      float face=(.18+.8*smoothstep(.05,.8,strength))*plate;
      // With shuffle on, tiles also vary a little in shade, as worn inlay does.
      if(uInlay.y>0.)face*=.8+.34*hs;
      float speck=coverage*min(1.,strength*6.)*(1.-plate);
      float grid=index>0.?0.:(1.-box(p,vec2(0.),uPitch-1.))*.035;
      float a=mix(face,face*.22,coverage*plate)+speck;
      // Accents: a few lit tiles carry a coloured letter, a tinted tile or a white glint, picked afresh with the seed.
      float ha=hash(cell*1.31+uInlay.z*.71+vec2(7.3,1.9));
      if(plate>0.&&ha<uInlay.x){
        float pick=hash(cell+uInlay.z*2.11+vec2(3.1,8.7));
        vec3 hue=pick<.16?vec3(.86,.27,.27):pick<.3?vec3(.92,.55,.2):pick<.42?vec3(.9,.78,.25):pick<.58?vec3(.35,.72,.38):pick<.72?vec3(.3,.72,.8):pick<.84?vec3(.32,.42,.92):vec3(.66,.42,.86);
        float kind=ha/uInlay.x;
        if(kind<.55){float k=coverage*plate;rgb=mix(rgb,hue,k);a=mix(a,1.,k);}
        else if(kind<.88){rgb=mix(rgb,hue,.55);}
        else{float k=coverage*plate;rgb=mix(rgb,vec3(1.),1.-k);a=mix(max(a,.96),face*.3,k);}
      }
      coverage=a>0.?a:grid;
    } else coverage*=strength;
  } else if(uMark==1){
    // Halftone: dot area follows tone, so midtones read true; edges are antialiased to one device pixel.
    float r=sqrt(ink.a)*min(uPitch.x,uPitch.y)*.5*uDotScale;
    coverage=ink.a>.003?clamp(r-length(local-uPitch*.5)+.5,0.,1.):0.;
  } else if(ink.a<=0.){
    coverage=0.;
  } else {
    float tone=ink.a,side=min(uPitch.x,uPitch.y);
    vec2 q=local/uPitch,c=uPitch*.5,p=local+.5;
    // Tiles fade with the tone in one ink, as the Studio's do; in source colour the colour already carries it.
    float fade=uSourceColor>.5?1.:tone,gap=max(.5,uPitch.x*.06),grain=hash(cell+SEED);
    vec2 w=(cell+q)*uPitch/uPitch.y;
    if(uMark==2)coverage=fade;
    else if(uMark==3)coverage=box(p,vec2(0.),uPitch-gap)*fade;
    else if(uMark==4){
      // Lego: a gapped brick, lit from above, with a raised stud ringed by its shadow.
      coverage=box(p,vec2(0.),uPitch-gap)*fade;
      rgb*=1.06-.14*q.y;
      float r=side*.28,d=length(local-c)-r,lit=clamp(dot(c-local,vec2(.6,.8))/r,-1.,1.);
      rgb=mix(rgb,mix(rgb,vec3(1.),.2+.12*lit),cover(d));
      rgb=mix(rgb,rgb*.72,cover(abs(d)-max(.5,side*.04)));
    } else if(uMark==5){
      // Voxel: an isometric cube; top, left and right faces at full, .72 and .42 strength.
      float h=.5*abs(q.x-.5);
      coverage=cover(-min(q.y-h,1.-h-q.y)*uPitch.y)*cover(-min(q.x,1.-q.x)*uPitch.x);
      coverage*=mix(q.x<.5?.72:.42,1.,cover((q.y-(.5-h))*uPitch.y))*fade;
    } else if(uMark==6){
      // Disco: a gapped mirror tile, its upper facet catching light and its lower in shade.
      coverage=box(p,vec2(0.),uPitch-gap)*fade;
      rgb=q.y<.35?mix(rgb,vec3(1.),.1+grain*.25):q.y>.65?rgb*.75:rgb;
    } else if(uMark==18){
      // Tick: a printed glow. A smooth wash carries the light; over it every cell holds one short upright tick whose strength
      // steps through four levels by a 4x4 ordered threshold, so the mid tones read as a crisp dither of ticks that brightens
      // toward the light and melts into the wash at its core. With a ramp the wash runs through it and the ticks sit a step up.
      ivec2 b=ivec2(mod(cell,4.));
      float th=(BAYER[b.y*4+b.x]+.5)/16.;
      float tw=max(1.,floor(uPitch.x*.28+.5)),tl=max(2.,floor(uPitch.y*.46+.5));
      vec2 lo=floor(c-vec2(tw,tl)*.5);
      float bar=box(p,lo,lo+vec2(tw,tl));
      float lvl=clamp(floor(tone*4.+th)/4.,0.,1.);
      float melt=1.-smoothstep(.7,.96,tone);
      float at=bar*melt*(.42+.58*lvl);
      bool ramped=uRampCount>1.5&&uSourceColor<.5;
      float aw=ramped?pow(smoothstep(.08,.88,tone),1.4):tone*tone*.92;
      vec3 W=ramped?rampAt(tone):rgb,T=ramped?rampAt(min(1.,lvl+.38)):rgb;
      float a=at+aw*(1.-at);
      rgb=a>0.?(T*at+W*aw*(1.-at))/a:W;
      coverage=a;
    } else if(uMark==19){
      // Bayer: one gapped square a cell, on or off by a 4x4 ordered threshold at two strengths, so a picture steps through
      // empty, half and full squares in the brand's tones, as pixel-dithered art does.
      ivec2 b=ivec2(mod(cell,4.));
      float th=(BAYER[b.y*4+b.x]+.5)/16.,g=max(1.,floor(min(uPitch.x,uPitch.y)*(1.-uDotScale)+.5));
      float lvl=tone>.5+th*.5?1.:tone>th*.5?.5:0.;
      // An empty cell keeps a small faint square, so the ground reads as a dot grid that the picture fills.
      vec2 d=floor(c-max(1.,floor(min(uPitch.x,uPitch.y)*.3))*.5);
      coverage=lvl>0.?box(p,vec2(0.),uPitch-g)*lvl:box(p,d,d+max(1.,floor(min(uPitch.x,uPitch.y)*.3)))*.35;
    } else if(uMark==7){
      // Dither: an ordered 4x4 Bayer screen at about five dots a cell, lit where the cell's tone passes the threshold.
      ivec2 b=ivec2(mod(floor(frag/max(1.,floor(side/5.))),4.));
      coverage=tone>(BAYER[b.y*4+b.x]+.5)/16.?1.:0.;
    } else if(uMark==8){
      // Hex: a flat-topped hexagon filling the cell.
      vec2 h=abs((local-c)/(uPitch*.49));
      coverage=cover(max(h.y-.866,h.x*.866+h.y*.5-.866)*side*.49)*fade;
    } else if(uMark==9){
      // LED: a round lamp with a soft halo and a specular glint, separated by an unlit matrix.
      float r=side*.39,d=length(local-c);
      coverage=max(cover(d-r),.3*exp(-pow(max(0.,d-r)/(side*.12),2.)))*fade;
      rgb=mix(rgb,vec3(1.),.35*disc(local,uPitch*vec2(.43,.4),side*.11));
    } else if(uMark==10){
      // CMYK: the cell's hue separated into offset cyan, magenta and yellow dots, each sized by its share of the tone. The
      // key screen carries the neutral share in the ink's own lightness, since a light ink on a dark page has no black.
      float top=max(rgb.r,max(rgb.g,rgb.b)),low=min(rgb.r,min(rgb.g,rgb.b));
      vec3 cmy=(top-rgb)/max(top,.001);
      float a=0.;vec3 col=vec3(1.);
      lay(col,a,vec3(top),disc(local,c,side*.48*sqrt(tone*low/max(top,.001))));
      lay(col,a,vec3(0.,1.,1.),disc(local,uPitch*vec2(.36,.36),side*.48*sqrt(tone*cmy.x)));
      lay(col,a,vec3(1.,0.,1.),disc(local,uPitch*vec2(.64,.36),side*.48*sqrt(tone*cmy.y)));
      lay(col,a,vec3(1.,1.,0.),disc(local,uPitch*vec2(.5,.66),side*.48*sqrt(tone*cmy.z)));
      rgb=col;coverage=a;
    } else if(uMark==11||uMark==16){
      // Stipple and pointillism: four jittered marks a cell, their size following the tone.
      coverage=0.;vec3 col=rgb;
      for(int m=0;m<4;m++){
        vec2 o=vec2(float(m%2),float(m/2));
        float j=hash(cell*2.+o+SEED),jy=hash(cell+o*11.+SEED+1.);
        vec2 at=((o+.5)/2.+(vec2(j,jy)-.5)*ROUGH*.28)*uPitch;
        float r=min(min(min(at.x,uPitch.x-at.x),min(at.y,uPitch.y-at.y)),side*min(.245,.21*sqrt(tone)*(1.-ROUGH*j*.35)));
        float k=uMark==11?disc(local,at,r):ellipse(local,at,vec2(r,r*.64),j*3.14159);
        if(uMark==16&&k>coverage)col=uSourceColor>.5?clamp(rgb+(j-.5)*ROUGH*.25*vec3(1.,-.4,-1.),0.,1.):rgb*(1.+(j-.5)*ROUGH*.5);
        coverage=max(coverage,k);
      }
      rgb=col;
    } else if(uMark==12||uMark==13){
      // Engraving and crosshatch: parallel cuts whose weight follows the tone; crossings join only in the darker tones.
      float cv=tone*(1.-ROUGH*grain*.3),px=uPitch.y,P=uLine.x,W=uLine.y*.72*P;
      coverage=cuts(w,DIR,P,min(.94*P,W*cv),px);
      if(uMark==13){
        coverage=max(coverage,cuts(w,vec2(-DIR.y,DIR.x),P,min(.94*P,W*max(0.,cv*1.5-.3)),px)*step(.2,cv));
        coverage=max(coverage,cuts(w,normalize(DIR+vec2(-DIR.y,DIR.x)),P,min(.94*P,W*max(0.,cv*2.-1.2)),px)*step(.6,cv));
      }
      // Sparkle: now and then a lit cell catches a small bright square, picked afresh a few times a second.
      if(uLine.z>0.&&tone>.2&&hash(cell*1.7+uInlay.z*.53)<uLine.z){float sq=max(1.,floor(side*.3+.5));vec2 lo=floor(c-sq*.5);float k=box(p,lo,lo+sq);coverage=max(coverage,k);rgb=mix(rgb,vec3(1.),k*.6);}
    } else if(uMark==14){
      // Woodblock: broad carved bands in five stepped weights, their edges wavering along the grain.
      float cv=ceil(tone*(1.-ROUGH*grain*.3)*5.)/5.,width=min(.94,.72*cv);
      float proj=dot(vec2(-DIR.y,DIR.x),w),line=floor(proj+.5),along=dot(DIR,w);
      float cut=sin(along*5.3+line*1.9+SEED)*.5+sin(along*13.1+line)*.25;
      coverage=cover((abs(proj-line)-width*.5*(1.+ROUGH*cut*.5))*uPitch.y);
    } else if(uMark==15){
      // Risograph: two offset screens, the main ink and the coral second ink, misregistered along the screen angle.
      float split=uSourceColor>.5?clamp(.5+(rgb.r-rgb.b)*.5,0.,1.):.5,r=side*min(.48,.44*sqrt(tone));
      float a=0.;vec3 col=rgb;
      lay(col,a,rgb,disc(local,c,r*sqrt(.35+(1.-split)*.65)));
      lay(col,a,SECOND,disc(local,c+DIR*.2*.38*side,r*sqrt(.3+split*.7)*(1.-ROUGH*hash(cell+SEED+13.)*.3)));
      rgb=col;coverage=a;
    } else coverage=0.;
  }
  return vec4(rgb*coverage+under.rgb*(1.-coverage),coverage+under.a*(1.-coverage));
}
void main(){
  vec2 frag=vec2(gl_FragCoord.x,uResolution.y-gl_FragCoord.y);
  if(uPost2.y>0.){
    // Curvature: the picture bows outward as on a tube, normalised so its corners stay near the frame; outside it is empty.
    vec2 q=frag/uResolution-.5;
    float k=uPost2.y*.5;
    q=q*(1.+k*dot(q,q)*vec2(1.,1.))/(1.+k*.5);
    frag=(q+.5)*uResolution;
    if(frag.x<0.||frag.y<0.||frag.x>=uResolution.x||frag.y>=uResolution.y){outColor=vec4(0.);return;}
  }
  vec4 c=drawAt(frag);
  if(uPost2.x>0.){
    // Chromatic split: red and blue drawn a little apart, more toward the edges.
    vec2 q=frag/uResolution-.5,d=q*dot(q,q)*uPost2.x*uResolution.y*.08+normalize(q+1e-5)*uPost2.x*1.5;
    vec4 r=drawAt(clamp(frag+d,vec2(0.),uResolution-1.)),b=drawAt(clamp(frag-d,vec2(0.),uResolution-1.));
    c=vec4(r.r,c.g,b.b,max(c.a,max(r.a,b.a)));
  }
  if(uPost.x>0.){
    // Bloom: the cells' light, blurred through its mip chain at two radii, laid over in screen-like fashion.
    vec2 uv=frag/uPitch/vec2(textureSize(uGlow,0));
    float l=log2(max(uPost.y,.5));
    vec3 g=textureLod(uGlow,uv,l).rgb*.55+textureLod(uGlow,uv,l+1.5).rgb*.45;
    vec3 add=g*uPost.x;
    c.rgb=c.rgb+add*(1.-c.rgb*.5);
    c.a=max(c.a,min(1.,max(add.r,max(add.g,add.b))));
  }
  if(uPost.z>0.){
    // Scanlines: two thin dark bands a text row, as on a tube.
    float s=.5-.5*cos(frag.y*6.2831853*uPost2.w/uPitch.y);
    c.rgb*=1.-uPost.z*.45*s;
  }
  if(uPost.w>0.){
    // Film grain, new each frame, in the drawn light only so a transparent ground stays clear.
    float n=hash(floor(frag)+fract(uPost2.z*7.13)*vec2(91.7,37.3))-.5;
    c.rgb=clamp(c.rgb+n*uPost.w*.22*c.a,0.,1.);
  }
  outColor=c;
}`,ki=new Map;xn=`#version 300 es
precision highp float;
precision highp sampler2D;
uniform vec2 uTexel;
out vec4 outColor;
vec2 here(){return gl_FragCoord.xy*uTexel;}
`,is=xn+`
uniform sampler2D uVelocity;
uniform vec2 uFrom, uTo, uForce;
uniform float uAspect, uRadius;
float segment(vec2 p,vec2 a,vec2 b){vec2 pa=p-a,ba=b-a;float h=clamp(dot(pa,ba)/max(dot(ba,ba),1e-8),0.,1.);return length(pa-ba*h);}
void main(){
  vec2 uv=here(),scale=vec2(uAspect,1.);
  float d=segment(uv*scale,uFrom*scale,uTo*scale);
  outColor=vec4(texture(uVelocity,uv).xy+uForce*exp(-d*d/(uRadius*uRadius)),0.,1.);
}`,ls=xn+`
uniform sampler2D uVelocity;
void main(){
  vec2 uv=here();
  float l=texture(uVelocity,uv-vec2(uTexel.x,0.)).y,r=texture(uVelocity,uv+vec2(uTexel.x,0.)).y;
  float t=texture(uVelocity,uv+vec2(0.,uTexel.y)).x,b=texture(uVelocity,uv-vec2(0.,uTexel.y)).x;
  outColor=vec4(.5*(r-l-t+b),0.,0.,1.);
}`,ss=xn+`
uniform sampler2D uVelocity, uCurl;
uniform float uStrength, uDt;
void main(){
  vec2 uv=here();
  float l=texture(uCurl,uv-vec2(uTexel.x,0.)).x,r=texture(uCurl,uv+vec2(uTexel.x,0.)).x;
  float t=texture(uCurl,uv+vec2(0.,uTexel.y)).x,b=texture(uCurl,uv-vec2(0.,uTexel.y)).x,c=texture(uCurl,uv).x;
  vec2 force=.5*vec2(abs(t)-abs(b),abs(r)-abs(l));
  force=force/(length(force)+1e-4)*uStrength*c;
  force.y=-force.y;
  outColor=vec4(clamp(texture(uVelocity,uv).xy+force*uDt,-1000.,1000.),0.,1.);
}`,cs=xn+`
uniform sampler2D uVelocity;
void main(){
  vec2 uv=here(),c=texture(uVelocity,uv).xy;
  float l=texture(uVelocity,uv-vec2(uTexel.x,0.)).x,r=texture(uVelocity,uv+vec2(uTexel.x,0.)).x;
  float t=texture(uVelocity,uv+vec2(0.,uTexel.y)).y,b=texture(uVelocity,uv-vec2(0.,uTexel.y)).y;
  if(uv.x-uTexel.x<0.)l=-c.x;
  if(uv.x+uTexel.x>1.)r=-c.x;
  if(uv.y+uTexel.y>1.)t=-c.y;
  if(uv.y-uTexel.y<0.)b=-c.y;
  outColor=vec4(.5*(r-l+t-b),0.,0.,1.);
}`,us=xn+`
uniform sampler2D uSource;
uniform float uAmount;
void main(){outColor=vec4(texture(uSource,here()).x*uAmount,0.,0.,1.);}`,hs=xn+`
uniform sampler2D uPressure, uDivergence;
void main(){
  vec2 uv=here();
  float l=texture(uPressure,uv-vec2(uTexel.x,0.)).x,r=texture(uPressure,uv+vec2(uTexel.x,0.)).x;
  float t=texture(uPressure,uv+vec2(0.,uTexel.y)).x,b=texture(uPressure,uv-vec2(0.,uTexel.y)).x;
  outColor=vec4((l+r+b+t-texture(uDivergence,uv).x)*.25,0.,0.,1.);
}`,fs=xn+`
uniform sampler2D uPressure, uVelocity;
void main(){
  vec2 uv=here();
  float l=texture(uPressure,uv-vec2(uTexel.x,0.)).x,r=texture(uPressure,uv+vec2(uTexel.x,0.)).x;
  float t=texture(uPressure,uv+vec2(0.,uTexel.y)).x,b=texture(uPressure,uv-vec2(0.,uTexel.y)).x;
  outColor=vec4(texture(uVelocity,uv).xy-vec2(r-l,t-b),0.,1.);
}`,ds=xn+`
uniform sampler2D uVelocity;
uniform float uDt, uDissipation;
void main(){
  vec2 uv=here();
  vec2 back=uv-uDt*texture(uVelocity,uv).xy*uTexel;
  outColor=vec4(texture(uVelocity,back).xy/(1.+uDissipation*uDt),0.,1.);
}`;$i=`#version 300 es
precision highp float;
precision highp int;
uniform sampler2D uSource;
uniform int uLevel;
float lum(vec3 c){ return dot(c,vec3(.2126,.7152,.0722)); }
`,ms=`${$i}
uniform ivec2 uSize;
out vec4 o;
void main(){
  int ring=max(1,int(floor(float(min(uSize.x,uSize.y))*.03+.5)));
  float clear=0.,sum=0.,square=0.,count=0.;
  for(int y=0;y<128;y++){
    if(y>=uSize.y)break;
    for(int x=0;x<128;x++){
      if(x>=uSize.x)break;
      vec4 c=texelFetch(uSource,ivec2(x,y),uLevel);
      if(c.a*255.<249.5)clear+=1.;
      if(x>=ring&&y>=ring&&x<uSize.x-ring&&y<uSize.y-ring)continue;
      float l=lum(c.rgb);sum+=l;square+=l*l;count+=1.;
    }
  }
  float ground=sum/max(1.,count);
  o=vec4(clear/float(uSize.x*uSize.y),ground,sqrt(max(0.,square/max(1.,count)-ground*ground)),1.);
}`,ps=`${$i}
uniform sampler2D uStats;
out vec4 o;
void main(){
  vec4 stats=texelFetch(uStats,ivec2(0),0);
  vec4 c=texelFetch(uSource,ivec2(gl_FragCoord.xy),uLevel);
  if(stats.x>.01){o=vec4(0.,0.,0.,c.a);return;}
  if(stats.z>=.07){o=vec4(1.,0.,0.,1.);return;}
  float t=clamp((abs(lum(c.rgb)-stats.y)-.035)/.12,0.,1.);
  o=vec4(0.,0.,0.,t*t*(3.-2.*t));
}`,Za=new WeakMap,Wn=new Set,Ri=new Set,pn=0,co=0,Ai=null,la=120,Yi=new Float64Array(la),Vn=0,Ki=(e=Vn)=>{let t=Math.min(e,Vn),n=new Array(t);for(let r=0;r<t;r++)n[r]=Yi[(Tr-t+r)%la];return n},Hn=0,Tr=0,Er=1,$r=0,Fi=0;uo=()=>Er;Si=1e3/60,Li=-1/0;kr=new Set,ho=new Set,fo=new Set,mo=new Set,po=new Set,eo=!1,_i=null,Yr=null,Kr=null,gr=null,Pi=e=>{let t=null;for(let n of kr){if(n.target===window){(!n.near||n.near()||n.inside)&&n.move(e);continue}t??(t=e.composedPath()),t.includes(n.target)?(n.inside=!0,n.move(e)):n.inside&&(n.inside=!1,n.leave())}},vs=()=>{for(let e of kr)e.inside=!1,e.leave()},xs=()=>{for(let e of[...ho])e()},ys=()=>{for(let e of[...fo])e()},Ci=()=>{for(let e of[...mo])e()},Ms=e=>{for(let t of[...po])t(e)};jn=(e,t)=>(e.add(t),Di(),()=>{e.delete(t)&&Di()});ca=e=>jn(ho,e),ua=e=>jn(fo,e),vo=e=>jn(mo,e),vr=new Map,Xn=null,to=new Map,Ji=e=>t=>{for(let n of t)for(let r of[...e.get(n.target)??[]])r(n)},Zi=(e,t,n)=>{let r=e.get(t);return r?(r.add(n),!1):(e.set(t,new Set([n])),!0)},el=(e,t,n)=>{let r=e.get(t);return!(!r?.delete(n)||r.size)&&(e.delete(t),!0)};Ui=new WeakMap;bs=268435456,Qr=[1,.85,.7,.58,.5],rl=class{constructor(e,t){this.gl=e,this.onChange=t,this.level=0,this.overloaded=!1,this.queries=[],this.open=null,this.drew=!1,this.gpuMs=[],this.cpuMs=[],this.changedAt=0,this.checkedAt=-1/0,this.frameNo=0,this.timer=e.getExtension("EXT_disjoint_timer_query_webgl2")}begin(){if(!this.drew&&(this.drew=!0,this.timer&&!this.open&&this.queries.length<4&&!(7&this.frameNo++))){let e=this.gl.createQuery();e&&(this.gl.beginQuery(this.timer.TIME_ELAPSED_EXT,e),this.open=e)}}end(e,t){let n=this.gl,r=this.timer;if(this.drew&&(this.cpuMs.push(t),this.cpuMs.length>60&&this.cpuMs.shift(),r&&this.open&&(n.endQuery(r.TIME_ELAPSED_EXT),this.queries.push({query:this.open,frame:e}),this.open=null)),this.drew=!1,r&&this.queries.length&&n.getQueryParameter(this.queries[0].query,n.QUERY_RESULT_AVAILABLE)){let o=n.getParameter(r.GPU_DISJOINT_EXT);for(;this.queries.length&&n.getQueryParameter(this.queries[0].query,n.QUERY_RESULT_AVAILABLE);){let{query:i}=this.queries.shift();o||(this.gpuMs.push(n.getQueryParameter(i,n.QUERY_RESULT)/1e6),this.gpuMs.length>60&&this.gpuMs.shift()),n.deleteQuery(i)}}this.adapt(e)}skip(){this.drew=!1}reset(){this.queries=[],this.open=null,this.gpuMs=[],this.cpuMs=[]}adapt(e){if(e-this.checkedAt<250)return;this.checkedAt=e;let t=Qi(),n=this.gpuMs.length>=5&&Math.min(...this.gpuMs.slice(-5))>1.5*t,r=this.gpuMs.length>=10||n?this.gpuMs:null,o;if(r)o=r.slice().sort((c,l)=>c-l)[Math.floor(.75*r.length)]/t;else{if(Vn<30||this.cpuMs.length<10)return;let c=Ki(30).sort((f,u)=>f-u),l=this.cpuMs.slice().sort((f,u)=>f-u)[this.cpuMs.length>>1];o=c[Math.floor(.75*c.length)]/t>1.6&&l<.5*t?1:.5}if(this.overloaded=o>.8&&this.atMinimum,e-this.changedAt<(o>.8?800:4e3))return;let i=this.level;o>2?i=Qr.length-1:o>.8&&i<Qr.length-1?i++:o<.3&&i>0&&i--,i!==this.level&&(this.level=i,this.changedAt=e,this.gpuMs=[],this.cpuMs=[],this.onChange())}get scale(){return Qr[this.level]}get atMinimum(){return this.level===Qr.length-1}},ws=class{constructor(){this.lost=!1,this.programs=new Map,this.atlases=new Map,this.vertex=null,this.vao=null,this.clients=new Set,this.parallel=null,this.lostTimer=0,this.renderer="",this.forgetState=()=>{},this.onLost=e=>{e.preventDefault(),this.lost=!0,this.forgetState(),this.reset();for(let t of[...this.clients])t.lost();clearTimeout(this.lostTimer),this.lostTimer=setTimeout(()=>{if(this.lost){this.canvas.removeEventListener?.("webglcontextlost",this.onLost),this.canvas.removeEventListener?.("webglcontextrestored",this.onRestored);try{this.create()}catch{return}this.restored()}},1e3)},this.onRestored=()=>{clearTimeout(this.lostTimer),this.lost=!1,this.forgetState(),this.restored()},this.idleTimer=0,this.create()}create(){let e=null,t=null,n={alpha:!0,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!0,preserveDrawingBuffer:!0,powerPreference:"high-performance"};if(typeof document<"u"&&(e=document.createElement("canvas"),t=e.getContext("webgl2",n)),!t&&typeof OffscreenCanvas=="function")try{e=new OffscreenCanvas(1,1),t=e.getContext("webgl2",n)}catch{t=null}if(!t||!e)throw new Error("WebGL2 is not available for the glyph field.");this.canvas=e,this.gl=t,this.forgetState=nl(t),this.lost=!1,e.width=e.height=1,this.parallel=t.getExtension("KHR_parallel_shader_compile");let r=this.frames?.level??0;this.frames=new rl(t,()=>{for(let c of[...this.clients])c.rescale()}),this.frames.level=r;let o=t.getExtension("WEBGL_debug_renderer_info");this.renderer=String(t.getParameter(o?o.UNMASKED_RENDERER_WEBGL:t.RENDERER)??""),e.addEventListener?.("webglcontextlost",this.onLost),e.addEventListener?.("webglcontextrestored",this.onRestored);let i=!t.getExtension("EXT_color_buffer_float")&&!t.getExtension("EXT_color_buffer_half_float");this.program(ji(i)),this.program(so(0))}restored(){for(let e of[...this.clients])e.restored()}reset(){this.programs.clear(),this.atlases.clear(),this.vertex=null,this.vao=null,this.frames.reset()}join(e){this.clients.add(e),clearTimeout(this.idleTimer)}leave(e){this.clients.delete(e),this.clients.size?this.fit():(this.lost||(this.canvas.width=this.canvas.height=1,this.frames.level=0),clearTimeout(this.idleTimer),this.idleTimer=setTimeout(()=>{this.clients.size||this.dispose()},3e3))}dispose(){if(clearTimeout(this.lostTimer),this.canvas.removeEventListener?.("webglcontextlost",this.onLost),this.canvas.removeEventListener?.("webglcontextrestored",this.onRestored),!this.lost)try{this.gl.getExtension("WEBGL_lose_context")?.loseContext()}catch{}this.reset(),Zt===this&&(Zt=null)}program(e){let t=this.programs.get(e);if(t)return t;let n=this.gl,r=(l,f)=>{let u=n.createShader(l);return n.shaderSource(u,f),n.compileShader(u),u};this.vertex??(this.vertex=r(n.VERTEX_SHADER,`#version 300 es
void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0.,1.);}`));let o=n.createProgram(),i=r(n.FRAGMENT_SHADER,e);n.attachShader(o,this.vertex),n.attachShader(o,i),n.linkProgram(o);let c={program:o,locations:null,fragment:i};return this.programs.set(e,c),c}linked(e,t=!1){if(e.locations)return!0;let n=this.gl;if(!t&&this.parallel&&!n.getProgramParameter(e.program,this.parallel.COMPLETION_STATUS_KHR))return!1;if(!n.getProgramParameter(e.program,n.LINK_STATUS)){if(n.isContextLost())return!1;throw new Error(e.fragment&&n.getShaderInfoLog(e.fragment)||n.getProgramInfoLog(e.program)||"Glyph field program failed to link.")}let r={};for(let o=n.getProgramParameter(e.program,n.ACTIVE_UNIFORMS)-1;o>=0;o--){let i=n.getActiveUniform(e.program,o).name.replace(/\[0\]$/,"");r[i]=n.getUniformLocation(e.program,i)}return e.locations=r,!0}get canCompileInParallel(){return!!this.parallel}vertexArray(){return this.vao??(this.vao=this.gl.createVertexArray())}atlas(e,t,n){let r=this.atlases.get(e);if(r)r.refs||(this.atlases.delete(e),this.atlases.set(e,r));else{let o=this.gl,i=o.createTexture();o.bindTexture(o.TEXTURE_2D,i);for(let[c,l]of[[o.TEXTURE_MIN_FILTER,o.NEAREST],[o.TEXTURE_MAG_FILTER,o.NEAREST],[o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE],[o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE]])o.texParameteri(o.TEXTURE_2D,c,l);r={key:e,texture:i,refs:0,final:!1,users:new Set,bytes:0},this.atlases.set(e,r),this.paintAtlas(r,t)}return r.refs++,r.users.add(n),r}hasAtlas(e){return this.atlases.has(e)}paintAtlas(e,t){let n=this.gl,{image:r,final:o}=t();n.bindTexture(n.TEXTURE_2D,e.texture),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.texImage2D(n.TEXTURE_2D,0,n.RGBA8,n.RGBA,n.UNSIGNED_BYTE,r),e.bytes=r.width*r.height*4,e.final=o;for(let i of[...e.users])i()}releaseAtlas(e,t){e&&e.users.delete(t)&&(--e.refs>0||this.evictAtlases())}evictAtlases(){let e=[...this.atlases.values()].filter(n=>!n.refs),t=e.length-32;for(let n of e){if(t<=0&&!this.overBudget)break;t--,this.atlases.delete(n.key),this.lost||this.gl.deleteTexture(n.texture)}}fit(){if(this.lost)return;let e=1,t=1;for(let o of this.clients){let[i,c]=o.size();e=Math.max(e,i),t=Math.max(t,c)}let n=this.canvas,r=o=>256*Math.ceil(o/256);n.width*n.height>r(e)*r(t)*2&&(n.width=r(e),n.height=r(t))}get bytes(){let e=this.canvas.width*this.canvas.height*4*2;for(let t of this.clients)e+=t.bytes();for(let t of this.atlases.values())e+=t.bytes;return e}get overBudget(){return this.bytes>bs}get roomy(){return this.bytes<2281701376e-1}begin(e,t){let n=this.canvas;if(n.width<e||n.height<t){let r=o=>256*Math.ceil(o/256);n.width=Math.max(n.width,r(e)),n.height=Math.max(n.height,r(t))}this.frames.begin()}present(e,t,n){e.globalCompositeOperation="copy",e.imageSmoothingEnabled=!1,e.drawImage(this.canvas,0,this.canvas.height-n,t,n,0,0,t,n)}endFrame(e){this.lost?this.frames.skip():this.frames.end(e,performance.now()-co)}get level(){return this.frames.level}get overloaded(){return this.frames.overloaded}get scale(){return this.frames.scale}get atMinimum(){return this.frames.atMinimum}},Zt=null,Ii=!1;al=()=>Zt,ol=new WeakSet,il=e=>ol.has(e),Es=/^[\u1100-\u115f\u2e80-\ua4cf\uac00-\ud7a3\uf900-\ufaff\ufe30-\ufe4f\uff00-\uff60\uffe0-\uffe6]|^[\u{20000}-\u{3fffd}]/u,ll=e=>Es.test(e),Ts=class{constructor(e,t,n){this.previous=null,this.peak=0,this.width=e,this.height=t,this.span=n??Math.min(e,t);let r=e*t;this.pixels=new Uint8Array(4*r),this.signal=new Float32Array(r),this.offsetX=new Float32Array(r),this.offsetY=new Float32Array(r),this.driftX=new Float32Array(r),this.driftY=new Float32Array(r),this.u=new Float32Array(r),this.v=new Float32Array(r),this.ink=new Float32Array(r),this.a=new Float32Array(r),this.b=new Float32Array(r),this.c=new Float32Array(r),this.pressure=new Float32Array(r),this.pressureNext=new Float32Array(r),this.divergence=new Float32Array(r),this.curl=new Float32Array(r)}get active(){return this.peak>2e-4}clear(){for(let e of[this.u,this.v,this.ink,this.a,this.b,this.c,this.pressure,this.pressureNext,this.divergence,this.curl,this.signal,this.pixels,this.offsetX,this.offsetY,this.driftX,this.driftY])e.fill(0);this.previous=null,this.peak=0}leave(){this.previous=null}move(e,t,n,r=performance.now()){if(!Number.isFinite(e+t+n+r))return;e=Math.max(0,Math.min(1,e)),t=Math.max(0,Math.min(1,t)),n=Math.max(.1,Math.min(1,n));let o=this.previous;if(this.previous={x:e,y:t,time:r},!o)return;let i=(e-o.x)*(this.width-1),c=(t-o.y)*(this.height-1),l=Math.hypot(i,c);if(l<.001)return;let f=this.span,u=r>o.time?Math.max(1/240,(r-o.time)/1e3):1/60,h=Math.min(12,l/f/u),y=1-Math.exp(-h/2.2),x=f*(.022+.075*n)*(.65+.95*y),m=Math.min(128,Math.max(1,Math.ceil(l/(.4*x)))),d=l/x*(.32+.22*y)/m,g=i/l,D=c/l,a=-D,Z=g,Ae=l*(2+18*y)/m;for(let W=0;W<m;W++){let ae=(W+.5)/m,B=(o.x+(e-o.x)*ae)*(this.width-1),j=(o.y+(t-o.y)*ae)*(this.height-1),he=Math.max(1,Math.floor(B-3*x)),$=Math.min(this.width-2,Math.ceil(B+3*x)),A=Math.max(1,Math.floor(j-3*x)),Y=Math.min(this.height-2,Math.ceil(j+3*x));for(let N=A;N<=Y;N++)for(let F=he;F<=$;F++){let L=((F-B)*g+(N-j)*D)/x,U=((F-B)*a+(N-j)*Z)/x,ve=Math.exp(-L*L*.65-U*U*1.7),xe=N*this.width+F;this.ink[xe]=1-(1-this.ink[xe])*Math.exp(-ve*d);let Se=1-U*U*.55,Te=L*U*.7;this.u[xe]=Math.max(-80,Math.min(80,this.u[xe]+(g*Se+a*Te)*ve*Ae)),this.v[xe]=Math.max(-80,Math.min(80,this.v[xe]+(D*Se+Z*Te)*ve*Ae))}}this.peak=1}read(e,t,n){let r=0|(t=Math.max(.5,Math.min(this.width-1.5,t))),o=0|(n=Math.max(.5,Math.min(this.height-1.5,n))),i=t-r,c=n-o,l=o*this.width+r;return(e[l]*(1-i)+e[l+1]*i)*(1-c)+(e[l+this.width]*(1-i)+e[l+this.width+1]*i)*c}sample(e,t){return this.read(this.signal,e*(this.width-1),t*(this.height-1))}displacement(e,t,n){n[0]=this.read(this.offsetX,e*(this.width-1),t*(this.height-1)),n[1]=this.read(this.offsetY,e*(this.width-1),t*(this.height-1))}step(e){if(!this.active||!Number.isFinite(e))return;let t=Math.max(0,Math.min(.05,e)),n=this.width,r=this.height;for(;t>1e-7;){let o=Math.min(.016666666666666666,t);t-=o;let i=Math.exp(-1.9*o),c=Math.exp(-3.2*o);for(let f=1;f<r-1;f++)for(let u=1;u<n-1;u++){let h=f*n+u,y=Math.max(.5,Math.min(n-1.5,u-this.u[h]*o)),x=Math.max(.5,Math.min(r-1.5,f-this.v[h]*o)),m=0|y,d=0|x,g=y-m,D=x-d,a=d*n+m,Z=(1-g)*(1-D),Ae=g*(1-D),W=(1-g)*D,ae=g*D;this.a[h]=(this.u[a]*Z+this.u[a+1]*Ae+this.u[a+n]*W+this.u[a+n+1]*ae)*i,this.b[h]=(this.v[a]*Z+this.v[a+1]*Ae+this.v[a+n]*W+this.v[a+n+1]*ae)*i,this.c[h]=(this.ink[a]*Z+this.ink[a+1]*Ae+this.ink[a+n]*W+this.ink[a+n+1]*ae)*c}[this.u,this.a]=[this.a,this.u],[this.v,this.b]=[this.b,this.v],[this.ink,this.c]=[this.c,this.ink];for(let f=1;f<r-1;f++)for(let u=1;u<n-1;u++){let h=f*n+u;this.curl[h]=.5*(this.v[h+1]-this.v[h-1]-this.u[h+n]+this.u[h-n])}for(let f=1;f<r-1;f++)for(let u=1;u<n-1;u++){let h=f*n+u,y=Math.abs(this.curl[h+1])-Math.abs(this.curl[h-1]),x=Math.abs(this.curl[h+n])-Math.abs(this.curl[h-n]),m=Math.hypot(y,x)+1e-4,d=this.curl[h]*o*10,g=Math.hypot(this.u[h],this.v[h]);this.u[h]+=x/m*d,this.v[h]-=y/m*d;let D=Math.min(1,g/(Math.hypot(this.u[h],this.v[h])+1e-6));this.u[h]*=D,this.v[h]*=D,this.divergence[h]=-.5*(this.u[h+1]-this.u[h-1]+this.v[h+n]-this.v[h-n])}this.pressure.fill(0);for(let f=0;f<4;f++){for(let u=1;u<r-1;u++)for(let h=1;h<n-1;h++){let y=u*n+h;this.pressureNext[y]=.25*(this.divergence[y]+this.pressure[y-1]+this.pressure[y+1]+this.pressure[y-n]+this.pressure[y+n])}[this.pressure,this.pressureNext]=[this.pressureNext,this.pressure]}let l=0;for(let f=1;f<r-1;f++)for(let u=1;u<n-1;u++){let h=f*n+u;this.u[h]=Math.max(-80,Math.min(80,this.u[h]-.5*(this.pressure[h+1]-this.pressure[h-1]))),this.v[h]=Math.max(-80,Math.min(80,this.v[h]-.5*(this.pressure[h+n]-this.pressure[h-n]))),this.driftX[h]+=(3.6*this.u[h]-58*this.offsetX[h]-12*this.driftX[h])*o,this.driftY[h]+=(3.6*this.v[h]-58*this.offsetY[h]-12*this.driftY[h])*o,this.offsetX[h]=Math.max(-2,Math.min(2,this.offsetX[h]+this.driftX[h]*o)),this.offsetY[h]=Math.max(-2,Math.min(2,this.offsetY[h]+this.driftY[h]*o)),this.signal[h]=1-Math.exp(.06*-Math.hypot(this.u[h],this.v[h])-.16*this.ink[h]),l=Math.max(l,this.signal[h])}this.peak=l}if(this.active)for(let o=0;o<this.ink.length;o++){let i=Math.round(65535*Math.min(1,this.signal[o]));this.pixels[4*o]=i>>>8,this.pixels[4*o+1]=255&i,this.pixels[4*o+2]=Math.round(128+63.5*this.offsetX[o]),this.pixels[4*o+3]=Math.round(128+63.5*this.offsetY[o])}else this.clear()}};no=new Float32Array(0);xr=11,kt=e=>Math.max(0,Math.min(1,e)),se=(e,t,n)=>{let r=kt((n-e)/(t-e));return r*r*(3-2*r)};ks=class{constructor(e){this.n=e,this.arrays=[],this.next=0}take(e){this.next===this.arrays.length&&this.arrays.push(new Float32Array(this.n));let t=this.arrays[this.next++];return e?t.set(e):t.fill(0),t}reset(){this.next=0}},Jr=null;qn=(e,t,n)=>{let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)},As=class{constructor(e,t){this.base=40,this.mass=0,this.calm=0,this.drift=[0,0],this.fade=3,this.age=0,this.peak=0,this.front=0,this.live=!1,this.bins=new Uint32Array(64),this.spare=new Float32Array(0),this.cols=Math.max(3,0|e),this.rows=Math.max(3,0|t);let n=this.cols*this.rows;this.h=new Float32Array(n),this.p=new Float32Array(n),this.speed=new Float32Array(n).fill(1),this.damp=new Float32Array(n).fill(1),this.wall=new Float32Array(n),this.trace=new Float32Array(n)}clear(){this.h.fill(0),this.p.fill(0),this.trace.fill(0),this.live=!1,this.peak=0}drop(e,t,n=1,r=3){let{cols:o,rows:i,h:c,p:l}=this,f=Math.max(1,r),u=Math.ceil(3*f);for(let h=Math.max(1,Math.floor(t-u));h<Math.min(i-1,Math.ceil(t+u));h++)for(let y=Math.max(1,Math.floor(e-u));y<Math.min(o-1,Math.ceil(e+u));y++){let x=y-e,m=h-t,d=(x*x+m*m)/(f*f),g=n*(1-d)*Math.exp(-d),D=h*o+y;c[D]+=g,l[D]+=g}this.age=0,this.live=!0,this.peak=Math.max(this.peak,n),this.front=Math.max(this.front,n)}step(e,t=1){if(!(this.live&&e>0))return this.live;e=Math.min(.05,e),this.age+=e;let{cols:n,rows:r,speed:o,damp:i,wall:c,trace:l}=this,f=Math.max(0,this.base*t),u=0;for(let A=0;A<o.length;A++)o[A]>u&&(u=o[A]);let h=Math.max(1,Math.min(8,Math.ceil(f*e*Math.sqrt(u)/.6))),y=this.calm,x=e/h,m=f*x*(f*x),d=this.mass*x*x,g=this.h,D=this.p;for(let A=0;A<h;A++){for(let N=1;N<r-1;N++)for(let F=1,L=N*n+1;F<n-1;F++,L++){let U=g[L],ve=g[L-1]+g[L+1]+g[L-n]+g[L+n]-4*U,xe=l[L],Se=xe>.02?Math.max(0,1-Math.abs(U)/xe):0,Te=y*Se*Se*x,_e=1-Math.min(.5,i[L]*x+Te);D[L]=(U+(U-D[L])*_e+m*o[L]*ve-d*U)*(1-c[L])*(1-Math.min(.5,.5*Te))}let Y=g;g=D,D=Y}this.h=g,this.p=D;let a=this.drift[0]*e,Z=this.drift[1]*e;(a||Z)&&(this.carry(g,a,Z),this.carry(D,a,Z));for(let A=0;A<n;A++)g[A]=.5*g[n+A],g[(r-1)*n+A]=.5*g[(r-2)*n+A];for(let A=0;A<r;A++)g[A*n]=.5*g[A*n+1],g[A*n+n-1]=.5*g[A*n+n-2];let Ae=Math.exp(-e*this.fade),W=0;for(let A=0;A<g.length;A++){let Y=Math.abs(g[A]);Y>W&&(W=Y);let N=l[A]*Ae;l[A]=Y>=N?Y:N<1e-4?0:N}this.peak=W;let ae=this.bins.fill(0),B=.05*W,j=0;for(let A=0;A<g.length;A++)g[A]>B&&(ae[Math.min(63,g[A]/W*64|0)]++,j++);let he=0,$=63;for(;$>0&&(he+=ae[$],!(he>=.08*j));$--);return this.front=Math.max(.15*W,($+1)/64*W),!(W<.004)||(this.clear(),!1)}carry(e,t,n){let{cols:r,rows:o}=this;this.spare.length!==e.length&&(this.spare=new Float32Array(e.length));let i=this.spare;for(let c=0,l=0;c<o;c++){let f=Math.min(o-1.001,Math.max(0,c-n)),u=0|f,h=f-u;for(let y=0;y<r;y++,l++){let x=Math.min(r-1.001,Math.max(0,y-t)),m=0|x,d=x-m,g=u*r+m;i[l]=(e[g]*(1-d)+e[g+1]*d)*(1-h)+(e[g+r]*(1-d)+e[g+r+1]*d)*h}}e.set(i)}slope(e,t){let{h:n,cols:r}=this,o=n.length;return t[0]=.5*(n[Math.min(o-1,e+1)]-n[Math.max(0,e-1)]),t[1]=.5*(n[Math.min(o-1,e+r)]-n[Math.max(0,e-r)]),t}};Fs=["none","flow","orb","drift","swell","caustics","contour","aurora","ripple","halo","interference","mesh","cascade","constellation"],zn=["glyph","dot","pixel","mosaic","lego","voxel","disco","dither","hex","led","cmyk","stipple","engraving","crosshatch","woodblock","risograph","pointillism","inlay","tick","bayer"],Ss=[{value:"fluid",label:"Fluid",description:"An ink-in-water wake that bends the image and swirls the characters."},{value:"lantern",label:"Lantern",description:"A soft light follows the pointer and lifts the characters it passes, without distortion."},{value:"trail",label:"Trail",description:"The Asciify Trail: in the wake, sparse characters fill in and dense ones open up, then settle. No distortion."},{value:"loupe",label:"Loupe",description:"A glass loupe glides after the pointer and magnifies the characters it covers."},{value:"reveal",label:"Reveal",description:"Under a soft spotlight the characters take the source image's own colours. Best over a photo or video in one ink."},{value:"none",label:"Off",description:"The field stays still under the pointer."}],Ls={radius:.13,strength:.5,trail:.45,follow:12},_s={bloom:0,bloomRadius:2,scanlines:0,grain:0,chroma:0,curvature:0},Ps={strength:.55,radius:.45},Jt={radius:.075,force:1,dissipation:1.6,refraction:.03,glow:.55,resolution:128,curl:24},Cs={charset:" .,:-=+*#%@",cellSize:12,cellAspect:1,cellFit:"pixel",font:'ui-monospace, "SF Mono", Menlo, Consolas, monospace',fontWeight:500,glyphScale:.8,mark:"glyph",dotScale:.9,markAngle:-35,accents:0,shuffle:0,sample:"area",linePitch:.5,lineWeight:1,sparkle:0,textRepeat:"flow",glyphOrder:"tone",color:"ink",ink:"#f3ba32",highlight:"auto",background:"transparent",brightness:0,contrast:1,gamma:1,invert:!1,levels:"auto",blend:"auto",saturation:1.1,ramp:[],shade:.5,backdrop:0,fit:"cover",focus:{x:.5,y:.5},vignette:0,drift:0,scene:"flow",scale:1,clear:!1,speed:1,hover:"fluid",fluid:Jt,lantern:Ls,trail:Ps,post:_s,scope:"all",tap:"surface",maxPixelRatio:2,respectReducedMotion:!0},Me=(e,t,n,r)=>typeof e=="number"&&Number.isFinite(e)?Math.min(n,Math.max(t,e)):r,ia=(e,t)=>typeof e=="string"&&/^#([\da-f]{3}|[\da-f]{6})$/i.test(e.trim())?e.trim().toLowerCase():t,Ni=/^[\u0020-\u007e\u00a0-\u02ff\u0370-\u0482\u048a-\u052f\u2010-\u20cf\u2100-\u2bff]*$/;yr=new Map;Us=(e,t,n)=>{let r=zn.includes(e)?e:t;return(r==="glyph"||r==="inlay")&&Ds(n)},Is=(e,t)=>{if(!Array.isArray(e))return t;let n=e.map(r=>ia(r,"")).filter(Boolean).slice(0,6);return n.length>=2?n:[]};Mr=e=>e.hover!=="fluid"||e.fluid?e.hover:"none";Ns=/\.(mp4|webm|mov|m4v|ogv)(\?|#|$)/i,Xi=/swiftshader|llvmpipe|softpipe|software|basic render/i;qi=new WeakMap;Gs=[new Float64Array(1),new Float64Array(2),new Float64Array(3),new Float64Array(4)],Ar=(e,t,n,r)=>{let o=r!==void 0?4:n!==void 0?3:t!==void 0?2:1,i=Gs[o-1];return i[0]=e,o>1&&(i[1]=t),o>2&&(i[2]=n),o>3&&(i[3]=r),i},ge=(e,t,n)=>{t&&vn(t,Ar(n))&&e.uniform1f(t,n)},it=(e,t,n)=>{t&&vn(t,Ar(n))&&e.uniform1i(t,n)},Tt=(e,t,n,r)=>{t&&vn(t,Ar(n,r))&&e.uniform2f(t,n,r)},mn=(e,t,n,r,o,i)=>{t&&vn(t,Ar(n,r,o,i))&&e.uniform4f(t,n,r,o,i)},br=(e,t,n)=>{t&&vn(t,n)&&e.uniform3fv(t,n)},oo=(e,t,n)=>{t&&vn(t,n)&&e.uniform4fv(t,n)},io=0,ra={alpha:!0,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!0,powerPreference:"high-performance"},Mo=(e,t)=>`${e.fontWeight} ${Math.max(1,t.height*e.glyphScale)}px ${e.font}`,cl=(e,t)=>`${yo(e.charset).join("")}\0${Mo(e,t)}\0${t.width}x${t.height}x${t.columns}`;Xs=(e,t,n)=>ha(e,t,n),qs=e=>hl(e);Hi=()=>{};Hs=/\.(mp4|webm|mov|m4v|ogv)(\?|#|$)/i,zi=null;aa=e=>{let{source:t,onError:n,effects:r,interactionTarget:o,worker:i,label:c,...l}=e;return l}});function Vs(e){if(e)return Object.prototype.hasOwnProperty.call(ko,e)?ko[e].chars:e.startsWith(" ")?e:" "+e}function So(e,t){let n=Vs(t);if(!n)return e;if(Fr(e.mark))return{...e,charset:n,...Ao(n,e)};let r={...e,...Ks(e)};return{...r,mark:"glyph",charset:n,...Ao(n,r)}}function xa(e,t=e.getBoundingClientRect()){if(e.isConnected===!1||typeof e.getClientRects=="function"&&e.getClientRects().length===0)return 1/0;let n=t.bottom<0?-t.bottom:t.top-Lo();return n>0?n:0}function Zs(){try{let e=Lr?.querySelectorAll?.("dialog:modal");return e?.length?e[e.length-1]:null}catch{return null}}function Tl(e,t){if(e.eager)return void(e.wanted=!0);let n=Lo(),r=xa(e.host,t);!n||r<=2*n?e.wanted=!0:r>3*n&&(e.wanted=!1)}function tc(e){let t=!1;for(let n of e)if(n?.target)for(let r of ct)r.host===n.target&&(Tl(r,n.boundingClientRect??void 0),t=!0);t&&Kn()}function nc(e,t){return!t||!ya||e.getBoundingClientRect().top>0==ya>0?t:2*t}function _o(){$n||typeof requestIdleCallback!="function"||($n=requestIdleCallback(rc,{timeout:2e3}))}function rc(e){$n=0;let t=[...ct].filter(n=>!n.live&&n.prewarm&&!Ro.has(n)).sort((n,r)=>xa(n.host)-xa(r.host));for(let n of t){if(e.timeRemaining()<2&&!e.didTimeout)return void _o();Ro.add(n);try{n.prewarm()}catch{}}}function ac(e){Lr!==e.doc&&(Lr=e.doc,ct.clear(),ma=pa=ga=ya=0,Sr=-1e9,va=typeof scrollY=="number"?scrollY:0),kl(Lr),ct.add(e);let t=(function(){let n=typeof IntersectionObserver=="function"?IntersectionObserver:null;if(!n)return null;if(en?.ctor!==n){en?.list.forEach(r=>r.disconnect()),en={ctor:n,list:["200% 0px","300% 0px","0px"].map(r=>new n(tc,{rootMargin:r}))};for(let r of ct)en.list.forEach(o=>o.observe(r.host))}return en.list})();t?.forEach(n=>n.observe(e.host)),t?Tl(e):e.wanted=!0,Kn(),e.live||_o()}function Kn(e=!1){if(wo)Eo=!0;else{wo=!0;try{do{Eo=!1;let t=To(),n=Js();(e||(n===null?t-Sr>16||t<Sr:n!==Sr))&&(Sr=n??t,pa=ga=0);for(let d of ct)d.host.isConnected===!1&&(d.wanted=!1);for(let d of ct)d.live&&!d.wanted&&d.release();let r=[...ct].filter(d=>d.live&&!d.shared),o=Zs(),i=d=>!!o&&!o.contains(d.host),c=d=>xa(d.host)+(i(d)?ec:0),l=d=>d.eager&&!i(d),f=()=>r.filter(d=>d.live&&!d.shared).map(d=>[d,c(d)+(l(d)?0:1e9)]).sort((d,g)=>g[1]-d[1]);for(let d=r.length-vl,g=d>0?f():[];d>0;d--)g.shift()?.[0].release();let u=al(),h=1*Lo(),y=()=>[...ct].filter(d=>d.live&&d.shared&&c(d)>h).sort((d,g)=>c(g)-c(d));if(u?.overBudget)for(let d of y()){if(!u.overBudget)break;d.release()}let x=[...ct].filter(d=>d.wanted&&!d.live).map(d=>[d,d.eager?-1:c(d)]).map(([d,g])=>[d,g,g>0?nc(d.host,g):g]).sort((d,g)=>d[2]-g[2]),m=0;for(let[d,g]of x){if(!ct.has(d)||d.live)continue;if(u&&!u.roomy){let a=y()[0];if(!a||c(a)<=c(d)||(a.release(),!u.roomy))break}if(!d.eager&&(pa>=4||ga>=2)&&(!e||m)){ma||(ma=requestAnimationFrame(()=>{ma=0,Kn(!0)}));break}if(r.filter(a=>a.live&&!a.shared).length>=vl){let a=f()[0]?.[0];if(!a||(l(a)?!d.eager||c(a)<=c(d):!d.eager&&c(a)<=g))break;a.release()}let D=To();d.mount(),pa+=To()-D,m++,d.eager||ga++,d.live&&!d.shared&&r.push(d)}}while(Eo)}finally{wo=!1}}}function ic(e,t=Rl){let n=`${t}\0${e}`,r=Ml.get(n);if(r)return r;let o={max:1,mean:1};try{let i=typeof document>"u"?null:Object.assign(document.createElement("canvas"),{width:48,height:48}).getContext("2d",{willReadFrequently:!0});if(i&&typeof i.getImageData=="function"){i.font=`500 36px ${t}`,i.textAlign="center",i.textBaseline="middle";let c=x=>{i.clearRect(0,0,48,48),i.fillStyle="#000",i.fillText(x,24,25);let m=i.getImageData(0,0,48,48).data,d=0;for(let g=3;g<m.length;g+=4)d+=m[g];return d/255},l=x=>[...x].filter(m=>m.trim()).map(c),f=x=>x.reduce((m,d)=>m+d,0)/Math.max(1,x.length),u=l(e),h=l(oc),y=c("@");u.length&&y>0&&f(h)>0&&(o={max:Math.max(...u)/y,mean:f(u)/f(h)})}}catch{}return Ml.set(n,o),o}function Ao(e,t){let{max:n,mean:r}=ic(e,t.font??Rl),o=t.glyphScale??.8,i=t.gamma??1,c=t.fontWeight??500;return n>1.15?{glyphScale:Math.max(.3,o*Math.max(.62,n**-.36)),gamma:i,fontWeight:c}:r>1.5?{glyphScale:Math.max(.3,o*r**-.25),gamma:i,fontWeight:c}:n<.85?{glyphScale:Math.min(1.6,o*Math.min(1.3,n**-.3)),gamma:i,fontWeight:n<.6?Math.max(c,700):c}:{glyphScale:o,gamma:i,fontWeight:c}}function Al(e,t){for(let n of Yn.get(e)?.keys()??[])n.getAttribute("src")!==t&&(n.src=t)}function Fl(e){let t=Yn.get(e);Yn.delete(e),t?.forEach(n=>n())}function Po(e,t,n,r,o){let i=document.createElement("img");i.alt="",i.decoding="async",i.setAttribute("aria-hidden","true"),i.style.cssText=`${n};object-fit:cover`,i.style.opacity="1",i.dataset.asciiPoster="",i.src=t;let c=e.style.getPropertyValue("position"),l=typeof getComputedStyle=="function"&&getComputedStyle(e).position==="static";l&&e.style.setProperty("position","relative");let f=e.style.getPropertyValue("isolation"),u=/z-index:\s*-1/.test(n)&&typeof getComputedStyle=="function"&&getComputedStyle(e).isolation==="auto";u&&e.style.setProperty("isolation","isolate"),o?.parentElement===e?e.insertBefore(i,o):e.appendChild(i);let h=!1,y=()=>{h||(h=!0,i.remove(),Yn.get(r)?.delete(i),l&&(c?e.style.setProperty("position",c):e.style.removeProperty("position")),u&&(f?e.style.setProperty("isolation",f):e.style.removeProperty("isolation")))},x=Yn.get(r)??new Map;return x.set(i,y),Yn.set(r,x),{show(m){i.style.opacity=m?"1":"0"},remove:y}}function bl(e){let t=document.createElement("canvas");for(let n of e.getAttributeNames?.()??[])n!=="width"&&n!=="height"&&t.setAttribute(n,e.getAttribute(n));return t.style.cssText=e.style.cssText,Object.assign(t.dataset,e.dataset),e.replaceWith?e.replaceWith(t):e.parentElement&&(e.parentElement.insertBefore(t,e),e.remove()),t}function Sl(e){let{host:t,kit:n}=e,r,o=e.canvas,i=null,c=!1,l=!1,f=!1,u=!1,h={},y={},x=e.source,m=!1,d={},g=null,D=null,a=!1,Z=null,Ae=()=>{},W=!e.ownPoster&&n?.current.poster?Po(t,n.current.poster,e.place,n,o):null,ae=()=>{if(!fa||n?.current.globalLook===!1||n?.current.charset||!Fr(y.mark)&&!e.glyphs||y.glyphOrder!=="scatter"&&!wl.has(y.charset??"")&&$s.test(y.charset??""))return;let F=fa.style?js[fa.style]:void 0,L=F?.mark??(Fr(y.mark)?y.mark??"glyph":"glyph"),U=Fr(L)?fa.charset||(F&&"charset"in F?F.charset:void 0):void 0;return F||U?{mark:L,charset:U}:void 0},B=()=>({...e.glyphs?Object.fromEntries(Object.keys(e.glyphs()).map(F=>[F,y[F]]).filter(([,F])=>F!==void 0)):{},mark:y.mark??"glyph",charset:y.charset??" .,:-=+*#%@",glyphScale:y.glyphScale??.8,gamma:y.gamma??1,fontWeight:y.fontWeight??500}),j=F=>{if(!F.charset)return{...B(),mark:F.mark};let L=e.glyphs&&!Fr(y.mark)?e.glyphs():{};return{...L,mark:F.mark,charset:F.charset,...Ao(F.charset,{...y,...L})}},he=()=>{let F=ae(),L=F&&`${F.mark}\0${F.charset??""}`;return L===r?null:(r=L,F?j(F):B())},$={host:t,doc:document,eager:n?.current.lazy===!1,wanted:!1,live:!1,poster:!!W||!!e.ownPoster,mount(){if(l||i)return;c&&(o=e.canvas=bl(o)),c=!0,y={...e.options(),...h},r=void 0;let F=he(),L;try{L=pl(o,{...y,...F,...x===void 0?{}:{source:x},onError:()=>{i===L&&A()}})}catch{return void A()}i=L,$.live=!0,$.shared=il(o);let U=o;if($.shared)Ae=()=>{};else{let ve=0,xe=()=>{i===L&&(W?.show(!0),clearTimeout(ve),ve=setTimeout(()=>{i===L&&o===U&&($.release(),Kn())},1e3))},Se=()=>{clearTimeout(ve),requestAnimationFrame(()=>requestAnimationFrame(()=>{i===L&&W?.show(!1)}))};U.addEventListener?.("webglcontextlost",xe),U.addEventListener?.("webglcontextrestored",Se),Ae=()=>{clearTimeout(ve),U.removeEventListener?.("webglcontextlost",xe),U.removeEventListener?.("webglcontextrestored",Se)}}m&&L.pause(),L.ready.then(()=>{i===L&&(a=!0,W?.show(!1),g?.(),g=D=null)},()=>{}),e.onMount?.(L,o)},release(){if(!i)return;let F=i;i=null,$.live=!1,a=!1,Ae(),Z?.clear(),Z=null,d=F.settings,F.destroy(),$.shared?l||(o.width=o.width,c=!1):((L=>{try{let U=L.getContext("webgl2");U&&!U.isContextLost?.()&&U.getExtension("WEBGL_lose_context")?.loseContext()}catch{}})(o),l||(o=e.canvas=bl(o),c=!1)),W?.show(!0),e.onRelease?.()},prewarm(){if(l||i)return;y={...e.options(),...h};let F=ae();fl(o,{...y,...F?j(F):{}})}};function A(){f||(f=!0,Y(),u||e.onFail())}function Y(){l||(l=!0,$.release(),(function(F){ct.delete(F)&&([...ct].some(L=>L.host===F.host)||en?.list.forEach(L=>L.unobserve(F.host)),!ct.size&&en&&(en.list.forEach(L=>L.disconnect()),en=null),ct.size||(kl(null),$n&&typeof cancelIdleCallback=="function"&&cancelIdleCallback($n),$n=0),Kn())})($),gl.delete(N),o.remove(),f?W?.show(!0):W?.remove())}let N={relook(){i||(xe=>{Ro.delete(xe),ct.has(xe)&&_o()})($);let F=he();if(!F||!i)return;let L=i,U=a&&!(n?.current.reducedMotion??(typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches));Z?.clear(),Z=null,U&&(L.redraw(),Z=(function(xe,Se){if(!xe.width||!xe.height||typeof document>"u")return null;let Te=document.createElement("canvas");Te.width=xe.width,Te.height=xe.height;let _e=Te.getContext("2d");if(!_e||typeof Te.animate!="function")return null;try{_e.drawImage(xe,0,0)}catch{return null}Te.setAttribute("aria-hidden","true"),Te.dataset.asciiSweep="",Te.style.cssText=Se;let we=document.createElement("span"),pe,oe;we.setAttribute("aria-hidden","true"),we.dataset.asciiSweep="",we.style.cssText=`${Se};right:auto;width:2px;margin-left:-1px;opacity:0;background:var(--ascii-sweep, #f3ba32);box-shadow:0 0 10px 1px color-mix(in srgb, var(--ascii-sweep, #f3ba32) 40%, transparent)`,xe.after(Te,we);let k=()=>{pe?.cancel(),oe?.cancel(),Te.remove(),we.remove()};return{clear:k,reveal(){if(!Te.isConnected)return;let K={duration:200,delay:40,easing:"cubic-bezier(.23,1,.32,1)",fill:"both"};pe=Te.animate([{clipPath:"inset(0% 0% 0% 0%)"},{clipPath:"inset(0% 0% 0% 100%)"}],K);let be=xe.clientWidth||xe.getBoundingClientRect().width;oe=we.animate([{transform:"translateX(0px)",opacity:.35},{opacity:.35,offset:.7},{transform:`translateX(${be}px)`,opacity:0}],K),pe.onfinish=k}}})(o,e.place)),L.update(F);let ve=Z;ve&&requestAnimationFrame(()=>requestAnimationFrame(()=>{Z===ve&&i===L?ve.reveal():ve.clear()}))}};return{field:{get canvas(){return o},get ready(){return i?i.ready:D??(D=new Promise(F=>{g=F}))},get settings(){return i?.settings??d},update(F){if(h={...h,...F},y={...y,...F},!i)return;let L=he(),U=ae();i.update(U?{...F,...j(U)}:L?{...F,...L}:F)},setSource:F=>(x=F,i?i.setSource(F):Promise.resolve()),pointer(F,L){i?.pointer(F,L)},redraw(){i?.redraw()},pulse(F){i?.pulse(F)},play(){m=!1,i?.play()},pause(){m=!0,i?.pause()},resize(){i?.resize()},destroy(){Y()}},get canvas(){return o},get live(){return!!i},get failed(){return f},start(){gl.add(N),u=!0;try{ac($)}finally{u=!1}},destroy:Y}}var ko,js,$s,wl,El,Ys,Fr,Ks,Qs,Fo,fa,gl,vl,ct,en,Lr,ma,Sr,pa,ga,wo,Eo,Js,To,Lo,ec,xl,ya,va,yl,da,kl,Ro,$n,Rl,Ml,oc,Yn,Co=jr(()=>{bo();ko={standard:{label:"Classic ASCII",chars:" .:-=+*#%@"},asciify:{label:"Asciify",chars:" .:-=+YCIFSA#@"},minimal:{label:"Minimal",chars:" .:+"},detailed:{label:"Detailed",chars:" .,:;-~=+*xX#%@"},letters:{label:"Letters",chars:" .liLTYCFSAWM"},technical:{label:"Technical",chars:" ._:;+/>=][{}*$#@"},blocks:{label:"Tonal blocks",chars:" \u2591\u2592\u2593\u2588"},braille:{label:"Braille",chars:" \u2801\u2803\u2807\u2847\u28C7\u28E7\u28F7\u28FF"},fish:{label:"Fish",chars:" .'-,:;txoSX%#8@"},kanji:{label:"Kanji (Japanese)",chars:" \u4E00\u4E8C\u4EBA\u5C0F\u5927\u4E2D\u65E5\u672C\u76EE\u7530\u9577\u9593\u8A9E\u66F8\u66DC\u9A5A\u9727"}};js={ascii:{mark:"glyph",charset:" .:-=+*#%@"},blocks:{mark:"glyph",charset:" \u2591\u2592\u2593\u2588"},braille:{mark:"glyph",charset:" \u2801\u2803\u2807\u2847\u28C7\u28E7\u28F7\u28FF"},dots:{mark:"dot"},lines:{mark:"glyph",charset:" -\u2550\u256A\u256C"},cross:{mark:"glyph",charset:" \xB7+xX#"},diagonal:{mark:"glyph",charset:" /\u2571\u2573"},diamond:{mark:"glyph",charset:" \xB7\u25C7\u25C8\u25C6"},mixed:{mark:"glyph",charset:" .:+/\u25C7#@"},pixel:{mark:"pixel"},mosaic:{mark:"mosaic"},lego:{mark:"lego"},voxel:{mark:"voxel"},disco:{mark:"disco"},dither:{mark:"dither"},hex:{mark:"hex"},led:{mark:"led"},cmyk:{mark:"cmyk"},stipple:{mark:"stipple"},engraving:{mark:"engraving"},crosshatch:{mark:"crosshatch"},woodblock:{mark:"woodblock"},risograph:{mark:"risograph"},pointillism:{mark:"pointillism"}},$s=/\p{L}/u,wl=new Set(Object.values(ko).map(e=>e.chars)),El=e=>{wl.add(e)},Ys=new Set(["glyph","inlay"]),Fr=e=>Ys.has(e??"glyph"),Ks=e=>({cellSize:Math.max(7,e.cellSize??8),cellAspect:.62,glyphScale:.9}),Qs=new WeakSet,Fo=e=>e&&!Qs.has(e)?e.current.charset:void 0;fa=null,gl=new Set,vl=12,ct=new Set,en=null,Lr=null,ma=0,Sr=-1e9,pa=0,ga=0,wo=!1,Eo=!1,Js=()=>{let e=Lr?.timeline?.currentTime;return typeof e=="number"?e:null},To=()=>typeof performance<"u"?performance.now():Date.now(),Lo=()=>typeof innerHeight=="number"?innerHeight:0;ec=1e8;xl=()=>Kn(),ya=0,va=0,yl=()=>{let e=typeof scrollY=="number"?scrollY:0;e!==va&&(ya=e>va?1:-1),va=e};da=null,kl=e=>{da!==e&&(da?.removeEventListener?.("close",xl,!0),da?.removeEventListener?.("scroll",yl,!0),e?.addEventListener?.("close",xl,!0),e?.addEventListener?.("scroll",yl,{capture:!0,passive:!0}),da=e)},Ro=new WeakSet,$n=0;Rl='ui-monospace, "SF Mono", Menlo, Consolas, monospace',Ml=new Map,oc=".:-=+*#%@";Yn=new WeakMap});function Qn(e,t,n,r){let o=(i,c,l)=>3*c*i*(1-i)**2+3*l*i*i*(1-i)+i**3;return i=>{if(i<=0)return 0;if(i>=1)return 1;let c=0,l=1,f=i;for(let u=0;u<22;u++)f=(c+l)/2,o(f,e,n)<i?c=f:l=f;return o(f,t,r)}}function cc(e){if(typeof e=="function")return o=>{let i=e(o);return Number.isFinite(i)?i:o};if(typeof e!="string")return null;let t=sc[e.trim()];if(t)return t;let n=/^cubic-bezier\(\s*([-\d.]+)\s*,\s*([-\d.]+)\s*,\s*([-\d.]+)\s*,\s*([-\d.]+)\s*\)$/.exec(e.trim());if(n){let[o,i,c,l]=n.slice(1).map(Number);if([o,i,c,l].every(Number.isFinite))return Qn(gt(o),i,gt(c),l)}let r=/^steps\(\s*(\d+)\s*\)$/.exec(e.trim());if(r){let o=Math.max(1,Number(r[1]));return i=>Math.min(1,Math.ceil(gt(i)*o)/o)}return null}function Pl(e){let t=typeof performance>"u"?Date.now():performance.now();if(!e)return t;let n=e.current.timing?.speed,r=typeof n=="number"&&Number.isFinite(n)?Math.min(8,Math.max(0,n)):1,o=_l.get(e);return o||(o={real:t,virtual:t},_l.set(e,o)),o.virtual+=(t-o.real)*r,o.real=t,o.virtual}function Cl(e,t,n){let r=Do;Do=cc(e?.current.timing?.ease);try{let o=e?.current.draw;return typeof o!="function"?n(t):!!o(t,i=>n(i??t))}finally{Do=r}}function Pt(e,t,n){let r=(e??"").trim(),o=/^var\(\s*(--[\w-]+)\s*(?:,\s*(.+))?\)$/.exec(r);if(o?r=Ul(t,o[1])||(o[2]??"").trim():r.startsWith("--")&&(r=Ul(t,r)),!r)return n?Pt(n,t):null;if(/^#[\da-f]{6}$/i.test(r))return r.toLowerCase();if(/^#[\da-f]{3}$/i.test(r))return`#${[...r.slice(1)].map(u=>u+u).join("")}`.toLowerCase();let i=/^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)/i.exec(r);if(i)return Io([+i[1],+i[2],+i[3]]);if(tn===void 0)try{tn=typeof document>"u"?null:Object.assign(document.createElement("canvas"),{width:1,height:1}).getContext("2d",{willReadFrequently:!0})}catch{tn=null}if(!tn)return n?Pt(n,t):null;tn.clearRect(0,0,1,1),tn.fillStyle="#000",tn.fillStyle=r,tn.fillRect(0,0,1,1);let[c,l,f]=tn.getImageData(0,0,1,1).data;return Io([c,l,f])}function Uo(e){let t=typeof getComputedStyle=="function"?getComputedStyle(e):null,n=/^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)(?:\s*[,/]\s*([\d.]+%?))?/i.exec(t?.backgroundColor??"");if(n&&(n[4]===void 0?1:n[4].endsWith("%")?parseFloat(n[4])/100:parseFloat(n[4]))>=.5)return .2126*+n[1]+.7152*+n[2]+.0722*+n[3]<128;let r=Pt(t?.color??"",e);if(!r)return typeof matchMedia=="function"&&matchMedia("(prefers-color-scheme: dark)").matches;let[o,i,c]=Jn(r);return .2126*o+.7152*i+.0722*c>140}function Bo(){let e=[];return{set(t,n,r){e.some(([o,i])=>o===t&&i===n)||e.push([t,n,t.style.getPropertyValue(n)]),t.style.setProperty(n,r)},restore(){for(let[t,n,r]of e.reverse())r?t.style.setProperty(n,r):t.style.removeProperty(n);e.length=0}}}function Nl(e="",t=!1){let n=document.createElement("span");return n.style.cssText="position:absolute;width:1px;height:1px;margin:-1px;padding:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap;border:0",t&&n.setAttribute("aria-live","polite"),n.textContent=e,n}function hc(e,t){let n=e.getBoundingClientRect(),r=t.getBoundingClientRect(),o=n.width/(e.offsetWidth||n.width||1)||1;return{x:(r.left-n.left)/o,y:(r.top-n.top)/o,w:r.width/o,h:r.height/o}}function fc(e,t){let n={...e,...t},r=e.look,o=t.look;return o&&(n.look=Object.fromEntries(Object.entries({...r,...o}).filter(([,i])=>i!==void 0))),n}function Ol(e){let{host:t,layer:n="over",outset:r=0,kit:o}=e;if(typeof document>"u")return null;let i=`position:absolute;left:${-r}px;top:${-r}px;width:calc(100% + ${2*r}px);height:calc(100% + ${2*r}px);pointer-events:none;z-index:${n==="under"?-1:"auto"}`;if(!dl())return o?.current.poster&&Po(t,o.current.poster,i,o),null;let c=Bo(),l=document.createElement("canvas"),f=document.createElement("canvas"),u=f.getContext("2d");if(!u)return null;getComputedStyle(t).position==="static"&&c.set(t,"position","relative"),n==="under"&&c.set(t,"isolation","isolate"),l.setAttribute("aria-hidden","true"),l.dataset.asciiKit="";let h=l.style;h.position="absolute",h.left=h.top=-r+"px",h.width=h.height=`calc(100% + ${2*r}px)`,h.pointerEvents="none",h.zIndex=n==="under"?"-1":"",t.appendChild(l);let y=()=>{let we=getComputedStyle(t);ae.canvas.style.borderRadius=[we.borderTopLeftRadius,we.borderTopRightRadius,we.borderBottomRightRadius,we.borderBottomLeftRadius].map(pe=>r&&/^[\d.]+px$/.test(pe)?`${parseFloat(pe)+r}px`:pe).join(" ")},x=Uo(t),m=()=>Pt(e.ink(x),t)??Pt(getComputedStyle(t).color,t)??(x?"#d8d6cf":"#1d1d1b"),d=!1,g=!1,D=!0,a=!1,Z=-1/0,Ae=-1/0,W=go({target:t,move:we=>{Ae=we.timeStamp},leave(){}}),ae=Sl({host:t,canvas:l,kit:o,place:i,options:()=>({...So({...Dl,...e.look()},Fo(o)),ink:m(),interactionTarget:t,label:""}),onMount:(we,pe)=>{Il.set(pe,A),pe.removeAttribute("role"),pe.removeAttribute("aria-label"),we.ready.then(N,()=>{}),N()},onRelease:()=>{d&&Cn(Y),d=!1},onFail:()=>{_e(),e.onFail?.()}}),B=ae.field;y();let j=()=>!!(e.reducedMotion()??uc()),he=we=>hc(ae.canvas,we),$=we=>{let pe=ae.canvas,oe=Math.max(1,pe.clientWidth||t.clientWidth+2*r),k=Math.max(1,pe.clientHeight||t.clientHeight+2*r),K=e.resolution??1,[be,ue]=typeof K=="function"?K(oe,k):[Math.max(1,Math.round(oe*K)),Math.max(1,Math.round(k*K))];f.width===be&&f.height===ue||(f.width=be,f.height=ue),u.setTransform(1,0,0,1,0,0),u.globalAlpha=1,u.globalCompositeOperation="source-over",u.filter="none",u.fillStyle="#000",u.fillRect(0,0,be,ue);let Pe=!1;try{Pe=Cl(o,{pen:u,width:be,height:ue,w:oe,h:k,scale:be/oe,now:o?Pl(o):we,still:j(),dark:x,box:he},e.paint)}catch(Ge){typeof console<"u"&&console.error(Ge)}return B.setSource(f),a||B.redraw(),Pe};function A(){let we=ae.canvas,pe=Math.max(1,we.clientWidth||t.clientWidth+2*r),oe=Math.max(1,we.clientHeight||t.clientHeight+2*r),k=e.resolution??1,[K,be]=typeof k=="function"?k(pe,oe):[Math.max(1,Math.round(pe*k)),Math.max(1,Math.round(oe*k))],ue=document.createElement("canvas");ue.width=K,ue.height=be;let Pe=ue.getContext("2d");if(!Pe)return null;Pe.fillStyle="#000",Pe.fillRect(0,0,K,be);try{Cl(o,{pen:Pe,width:K,height:be,w:pe,h:oe,scale:K/pe,now:Pl(o),still:!0,dark:x,box:he},e.paint)}catch{return null}return ue}function Y(we){if(d=!1,!(a||g||!ae.live)){if(we-Z<(Ll??(Ll=(()=>{let pe=typeof navigator>"u"?void 0:navigator;return 1e3/(pe&&(pe.hardwareConcurrency>0&&pe.hardwareConcurrency<=2||pe.deviceMemory&&pe.deviceMemory<=2||pe.connection?.saveData)?30:60)-2})()))*uo()&&we-Ae>1e3)return d=!0,void Pn(Y);Z=we,!$(we)||j()||!D||typeof document<"u"&&document.hidden||(d=!0,Pn(Y))}}function N(){d||a||g||!ae.live||(d=!0,Pn(Y))}Il.set(l,A);let F=typeof ResizeObserver=="function"?new ResizeObserver(()=>{y(),B.resize(),!ae.live||a||g||$(performance.now()),N()}):null;F?.observe(t);let L=typeof IntersectionObserver=="function"?new IntersectionObserver(([we])=>{D=we.isIntersecting,D&&N()},{rootMargin:"64px"}):null;L?.observe(t);let U=ca(()=>{document.hidden||N()}),ve=!1,xe=()=>{ve=!1,a||(x=Uo(t),B.update({ink:m()}),e.onTheme?.(),N())},Se=vo(()=>{ve||a||(ve=!0,Pn(xe))}),Te=ua(N);function _e(){a||(a=!0,d&&Cn(Y),ve&&Cn(xe),d=ve=!1,F?.disconnect(),L?.disconnect(),U(),W(),Se(),Te(),ae.destroy(),c.restore(),f.width=f.height=1)}return ae.start(),ae.failed?(_e(),null):{field:B,get canvas(){return ae.canvas},get live(){return ae.live},kick:N,refresh(){a||(x=Uo(t),B.update({...So({...Dl,...e.look()},Fo(o)),ink:m()}),N())},still:j,dark:()=>x,box:he,play(){g&&(g=!1,B.play(),N())},pause(){g=!0,d&&Cn(Y),d=!1,B.pause()},destroy:_e}}function Gl(e,t,n,r,o=()=>{}){let i=!1;return Object.defineProperties(r,Object.getOwnPropertyDescriptors({get supported(){return!!e()&&!i},get field(){return i?null:e()?.field??null},update(l){if(i)return;t.current=fc(t.current,l);let f=l.poster;f&&Al(t,f),n(t.current)},play(){i||e()?.play()},pause(){i||e()?.pause()},destroy(){i||(i=!0,e()?.destroy(),Fl(t),o())}}))}var gt,lc,sc,Ll,Do,_l,tn,uc,Dl,Ul,Io,Jn,Bl,Il,Xl=jr(()=>{Co();bo();gt=(e,t=0,n=1)=>Math.min(n,Math.max(t,e));lc=Qn(.16,1,.3,1),sc={linear:e=>e,house:lc,ease:Qn(.25,.1,.25,1),"ease-in":Qn(.42,0,1,1),"ease-out":Qn(0,0,.58,1),"ease-in-out":Qn(.42,0,.58,1)};Do=null,_l=new WeakMap;uc=()=>typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,Dl={scene:"none",background:"transparent",color:"ink",levels:"none",fit:"cover",focus:{x:.5,y:.5},vignette:0,drift:0,hover:"none",shade:0,contrast:1,brightness:0,gamma:1,maxPixelRatio:2,clear:!1};Ul=(e,t)=>typeof getComputedStyle=="function"?getComputedStyle(e).getPropertyValue(t).trim():"",Io=e=>`#${e.map(t=>Math.round(gt(t,0,255)).toString(16).padStart(2,"0")).join("")}`,Jn=e=>{let t=parseInt(e.slice(1,7),16);return[t>>16&255,t>>8&255,255&t]},Bl=(e,t,n)=>{let r=Jn(e),o=Jn(t);return Io(r.map((i,c)=>i+(o[c]-i)*n))};Il=new WeakMap});Xl();Co();var Zn=["fish","shark","hammerhead","manta","jellyfish","school"],er={fish:{len:.13,speed:.55,beat:2.1,amp:.07,waves:.9,turn:1.8,prey:!0,hunter:!1},school:{len:.055,speed:1.15,beat:3.6,amp:.08,waves:.9,turn:3.4,prey:!0,hunter:!1},shark:{len:.5,speed:.3,beat:.8,amp:.065,waves:.75,turn:.6,prey:!1,hunter:!0},hammerhead:{len:.46,speed:.3,beat:.85,amp:.065,waves:.75,turn:.6,prey:!1,hunter:!0},manta:{len:.2,speed:.3,beat:.42,amp:.025,waves:.5,turn:.4,prey:!1,hunter:!1},jellyfish:{len:.085,speed:.4,beat:.6,amp:0,waves:0,turn:.35,prey:!1,hunter:!1}};function Ma(e,t){if(t=gt(t),e==="shark"||e==="hammerhead")return(e==="shark"?.1:.085)*(t<.3?(t/.3)**(e==="shark"?.6:.4):((1-t)/(1-.3))**1.35)+.008*t;if(e==="manta")return t<.5?.09*Math.sin(Math.PI*(t/.5)**.8):0;if(e==="jellyfish")return 0;let n=.32;return(e==="school"?.14:.16)*(t<n?Math.sin(t/n*Math.PI/2)**.7:((1-t)/(1-n))**1.1)+.01*t}var ft=16,dc=()=>({x:new Float32Array(17),y:new Float32Array(17),nx:new Float32Array(17),ny:new Float32Array(17)});function No(e,t,n,r,o,i,c,l,f){let u=i/ft,h=t,y=n;for(let x=0;x<=ft;x++){let m=x/ft,d=r-o*m;x>0&&(h-=Math.cos(d)*u,y-=Math.sin(d)*u);let g=l*i*(.12+.88*m*m)*Math.sin(c-m*f*Math.PI*2);e.x[x]=h-Math.sin(d)*g,e.y[x]=y+Math.cos(d)*g}for(let x=0;x<=ft;x++){let m=x>0?x-1:0,d=x<ft?x+1:ft,g=e.x[m]-e.x[d],D=e.y[m]-e.y[d],a=Math.hypot(g,D)||1;e.nx[x]=-D/a,e.ny[x]=g/a}}var _r=1/60,nn=2*Math.PI,Oo=e=>e-nn*Math.floor((e+Math.PI)/nn);function mc(e){let t=(2654435769^Math.floor(2654435761*e))>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,1|n),n^=n+Math.imul(n^n>>>7,61|n),((n^n>>>14)>>>0)/4294967296}}var qo=e=>Math.max(40,Math.min(e.w,e.h)),Go=(e,t,n)=>er[t.kind].len*t.size*qo(e)*(1-.5*t.z*n);function ql(e,t,n=1,r="turn"){return{w:e,h:t,t:0,bodies:[],order:[],pointer:{x:0,y:0,at:-1e9,on:!1},burst:{x:0,y:0,at:-1e9},rng:mc(n),edges:r,nextId:1,nextGroup:0,acc:0}}function jl(e){let{bodies:t,order:n}=e;n.length=t.length;for(let r=0;r<t.length;r++)n[r]=r;for(let r=1;r<n.length;r++){let o=n[r],i=t[o].z,c=r-1;for(;c>=0&&t[n[c]].z<i;)n[c+1]=n[c],c--;n[c+1]=o}}function Hl(e,t,n,r=1){let o=e.rng,i=260-e.bodies.length,c=Math.max(0,Math.min(i,Math.round(n)));if(!c||!er[t])return 0;let l=qo(e),f=t==="school"?e.nextGroup++:-1,u=e.w*(.15+.7*o()),h=e.h*(.15+.7*o()),y=o()*nn,x=o();for(let m=0;m<c;m++){let d=f>=0,g=d?er.school.len*r*l*.85*Math.sqrt(c):0,D=o()*nn,a=Math.sqrt(o())*g;e.bodies.push({id:e.nextId++,kind:t,size:r,x:d?u+Math.cos(D)*a:e.w*o(),y:d?h+Math.sin(D)*a:e.h*o(),heading:d?y+.4*(o()-.5):o()*nn,omega:0,speed:0,phase:o()*nn,z:d?gt(x+.15*(o()-.5)):o(),seed:d?7.31*f+.2*o():100*o(),group:f,fear:0})}return jl(e),c}function pc(e,t){let{bodies:n}=e;for(let r=n.length-1;r>=0;r--){let o=n[r];if(!t||o.kind===t){if(o.group>=0){let i=o.group;e.bodies=n.filter(c=>c.group!==i)}else n.splice(r,1);return jl(e),!0}}return!1}function gc(e,t,n){if(e.w===t&&e.h===n)return;let r=t/(e.w||t),o=n/(e.h||n);for(let i of e.bodies)i.x*=r,i.y*=o;e.w=t,e.h=n}var vc=(e,t)=>.6*Math.sin(.37*t+6.1*e)+.4*Math.sin(.91*t+2.3*e);function $l(e,t,n){let{bodies:r,pointer:o,burst:i}=e,c=qo(e),l=e.t,f=Math.max(0,n.speed),u=n.depth,h=n.interactive&&o.on&&l-o.at<2.5,y=n.interactive&&l-i.at<.9;for(let x=0;x<r.length;x++){let m=r[x],d=er[m.kind],g=Go(e,m,u),D=1-.5*m.z*u,a=Math.cos(m.heading),Z=Math.sin(m.heading),Ae=0,W=0;if(e.edges==="turn"){let A=Math.min(.16*c+.4*g,Math.min(e.w,e.h)/3);m.x<A?a+=2.5*(A-m.x)/A:m.x>e.w-A&&(a-=2.5*(m.x-e.w+A)/A),m.y<A?Z+=2.5*(A-m.y)/A:m.y>e.h-A&&(Z-=2.5*(m.y-e.h+A)/A)}if(d.prey){if(h){let A=.24*c,Y=m.x-o.x,N=m.y-o.y,F=Math.hypot(Y,N);if(F<A&&F>0){let L=(1-F/A)**2;a+=Y/F*L*5,Z+=N/F*L*5,Ae=Math.max(Ae,1.6*L)}}if(y){let A=.42*c,Y=m.x-i.x,N=m.y-i.y,F=Math.hypot(Y,N);if(F<A&&F>0){let L=1-F/A;a+=Y/F*L*6,Z+=N/F*L*6,Ae=Math.max(Ae,2*L)}}for(let A=0;A<r.length;A++){let Y=r[A];if(!er[Y.kind].hunter)continue;let N=.55*Go(e,Y,u),F=m.x-Y.x,L=m.y-Y.y,U=Math.hypot(F,L);if(U<N&&U>0){let ve=1-U/N;a+=F/U*ve*3,Z+=L/U*ve*3,Ae=Math.max(Ae,ve)}}}else if(d.hunter&&(h||y)){let A=y?i.x:o.x,Y=y?i.y:o.y,N=.65*c,F=A-m.x,L=Y-m.y,U=Math.hypot(F,L);if(U<N&&U>0){let ve=1-U/N;if(U>.7*g)a+=F/U*ve*2.4,Z+=L/U*ve*2.4;else{let xe=Math.sign(Oo(Math.atan2(L,F)-m.heading))||1;a+=-L/U*xe*1.6,Z+=F/U*xe*1.6}W=ve}}if(m.group>=0){let A=0,Y=0,N=0,F=0,L=0,U=0,ve=0,xe=1*g,Se=8*g;for(let Te=0;Te<r.length;Te++){let _e=r[Te];if(_e===m||_e.group!==m.group)continue;let we=_e.x-m.x,pe=_e.y-m.y,oe=Math.hypot(we,pe);if(!(oe>Se)&&(ve++,A+=Math.cos(_e.heading),Y+=Math.sin(_e.heading),N+=we,F+=pe,oe<xe&&oe>0)){let k=(1-oe/xe)/oe;L-=we*k,U-=pe*k}}if(ve){let Te=Math.hypot(A,Y)||1,_e=Math.hypot(N,F)||1;a+=A/Te*1.1+N/_e*1.1+1.8*L,Z+=Y/Te*1.1+F/_e*1.1+1.8*U}}m.fear=Math.max(m.fear-.9*t,Ae);let ae=d.turn*(1+2*m.fear+.6*W),B=gt(3*Oo(Math.atan2(Z,a)-m.heading)+vc(m.seed,l)*d.turn*.7,-ae,ae);m.omega+=(B-m.omega)*Math.min(1,3*t),m.heading=Oo(m.heading+m.omega*t*Math.min(1,f));let j=d.beat*nn*(1+1.4*m.fear);m.phase+=j*t*f;let he=d.speed*g*D*f*(1+1.8*m.fear+.25*W);if(m.kind==="jellyfish"){let A=Math.max(0,Math.sin(m.phase));he*=.25+1.6*A*A}m.speed+=(he-m.speed)*Math.min(1,t*(m.fear>.1?5:2)),m.x+=Math.cos(m.heading)*m.speed*t,m.y+=Math.sin(m.heading)*m.speed*t;let $=1.1*g;(e.edges==="wrap"||m.x<-2*$||m.x>e.w+2*$||m.y<-2*$||m.y>e.h+2*$)&&(m.x<-$?m.x+=e.w+2*$:m.x>e.w+$&&(m.x-=e.w+2*$),m.y<-$?m.y+=e.h+2*$:m.y>e.h+$&&(m.y-=e.h+2*$))}e.t+=t}function xc(e,t,n){for(e.acc=Math.min(e.acc+Math.max(0,t),.1);e.acc>=_r;)$l(e,_r,n),e.acc-=_r}var zl=null;function Wl(e,t){let n=(.2126*e[0]+.7152*e[1]+.0722*e[2])/255||.001;if(t<=n)return e.map(o=>o*t/n);let r=(t-n)/(1-n);return e.map(o=>o+(255-o)*r)}var ut=(e,t)=>{let n=e.styles[e.kind];return n?n[Math.round(63*gt(t))]:(zl??(zl=Array.from({length:256},(r,o)=>`rgb(${o},${o},${o})`)))[Math.round(255*gt(t))]};function Vl(e,t,n,r,o,i){let c=o/ft,l=Ma(t,c)*n*r;if(!i)return l;let f=Math.min(1,c/.12)*(c<.65?1:1-.3*Math.min(1,(c-.65)/.2));return Math.max(l,i*r*Math.min(e.cw,e.ch)*f)}function rn(e,t,n,r,o,i,c,l,f=0){let u=e.pen;u.fillStyle=ut(e,l),u.beginPath();for(let h=i;h<=c;h++){let y=Vl(e,n,r,o,h,f);h===i?u.moveTo(t.x[h]+t.nx[h]*y,t.y[h]+t.ny[h]*y):u.lineTo(t.x[h]+t.nx[h]*y,t.y[h]+t.ny[h]*y)}for(let h=c;h>=i;h--){let y=Vl(e,n,r,o,h,f);u.lineTo(t.x[h]-t.nx[h]*y,t.y[h]-t.ny[h]*y)}u.closePath(),u.fill()}function Yl(e,t,n,r,o,i,c){e.beginPath(),e.moveTo(t,n),e.lineTo(r,o),e.lineTo(i,c),e.closePath(),e.fill()}function yn(e,t,n,r){e.beginPath(),e.arc(t,n,Math.max(.3,r),0,nn),e.fill()}function Xo(e,t,n,r,o,i,c,l,f){let u=e.pen,h=t.ny[o],y=-t.nx[o],x=Ma(n,o/ft)*r*.9;u.fillStyle=ut(e,f);for(let m=-1;m<=1;m+=2){let d=t.nx[o]*m,g=t.ny[o]*m,D=t.x[o]+d*x,a=t.y[o]+g*x;Yl(u,D+h*l*.3*r,a+y*l*.3*r,D+d*i*r-h*c*r,a+g*i*r-y*c*r,D-h*l*r,a-y*l*r)}}function Kl(e,t,n,r,o,i,c,l){let f=e.pen,u=ft,h=-t.ny[u],y=t.nx[u],x=t.nx[u],m=t.ny[u],d=t.x[u],g=t.y[u];f.fillStyle=ut(e,l),f.beginPath(),f.moveTo(d+.02*x*n,g+.02*m*n),f.lineTo(d+(h*r*i+x*o*i)*n,g+(y*r*i+m*o*i)*n),f.quadraticCurveTo(d+h*r*.5*n,g+y*r*.5*n,d+(h*r*c-x*o*c)*n,g+(y*r*c-m*o*c)*n),f.lineTo(d-.02*x*n,g-.02*m*n),f.closePath(),f.fill()}function yc(e,t,n,r,o){let i=n.kind,c=i==="school";if(c&&r<8*e.cw)return e.pen.fillStyle=ut(e,.15),void e.pen.fillRect(Math.floor(n.x/e.cw)*e.cw,Math.floor(n.y/e.ch)*e.ch,e.cw,e.ch);if(Kl(e,t,r,c?.2:.22,.14,1,1,.8*o),c||Xo(e,t,i,r,5,.09,.08,.05,.7*o),rn(e,t,i,r,1,0,ft,.72*o),rn(e,t,i,r,.55,1,14,.9*o),!c){rn(e,t,i,r,.22,1,12,o),e.pen.fillStyle=ut(e,0);let l=Ma(i,.125)*r*.7;yn(e.pen,t.x[2]+t.nx[2]*l,t.y[2]+t.ny[2]*l,.025*r),yn(e.pen,t.x[2]-t.nx[2]*l,t.y[2]-t.ny[2]*l,.025*r)}}function Mc(e,t,n,r,o){let i=n.kind,c=e.pen,l=Math.min(e.cw,e.ch)/r;if(Kl(e,t,r,.19,.17+.5*l,1.2,.8,.55*o),Xo(e,t,i,r,5,.19,.2,.1+.7*l,.56*o),Xo(e,t,i,r,10,.07,.06,.04+.4*l,.5*o),rn(e,t,i,r,1,0,ft,.52*o,1.1),rn(e,t,i,r,.72,1,15,.66*o,.75),rn(e,t,i,r,.46,1,13,.82*o),rn(e,t,i,r,.3,3,9,.96*o),i==="hammerhead"){let f=t.ny[0],u=-t.nx[0],h=t.nx[0],y=t.ny[0],x=t.x[0]-.015*f*r,m=t.y[0]-.015*u*r,d=.2*r,g=.055*r;c.fillStyle=ut(e,.7*o),c.beginPath(),c.moveTo(x+h*d,m+y*d),c.quadraticCurveTo(x+.04*f*r,m+.04*u*r,x-h*d,m-y*d),c.lineTo(x-h*d*.9-f*g,m-y*d*.9-u*g),c.quadraticCurveTo(x-f*g*.4,m-u*g*.4,x+h*d*.9-f*g,m+y*d*.9-u*g),c.closePath(),c.fill(),c.fillStyle=ut(e,0),yn(c,x+h*d*.95-f*g*.4,m+y*d*.95-u*g*.4,.014*r),yn(c,x-h*d*.95-f*g*.4,m-y*d*.95-u*g*.4,.014*r)}else{c.fillStyle=ut(e,0);let f=Ma(i,.0875)*r*.8,u=1;yn(c,t.x[u]+t.nx[u]*f,t.y[u]+t.ny[u]*f,.011*r),yn(c,t.x[u]-t.nx[u]*f,t.y[u]-t.ny[u]*f,.011*r)}}var Vt={cx:0,cy:0,fx:1,fy:0},Rt=(e,t)=>Vt.cx+Vt.fx*e-Vt.fy*t,At=(e,t)=>Vt.cy+Vt.fy*e+Vt.fx*t;function bc(e,t,n,r,o){let i=e.pen,c=t.x[2]-t.x[6],l=t.y[2]-t.y[6],f=Math.hypot(c,l)||1;c/=f,l/=f,Vt.cx=t.x[4],Vt.cy=t.y[4],Vt.fx=c,Vt.fy=l;let u=.8*r*(.8+.2*Math.cos(n.phase)),h=.08*r*Math.sin(n.phase-.7);i.strokeStyle=ut(e,.7*o),i.lineWidth=Math.max(.6,.022*r),i.lineCap="round",i.lineJoin="round",i.beginPath(),i.moveTo(t.x[8],t.y[8]);for(let y=9;y<=ft;y++)i.lineTo(t.x[y],t.y[y]);i.stroke(),i.fillStyle=ut(e,.72*o),i.beginPath(),i.moveTo(Rt(.46*r,.08*r),At(.46*r,.08*r)),i.quadraticCurveTo(Rt(.3*r,.6*u),At(.3*r,.6*u),Rt(-.2*r-h,u),At(-.2*r-h,u)),i.quadraticCurveTo(Rt(-.12*r,.3*u),At(-.12*r,.3*u),Rt(-.44*r,.05*r),At(-.44*r,.05*r)),i.lineTo(Rt(-.44*r,-.05*r),At(-.44*r,-.05*r)),i.quadraticCurveTo(Rt(-.12*r,-.3*u),At(-.12*r,-.3*u),Rt(-.2*r-h,-u),At(-.2*r-h,-u)),i.quadraticCurveTo(Rt(.3*r,-.6*u),At(.3*r,-.6*u),Rt(.46*r,-.08*r),At(.46*r,-.08*r)),i.closePath(),i.fill(),i.fillStyle=ut(e,.8*o);for(let y=-1;y<=1;y+=2)Yl(i,Rt(.46*r,.12*y*r),At(.46*r,.12*y*r),Rt(.62*r,.08*y*r),At(.62*r,.08*y*r),Rt(.48*r,.03*y*r),At(.48*r,.03*y*r));rn(e,t,"manta",1.4*r,1,0,8,.86*o),rn(e,t,"manta",1.4*r,.4,1,7,o)}function wc(e,t,n,r,o){let i=e.pen,c=.5*r*(1.08-.16*Math.max(0,Math.sin(n.phase))),l=t.x[0],f=t.y[0];i.lineCap="round",i.lineJoin="round",i.strokeStyle=ut(e,.6*o),i.lineWidth=Math.max(.5,.035*r);for(let u=0;u<7;u++){let h=n.heading+Math.PI+2.4*(u/6-.5),y=l+Math.cos(h)*c*.85,x=f+Math.sin(h)*c*.85,m=.9+.35*Math.sin(n.seed+1.7*u);i.beginPath(),i.moveTo(y,x);for(let d=2;d<=ft;d+=2){let g=d/ft,D=.12*Math.sin(.8*n.phase+.9*u-5*g)*r*g;i.lineTo(y+(t.x[d]-l)*m+t.nx[d]*D,x+(t.y[d]-f)*m+t.ny[d]*D)}i.stroke()}i.strokeStyle=ut(e,.7*o),i.lineWidth=Math.max(.8,.08*r);for(let u=-1;u<=1;u++){i.beginPath(),i.moveTo(l,f);for(let h=2;h<=8;h+=2){let y=h/ft,x=(.08*u+.06*Math.sin(n.phase+2*u-6*y))*r;i.lineTo(l+.9*(t.x[h]-l)+t.nx[h]*x,f+.9*(t.y[h]-f)+t.ny[h]*x)}i.stroke()}i.fillStyle=ut(e,.6*o),yn(i,l,f,c),i.strokeStyle=ut(e,o),i.lineWidth=Math.max(.6,.2*c),i.beginPath(),i.arc(l,f,.88*c,0,nn),i.stroke(),i.fillStyle=ut(e,.78*o);for(let u=0;u<4;u++){let h=n.heading+Math.PI/4+u*Math.PI/2;yn(i,l+Math.cos(h)*c*.32,f+Math.sin(h)*c*.32,.13*c)}}function Ec(e,t,n,r,o=[],i=[0,0]){let c=Tc;c.pen=e,c.styles=o,c.cw=i[0],c.ch=i[1];let{bodies:l,order:f}=t;for(let u=0;u<f.length;u++){let h=l[f[u]];if(!h)continue;let y=er[h.kind],x=Go(t,h,r),m=1-.2*h.z*r,d=gt(h.speed>1?h.omega*x/h.speed*.7:0,-1.6,1.6);c.kind=Zn.indexOf(h.kind),h.kind==="jellyfish"?No(n,h.x,h.y,h.heading,d,1.9*x,.5*h.phase,.02,.6):h.kind==="manta"?No(n,h.x+Math.cos(h.heading)*x*.5,h.y+Math.sin(h.heading)*x*.5,h.heading,d,2*x,h.phase,y.amp,y.waves):No(n,h.x,h.y,h.heading,d,x,h.phase,y.amp,y.waves),h.kind==="fish"||h.kind==="school"?yc(c,n,h,x,m):h.kind==="shark"||h.kind==="hammerhead"?Mc(c,n,h,x,m):h.kind==="manta"?bc(c,n,h,x,m):wc(c,n,h,x,m)}}var Tc={pen:null,styles:[],kind:0,cw:0,ch:0},Ql=" .--',:;toxXS%#8@";El(Ql);var kc=[{kind:"shark"},{kind:"shark",size:.7},{kind:"hammerhead",size:.85},{kind:"shark",size:.5},{kind:"school",count:40},{kind:"school",count:34},{kind:"school",count:30},{kind:"school",count:24},{kind:"school",count:20}],Rc={speed:1,density:1,depth:.35,interactive:!0,ripples:!0,edges:"turn",seed:1,layer:"under",accents:!0,tint:"#8a96b8"};function Ho(e,t={}){let n={current:{...Rc,...t}},r=()=>n.current,o=Bo(),i=dc(),c=[10,15],l=Zn.map(()=>null),f=r().label?Nl(r().label):null,u=ql(0,0,r().seed,r().edges),h=!1,y=0,x=null,m={speed:1,depth:.7,interactive:!0},d={creatures:r().creatures,seed:r().seed,density:r().density},g=(B,j)=>{u=ql(B,j,r().seed,r().edges);for(let $ of r().creatures??kc){let A=$.kind==="school"?28:1;Hl(u,$.kind,($.count??A)*Math.max(0,r().density),$.size??1)}let he={speed:1,depth:gt(r().depth),interactive:!1};for(let $=0;$<1.5;$+=_r)$l(u,_r,he);h=!0},D=()=>{let B=r().palette;for(let j=0;j<Zn.length;j++){let he=B?.[Zn[j]],$=he?Pt(he,e):null;l[j]=$?Array.from({length:64},(A,Y)=>{let[N,F,L]=Wl(Jn($),Y/63);return`rgb(${0|N},${0|F},${0|L})`}):null}if(B){let j=Pt(r().ink??"--ascii-ink-strong",e)??Pt(getComputedStyle(e).color,e);for(let he=0;he<Zn.length;he++)!l[he]&&j&&(l[he]=Array.from({length:64},($,A)=>{let[Y,N,F]=Wl(Jn(j),A/63);return`rgb(${0|Y},${0|N},${0|F})`}))}},a=()=>{let B=r().background,j=B&&B!=="transparent"?Pt(B,e)??"transparent":"transparent",he=r().accents;return{mark:"inlay",charset:Ql,cellSize:15,cellAspect:.66,glyphScale:.7,fontWeight:500,contrast:1,background:j,color:r().palette?"source":"ink",saturation:1,accents:he===!0?.07:typeof he=="number"?he:0,shuffle:2,sample:"point",...r().look}};D(),x=Ol({host:e,kit:n,look:a,layer:r().layer,ink:()=>{let B=r().ink??"--ascii-ink-strong",j=r().tint;if(!j)return B;let he=Pt(B,e),$=Pt(j,e);return he&&$?Bl(he,$,.4):B},reducedMotion:()=>r().reducedMotion,resolution:(B,j)=>{let he=Math.min(.6,560/Math.max(B,j));return[Math.max(8,Math.round(B*he)),Math.max(8,Math.round(j*he))]},onFail:()=>{x=null,o.restore()},onTheme:()=>{D(),r().background&&r().background!=="transparent"&&x?.refresh()},paint:({pen:B,width:j,height:he,w:$,h:A,now:Y,still:N})=>{h?gc(u,$,A):g($,A);let F=y?Math.min(.1,Math.max(0,Y-y)/1e3):0;y=Y,N||xc(u,F,(m.speed=r().speed,m.depth=gt(r().depth),m.interactive=r().interactive,m)),B.setTransform(j/$,0,0,he/A,0,0);let L=x?.field.settings??a(),U=Math.min(2,globalThis.devicePixelRatio||1),ve=Math.max(2,Math.round((L.cellSize??15)*U));return c[0]=Math.max(2,Math.round(ve*(L.cellAspect??.66)))/U,c[1]=ve/U,Ec(B,u,i,gt(r().depth),l,c),!N&&r().speed>0}});let Z=B=>{let j=e.getBoundingClientRect();u.pointer.x=B.clientX-j.left,u.pointer.y=B.clientY-j.top},Ae=B=>{r().interactive&&(Z(B),u.pointer.on=!0,u.pointer.at=u.t,x?.kick())},W=()=>{u.pointer.on=!1},ae=B=>{r().interactive&&r().ripples&&B.button===0&&x&&(Z(B),u.burst.x=u.pointer.x,u.burst.y=u.pointer.y,u.burst.at=u.t,x.field.pulse({x:u.burst.x,y:u.burst.y,strength:.1}),x.kick())};return x&&(f&&e.appendChild(f),e.addEventListener("pointermove",Ae),e.addEventListener("pointerleave",W),e.addEventListener("pointerdown",ae)),Gl(()=>x,n,B=>{f&&(f.textContent=B.label??""),u.edges=B.edges,!h||d.creatures===B.creatures&&d.seed===B.seed&&d.density===B.density||g(u.w,u.h),d={creatures:B.creatures,seed:B.seed,density:B.density},D(),x?.refresh()},{add(B,j={}){h||g(u.w||800,u.h||450);let he=Hl(u,B,j.count??(B==="school"?28:1),j.size??1);return x?.kick(),he},remove(B){h||g(u.w||800,u.h||450);let j=pc(u,B);return x?.kick(),j},get count(){return h||g(u.w||800,u.h||450),u.bodies.length}},()=>{e.removeEventListener("pointermove",Ae),e.removeEventListener("pointerleave",W),e.removeEventListener("pointerdown",ae),f?.remove(),o.restore()})}var ba=new WeakMap;function jc(e){let{parentElement:t,data:n}=e,r=t.querySelector(".tank");if(!r)return;let o=t.querySelector(".tank-title"),i=t.querySelector(".tank-sub");o&&(o.textContent=n&&n.title||""),i&&(i.textContent=n&&n.subtitle||"");let c=ba.get(t);return c||(c={sea:Ho(r,{creatures:[{kind:"shark",size:1.5},{kind:"shark",size:1.1},{kind:"hammerhead",size:1.3},{kind:"school",count:26},{kind:"school",count:16}],palette:{shark:"#BF5FFF",hammerhead:"#BF5FFF",school:"#6f6f6f",fish:"#6f6f6f"},accents:!1,look:{cellSize:9},depth:.5,speed:.8,edges:"turn",seed:7,label:"Tanque em ASCII com tubaroes e cardumes nadando"})},ba.set(t,c)),()=>{let l=ba.get(t);l&&(l.sea.destroy(),ba.delete(t))}}export{jc as default};
