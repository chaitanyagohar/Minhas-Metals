// The loading scene: the client's logo stands empty, molten metal is poured into it,
// and it cools into the finished logo. Drawn with one WebGL shader plus a spark layer.
// Everything is a function of time, so render(t) always gives the same frame.

export const DURATION = 5; // seconds until the scene has settled

// Logo artwork space: 944 x 632 px (public/brand/loader-logo.webp)
const LOGO_W = 944;
const LOGO_H = 632;
const STREAMS = [
  { x: 398, on: 0.75, land: 1.02, full: 3.05, off: 2.62 },
  { x: 692, on: 1.05, land: 1.32, full: 3.35, off: 2.92 },
];
const TOP = 50; // inner top edge of the two links
const BOTTOM = 583; // inner bottom edge
const FLOOR_AT_STREAM = 548; // where a stream meets the wall of an empty link

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (a: number, b: number, v: number) => {
  const x = clamp((v - a) / (b - a));
  return x * x * (3 - 2 * x);
};
/** Height of the metal in a link: quick start, steady rise, soft finish */
function levelAt(i: number, t: number) {
  const s = STREAMS[i];
  const x = clamp((t - s.land) / (s.full - s.land));
  const e = x < 0.12 ? (x * x) / 0.24 : x - 0.06;
  const f = clamp(e / 0.94);
  return BOTTOM + 14 - (BOTTOM - TOP + 32) * (f * 0.55 + smooth(0, 1, f) * 0.45);
}

const VERT = `attribute vec2 a; void main(){ gl_Position = vec4(a, 0., 1.); }`;

