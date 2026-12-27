function ThGrid({w,h,n,dots,fill,stroke,dot}){const s=w/n,m=Math.round(h/s),L=[];for(let i=0;i<=n;i++){const x=Math.min(Math.max(i*s,.3),w-.3);L.push(React.createElement('line',{key:'v'+i,x1:x,y1:0,x2:x,y2:h}));}for(let j=0;j<=m;j++){const y=Math.min(Math.max(j*h/m,.3),h-.3);L.push(React.createElement('line',{key:'h'+j,x1:0,y1:y,x2:w,y2:y}));}
return React.createElement('svg',{viewBox:`0 0 ${w} ${h}`,width:w,height:h,style:{display:'block'}},fill&&React.createElement('rect',{width:w,height:h,fill}),React.createElement('g',{stroke:stroke||'#3A3A3C',strokeWidth:.6},L),(dots||[]).map((d,i)=>React.createElement('circle',{key:i,cx:d[0],cy:d[1],r:2.4,fill:dot||'#141414'})));}
function ThDeco({kind}){const H=28;
if(kind==='chart')return React.createElement('div',{className:'th-deco','aria-hidden':true},React.createElement('i',{style:{width:150,height:H,background:'var(--tex-orange)',position:'relative'}},React.createElement('svg',{viewBox:'0 0 150 28',width:150,height:28,style:{position:'absolute',inset:0}},React.createElement('polyline',{points:'6,23 22,21 34,16 46,18 58,12 70,14 82,9 98,11 110,6 126,8 144,3',fill:'none',stroke:'#141414',strokeWidth:1.3}))),React.createElement('i',{style:{width:16,height:H,background:'var(--tex-black)'}}));
return React.createElement('div',{className:'th-deco','aria-hidden':true},React.createElement('i',{style:{width:46,height:H,background:'var(--tex-black)',position:'relative'}},React.createElement('div',{style:{position:'absolute',inset:0}},React.createElement(ThGrid,{w:46,h:28,n:8,dots:[[11,8],[29,19],[20,22]],stroke:'#8E8E93',dot:'#F3F4F6'}))),React.createElement('i',{style:{width:24,height:H,background:'var(--tex-orange)'}}));}
function ThSpark({x,y,size}){const r=size||10,L=r*2.4,s=r*.22;return React.createElement('svg',{className:'th-spark','aria-hidden':true,viewBox:`${-L} ${-L} ${2*L} ${2*L}`,style:{left:x,top:y,width:2*L,height:2*L}},React.createElement('line',{x1:-L,y1:0,x2:L,y2:0,stroke:'#141414',strokeWidth:.8}),React.createElement('line',{x1:0,y1:-L,x2:0,y2:L,stroke:'#141414',strokeWidth:.8}),React.createElement('path',{d:`M0 ${-r} Q${s} ${-s} ${r} 0 Q${s} ${s} 0 ${r} Q${-s} ${s} ${-r} 0 Q${-s} ${-s} 0 ${-r}Z`,fill:'#141414'}));}
window.ThDeco=ThDeco;window.ThSpark=ThSpark;window.ThGrid=ThGrid;
function ProjectCard(p){
const {project,onOpen,setRef,isMobile,wide}=p;
const [hover,setHover]=React.useState(false);
return React.createElement('div',{
ref:setRef,
'data-project-id':project.id,
onClick:()=>onOpen(project),
onMouseEnter:()=>setHover(true),
onMouseLeave:()=>setHover(false),
style:{cursor:'pointer',position:'relative',display:'flex',flexDirection:'column',height:'100%',background:'var(--card)',border:'1px solid '+(hover?'#141414':'var(--line)'),transition:'border-color 0.25s ease'}
},
React.createElement('div',{style:{position:'relative',width:'100%',aspectRatio:isMobile?'16/10':(wide?'21/9':'4/3'),overflow:'hidden',background:'#E6E7EA',borderBottom:'1px solid var(--line)'}},
(project.labels&&project.labels[0])&&React.createElement('span',{className:'th-tag'},window.t(project.labels[0])),
React.createElement('image-slot',{id:'cover-'+project.id+(project.id==='aca-ai'?'-v3':''),shape:'rect',fetchpriority:'high',placeholder:'Add a lifestyle photo for '+project.title}),
),
React.createElement('div',{style:{display:'flex',flexDirection:'column',alignItems:'flex-start',gap:12,padding:'20px 22px 24px'}},
React.createElement('div',{style:{fontSize:18,fontWeight:500,letterSpacing:'-0.01em',color:'var(--ink-900)',lineHeight:1.4,textAlign:'left',textWrap:'pretty'}},project.title),
project.highlight&&React.createElement('div',{style:{marginTop:-8,fontSize:14,fontWeight:400,color:'var(--ink-700,#3B4657)',lineHeight:1.5,textAlign:'left',textWrap:'pretty'}},project.highlight)
)
);
}
function ProjectGrid({onOpen,compact}){
const [ready,setReady]=React.useState(!!window.LunaLiuDesignSystem_29754e);
React.useEffect(()=>{
if(ready) return;
const id=setInterval(()=>{ if(window.LunaLiuDesignSystem_29754e){ setReady(true); clearInterval(id); } },50);
return ()=>clearInterval(id);
},[ready]);
const [isMobile,setIsMobile]=React.useState(false);
React.useEffect(()=>{
const check=()=>setIsMobile(window.innerWidth<860);
check();
window.addEventListener('resize',check);
return ()=>window.removeEventListener('resize',check);
},[]);
const refs=React.useRef({});
if(!ready) return React.createElement('section',{style:{minHeight:400}});
const data=window.PROJECTS_DATA;
const order=window.SITE_VARIANT.order;
const items=order.map(id=>data.find(p=>p.id===id)).filter(Boolean);
const sideItems=(window.SITE_VARIANT.sideOrder||[]).map(id=>data.find(p=>p.id===id)).filter(Boolean);
return React.createElement('section',{id:'project-grid-section',style:{position:'relative',zIndex:1,background:'var(--paper-bg)'}},
React.createElement(ThSpark,{x:'calc(50% - 186.7px)',y:0,size:9}),
false&&React.createElement('div',{style:{position:'absolute',inset:0,zIndex:0,background:'radial-gradient(85% 78% at 0% 0%, rgba(255,255,255,0.82), rgba(255,255,255,0) 78%), radial-gradient(85% 78% at 100% 0%, rgba(255,255,255,0.82), rgba(255,255,255,0) 78%), radial-gradient(85% 78% at 0% 100%, rgba(255,255,255,0.82), rgba(255,255,255,0) 78%), radial-gradient(85% 78% at 100% 100%, rgba(255,255,255,0.82), rgba(255,255,255,0) 78%), rgba(246,247,248,0.42)',WebkitMaskImage:'linear-gradient(to bottom, transparent 0, #000 120px, #000 calc(100% - 160px), transparent 100%)',maskImage:'linear-gradient(to bottom, transparent 0, #000 120px, #000 calc(100% - 160px), transparent 100%)'}}),
React.createElement('div',{style:{position:'relative',zIndex:1,padding:compact?(isMobile?'24px 24px 64px':'32px 48px 88px'):(isMobile?'64px 24px':'88px 48px'),maxWidth:1120,margin:'0 auto'}},
React.createElement('div',{className:'th-sec',style:{margin:'0 0 32px'}},React.createElement('h2',{style:{margin:0,fontSize:'clamp(28px,3.4vw,40px)',fontFamily:"'Noto Sans TC','Space Grotesk',sans-serif",fontWeight:700,letterSpacing:'-0.01em',color:'var(--ink-900)',lineHeight:1.12}},window.t('Selected Work')),React.createElement(ThDeco,{kind:'chart'})),
React.createElement('div',{style:{display:'grid',gridTemplateColumns:isMobile?'minmax(0,1fr)':'repeat(2,minmax(0,1fr))',gap:isMobile?32:40,alignItems:'stretch'}},
items.map((project,i)=>{const wide=window.SITE_VARIANT.pairs?false:(i===0||(i===items.length-1&&i%2===1));return React.createElement('div',{key:project.id,style:{gridColumn:(!isMobile&&wide)?'1 / -1':'auto'}},React.createElement(ProjectCard,{project,onOpen,isMobile,wide,setRef:el=>{refs.current[project.id]=el;}}));})
),
sideItems.length>0&&React.createElement('div',{style:{marginTop:isMobile?64:96}},
React.createElement('div',{className:'th-sec',style:{margin:'0 0 12px'}},React.createElement('h2',{style:{margin:0,fontSize:'clamp(24px,2.8vw,32px)',fontFamily:"'Noto Sans TC','Space Grotesk',sans-serif",fontWeight:700,letterSpacing:'-0.01em',color:'var(--ink-900)',lineHeight:1.12}},window.t('Side Projects')),React.createElement(ThDeco,{kind:'grid'})),
React.createElement('p',{style:{margin:'0 0 32px',fontSize:16,lineHeight:1.6,color:'var(--text-muted)'}},window.t('Projects outside work: volunteering and a channel I run on my own.')),
React.createElement('div',{style:{display:'grid',gridTemplateColumns:isMobile?'minmax(0,1fr)':'repeat(2,minmax(0,1fr))',gap:isMobile?32:40,alignItems:'stretch'}},
sideItems.map(project=>React.createElement('div',{key:project.id},React.createElement(ProjectCard,{project,onOpen,isMobile,wide:false,setRef:el=>{refs.current[project.id]=el;}}))))
)
)
);
}
window.LunaProjectGrid=ProjectGrid;
