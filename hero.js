// Hero fonu: WebGL-də çəkilən, yavaş axan isti-soyuq atmosfer, dən və ulduzlar.
// WebGL olmasa CSS qradiyenti qalır.
(() => {
  const canvas = document.getElementById('sky');
  const gl = canvas.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'low-power' });
  if (!gl) return;
  const vs = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
  const fs = `precision mediump float;
uniform vec2 r;uniform float t;uniform vec2 m;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*n(p);p=p*2.03+vec2(1.7,9.2);a*=.5;}return v;}
void main(){
 vec2 uv=gl_FragCoord.xy/r, p=(gl_FragCoord.xy-.5*r)/r.y;
 float q=fbm(p*1.3+vec2(t*.025,-t*.018));
 float f=fbm(p*1.7+q*1.6+vec2(-t*.02,t*.015));
 vec3 ink=vec3(.02,.027,.047);
 vec3 amber=vec3(.66,.33,.13), ember=vec3(.36,.14,.07), blue=vec3(.19,.43,.86), teal=vec3(.25,.72,.82);
 float warm=smoothstep(.62,-.15,uv.x+(f-.5)*.55)*(.35+.9*f);
 float cool=smoothstep(.38,1.12,uv.x-(f-.5)*.5)*(.3+.95*f);
 vec3 c=ink+mix(ember,amber,f)*warm*.95+mix(blue,teal,smoothstep(.55,.9,f)*uv.y)*cool*.9;
 c+=amber*.22*smoothstep(.55,0.,distance(uv,m))*warm;
 c+=blue*.18*smoothstep(.55,0.,distance(uv,m))*cool;
 c*=mix(.5,1.,smoothstep(.0,.38,abs(uv.x-.5)+.18*(1.-uv.y)));
 vec2 g=gl_FragCoord.xy/2.;vec2 cell=floor(g/26.);float s=h(cell);
 vec2 sp=fract(g/26.)-vec2(fract(s*7.1),fract(s*3.3));
 c+=vec3(.85,.9,1.)*smoothstep(.06,.0,length(sp))*step(.9,s)*(.45+.55*sin(t*(1.+s*3.)+s*40.));
 c+=(h(gl_FragCoord.xy+fract(t)*91.)-.5)*.045;
 c=mix(ink,c,smoothstep(0.,.3,uv.y));
 gl_FragColor=vec4(c,1.);}`;
  const prog = gl.createProgram();
  for (const [type, src] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) {
    const sh = gl.createShader(type); gl.shaderSource(sh, src); gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) { console.warn(gl.getShaderInfoLog(sh)); return; }
    gl.attachShader(prog, sh);
  }
  gl.linkProgram(prog); gl.useProgram(prog);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const U = (k) => gl.getUniformLocation(prog, k), uR = U('r'), uT = U('t'), uM = U('m');

  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const mouse = [0.5, 0.6], aim = [0.5, 0.6];
  let visible = true, first = true;
  addEventListener('pointermove', (e) => {
    const b = canvas.getBoundingClientRect();
    aim[0] = (e.clientX - b.left) / b.width; aim[1] = 1 - (e.clientY - b.top) / b.height;
  }, { passive: true });
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(canvas);

  function size() {
    const scale = Math.min(devicePixelRatio || 1, 1.5) * 0.6; // yumşaq fon üçün tam ölçü lazım deyil
    const w = Math.round(canvas.clientWidth * scale), h = Math.round(canvas.clientHeight * scale);
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; gl.viewport(0, 0, w, h); }
  }
  function frame(now) {
    if (visible || first) {
      size();
      mouse[0] += (aim[0] - mouse[0]) * 0.04; mouse[1] += (aim[1] - mouse[1]) * 0.04;
      gl.uniform2f(uR, canvas.width, canvas.height);
      gl.uniform1f(uT, still.matches ? 20 : now / 1000 + 20);
      gl.uniform2f(uM, mouse[0], mouse[1]);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (first) { first = false; canvas.classList.add('on'); }
    }
    if (!still.matches) requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
  still.addEventListener('change', () => requestAnimationFrame(frame));
  addEventListener('resize', () => { if (still.matches) requestAnimationFrame(frame); });
})();
