/* Hero art: native WebGL. No third-party requests, scroll locks or GPU-heavy scenes on mobile.
   Inspired by optical sculptural forms; not a rendering of a scientific neural network. */
(() => {
  const canvas = document.getElementById('heroCanvas');
  if (!canvas) return;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const mobile = window.matchMedia('(max-width: 760px)');
  const dataSaving = navigator.connection?.saveData;
  if (mobile.matches || dataSaving) return; // CSS illustration remains visible as a fallback.
  let gl;
  try { gl = canvas.getContext('webgl', {alpha:true,antialias:false,depth:false,stencil:false,powerPreference:'low-power',preserveDrawingBuffer:false}); }
  catch { return; }
  if (!gl) return;
  const vertex = `attribute vec2 aPosition;void main(){gl_Position=vec4(aPosition,0.,1.);}`;
  const fragment = `
precision highp float;
uniform vec2 uResolution;
uniform float uTime;
uniform vec2 uPointer;
#define STEPS 60
mat2 rot(float a){float s=sin(a),c=cos(a);return mat2(c,-s,s,c);}
float torus(vec3 p,vec2 t){return length(vec2(length(p.xz)-t.x,p.y))-t.y;}
float mapScene(vec3 p){
  p.xz=rot(-.22-uTime*.10+uPointer.x*.12)*p.xz;
  p.xy=rot(.24+sin(uTime*.14)*.07+uPointer.y*.10)*p.xy;
  vec3 q=p;
  q.yz=rot(.77)*q.yz;
  float a=torus(q,vec2(.96,.29));
  q=p;
  q.xy=rot(-.89)*q.xy;
  q.xz=rot(.54)*q.xz;
  float b=torus(q,vec2(.79,.23));
  // precise union preserves the beautiful negative space in the sculpture
  return min(a,b);
}
vec3 normalAt(vec3 p){vec2 e=vec2(.0015,0.);return normalize(vec3(mapScene(p+e.xyy)-mapScene(p-e.xyy),mapScene(p+e.yxy)-mapScene(p-e.yxy),mapScene(p+e.yyx)-mapScene(p-e.yyx)));}
void main(){
  vec2 uv=(gl_FragCoord.xy-.5*uResolution)/min(uResolution.x,uResolution.y);
  vec3 ro=vec3(0.,0.,4.25);
  vec3 rd=normalize(vec3(uv*2.23,-3.3));
  float t=0.;bool hit=false;
  for(int i=0;i<STEPS;i++){
    vec3 p=ro+rd*t;
    float d=mapScene(p);
    if(d<.0016){hit=true;break;}
    t+=d*.76;
    if(t>8.)break;
  }
  if(!hit){gl_FragColor=vec4(0.);return;}
  vec3 pos=ro+rd*t;
  vec3 n=normalAt(pos);
  vec3 v=normalize(ro-pos);
  float fres=pow(1.-max(dot(n,v),0.),2.65);
  vec3 key=normalize(vec3(-.65,1.1,2.9));
  vec3 fill=normalize(vec3(1.7,-.15,1.5));
  float bright=max(dot(n,key),0.);
  float cool=max(dot(n,fill),0.);
  float a=atan(n.y,n.x);
  float satin=sin(a*3.3+n.z*5.7+uTime*.27);
  vec3 base=mix(vec3(.11,.11,.22),vec3(.55,.57,.77),.5+.5*n.y);
  base+=.13*vec3(.32,.35,.72)*satin;
  base+=vec3(.60,.60,.72)*pow(bright,1.5);
  base+=vec3(.28,.39,.47)*pow(cool,3.);
  vec3 r=reflect(-key,n);
  float spec=pow(max(dot(r,v),0.),38.);
  float spec2=pow(max(dot(reflect(-fill,n),v),0.),15.);
  vec3 col=base+vec3(1.20,1.08,1.16)*spec*1.5+vec3(.27,.55,1.)*spec2*.9;
  col=mix(col,vec3(.62,.57,1.0),fres*.75);
  col+=vec3(.35,.43,.78)*fres*.3;
  col=pow(max(col,0.),vec3(.82));
  float alpha=1.-smoothstep(0.94,1.14,length(uv));
  gl_FragColor=vec4(min(col,vec3(1.)),alpha);
}`;
  function compile(type,src) {
    const s=gl.createShader(type); gl.shaderSource(s,src); gl.compileShader(s);
    if(!gl.getShaderParameter(s,gl.COMPILE_STATUS)){gl.deleteShader(s);return null;}return s;
  }
  const vs=compile(gl.VERTEX_SHADER,vertex),fs=compile(gl.FRAGMENT_SHADER,fragment);
  if(!vs||!fs)return;
  const program=gl.createProgram();gl.attachShader(program,vs);gl.attachShader(program,fs);gl.linkProgram(program);
  if(!gl.getProgramParameter(program,gl.LINK_STATUS))return;
  gl.useProgram(program);
  const buff=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buff);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
  const loc=gl.getAttribLocation(program,'aPosition');gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0);
  const uR=gl.getUniformLocation(program,'uResolution'),uT=gl.getUniformLocation(program,'uTime'),uP=gl.getUniformLocation(program,'uPointer');
  const pointer={x:0,y:0};let shown=true,frame=0,last=0,clock=0,destroyed=false;
  function resize(){
    const rect=canvas.getBoundingClientRect();
    if(rect.width<40)return;
    const scale=Math.min(window.devicePixelRatio||1,1.15);
    // Modest render target: 3D is a visual enhancement, never the primary content.
    canvas.width=Math.min(520,Math.round(rect.width*scale));canvas.height=Math.min(520,Math.round(rect.height*scale));
    gl.viewport(0,0,canvas.width,canvas.height);gl.uniform2f(uR,canvas.width,canvas.height);
  }
  function draw(ts){
    frame=0;
    if(destroyed||!shown||document.hidden)return;
    if(ts-last>=41||reduceMotion.matches){
      clock=ts*.001;gl.uniform1f(uT,reduceMotion.matches?0:clock);
      gl.uniform2f(uP,pointer.x,pointer.y);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
      last=ts;canvas.classList.add('ready');
    }
    if(!reduceMotion.matches)frame=requestAnimationFrame(draw);
  }
  function start(){if(!frame&&!document.hidden&&shown)frame=requestAnimationFrame(draw)}
  canvas.parentElement.addEventListener('pointermove',(e)=>{
    if(e.pointerType==='touch')return;
    const r=canvas.getBoundingClientRect();pointer.x=((e.clientX-r.left)/r.width-.5)*2;pointer.y=((e.clientY-r.top)/r.height-.5)*2;
  },{passive:true});
  const intersection=new IntersectionObserver(([e])=>{shown=e.isIntersecting;if(shown)start();else if(frame){cancelAnimationFrame(frame);frame=0}},{threshold:0.01});intersection.observe(canvas);
  document.addEventListener('visibilitychange',()=>{if(document.hidden){cancelAnimationFrame(frame);frame=0}else start()});
  reduceMotion.addEventListener?.('change',()=>{cancelAnimationFrame(frame);frame=0;start()});
  window.addEventListener('resize',()=>{resize();start()},{passive:true});
  canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();destroyed=true;cancelAnimationFrame(frame);canvas.classList.remove('ready')});
  resize();start();
})();
