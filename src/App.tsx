import { useEffect, useRef, useState, type ReactNode } from 'react';

type IconName = 'paw'|'home'|'calendar'|'heart'|'search'|'spark'|'bell'|'grid';
const iconPaths: Record<IconName, ReactNode> = {
  paw: <><path d="M8 14c-2-1-4-3-3-6 1-2 3-2 4-1"/><path d="M16 14c2-1 4-3 3-6-1-2-3-2-4-1"/><path d="M12 7c-3 0-6 3-6 7 0 5 3 7 6 7s6-2 6-7c0-4-3-7-6-7Z"/></>,
  home: <><path d="m3 10 9-7 9 7"/><path d="M5 9v11h14V9"/><path d="M9 20v-6h6v6"/></>,
  calendar: <><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M16 3v4M8 3v4M3 10h18"/></>,
  heart: <><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z"/></>,
  search: <><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></>,
  spark: <><path d="m12 3 1.7 5.3L19 10l-5.3 1.7L12 17l-1.7-5.3L5 10l5.3-1.7L12 3Z"/><path d="m19 15 .7 2.3L22 18l-2.3.7L19 21l-.7-2.3L16 18l2.3-.7L19 15Z"/></>,
  bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"/><path d="M10 21h4"/></>,
  grid: <><rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/></>,
};

function Icon({ name, className = 'h-5 w-5' }: { name: IconName; className?: string }) {
  return <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{iconPaths[name]}</svg>;
}

function Section({ id, index, title, description, children }: { id:string; index:string; title:string; description:string; children:ReactNode }) {
  return <section id={id} className="scroll-mt-24 border-b border-petista-navy/10 py-12 lg:py-16">
    <div className="mb-8 grid gap-3 lg:grid-cols-[140px_1fr]">
      <div className="display-font text-xs font-bold tracking-[.18em] text-petista-info">{index}</div>
      <div><h2 className="display-font text-3xl font-semibold tracking-tight lg:text-4xl">{title}</h2><p className="mt-3 max-w-2xl text-base leading-7 text-petista-navy/60">{description}</p></div>
    </div>
    {children}
  </section>;
}

function Demo({ title, children, className = '' }: { title:string; children:ReactNode; className?:string }) {
  return <div className={`overflow-hidden rounded-2xl border border-petista-navy/10 bg-white ${className}`}>
    <div className="border-b border-petista-navy/10 px-5 py-3 text-xs font-semibold uppercase tracking-wider text-petista-navy/45">{title}</div>
    <div className="p-5">{children}</div>
  </div>;
}