const FRAG = `
precision highp float;
uniform vec2 uRes; uniform float uT, uScale, uLift;
uniform vec2 uLevel, uSx, uHead, uTail, uFlow;
uniform float uFloor;
uniform float uKey, uCool, uShine, uHeat;
uniform sampler2D uLogo, uMap;
const vec2 L = vec2(944., 632.);
const float FLOOR = 640.;

float h21(vec2 p){ p = fract(p * vec2(123.34, 345.45)); p += dot(p, p + 34.345); return fract(p.x * p.y); }
float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f);
  return mix(mix(h21(i), h21(i+vec2(1,0)), f.x), mix(h21(i+vec2(0,1)), h21(i+vec2(1,1)), f.x), f.y); }
float fbm(vec2 p){ float s = 0., a = .5; for(int i=0;i<4;i++){ s += a*vn(p); p = mat2(1.6,1.2,-1.2,1.6)*p + 7.3; a *= .5; } return s; }
float soft(vec2 p){ return vn(p)*.62+vn(p*2.1+4.7)*.28+vn(p*4.3+1.9)*.10; }
float seg(vec2 p, vec2 a, vec2 b){ vec2 d = b-a; return length(p-a-d*clamp(dot(p-a,d)/dot(d,d),0.,1.)); }
vec3 heat(float t){ // colour of hot metal, linear light
  vec3 c = mix(vec3(.20,.012,.0), vec3(.92,.105,.004), smoothstep(.0,.36,t));
  c = mix(c, vec3(1.35,.27,.012), smoothstep(.36,.68,t));
  c = mix(c, vec3(1.9,.72,.10), smoothstep(.68,.95,t));
  return mix(c, vec3(2.6,1.75,.80), smoothstep(.95,1.3,t)); }
float sdO(vec2 p){ return (texture2D(uMap, p/L).r-.5)*96.; }
float sdS(vec2 p){ return (texture2D(uMap, p/L).g-.5)*96.; }
vec3 lin(vec3 c){ return pow(c, vec3(2.2)); }

// glow of the metal inside link i, from a point p
float bodyGlow(vec2 p, float ox, float lvl, float r){
  vec2 a = vec2(290.+ox, 155.), b = vec2(490.+ox, 480.);
  float k = clamp((lvl-70.)/500., 0., 1.);
  vec2 c = mix(a, b, clamp((lvl-140.)/350., 0., .98));
  float d = max(0., seg(p, c, b)-88.);
  return (1.-k)*(1.-k*.4)/(1.+d*d/(r*r));
}
float streamW(float y, float i){
  float f = 13. - 4.*smoothstep(-500., 500., y);
  return f*(1.+.11*sin(y*.017-uT*21.+i*2.)+.06*sin(y*.043-uT*37.)); }
float streamX(float y, float i){ return 1.6*sin(y*.012-uT*9.+i)+.8*sin(y*.031-uT*17.); }

vec3 scene(vec2 p, float refl){
  vec2 uv = p/L;
  bool inBox = all(greaterThan(uv, vec2(0.))) && all(lessThan(uv, vec2(1.)));
  // ---- light arriving at this point
  float g0 = bodyGlow(p, 0., uLevel.x, 70.), g1 = bodyGlow(p, 294., uLevel.y, 70.);
  float w0 = bodyGlow(p, 0., uLevel.x, 330.), w1 = bodyGlow(p, 294., uLevel.y, 330.);
  vec2 ends = min(uHead, min(uLevel, vec2(uFloor)));
  vec2 sd = vec2(p.x)-uSx;
  vec2 on = step(uTail, ends);
  vec2 yy = max(max(uTail-p.y, p.y-ends), 0.);
  vec2 sl = on/(1.+(sd*sd+yy*yy)/2600.);
  vec2 slw = on/(1.+(sd*sd+yy*yy)/42000.);
  float hot = uHeat;
  // ---- background: soft back light, haze, light of the metal in the haze
  float n = fbm(p*.0034+vec2(uT*.05, -uT*.13));
  vec3 col = vec3(.0060,.0062,.0070);
  float back = exp(-dot((p-vec2(472.,250.))/vec2(560.,380.), (p-vec2(472.,250.))/vec2(560.,380.)));
  col += vec3(.017,.019,.024)*back*uKey*(.45+1.1*n);
  // a soft shaft of light from above
  float shaft = exp(-pow((p.x-472.+(p.y-300.)*.12)/(210.+max(p.y+300.,0.)*.22),2.))*smoothstep(700.,-500.,p.y);
  col += vec3(.020,.022,.027)*shaft*uKey*(.5+n);
  vec3 warm = vec3(1.,.22,.035);
  col += warm*(.030*(w0+w1)+.016*(slw.x+slw.y))*hot*(.15+1.7*n*n*1.6);
  col += warm*.10*(g0*g0+g1*g1)*hot;
  col *= mix(1., .12, smoothstep(FLOOR-150., FLOOR, p.y)*.8);
  float cov = 0.; 
  if(inBox){
    float s = sdS(p), o = sdO(p);
    vec4 tx = texture2D(uLogo, uv); vec3 base = lin(tx.rgb);
    cov = tx.a;
    vec2 e = vec2(3.,0.);
    vec2 nO = vec2(sdO(p+e.xy)-sdO(p-e.xy), sdO(p+e.yx)-sdO(p-e.yx))/6.;
    vec2 nS = vec2(sdS(p+e.xy)-sdS(p-e.xy), sdS(p+e.yx)-sdS(p-e.yx))/6.;
    float id = step(.5, texture2D(uMap, uv).b);
    float lvl = mix(uLevel.x, uLevel.y, id), sx = mix(uSx.x, uSx.y, id), flow = mix(uFlow.x, uFlow.y, id);
    float grain = fbm(p*vec2(.09,.11)), fine = vn(p*.9);
    vec3 warmHere = warm*hot*(1.0*(g0+g1)+.9*(sl.x+sl.y));

    // body: dark cast steel, the logo's own shading, lit from upper left and by the metal
    base = mix(base, vec3(.017,.018,.019), smoothstep(-9.,-4.,o));
    vec3 body = max(base, vec3(.004))*uKey*(1.02+.35*grain);
    float rim = smoothstep(11.,1.,s);
    body += vec3(.36,.39,.45)*rim*pow(max(dot(-nS, normalize(vec2(-.55,-.85))),0.),2.)*.75*uKey;
    float lip = smoothstep(-11.,-1.,o)*step(o,1.);
    body += vec3(.36,.39,.45)*lip*pow(max(dot(nO, normalize(vec2(-.5,-.85))),0.),2.)*.42*uKey;
    body += warmHere*(.020+.11*rim+.50*lip)*(.6+.7*grain);

    // empty recess: walls fall away from the lip, rough floor
    float wall = 1.-smoothstep(0.,17.,o);
    float wl = dot(nO, normalize(vec2(-.5,-.85)));
    float shadow = 1.-.80*smoothstep(46.,2.,o+26.*dot(nO, vec2(-.45,-.85))*smoothstep(48.,0.,o));
    vec3 rec = vec3(.030,.031,.034)*(.55+.8*grain+.12*fine)*shadow*uKey;
    rec += vec3(.30,.33,.38)*wall*pow(max(-wl,0.),1.5)*.17*uKey;
    float above = max(lvl-p.y, 0.);
    float up = exp(-above/95.)*smoothstep(600.,560.,lvl);
    rec += warm*hot*(up*(.34+.9*wall)+.42*(sl.x*(1.-id)+sl.y*id)*(.5+wall))*(.55+.7*grain);

    // molten metal
    float dx = p.x-sx;
    float a = flow*exp(-abs(dx)/70.);
    float wave = 2.6*sin(p.x*.045+uT*6.+id*2.)+1.7*sin(p.x*.083-uT*8.7)+a*(5.5*sin(abs(dx)*.13-uT*19.)-3.);
    wave *= mix(.35, 1., flow);
    float lip2 = 9.*sqrt(clamp(o/46.,0.,1.));
    float yTop = lvl+wave-lip2, yFront = lvl+wave*.7+lip2;
    float inside = smoothstep(yTop-1.3, yTop+1.3, p.y);
    vec2 q = p*.0105; q.y += uT*.10;
float m1 = soft(q*1.1+vec2(0.,uT*.22)+id*9.);
    vec2 fq = q*1.25+vec2(m1*2.4, -uT*.35)+3.1;
    float m2 = soft(fq);
    float depth = max(p.y-lvl, 0.);
    float T = .43+.34*(m2-.5)+.10*(m1-.5);
    T += .50*flow*exp(-abs(dx)/40.)*exp(-depth/105.);
    T += .22*exp(-depth/30.);
    T -= .26*smoothstep(24.,0.,o);
    vec3 liq = heat(T)*(.72+.34*smoothstep(0.,30.,o));
    // slow folds in the metal catch the light
    float fold = soft(fq+vec2(.10,.17));
    liq *= 1.+clamp((m2-fold)*2.2,-.25,.40);
    // top surface seen slightly from above
    float surf = 1.-smoothstep(yFront-1.6, yFront+1.6, p.y);
    vec3 top = heat(.84+.14*sin(p.x*.06+uT*5.)*vn(vec2(p.x*.04,uT*2.))+.35*flow*exp(-abs(dx)/60.));
    liq = mix(liq, top, surf);
    liq += vec3(1.,.60,.22)*.75*exp(-pow((p.y-yFront)/2.4,2.));
    vec3 cav = mix(rec, liq*hot, inside);

    float aO = smoothstep(-.8,.8,o);
    vec3 c = mix(body, cav, aO);
    // overshoot of light over the lip
    c += warm*hot*inside*.55*exp(-max(-o,0.)/7.)*(1.-aO);
    col = mix(col, c, cov);
  }
  // ---- the falling metal, in front of everything
  for(int i=0;i<2;i++){
    float fi = float(i); float sx = i==0?uSx.x:uSx.y, hd = i==0?uHead.x:uHead.y, tl = i==0?uTail.x:uTail.y, lv = i==0?uLevel.x:uLevel.y;
    lv = min(lv, uFloor); float end = min(hd, lv);
    if(tl < end){
      float w = streamW(p.y, fi);
      w *= smoothstep(tl, tl+260., p.y+1.);                          // thins out as the pour ends
      w *= 1.+.75*exp(-pow((p.y-hd+16.)/20.,2.));                     // heavy leading drop
      w *= 1.+1.5*exp(-max(lv-p.y,0.)/9.)*step(lv-2., hd);           // spreads where it lands
      float ed = p.y>end-10. && hd<lv ? sqrt(max(0.,1.-pow((p.y-end+10.)/10.,2.))) : step(p.y,end);
      w *= ed;
      float x = p.x-sx-streamX(p.y, fi);
      float m = smoothstep(w+1., w-1., abs(x))*step(.5,w);
      float r = clamp(abs(x)/max(w,.01),0.,1.);
      float st = vn(vec2(x*.35, p.y*.018-uT*13.));
      vec3 sc = heat(1.12-.66*r*r+.34*(st-.5));
      sc += vec3(1.,.8,.5)*.55*smoothstep(.22,0.,abs(x/max(w,.01)+.38));
      col = mix(col, sc, m);
      float fade = smoothstep(end+30., end-30., p.y)*smoothstep(tl+40., tl+320., p.y);
      col += vec3(1.,.24,.03)*(.20*exp(-max(abs(x)-w,0.)/8.)+.055*exp(-max(abs(x)-w,0.)/36.))*(1.-m)*fade;
    }
    float im = smoothstep(lv-60., lv, hd)*step(tl, lv)*(i==0?uFlow.x:uFlow.y)*smoothstep(48., 66., lv);
    vec2 ip = (p-vec2(sx, lv-2.))/vec2(1.5,1.);
    col += vec3(1.,.52,.16)*im*(.60*exp(-dot(ip,ip)/300.)+.11*exp(-length(ip)/50.));
  }
  return col;
}

vec3 aces(vec3 x){ return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.); }

void main(){
  vec2 px = vec2(gl_FragCoord.x, uRes.y-gl_FragCoord.y);
  vec2 p = (px-uRes*.5)/uScale + vec2(L.x*.5, L.y*.5+uLift);
  vec3 c; float fl = smoothstep(-14., 14., p.y-FLOOR);
  vec2 pr = p; float dd = max(p.y-FLOOR, 0.);
  if(p.y > FLOOR){ // polished floor
    pr.y = 2.*FLOOR-p.y;
    float rip = vn(vec2(p.x*.016, p.y*.11))-.5;
    pr.x += rip*(3.+dd*.10); pr.y += (vn(p*vec2(.02,.16))-.5)*(4.+dd*.10);
  }
  c = scene(pr, fl);
  // finished logo: the client's artwork, pixel for pixel
  vec2 uv = pr/L; float fin = 0.; vec3 art = vec3(0.);
  if(all(greaterThan(uv,vec2(0.))) && all(lessThan(uv,vec2(1.)))){
    vec4 tx = texture2D(uLogo, uv); art = tx.rgb;
    float s = sdS(pr), o = sdO(pr);
    float nz = soft(pr*.010);
    float front = uCool*2.3-.62;
    float k = smoothstep(front+.38, front-.38, .25+.75*nz*1.1+ .35*smoothstep(0.,48.,o));
    fin = tx.a*mix(smoothstep(.35,1.,uCool), k, smoothstep(-1.,1.,o));
    fin = mix(fin, tx.a, smoothstep(.85,1.,uCool));
    float sw = pr.x*.92+pr.y*.4 - mix(-250., 1450., uShine);
    art += (vec3(1.,.93,.84)*.20*exp(-sw*sw/3200.)+vec3(1.,.9,.75)*.09*exp(-sw*sw/22000.))*step(.001,uShine)*(1.-step(.999,uShine));
    // a thin light edge so the charcoal reads on the dark background
    vec2 e = vec2(3.,0.);
    vec2 nS = vec2(sdS(pr+e.xy)-sdS(pr-e.xy), sdS(pr+e.yx)-sdS(pr-e.yx))/6.;
    art += vec3(.30,.32,.35)*smoothstep(5.,.5,s)*pow(max(dot(-nS, normalize(vec2(-.45,-.9))),0.),1.5)*.8;
  }
  c = aces(c*1.05);
  c = pow(c, vec3(1./2.2));
  c = mix(c, art, fin);
  c *= mix(1., .62*(1.-.72*uCool)*exp(-dd/105.)+.02, fl);
    vec2 v = px/uRes-.5; c *= 1.-1.05*dot(v,v)*(1.-fin);
  c += (h21(px+fract(uT)*91.)-.5)*.022;
  gl_FragColor = vec4(c, 1.);
}`;

