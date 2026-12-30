const steps=[
{n:'01',title:'Uncover the real need',desc:'Gather needs from every side: interview sales and customer support, and observe users on site to find where they actually get stuck. For example, walking into a hotel to observe how the front desk, housekeeping, and F&B teams really work.'},
{n:'02',title:'Validate assumptions with real data',desc:'Go back to call logs and back-office monitoring data to make sure assumptions hold up. For example, using call logs to pinpoint where a voice conversation flow breaks down.'},
{n:'03',title:'Systematize into scalable specs',desc:'Distill findings into design guidelines that are concrete, actionable, and able to keep scaling. For example, consolidating custom requests from many hotels into a single set of component specs.'},
{n:'04',title:'Speed up the process with AI',desc:'Use AI for research and design-system setup, and built a plugin that turns web pages into Figma files.'}
];
const countries=['Taiwan','Singapore','Thailand','Vietnam'];
const career=[
{y:'2023 – Now',co:'Aiello',d:'Designer for AI voice and hospitality SaaS, covering smart speakers, phone ordering, and mobile web'},
{y:'2021–2023',co:'1177 Tech',d:'B2B back-office tools, a consumer app, the corporate website and an internal EIP; built a design system shared across product lines'},
{y:'2020',co:'AVerMedia',d:'Designed boot-up lighting and device panel motion for a live-streaming mixer, bridging software UI and hardware LEDs'}
];
const stats=[{value:'8+',label:'Hotel brand partners'},{value:'4',label:'Countries / regions served'}];
function SiteAbout(){
const {Badge}=window.LunaLiuDesignSystem_29754e;
const skills=['User research','Design system planning (spec breakdown, component taxonomy)','Cross-functional collaboration (with engineers / PMs / clients)','Using AI tools to rapidly prototype and iterate','Hardware × software experience design (smart speakers, in-room smart devices)','Data-driven conversation flow optimization (call log analysis, data interpretation)'];
const tools=['Figma','Figma MCP','Claude Code','HTML / CSS','Adobe'];
const languages=['Mandarin','English'];
const [narrow,setNarrow]=React.useState(window.innerWidth<860);
React.useEffect(()=>{const f=()=>setNarrow(window.innerWidth<860);window.addEventListener('resize',f);return()=>window.removeEventListener('resize',f);},[]);
const title=React.createElement('h2',{style:{fontFamily:"'Space Grotesk',sans-serif",fontSize:narrow?44:64,fontWeight:400,letterSpacing:'-0.045em',lineHeight:.95,margin:narrow?0:'0 0 32px',display:'flex',alignItems:'flex-end',whiteSpace:'nowrap'}},'LUNA',React.createElement('span',{'aria-hidden':true,style:{display:'inline-block',width:'0.42em',height:'0.11em',background:'var(--tex-orange)',margin:'0 0.1em 0.06em 0.08em'}}),'LIU');
const photoEl=React.createElement('div',{style:{position:'relative',flexShrink:0,width:narrow?112:'100%',marginTop:narrow?0:8}},React.createElement('div',{'aria-hidden':true,style:{position:'absolute',left:narrow?-8:-14,top:narrow?8:14,width:'100%',height:'100%',background:'var(--tex-black)'}}),React.createElement('div',{style:{position:'relative',aspectRatio:'4 / 5',overflow:'hidden',border:'1px solid var(--line)',background:'#E6E7EA'}},React.createElement('image-slot',{id:'about-photo',shape:'rect',hires:'',placeholder:'Profile photo',style:{display:'block',width:'100%',height:'100%'}})));
return React.createElement('section',{style:{position:'relative',padding:narrow?'64px 24px':'80px 48px',maxWidth:1120,margin:'0 auto',display:'grid',gridTemplateColumns:narrow?'minmax(0,1fr)':'220px minmax(0,700px)',justifyContent:'center',gap:narrow?28:64,alignItems:'start'}},
narrow?React.createElement('div',{style:{display:'flex',alignItems:'center',justifyContent:'space-between',gap:24}},title,photoEl):photoEl,
React.createElement('div',{style:{minWidth:0}},
narrow?null:title,
React.createElement('p',{style:{margin:'0 0 36px',fontSize:17,lineHeight:1.7,color:'var(--text)',textWrap:'pretty'}},window.t(window.SITE_VARIANT.aboutIntro||'5 years of UI/UX experience across design systems, back offices and AI products. I take projects end to end on my own, from research to launch, and bring AI into my daily workflow to get from idea to prototype faster.')),
React.createElement('h3',{style:{fontFamily:"'Noto Sans TC','Space Grotesk',sans-serif",fontWeight:500,fontSize:20,letterSpacing:0,position:'relative',paddingLeft:24,margin:'0 0 20px'}},React.createElement('span',{'aria-hidden':true,style:{position:'absolute',left:0,top:'50%',transform:'translateY(-50%)',width:0,height:0,borderLeft:'12px solid #141414',borderTop:'8px solid transparent',borderBottom:'8px solid transparent'}}),window.t(window.SITE_VARIANT.careerHeading||'Experience')),
React.createElement('div',{style:{display:'flex',flexDirection:'column',marginBottom:48,borderTop:'1px solid var(--line)'}},career.map(c=>React.createElement('div',{key:c.co,style:{display:'grid',gridTemplateColumns:narrow?'minmax(0,1fr)':'134px minmax(0,1fr)',gap:narrow?4:20,padding:'18px 0',borderBottom:'1px solid var(--line)'}},
React.createElement('div',{style:{fontFamily:"'Space Grotesk',sans-serif",fontSize:14,fontWeight:500,color:'#F0642D',paddingTop:2,paddingLeft:narrow?0:30}},window.t(c.y)),
React.createElement('div',{style:{fontSize:16,lineHeight:1.6,color:'var(--text)',textWrap:'pretty'}},React.createElement('span',{style:{fontWeight:600,display:'block',marginBottom:2}},c.co),window.t((window.SITE_VARIANT.career||{})[c.co]||c.d))
))),
React.createElement('h3',{style:{fontFamily:"'Noto Sans TC','Space Grotesk',sans-serif",fontWeight:500,fontSize:20,letterSpacing:0,position:'relative',paddingLeft:24,fontSize:16,margin:'0 0 14px'}},React.createElement('span',{'aria-hidden':true,style:{position:'absolute',left:0,top:'50%',transform:'translateY(-50%)',width:0,height:0,borderLeft:'12px solid #141414',borderTop:'8px solid transparent',borderBottom:'8px solid transparent'}}),window.t('Tools')),
React.createElement('div',{style:{display:'flex',gap:10,flexWrap:'wrap',marginBottom:28}},(window.SITE_VARIANT.aboutTools||tools).map(t=>React.createElement('span',{key:t,style:{display:'inline-block',fontFamily:"'Noto Sans TC','Space Grotesk',sans-serif",fontSize:13,fontWeight:500,lineHeight:1,padding:'8px 12px',background:'#1D1D1F',color:'#F3F4F6'}},t))),
React.createElement('h3',{style:{fontFamily:"'Noto Sans TC','Space Grotesk',sans-serif",fontWeight:500,fontSize:20,letterSpacing:0,position:'relative',paddingLeft:24,fontSize:16,margin:'0 0 14px'}},React.createElement('span',{'aria-hidden':true,style:{position:'absolute',left:0,top:'50%',transform:'translateY(-50%)',width:0,height:0,borderLeft:'12px solid #141414',borderTop:'8px solid transparent',borderBottom:'8px solid transparent'}}),window.t('Languages')),
React.createElement('div',{style:{display:'flex',gap:10,flexWrap:'wrap',marginBottom:64}},languages.map(t=>React.createElement('span',{key:t,style:{display:'inline-block',fontFamily:"'Noto Sans TC','Space Grotesk',sans-serif",fontSize:13,fontWeight:500,lineHeight:1,padding:'8px 12px',background:'#1D1D1F',color:'#F3F4F6'}},window.t(t)))),

React.createElement('h2',{style:{fontFamily:"'Noto Sans TC','Space Grotesk',sans-serif",fontWeight:500,fontSize:20,letterSpacing:0,position:'relative',paddingLeft:24,margin:'0 0 20px'}},React.createElement('span',{'aria-hidden':true,style:{position:'absolute',left:0,top:'50%',transform:'translateY(-50%)',width:0,height:0,borderLeft:'12px solid #141414',borderTop:'8px solid transparent',borderBottom:'8px solid transparent'}}),window.t('How I Work')),
React.createElement('div',{style:{display:'grid',gridTemplateColumns:narrow?'minmax(0,1fr)':'repeat(2,minmax(0,1fr))',gap:16,marginBottom:64}},(window.SITE_VARIANT.aboutSteps||steps).map(s=>React.createElement('div',{key:s.n,style:{position:'relative',display:'flex',flexDirection:'column',gap:0,background:'var(--card)',border:'1px solid var(--line)',padding:'44px 24px 22px'}},
React.createElement('div',{style:{...{display:'inline-block',fontFamily:"'Noto Sans TC','Space Grotesk',sans-serif",fontSize:13,fontWeight:500,lineHeight:1,padding:'8px 12px',background:'#1D1D1F',color:'#F3F4F6'},position:'absolute',left:0,top:0}},s.n),
React.createElement('div',null,
React.createElement('div',{style:{fontSize:16,fontWeight:500,marginBottom:6}},window.t(s.title)),
React.createElement('div',{style:{fontSize:14,lineHeight:1.6,color:'var(--text-muted)'}},window.t(s.desc))
)
)))
)
);
}
window.SiteAbout=SiteAbout;
