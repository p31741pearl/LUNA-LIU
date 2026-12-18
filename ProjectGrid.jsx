function ProjectCard(p){
const {project,onOpen,setRef,isMobile,wide}=p;
const [hover,setHover]=React.useState(false);
return React.createElement('div',{
ref:setRef,
'data-project-id':project.id,
onClick:()=>onOpen(project),
onMouseEnter:()=>setHover(true),
onMouseLeave:()=>setHover(false),
style:{cursor:'pointer',display:'flex',flexDirection:'column',transform:hover?'translateY(-4px)':'translateY(0)',transition:'transform 0.35s cubic-bezier(0.16,1,0.3,1)'}
},
React.createElement('div',{style:{position:'relative',width:'100%',aspectRatio:isMobile?'16/10':(wide?'21/9':'4/3'),overflow:'hidden',borderRadius:24,background:'#F4F4F6',boxShadow:hover?'0 18px 40px -16px color-mix(in srgb, var(--ink-900) 26%, transparent)':'0 6px 18px -12px color-mix(in srgb, var(--ink-900) 18%, transparent)',transition:'box-shadow 0.35s cubic-bezier(0.16,1,0.3,1)'}},
React.createElement('image-slot',{id:'cover-'+project.id+(project.id==='aca-ai'?'-v3':''),shape:'rect',fetchpriority:'high',placeholder:'Add a lifestyle photo for '+project.title}),
),
React.createElement('div',{style:{display:'flex',flexDirection:'column',alignItems:'flex-start',gap:12,padding:'20px 4px 0'}},
React.createElement('div',{style:{fontSize:17,fontWeight:600,letterSpacing:'-0.01em',color:'var(--ink-900)',lineHeight:1.4,textAlign:'left',textWrap:'pretty'}},project.title),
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
return React.createElement('section',{id:'project-grid-section',style:{position:'relative',zIndex:1,background:'#F5F5F7'}},
false&&React.createElement('div',{style:{position:'absolute',inset:0,zIndex:0,background:'radial-gradient(85% 78% at 0% 0%, rgba(255,255,255,0.82), rgba(255,255,255,0) 78%), radial-gradient(85% 78% at 100% 0%, rgba(255,255,255,0.82), rgba(255,255,255,0) 78%), radial-gradient(85% 78% at 0% 100%, rgba(255,255,255,0.82), rgba(255,255,255,0) 78%), radial-gradient(85% 78% at 100% 100%, rgba(255,255,255,0.82), rgba(255,255,255,0) 78%), rgba(246,247,248,0.42)',WebkitMaskImage:'linear-gradient(to bottom, transparent 0, #000 120px, #000 calc(100% - 160px), transparent 100%)',maskImage:'linear-gradient(to bottom, transparent 0, #000 120px, #000 calc(100% - 160px), transparent 100%)'}}),
React.createElement('div',{style:{position:'relative',zIndex:1,padding:compact?(isMobile?'24px 24px 64px':'32px 48px 88px'):(isMobile?'64px 24px':'88px 48px'),maxWidth:1120,margin:'0 auto'}},
React.createElement('h2',{style:{margin:'0 0 40px',fontSize:'clamp(34px,4.4vw,52px)',...(window.SITE_LANG==='zh'?{fontWeight:600,letterSpacing:'-0.03em'}:{fontFamily:"'Valley Sans',var(--font-sans,sans-serif)",fontWeight:400,letterSpacing:'0.02em'}),color:'var(--ink-900)',lineHeight:1.12}},window.t('Selected Work')),
React.createElement('div',{style:{display:'grid',gridTemplateColumns:isMobile?'minmax(0,1fr)':'repeat(2,minmax(0,1fr))',gap:isMobile?32:40,alignItems:'stretch'}},
items.map((project,i)=>{const wide=window.SITE_VARIANT.pairs?false:(i===0||(i===items.length-1&&i%2===1));return React.createElement('div',{key:project.id,style:{gridColumn:(!isMobile&&wide)?'1 / -1':'auto'}},React.createElement(ProjectCard,{project,onOpen,isMobile,wide,setRef:el=>{refs.current[project.id]=el;}}));})
),
sideItems.length>0&&React.createElement('div',{style:{marginTop:isMobile?64:96}},
React.createElement('h2',{style:{margin:'0 0 12px',fontSize:'clamp(28px,3.4vw,40px)',...(window.SITE_LANG==='zh'?{fontWeight:600,letterSpacing:'-0.03em'}:{fontFamily:"'Valley Sans',var(--font-sans,sans-serif)",fontWeight:400,letterSpacing:'0.02em'}),color:'var(--ink-900)',lineHeight:1.12}},window.t('Side Projects')),
React.createElement('p',{style:{margin:'0 0 32px',fontSize:16,lineHeight:1.6,color:'var(--text-muted)'}},window.t('Projects outside work: volunteering and a channel I run on my own.')),
React.createElement('div',{style:{display:'grid',gridTemplateColumns:isMobile?'minmax(0,1fr)':'repeat(2,minmax(0,1fr))',gap:isMobile?32:40,alignItems:'stretch'}},
sideItems.map(project=>React.createElement('div',{key:project.id},React.createElement(ProjectCard,{project,onOpen,isMobile,wide:false,setRef:el=>{refs.current[project.id]=el;}}))))
)
)
);
}
window.LunaProjectGrid=ProjectGrid;