function LiquidShader() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointer = useRef({ x:.5, y:.5 });
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const gl = canvas.getContext('webgl', { alpha:false, antialias:false, powerPreference:'low-power' });
    if (!gl) return;
    const vertex = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
    const fragment = `
      precision mediump float;
      uniform vec2 r; uniform vec2 m; uniform float t;
      void main(){
        vec2 uv=gl_FragCoord.xy/r;
        float d=distance(uv,m);
        float wave=sin(uv.x*7.+t*.22)+cos(uv.y*8.-t*.16);
        vec3 ice=vec3(.956,.972,.988);
        vec3 blue=vec3(.568,.749,.918);
        vec3 gold=vec3(.839,.722,.471);
        vec3 c=mix(ice,blue,smoothstep(.9,.1,d)*.42);
        c=mix(c,gold,.08+wave*.025);
        c+=.025*sin(d*22.-t*.7);
        gl_FragColor=vec4(c,1.);
      }`;
    const compile = (type:number, source:string) => {
      const shader=gl.createShader(type)!;
      gl.shaderSource(shader,source); gl.compileShader(shader);
      if (!gl.getShaderParameter(shader,gl.COMPILE_STATUS)) return null;
      return shader;
    };
    const vs=compile(gl.VERTEX_SHADER,vertex), fs=compile(gl.FRAGMENT_SHADER,fragment);
    if (!vs || !fs) return;
    const program=gl.createProgram()!;
    gl.attachShader(program,vs); gl.attachShader(program,fs); gl.linkProgram(program); gl.useProgram(program);
    const buffer=gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER,buffer);
    gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),gl.STATIC_DRAW);
    const position=gl.getAttribLocation(program,'p'); gl.enableVertexAttribArray(position); gl.vertexAttribPointer(position,2,gl.FLOAT,false,0,0);
    const resolution=gl.getUniformLocation(program,'r'), mouse=gl.getUniformLocation(program,'m'), time=gl.getUniformLocation(program,'t');
    let frame=0, start=performance.now();
    const render=(now:number) => {
      const dpr=Math.min(devicePixelRatio,1.5);
      const width=Math.round(canvas.clientWidth*dpr), height=Math.round(canvas.clientHeight*dpr);
      if(canvas.width!==width || canvas.height!==height){canvas.width=width;canvas.height=height;gl.viewport(0,0,width,height);}
      gl.uniform2f(resolution,width,height); gl.uniform2f(mouse,pointer.current.x,pointer.current.y);
      gl.uniform1f(time,(now-start)/1000); gl.drawArrays(gl.TRIANGLES,0,6);
      frame=requestAnimationFrame(render);
    };
    frame=requestAnimationFrame(render);
    const move=(event:PointerEvent)=>{const b=canvas.getBoundingClientRect();pointer.current={x:(event.clientX-b.left)/b.width,y:1-(event.clientY-b.top)/b.height};};
    canvas.addEventListener('pointermove',move);
    return ()=>{cancelAnimationFrame(frame);canvas.removeEventListener('pointermove',move);gl.deleteProgram(program);gl.deleteBuffer(buffer);gl.deleteShader(vs);gl.deleteShader(fs);};
  },[]);
  return <div className="shader-fallback relative h-72 overflow-hidden rounded-3xl" aria-label="Interactive white and blue liquid light demonstration">
    <canvas ref={canvasRef} className="shader-canvas" />
    <div className="pointer-events-none absolute inset-0 flex items-end p-6"><div className="glass max-w-xs rounded-2xl p-4"><p className="text-xs font-bold text-petista-info">LIVE REFRACTION</p><p className="mt-1 text-sm text-petista-navy/65">Move your pointer across the surface.</p></div></div>
  </div>;
}