const SPARK_VERT = `
attribute vec2 o, v; attribute vec4 d; // d: birth, life, size, corner
uniform float uT, uScale, uLift; uniform vec2 uRes; varying float vA; varying vec2 vC;
vec2 pos(float t){ return o + v*t*(1.-.28*t) + vec2(0., 620.*t*t); }
void main(){
  float t = uT-d.x; float k = t/d.y;
  if(k<0.||k>1.){ gl_Position = vec4(2.,2.,0.,1.); return; }
  vec2 a = pos(t), b = pos(max(0., t-.022));
  vec2 dir = a-b; float len = max(length(dir), .001); dir /= len; vec2 n = vec2(-dir.y, dir.x);
  float ex = d.w>1.5 ? 1. : -1.; float si = mod(d.w,2.)>.5 ? 1. : -1.;
  float s = d.z*(1.-k*.6);
  vec2 p = mix(b, a, ex*.5+.5) + dir*ex*s*2. + n*si*s*2.;
  vC = vec2(ex, si); vA = pow(1.-k, .7);
  vec2 q = (p-vec2(472., 316.+uLift))*uScale; gl_Position = vec4(q.x*2./uRes.x, -q.y*2./uRes.y, 0., 1.);
}`;
const SPARK_FRAG = `
precision mediump float; varying float vA; varying vec2 vC;
void main(){ float r = length(vC*vec2(.8,1.)); float c = smoothstep(.55,.1,r), g = smoothstep(1.,.0,r);
  gl_FragColor = vec4((vec3(1.,.86,.55)*c+vec3(1.,.36,.06)*g*.55)*vA, 0.); }`;

function rng(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return s / 2147483647;
  };
}

function sparkData() {
  const r = rng(77);
  const out: number[] = [];
  const add = (x: number, y: number, vx: number, vy: number, b: number, life: number, size: number) => {
    for (const c of [0, 1, 2, 1, 2, 3]) out.push(x, y, vx, vy, b, life, size, c);
  };
  STREAMS.forEach((s, i) => {
    for (let n = 0; n < 170; n++) {
      const burst = n < 34;
      const b = burst ? s.land + r() * 0.12 : s.land + r() * (s.off - s.land);
      const a = -Math.PI / 2 + (r() - 0.5) * 2.1;
      const sp = (burst ? 300 : 170) + r() * r() * 520;
      add(s.x + (r() - 0.5) * 16, Math.min(levelAt(i, b), FLOOR_AT_STREAM) - 4, Math.cos(a) * sp, Math.sin(a) * sp, b, 0.35 + r() * 0.6, 1 + r() * 1.5);
    }
  });
  return new Float32Array(out);
}

export interface LoaderScene {
  resize: () => void;
  /** Draw at a lower resolution on devices that cannot keep up; returns false at the minimum */
  lighten: () => boolean;
  render: (t: number) => void;
  dispose: () => void;
}

export function createScene(canvas: HTMLCanvasElement, logo: TexImageSource, map: TexImageSource): LoaderScene | null {
  const gl = canvas.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'high-performance', premultipliedAlpha: false });
  if (!gl) return null;
  const compile = (type: number, src: string) => {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, src);
    gl.compileShader(s);
    return s;
  };
  const program = (v: string, f: string) => {
    const p = gl.createProgram()!;
    gl.attachShader(p, compile(gl.VERTEX_SHADER, v));
    gl.attachShader(p, compile(gl.FRAGMENT_SHADER, f));
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) {
      if (process.env.NODE_ENV !== 'production') console.warn('Loader shader', gl.getProgramInfoLog(p), gl.getError());
      return null;
    }
    return p;
  };
  const main = program(VERT, FRAG);
  const sparks = program(SPARK_VERT, SPARK_FRAG);
  if (!main || !sparks) return null;

  const texture = (unit: number, src: TexImageSource) => {
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  };
  texture(0, logo);
  texture(1, map);

  const quad = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, quad);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const data = sparkData();
  const sparkBuf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, sparkBuf);
  gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);

  const cache = new Map<string, WebGLUniformLocation | null>();
  const u = (p: WebGLProgram, n: string) => {
    const k = (p === main ? 'm' : 's') + n;
    if (!cache.has(k)) cache.set(k, gl.getUniformLocation(p, n));
    return cache.get(k)!;
  };

  let fit = 1;
  let quality = 1;
  const resize = () => {
    const w = canvas.clientWidth || window.innerWidth;
    const h = canvas.clientHeight || window.innerHeight;
    // keep the pixel count sensible on large and high-density screens
    const dpr = Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(2.1e6 / (w * h))) * quality;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    gl.viewport(0, 0, canvas.width, canvas.height);
    fit = Math.min((w * 0.7) / 760, (h * 0.46) / 560, 0.9) * dpr;
  };
  resize();

  const render = (t: number) => {
    const scale = fit * (1.13 - 0.13 * smooth(0, 4.2, t));
    const lift = 40;
    const lv = [levelAt(0, t), levelAt(1, t)];
    const head = STREAMS.map((s) => (t < s.on ? -1e4 : -760 + Math.pow((t - s.on) / (s.land - s.on), 1.7) * (BOTTOM + 760)));
    const tail = STREAMS.map((s) => (t < s.off ? -2000 : -900 + Math.pow((t - s.off) / 0.3, 1.6) * 1000));
    const flow = STREAMS.map((s) => smooth(s.land, s.land + 0.12, t) * (1 - smooth(s.off + 0.16, s.off + 0.5, t)));
    gl.disable(gl.BLEND);
    gl.useProgram(main);
    gl.bindBuffer(gl.ARRAY_BUFFER, quad);
    const a = gl.getAttribLocation(main, 'a');
    gl.enableVertexAttribArray(a);
    gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
    gl.uniform2f(u(main, 'uRes'), canvas.width, canvas.height);
    gl.uniform1f(u(main, 'uT'), t);
    gl.uniform1f(u(main, 'uScale'), scale);
    gl.uniform1f(u(main, 'uLift'), lift);
    gl.uniform2f(u(main, 'uLevel'), lv[0], lv[1]);
    gl.uniform1f(u(main, 'uFloor'), FLOOR_AT_STREAM);
    gl.uniform2f(u(main, 'uSx'), STREAMS[0].x, STREAMS[1].x);
    gl.uniform2f(u(main, 'uHead'), head[0], head[1]);
    gl.uniform2f(u(main, 'uTail'), tail[0], tail[1]);
    gl.uniform2f(u(main, 'uFlow'), flow[0], flow[1]);
    gl.uniform1f(u(main, 'uKey'), smooth(0, 0.8, t));
    gl.uniform1f(u(main, 'uHeat'), 1 - 0.72 * smooth(3.45, 4.5, t));
    gl.uniform1f(u(main, 'uCool'), smooth(3.3, 4.25, t));
    gl.uniform1f(u(main, 'uShine'), smooth(3.95, 4.95, t));
    gl.uniform1i(u(main, 'uLogo'), 0);
    gl.uniform1i(u(main, 'uMap'), 1);
    gl.drawArrays(gl.TRIANGLES, 0, 3);

    if (t > STREAMS[0].land && t < 4.4) {
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE);
      gl.useProgram(sparks);
      gl.bindBuffer(gl.ARRAY_BUFFER, sparkBuf);
      [['o', 2, 0], ['v', 2, 8], ['d', 4, 16]].forEach(([n, size, off]) => {
        const l = gl.getAttribLocation(sparks, n as string);
        gl.enableVertexAttribArray(l);
        gl.vertexAttribPointer(l, size as number, gl.FLOAT, false, 32, off as number);
      });
      gl.uniform2f(u(sparks, 'uRes'), canvas.width, canvas.height);
      gl.uniform1f(u(sparks, 'uT'), t);
      gl.uniform1f(u(sparks, 'uScale'), scale);
      gl.uniform1f(u(sparks, 'uLift'), lift);
      gl.drawArrays(gl.TRIANGLES, 0, data.length / 8);
    }
  };

  const lighten = () => {
    if (quality < 0.35) return false;
    quality *= 0.7;
    resize();
    return true;
  };

  return { resize, render, lighten, dispose: () => gl.getExtension('WEBGL_lose_context')?.loseContext() };
}

export { LOGO_W, LOGO_H };