function Toggle({ label, initial=false }: { label:string; initial?:boolean }) {
  const [on,setOn]=useState(initial);
  return <button type="button" role="switch" aria-checked={on} aria-label={label} onClick={()=>setOn(!on)} className={`relative h-7 w-12 rounded-full transition ${on?'bg-petista-success':'bg-petista-navy/20'}`}><span className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow transition ${on?'left-6':'left-1'}`} /></button>;
}

function PetCard() {
  return <article className="rounded-3xl border border-petista-navy/10 bg-white p-5 shadow-[0_12px_40px_rgba(36,54,75,.08)]">
    <div className="flex items-center gap-4"><div className="grid h-16 w-16 place-items-center rounded-full bg-petista-blue/35 text-3xl" aria-hidden="true">🐕</div><div><h3 className="display-font text-xl font-semibold">Milo</h3><p className="text-sm text-petista-navy/55">Golden retriever · 4 years</p></div><span className="ml-auto rounded-full bg-petista-success/10 px-3 py-1 text-xs font-bold text-petista-success">Healthy</span></div>
    <div className="mt-5 grid grid-cols-3 gap-2 border-t border-petista-navy/10 pt-4 text-center"><div><strong className="block">92%</strong><small className="text-petista-navy/50">Health</small></div><div><strong className="block">12</strong><small className="text-petista-navy/50">Day streak</small></div><div><strong className="block">12 Jan</strong><small className="text-petista-navy/50">Next visit</small></div></div>
  </article>;
}

function MiniDashboard({ provider=false }: { provider?:boolean }) {
  const items=provider?['Milo · Wellness','Poppy · Grooming','Biscuit · Nail care']:['Morning walk','Breakfast','Joint supplement'];
  return <div className="overflow-hidden rounded-3xl border border-petista-navy/10 bg-petista-ice">
    <div className="flex min-h-14 items-center gap-3 border-b border-petista-navy/10 bg-white px-5"><span className="grid h-8 w-8 place-items-center rounded-lg bg-petista-navy text-petista-gold"><Icon name={provider?'grid':'paw'} className="h-4 w-4"/></span><strong className="display-font">{provider?'Provider workspace':'Owner workspace'}</strong><span className="ml-auto text-xs text-petista-navy/45">Sample data</span></div>
    <div className="grid gap-3 p-4 lg:grid-cols-[160px_1fr]">
      <nav className="hidden rounded-2xl bg-white p-3 lg:block">{(provider?['Overview','Bookings','Services','Customers']:['Home','My pets','Health','Care']).map((x,i)=><div key={x} className={`rounded-lg px-3 py-2 text-xs ${i===0?'bg-petista-ice font-bold':'text-petista-navy/55'}`}>{x}</div>)}</nav>
      <div><h3 className="display-font mb-3 text-xl font-semibold">{provider?'Today’s appointments':'Good morning, Sofia'}</h3><div className="grid gap-2">{items.map((x,i)=><div key={x} className="flex items-center gap-3 rounded-xl bg-white p-3 text-sm"><span className="grid h-9 w-9 place-items-center rounded-xl bg-petista-blue/20"><Icon name={i===0?'calendar':'heart'} className="h-4 w-4"/></span><strong>{x}</strong><span className="ml-auto rounded-full bg-petista-success/10 px-2 py-1 text-[10px] font-bold text-petista-success">{i===2?'Pending':'Confirmed'}</span></div>)}</div></div>
    </div>
  </div>;
}

export default function App() {
  const [modal,setModal]=useState(false);
  const [toast,setToast]=useState(false);
  const [preview,setPreview]=useState<'desktop'|'tablet'|'mobile'>('desktop');
  const [active,setActive]=useState('Brand');
  const sections=[['Brand','brand'],['Buttons','buttons'],['Liquid glass','liquid'],['Shader','shader'],['Components','components'],['Navigation','navigation'],['Dashboards','dashboards'],['Responsive','responsive']];
  const route=window.location.pathname;

  useEffect(()=>{
    const timer=toast?window.setTimeout(()=>setToast(false),2200):undefined;
    return()=>{ if(timer) window.clearTimeout(timer); };
  },[toast]);

  if(route!=='/design-system' && route!=='/design-system/') return <main className="grid min-h-screen place-items-center bg-petista-ice p-6 text-center"><div><p className="text-sm font-bold text-petista-info">PETISTA</p><h1 className="display-font mt-3 text-4xl font-semibold">Design Playground</h1><p className="mt-3 text-petista-navy/60">Visit /design-system to explore the shared design system.</p><a className="liquid-button mt-6" href="/design-system">Open playground</a></div></main>;

  return <div className="min-h-screen bg-petista-ice">
    <header className="sticky top-0 z-30 border-b border-petista-navy/10 bg-white/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-[1440px] items-center gap-4 px-5 py-4 lg:px-8">
        <a href="#top" className="flex items-center gap-3" aria-label="PETISTA design playground home"><span className="grid h-9 w-9 place-items-center rounded-xl bg-petista-navy text-petista-gold"><Icon name="paw" className="h-5 w-5"/></span><span className="display-font font-bold tracking-[.12em]">PETISTA</span></a>
        <span className="hidden rounded-full bg-petista-blue/25 px-3 py-1 text-xs font-bold text-petista-info sm:block">DESIGN PLAYGROUND</span>
        <nav className="glass ml-auto hidden items-center rounded-full p-1 lg:flex" aria-label="Playground sections">{sections.map(([label,id])=><a key={id} href={`#${id}`} onClick={()=>setActive(label)} className={`rounded-full px-3 py-2 text-xs font-semibold transition ${active===label?'bg-white text-petista-navy shadow-sm':'text-petista-navy/55 hover:text-petista-navy'}`}>{label}</a>)}</nav>
        <button className="liquid-button ml-auto lg:ml-0" type="button" onClick={()=>setModal(true)}>View tokens</button>
      </div>
    </header>

    <main id="top" className="mx-auto max-w-[1440px] px-5 lg:px-8">
      <section className="grid min-h-[520px] items-center gap-10 py-16 lg:grid-cols-[1.1fr_.9fr]">
        <div><p className="text-sm font-bold tracking-[.16em] text-petista-info">SHARED DESIGN SYSTEM · 1.0</p><h1 className="display-font mt-5 max-w-3xl text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">Care, beautifully connected.</h1><p className="mt-6 max-w-xl text-lg leading-8 text-petista-navy/60">A living, interactive system for PETISTA — designed to make every owner and provider experience feel calm, clear and unmistakably premium.</p><div className="mt-8 flex flex-wrap gap-3"><a href="#buttons" className="liquid-button">Explore components</a><a href="#dashboards" className="inline-flex min-h-12 items-center rounded-full border border-petista-navy/15 bg-white px-5 font-bold shadow-sm">Preview dashboards</a></div></div>
        <LiquidShader />
      </section>

      <Section id="brand" index="01 / BRAND" title="Brand identity" description="A restrained identity built from five official colours, clear type and spacious, purposeful surfaces.">
        <div className="grid gap-5 lg:grid-cols-[1fr_1.4fr]">
          <Demo title="Logo presentation"><div className="flex min-h-44 items-center justify-center rounded-2xl bg-petista-navy"><div className="flex items-center gap-4 text-white"><span className="grid h-14 w-14 place-items-center rounded-2xl border border-petista-gold/40 bg-white/5"><Icon name="paw" className="h-8 w-8 text-petista-gold"/></span><span className="display-font text-3xl font-bold tracking-[.14em]">PETISTA</span></div></div></Demo>
          <Demo title="Official palette"><div className="grid grid-cols-2 gap-3 sm:grid-cols-5">{[['Pure white','#FFFFFF','bg-white'],['Ice white','#F4F8FC','bg-petista-ice'],['Arctic blue','#91BFEA','bg-petista-blue'],['Champagne','#D6B878','bg-petista-gold'],['Deep navy','#24364B','bg-petista-navy']].map(([n,c,b])=><div key={n}><div className={`h-24 rounded-xl border border-petista-navy/10 ${b}`}/><strong className="mt-2 block text-xs">{n}</strong><code className="text-[11px] text-petista-navy/45">{c}</code></div>)}</div></Demo>
        </div>
        <div className="mt-5 grid gap-5 md:grid-cols-3">
          <Demo title="Typography"><p className="display-font text-4xl font-semibold tracking-tight">Aa</p><p className="mt-2 text-sm text-petista-navy/55">Manrope / headings<br/>DM Sans / interface</p></Demo>
          <Demo title="Spacing"><div className="flex h-24 items-end gap-2">{[4,8,12,16,24,32,48,64].map(n=><div key={n} className="flex-1 rounded-t bg-petista-blue/35" style={{height:n}} title={`${n}px`} />)}</div><p className="mt-3 text-xs text-petista-navy/55">4, 8, 12, 16, 24, 32, 48, 64 px</p></Demo>
          <Demo title="Radii & shadows"><div className="flex items-center gap-3"><span className="h-16 w-16 rounded-xl bg-petista-ice shadow-[0_12px_40px_rgba(36,54,75,.12)]"/><span className="h-16 w-16 rounded-3xl bg-petista-ice shadow-[0_12px_40px_rgba(36,54,75,.12)]"/><span className="h-16 w-16 rounded-full bg-petista-ice shadow-[0_12px_40px_rgba(36,54,75,.12)]"/></div><p className="mt-3 text-xs text-petista-navy/55">12 / 20 / 32 / full</p></Demo>
        </div>
      </Section>

      <Section id="buttons" index="02 / BUTTONS" title="Buttons" description="Clear hierarchy, semantic states and consistent feedback across pointer and keyboard interaction.">
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {[
            ['Primary','bg-petista-navy text-white hover:bg-petista-navy/90'],
            ['Secondary','bg-petista-ice text-petista-navy hover:bg-petista-blue/20'],
            ['Outline','border border-petista-navy/20 bg-white hover:bg-petista-ice'],
            ['Champagne','bg-petista-gold text-petista-navy hover:bg-petista-gold/85'],
          ].map(([label,c])=><Demo key={label} title={label}><button className={`min-h-12 w-full rounded-full px-5 font-bold shadow-sm transition ${c}`} type="button" onClick={()=>setToast(true)}>{label} action</button></Demo>)}
          <Demo title="Liquid glass"><button className="liquid-button w-full" type="button" onClick={()=>setToast(true)}>Liquid action</button></Demo>
          <Demo title="Icon"><button className="glass grid h-12 w-12 place-items-center rounded-full" type="button" aria-label="Open notifications" onClick={()=>setToast(true)}><Icon name="bell"/></button></Demo>
          <Demo title="Disabled"><button className="min-h-12 w-full rounded-full bg-petista-navy/10 font-bold text-petista-navy/35" type="button" disabled>Unavailable</button></Demo>
          <Demo title="Loading"><button className="min-h-12 w-full rounded-full bg-petista-navy text-white" type="button" disabled><span className="inline-flex items-center justify-center gap-2"><span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white"/>Saving</span></button></Demo>
        </div>
        <p className="mt-5 text-sm text-petista-navy/50">Hover, keyboard focus and pressed states are available on every interactive control. Disabled controls are removed from the tab sequence.</p>
      </Section>

      <Section id="liquid" index="03 / LIQUID GLASS" title="Liquid glass experiments" description="A custom CSS-backed surface with optical highlights and gentle press feedback. No third-party runtime is required.">
        <div className="grid gap-5 lg:grid-cols-2">
          <Demo title="Floating navigation"><div className="relative h-64 overflow-hidden rounded-2xl bg-[linear-gradient(135deg,#f4f8fc,#91bfea)]"><nav className="glass absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center gap-1 rounded-full p-2"><a className="rounded-full bg-white px-4 py-2 text-sm font-bold" href="#home">Home</a><a className="px-4 py-2 text-sm" href="#pets">Pets</a><a className="px-4 py-2 text-sm" href="#care">Care</a></nav></div></Demo>
          <Demo title="Refraction & light"><div className="relative h-64 overflow-hidden rounded-2xl bg-[radial-gradient(circle_at_20%_20%,#91bfea,transparent_38%),linear-gradient(135deg,#fff,#f4f8fc)]"><div className="glass absolute inset-x-10 top-12 rounded-3xl p-5"><p className="text-xs font-bold text-petista-info">TRANSLUCENT CONTROL</p><div className="mt-3 h-3 w-3/4 rounded-full bg-petista-navy/10"/><div className="mt-2 h-3 w-1/2 rounded-full bg-petista-navy/10"/></div><div className="absolute bottom-7 right-8 h-20 w-20 rounded-full bg-petista-gold/35 blur-xl"/></div></Demo>
          <Demo title="Glass popover"><div className="relative h-64 overflow-hidden rounded-2xl bg-petista-ice"><div className="glass absolute left-10 top-10 w-64 rounded-2xl p-4"><p className="font-bold">Quick care</p><p className="mt-1 text-sm text-petista-navy/55">Reminders and today’s routine.</p><button className="liquid-button mt-4" type="button" onClick={()=>setToast(true)}>Open routine</button></div></div></Demo>
          <Demo title="Translucent controls"><div className="flex h-64 items-center justify-center gap-3 rounded-2xl bg-[linear-gradient(135deg,#dbeafa,#fff)]"><button className="glass h-14 rounded-full px-5 font-bold" type="button" onClick={()=>setToast(true)}>Search</button><button className="glass grid h-14 w-14 place-items-center rounded-full" type="button" aria-label="Notifications" onClick={()=>setToast(true)}><Icon name="bell"/></button><Toggle label="Enable gentle reminders" initial/></div></Demo>
        </div>
      </Section>

      <Section id="shader" index="04 / SHADER" title="Shader experiments" description="A lazy WebGL fragment shader adds subtle flowing light only where decoration adds meaning.">
        <div className="grid gap-5 lg:grid-cols-[1.5fr_1fr]"><LiquidShader/><Demo title="Implementation notes"><ul className="space-y-4 text-sm leading-6 text-petista-navy/65"><li><strong className="text-petista-navy">WebGL fragment shader</strong><br/>White, blue and restrained gold colour mixing with pointer refraction.</li><li><strong className="text-petista-navy">Static CSS fallback</strong><br/>Radial gradients preserve the composition without GPU support.</li><li><strong className="text-petista-navy">Reduced motion</strong><br/>Animation is skipped; the static fallback remains visible.</li><li><strong className="text-petista-navy">Cleanup</strong><br/>Animation frames, listeners and GPU resources are released on unmount.</li></ul></Demo></div>
      </Section>

      <Section id="components" index="05 / INTERFACE" title="Interface components" description="Solid, information-first surfaces for product data, paired with purposeful feedback states.">
        <div className="grid gap-5 lg:grid-cols-3">
          <PetCard/>
          <Demo title="Provider card"><div className="flex items-center gap-4"><span className="grid h-14 w-14 place-items-center rounded-full bg-petista-gold/25 text-xl">🐾</span><div><h3 className="display-font text-lg font-semibold">The Gentle Paw</h3><p className="text-sm text-petista-navy/55">Grooming · 1.2 km</p></div></div><div className="mt-5 flex items-center justify-between border-t border-petista-navy/10 pt-4"><span className="text-sm font-bold">★ 4.9 · 184 reviews</span><button className="rounded-full bg-petista-navy px-4 py-2 text-sm font-bold text-white" type="button" onClick={()=>setToast(true)}>View</button></div></Demo>
          <Demo title="Dashboard widget"><p className="text-xs font-bold text-petista-navy/45">THIS WEEK</p><strong className="display-font mt-2 block text-4xl">92%</strong><p className="text-sm text-petista-success">↑ 3% from last month</p><div className="mt-5 h-2 overflow-hidden rounded-full bg-petista-navy/10"><div className="h-full w-[92%] rounded-full bg-petista-blue"/></div></Demo>
          <Demo title="Inputs & search"><label className="text-sm font-bold" htmlFor="pet-name">Pet name</label><input id="pet-name" className="mt-2 h-12 w-full rounded-xl border border-petista-navy/15 bg-petista-ice px-4" placeholder="e.g. Milo"/><label className="mt-4 block text-sm font-bold" htmlFor="search">Search services</label><div className="relative mt-2"><Icon name="search" className="absolute left-4 top-3.5 h-5 w-5 text-petista-navy/40"/><input id="search" className="h-12 w-full rounded-full border border-petista-navy/15 bg-petista-ice pl-12 pr-4" placeholder="Grooming, walking…"/></div></Demo>
          <Demo title="Dropdown & toggles"><label className="text-sm font-bold" htmlFor="care">Care type</label><select id="care" className="mt-2 h-12 w-full rounded-xl border border-petista-navy/15 bg-petista-ice px-4"><option>Daily routine</option><option>Health</option><option>Booking</option></select><div className="mt-5 flex items-center justify-between"><span className="text-sm font-semibold">Gentle reminders</span><Toggle label="Gentle reminders"/></div></Demo>
          <Demo title="Notifications"><div className="flex gap-3 rounded-2xl bg-petista-success/10 p-4"><span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-petista-success text-white">✓</span><div><strong className="text-sm">Routine complete</strong><p className="mt-1 text-xs text-petista-navy/55">Milo’s morning walk was logged.</p></div></div><div className="mt-3 flex gap-3 rounded-2xl bg-petista-error/10 p-4"><span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-petista-error text-white">!</span><div><strong className="text-sm">Unable to save</strong><p className="mt-1 text-xs text-petista-navy/55">Check the connection and try again.</p></div></div></Demo>
          <Demo title="Modal"><button className="liquid-button" type="button" onClick={()=>setModal(true)}>Open modal</button></Demo>
          <Demo title="Empty state"><div className="py-4 text-center"><span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-petista-blue/20"><Icon name="calendar"/></span><strong className="mt-3 block">No appointments</strong><p className="mt-1 text-sm text-petista-navy/55">New bookings will appear here.</p></div></Demo>
          <Demo title="Loading state"><div className="space-y-3" aria-label="Loading content"><div className="h-5 w-2/3 animate-pulse rounded bg-petista-navy/10"/><div className="h-5 w-full animate-pulse rounded bg-petista-navy/10"/><div className="h-5 w-4/5 animate-pulse rounded bg-petista-navy/10"/></div></Demo>
        </div>
      </Section>

      <Section id="navigation" index="06 / NAVIGATION" title="Navigation" description="Stable, predictable patterns for desktop, tablet and mobile, with clear active and keyboard states.">
        <div className="grid gap-5 lg:grid-cols-2">
          <Demo title="Desktop sidebar"><div className="grid min-h-64 grid-cols-[150px_1fr] overflow-hidden rounded-2xl border border-petista-navy/10"><nav className="bg-petista-navy p-4 text-white"><strong className="text-sm">PETISTA</strong>{['Overview','Bookings','Services','Customers'].map((x,i)=><a key={x} href={`#${x}`} className={`mt-2 block rounded-lg px-3 py-2 text-xs ${i===0?'bg-white/10 text-petista-gold':'text-white/60'}`}>{x}</a>)}</nav><div className="p-5"><p className="text-xs text-petista-navy/45">Overview / Today</p><h3 className="display-font mt-2 text-xl font-semibold">Today’s care</h3></div></div></Demo>
          <Demo title="Breadcrumbs & mobile"><nav aria-label="Breadcrumb" className="flex gap-2 text-sm"><a href="#dashboards" className="text-petista-info">Dashboard</a><span>/</span><strong>Bookings</strong></nav><div className="mt-8 flex h-14 items-center justify-around rounded-2xl bg-petista-navy px-3 text-white">{[['home','Home'],['paw','Pets'],['calendar','Care'],['bell','Alerts']].map(([i,l])=><a key={l} href={`#${l}`} aria-label={l} className="flex flex-col items-center text-petista-gold"><Icon name={i as IconName} className="h-5 w-5"/><span className="text-[9px]">{l}</span></a>)}</div></Demo>
        </div>
      </Section>

      <Section id="dashboards" index="07 / DASHBOARDS" title="Dashboard previews" description="Two clearly labelled sample layouts with different workflows, using the same shared component language.">
        <div className="grid gap-6 xl:grid-cols-2"><div><p className="mb-3 text-xs font-bold tracking-wider text-petista-info">OWNER · SAMPLE DATA</p><MiniDashboard/></div><div><p className="mb-3 text-xs font-bold tracking-wider text-petista-info">PROVIDER · SAMPLE DATA</p><MiniDashboard provider/></div></div>
      </Section>

      <Section id="responsive" index="08 / RESPONSIVE" title="Responsive preview" description="Inspect the sample dashboard at three common device widths. The frame adapts to the available viewport.">
        <div className="mb-5 flex flex-wrap gap-2">{(['desktop','tablet','mobile'] as const).map(w=><button key={w} type="button" onClick={()=>setPreview(w)} className={`rounded-full px-4 py-2 text-sm font-bold ${preview===w?'bg-petista-navy text-white':'bg-white text-petista-navy'}`}>{w[0].toUpperCase()+w.slice(1)}</button>)}</div>
        <div className="flex min-h-[520px] justify-center overflow-x-auto rounded-3xl bg-petista-navy/5 p-4"><div className="preview-frame rounded-2xl" data-width={preview}><MiniDashboard/></div></div>
      </Section>

      <footer className="grid gap-5 border-t border-petista-navy/10 py-10 md:grid-cols-2"><div><strong className="display-font">PETISTA DESIGN SYSTEM</strong><p className="mt-2 text-sm text-petista-navy/55">Living playground · sample interface only</p></div><div className="text-sm text-petista-navy/55 md:text-right"><p>Custom liquid CSS · custom WebGL shader</p><p className="mt-1">Static and reduced-motion fallbacks included</p></div></footer>
    </main>

    {modal&&<div className="fixed inset-0 z-50 grid place-items-center bg-petista-navy/35 p-5 backdrop-blur-sm" role="presentation" onMouseDown={e=>e.target===e.currentTarget&&setModal(false)}><section role="dialog" aria-modal="true" aria-labelledby="token-title" className="w-full max-w-lg rounded-3xl bg-white p-7 shadow-2xl"><div className="flex items-center justify-between"><h2 id="token-title" className="display-font text-2xl font-semibold">Design tokens</h2><button type="button" onClick={()=>setModal(false)} aria-label="Close dialog" className="grid h-10 w-10 place-items-center rounded-full bg-petista-ice">×</button></div><p className="mt-3 text-petista-navy/60">Centralised semantic and brand tokens power the playground.</p><div className="mt-5 grid grid-cols-2 gap-3">{['white','ice','blue','gold','navy','success','warning','error','info'].map(x=><code key={x} className="rounded-lg bg-petista-ice px-3 py-2 text-xs">petista-{x}</code>)}</div></section></div>}
    <div aria-live="polite" className={`fixed bottom-5 left-1/2 z-50 -translate-x-1/2 rounded-full bg-petista-navy px-5 py-3 text-sm font-bold text-white shadow-xl transition ${toast?'translate-y-0 opacity-100':'pointer-events-none translate-y-4 opacity-0'}`}>Interaction preview complete</div>
  </div>;
}
