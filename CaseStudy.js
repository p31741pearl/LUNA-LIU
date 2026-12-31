// Splits case-study text into paragraphs; a "How might we" / 「我們如何」 paragraph renders as an accented sub-heading.
const HMW_RE=/^(How might we|我們如何)/;
// Inline **bold** markup inside case-study text.
function inl(s){const parts=String(s).split(/\*\*(.+?)\*\*/);return parts.length<2?s:parts.map((p,i)=>i%2?React.createElement('strong',{key:i,style:{fontWeight:600,color:'var(--text)'}},p):p);}
function caseText(s,style){
const parts=String(s).split('\n\n');
if(parts.length<2||!parts.some(p=>HMW_RE.test(p)))return React.createElement('p',{style},inl(s));
const acc=window.__csDark?'#F47A4C':'#F0642D';
return React.createElement('div',{style},parts.map((p,i)=>HMW_RE.test(p)
?React.createElement('div',{key:i,style:{margin:i?'18px 0':'0 0 18px',paddingLeft:14,borderLeft:'3px solid '+acc,fontSize:17,fontWeight:600,lineHeight:1.55,color:'var(--text)'}},p)
:React.createElement('div',{key:i,style:{marginBottom:i<parts.length-1?14:0}},inl(p))));
}
function splitLead(text){
const m=text.match(/^(.*?[：;;。])/);
if(m&&m[1].length<text.length) return [m[1],text.slice(m[1].length)];
const idx=text.indexOf(',');
if(idx>2&&idx<text.length-2) return [text.slice(0,idx+1),text.slice(idx+1)];
return [text,''];
}

function BarRow(bar,j){
return React.createElement('div',{key:j,style:{display:'flex',alignItems:'center',gap:12}},
React.createElement('span',{style:{width:140,flexShrink:0,fontSize:13,fontFamily:"'Albert Sans',var(--font-sans,sans-serif)",color:bar.bold?'#0b0b0b':'#52514e',textAlign:'right',fontWeight:bar.bold?500:400}},bar.label),
React.createElement('div',{style:{flex:1,background:'#E3E3E5',borderRadius:0,height:11,position:'relative'}},
React.createElement('div',{style:{width:bar.pct+'%',height:'100%',background:bar.color,borderRadius:0}})
),
React.createElement('span',{style:{width:34,flexShrink:0,fontSize:13,fontFamily:"'Albert Sans',var(--font-sans,sans-serif)",fontWeight:500,color:'#0b0b0b',textAlign:'right'}},bar.value)
);
}
function BarChart(bars){
return React.createElement('div',{style:{maxWidth:420,margin:'0 auto',display:'flex',flexDirection:'column',gap:14,width:'100%'}},
bars.map(BarRow)
);
}
function CaseBlock(b,i,pid){
const cont=!b.heading;
const uid=(j,suf)=>'block-'+(pid||'p')+'-'+i+'-'+j+(suf||'');
return React.createElement('div',{key:i,style:{marginBottom:40,marginTop:cont?-24:0}},
b.heading&&React.createElement('div',{style:{fontFamily:'var(--font-mono)',fontSize:16,letterSpacing:'var(--tracking-wide)',textTransform:'uppercase',color:window.__csDark?'#F47A4C':'#F0642D',marginBottom:14}},b.heading),
b.type==='text'&&b.title&&React.createElement('div',{style:{fontSize:19,fontWeight:600,color:'var(--text)',marginBottom:14,lineHeight:1.5}},b.title),
React.createElement('div',{style:(b.sideImgId||b.sideChart)?{display:'flex',flexDirection:window.__csNarrow?'column':'row',gap:window.__csNarrow?24:32,alignItems:'stretch'}:null},
React.createElement('div',{style:{flex:1,minWidth:0}},
b.type==='text'&&b.items.map((t,j)=>{
const isObj=typeof t==='object';
const text=isObj?t.text:t;
if(isObj&&t.imgId)return React.createElement('div',{key:j,style:{display:'flex',flexWrap:'wrap',gap:20,alignItems:'flex-start',marginBottom:12}},
React.createElement('div',{style:{flex:'1 1 200px',maxWidth:window.__csPhone?'100%':200}},
React.createElement('image-slot',{id:'block-'+t.imgId,shape:'rect',fit:'contain',placeholder:'Add illustration'})
),
React.createElement('p',{style:{fontSize:16,lineHeight:1.7,color:'var(--text)',margin:0,flex:1}},text)
);
return React.createElement('p',{key:j,style:{fontSize:16,lineHeight:1.7,color:'var(--text)',marginBottom:12,whiteSpace:'pre-line'}},inl(text));
}),
b.type==='bullets'&&React.createElement('ul',{style:{margin:0,paddingLeft:20,display:'flex',flexDirection:'column',gap:12}},b.items.map((t,j)=>{
const [lead,rest]=splitLead(t);
return React.createElement('li',{key:j,style:{fontSize:16,lineHeight:1.7,color:'var(--text)'}},lead,rest);
})),
b.type==='cards'&&(()=>{
// Wide screens (1100px+): cards sit side by side (stat on top); narrower screens keep the stacked rows.
const wide=!!window.__csWide;const n=b.items.length;const nStat=b.items.filter(x=>x.stat).length;
// Cards with numbers share a row; cards without one span the full width (a lone number card does too, unless it's one of four).
const splitRows=nStat>=1&&nStat<n&&(nStat>=2||n<=3);const cols=splitRows?nStat:(n===4?2:Math.min(n,3));
const cardStyle={background:window.__csDark?'#18181B':'#F3F4F6',border:'1px solid '+(window.__csDark?'#2C2C31':'#C9CACF'),borderRadius:0,padding:wide?'24px':'22px 24px',display:'flex',flexDirection:wide?'column':'row',flexWrap:wide?'nowrap':'wrap',alignItems:wide?'stretch':'center',gap:wide?14:'12px 32px',minWidth:0,boxShadow:(window.__csDark?'inset 0 1px 0 rgba(255,255,255,0.06)':'inset 0 1px 0 rgba(255,255,255,0.8)')+', 0 4px 14px -8px color-mix(in srgb, var(--ink-900) 14%, transparent)'};
const statEl=it=>React.createElement('div',{style:{flex:wide?'none':(window.__csPhone?'0 0 auto':'0 0 176px'),display:'flex',flexDirection:'column',gap:2}},
React.createElement('div',{style:{fontFamily:"'Albert Sans',var(--font-sans,sans-serif)",fontSize:window.__csPhone?36:44,fontWeight:600,letterSpacing:'-0.03em',lineHeight:1,color:window.__csDark?'#F47A4C':'#F0642D',whiteSpace:'nowrap'}},String(it.stat).split(/\s*([\u4e00-\u9fff]+)/).map((part,k)=>/[\u4e00-\u9fff]/.test(part)?React.createElement('span',{key:k,style:{fontSize:'0.55em',marginLeft:'0.1em'}},part):part)),
React.createElement('div',{style:{fontSize:13,color:'var(--text-muted)',lineHeight:1.4}},it.statUnit)
);
return React.createElement('div',{style:wide?{display:'grid',gridTemplateColumns:'repeat('+cols+',minmax(0,1fr))',gap:16}:{display:'flex',flexDirection:'column',gap:16}},b.items.map((it,j)=>React.createElement('div',{key:j,style:wide&&splitRows&&!it.stat?{...cardStyle,gridColumn:'1 / -1'}:cardStyle},
it.stat&&statEl(it),
React.createElement('div',{style:{flex:wide?'none':'1 1 240px',minWidth:0,display:'flex',flexDirection:'column',gap:6}},
React.createElement('div',{style:{fontSize:wide?17:18,fontWeight:600,color:'var(--text)',lineHeight:1.35}},it.title),
it.text&&React.createElement('div',{style:{fontSize:15,lineHeight:1.65,color:'var(--text-muted)'}},it.text)
),
it.detail&&React.createElement('div',{style:{fontSize:14,lineHeight:1.7,color:'var(--text)',whiteSpace:'pre-line'}},it.detail)
)));})(),
b.type==='text-image'&&b.items.map((it,j)=>{const nx=b.items[j+1];const imgOnly=x=>x&&!x.title&&!x.text&&!x.noImage;return React.createElement('div',{key:j,style:{marginBottom:(imgOnly(nx)&&!it.noImage&&!it.caption)?16:28}},
it.sideImgId?React.createElement('div',{style:{display:'flex',flexWrap:'wrap',gap:24,alignItems:'flex-start',marginBottom:16}},
React.createElement('div',{style:{flex:'1 1 280px',minWidth:0}},
it.title&&React.createElement('div',{style:{fontSize:(it.small||it.title.startsWith('\u2022'))?16:19,fontWeight:600,color:'var(--text)',marginBottom:it.compact?0:8,lineHeight:it.compact?1.25:1.5}},it.title),
it.text&&caseText(it.text,{fontSize:16,lineHeight:1.7,color:'var(--text)',marginBottom:0,whiteSpace:'pre-line'})
),
React.createElement('div',{style:{flex:'1 1 240px',minWidth:0,borderRadius:'var(--radius-lg,16px)',overflow:'hidden'}},
React.createElement('image-slot',{id:'block-'+it.sideImgId,shape:'rect',fit:'contain','natural-ratio':'',placeholder:'Add illustration'})
)
):React.createElement(React.Fragment,null,
it.title&&React.createElement('div',{style:{fontSize:(it.small||it.title.startsWith('\u2022'))?16:19,fontWeight:600,color:'var(--text)',marginBottom:it.compact?0:8,lineHeight:it.compact?1.25:1.5}},it.title),
it.text&&caseText(it.text,{fontSize:16,lineHeight:1.7,color:'var(--text)',marginBottom:16,whiteSpace:'pre-line'})
),
it.extraImgId&&React.createElement('div',{style:{display:'flex',gap:16,marginBottom:16,alignItems:'stretch',height:340,maxWidth:'100%'}},
React.createElement('div',{style:{flex:'1 1 0',minWidth:0,borderRadius:'var(--radius-lg,16px)',overflow:'hidden',height:'100%'}},
React.createElement('image-slot',{id:'block-'+it.extraImgId,shape:'rect',fit:'contain',placeholder:'Add illustration'})
),
React.createElement('div',{style:{flex:'1.6 1 260px',minWidth:0,borderRadius:'var(--radius-lg,16px)',overflow:'hidden',height:'100%'}},
React.createElement('image-slot',{id:it.imgId?'block-'+it.imgId:uid(j),shape:'rect',fit:'contain',placeholder:'Add illustration'})
)
),
it.pairIds&&React.createElement('div',{style:{display:'grid',gridTemplateColumns:window.__csPhone?'repeat(2,minmax(0,1fr))':(it.pairCols||'repeat(2,minmax(0,1fr))'),gap:window.__csPhone?10:16,alignItems:'stretch'}},it.pairIds.map(pid=>React.createElement('div',{key:pid,style:{aspectRatio:it.pairCols?'auto':'4/3',height:it.pairCols?'clamp(220px,30vw,360px)':'auto',borderRadius:0,overflow:'hidden',background:'transparent'}},React.createElement('image-slot',{id:'block-'+pid,shape:'rect',fit:'contain',placeholder:'Add illustration'})))),
!it.pairIds&&!it.extraImgId&&!it.noImage&&(it.natural?(it.imgId2?React.createElement('div',{style:{display:'flex',flexDirection:window.__csNarrow?'column':'row',gap:16,alignItems:window.__csNarrow?'stretch':'flex-start'}},
React.createElement('div',{style:{flex:window.__csNarrow?'none':(it.flex1||1)+' 1 0',minWidth:0,borderRadius:'var(--radius-lg,16px)',overflow:'hidden'}},
React.createElement('image-slot',{id:it.imgId?'block-'+it.imgId:uid(j),shape:'rect',fit:'contain','natural-ratio':'',placeholder:'Add illustration'})
),
React.createElement('div',{style:{flex:window.__csNarrow?'none':(it.flex2||1)+' 1 0',minWidth:0,borderRadius:'var(--radius-lg,16px)',overflow:'hidden'}},
React.createElement('image-slot',{id:it.imgId2?'block-'+it.imgId2:uid(j,'-b'),shape:'rect',fit:'contain','natural-ratio':'',placeholder:'Add illustration'})
)
):React.createElement('div',{style:{borderRadius:'var(--radius-lg,16px)',overflow:'hidden',maxWidth:it.smallImg?'60%':'100%'}},
React.createElement('image-slot',{id:it.imgId?'block-'+it.imgId:uid(j),shape:'rect',fit:'contain','natural-ratio':'',placeholder:'Add illustration'})
)):React.createElement('div',{style:{aspectRatio:it.ratio||'16/9',borderRadius:'var(--radius-lg,16px)',overflow:'hidden',background:window.__csDark?'#18181B':'#FFFFFF'}},
React.createElement('image-slot',{id:it.imgId?'block-'+it.imgId:uid(j),shape:'rect',placeholder:'Add illustration'})
)),
it.compare&&(()=>{
const cols={display:'grid',gridTemplateColumns:'repeat(2,minmax(0,1fr))',gap:window.__csPhone?8:16};
const tagStyle=tag=>({textAlign:'center',fontSize:13,fontWeight:600,color:tag==='New UI'?(window.__csDark?'#F47A4C':'#F0642D'):'var(--text-muted)'});
return React.createElement('div',{style:{display:'flex',flexDirection:'column',gap:window.__csPhone?8:16}},
React.createElement('div',{style:cols},['Old UI','New UI'].map(tag=>React.createElement('div',{key:tag,style:tagStyle(tag)},window.t(tag)))),
it.compare.filter(c=>c.before&&c.after).map(c=>React.createElement('div',{key:c.before,style:cols},[['Old UI',c.before],['New UI',c.after]].map(([tag,src])=>React.createElement('div',{key:tag,style:{minWidth:0,borderRadius:window.__csPhone?8:12,overflow:'hidden',background:'#111',aspectRatio:'16/9'}},
React.createElement('img',{src,alt:window.t(c.label||'')+' '+window.t(tag),loading:'lazy',width:1280,height:720,style:{display:'block',width:'100%',height:'100%',objectFit:'cover'}})
))))
);})(),
it.chat&&React.createElement(ChatScenarios,{scenarios:it.chat.scenarios}),
it.gallery&&React.createElement(Carousel,{images:it.gallery}),
it.media&&React.createElement('div',{style:{borderRadius:'var(--radius-lg,16px)',overflow:'hidden',background:window.__csDark?'#18181B':'#E6E7EA',aspectRatio:it.mediaRatio||'16/9',border:'1px solid color-mix(in srgb, var(--ink-900) 7%, transparent)'}},
/\.mp4$/.test(it.media)?React.createElement(LazyVideo,{src:it.media,poster:it.poster,label:window.t(it.title||it.caption||'')}):React.createElement('img',{src:it.media,alt:window.t(it.title||''),loading:'lazy',style:{display:'block',width:'100%',height:'100%',objectFit:'cover'}})),
it.youtube&&React.createElement('div',{style:{borderRadius:'var(--radius-lg,16px)',overflow:'hidden',background:'#000',aspectRatio:'16/9'}},
React.createElement('iframe',{src:'https://www.youtube-nocookie.com/embed/'+it.youtube+'?rel=0',title:window.t(it.title||'YouTube video'),loading:'lazy',allow:'accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share',allowFullScreen:true,referrerPolicy:'strict-origin-when-cross-origin',style:{display:'block',width:'100%',height:'100%',border:0}})),
it.iconGrid&&React.createElement('div',{style:{display:'grid',gridTemplateColumns:'repeat('+(it.iconCols||5)+',minmax(0,1fr))',gap:window.__csPhone?6:12,maxWidth:640,margin:'8px auto 0'}},it.iconGrid.map(src=>React.createElement('img',{key:src,src,alt:'',loading:'lazy',style:{display:'block',width:'100%',height:'auto',borderRadius:0}}))),
it.caption&&React.createElement('div',{style:{fontSize:14,lineHeight:1.6,color:'var(--text-muted)',marginTop:10,textAlign:'center'}},it.caption)
);}),
b.type==='quotes'&&(()=>{
const [main,...rest]=b.items;
return React.createElement('div',null,
React.createElement('div',{style:{borderLeft:'3px solid var(--primary-strong)',paddingLeft:20}},
React.createElement('div',{style:{fontSize:20,lineHeight:1.5,fontWeight:500,color:'var(--text)',fontStyle:'italic'}},'“'+main.text+'”'),
React.createElement('div',{style:{fontFamily:'var(--font-mono)',fontSize:12,color:'var(--text-muted)',marginTop:10}},'— '+main.source)
),
rest.length>0&&React.createElement('p',{style:{fontSize:13,lineHeight:1.7,color:'var(--text-faint)',marginTop:16}},
rest.map(q=>'“'+q.text+'” — '+q.source).join(' ')
)
);
})()
),
b.sideChart&&React.createElement('div',{style:{flex:window.__csNarrow?'none':'0 0 33.33%',alignSelf:window.__csNarrow?'stretch':'flex-start',display:'flex',justifyContent:'center',background:'#F2F2F4',borderRadius:'var(--radius-lg,16px)',padding:24}},BarChart(b.sideChart)),
b.sideImgId&&React.createElement('div',{style:{flex:window.__csNarrow?'none':'0 0 33.33%',aspectRatio:'341/400',borderRadius:'var(--radius-lg,16px)',overflow:'hidden',alignSelf:'flex-start'}},
React.createElement('image-slot',{id:'block-'+b.sideImgId,shape:'rect',fit:'cover',placeholder:'Add illustration'})
)
)
);
}

// Before/after AI replies for several conversation scenarios, switched with tabs.
function ChatScenarios({scenarios}){
const [cur,setCur]=React.useState(0);
const dark=window.__csDark,accent=dark?'#F47A4C':'#F0642D';
const sc=scenarios[cur]||scenarios[0];
const bubble=(l,k,good)=>{const ai=l.who==='ai';return React.createElement('div',{key:k,style:{display:'flex',flexDirection:'column',alignItems:ai?'flex-start':'flex-end',gap:3}},
!ai&&React.createElement('div',{style:{fontSize:11,color:'var(--text-faint)'}},window.t('Guest')),
React.createElement('div',{style:{maxWidth:'88%',fontSize:15,lineHeight:1.55,padding:'9px 13px',borderRadius:ai?'4px 14px 14px 14px':'14px 4px 14px 14px',background:ai?(good?(dark?'#3A231C':'#FDE8E0'):(dark?'#26262A':'#FFFFFF')):(dark?'#2E2E33':'#E3E3E7'),color:'var(--text)'}},window.t(l.text)));};
return React.createElement('div',{style:{display:'flex',flexDirection:'column',gap:14}},
React.createElement('div',{role:'tablist',style:{display:'flex',flexWrap:'wrap',gap:8}},scenarios.map((x,k)=>React.createElement('button',{key:x.label,role:'tab','aria-selected':k===cur,onClick:()=>setCur(k),style:{font:'inherit',fontSize:14,fontWeight:k===cur?600:500,padding:'7px 14px',borderRadius:999,cursor:'pointer',border:'1px solid '+(k===cur?accent:'color-mix(in srgb, var(--ink-900) 14%, transparent)'),background:k===cur?accent:'transparent',color:k===cur?(dark?'#1A1408':'#FFFFFF'):'var(--text)',transition:'background 0.2s, color 0.2s, border-color 0.2s'}},window.t(x.label)))),
React.createElement('div',{role:'tabpanel',style:{borderRadius:0,padding:window.__csPhone?'16px 18px':'20px 24px',background:dark?'#18181B':'#E6E7EA'}},
// One centered column inside the full-width panel: the guest asks once, then the AI's reply before and after the guidelines.
React.createElement('div',{style:{width:'100%',maxWidth:620,margin:'0 auto',display:'flex',flexDirection:'column',gap:14}},
sc.before.filter(l=>l.who!=='ai').map((l,k)=>bubble(l,'q'+k,false)),
[['AI reply before the guidelines',sc.before,false],['AI reply after the guidelines',sc.after,true]].map(([tag,lines,good])=>React.createElement('div',{key:tag,style:{display:'flex',flexDirection:'column',gap:6}},
React.createElement('div',{style:{fontSize:13,fontWeight:600,color:good?accent:'var(--text-muted)'}},window.t(tag)),
lines.filter(l=>l.who==='ai').map((l,k)=>bubble(l,k,good))
)))
),
);
}

// Several screenshots in the space of one image: swipe or use the arrows to move between them.
function Carousel({images}){
const ref=React.useRef(null);
const [cur,setCur]=React.useState(0);
const dark=window.__csDark,accent=dark?'#F47A4C':'#F0642D';
const go=k=>{const el=ref.current;if(!el)return;const n=Math.max(0,Math.min(images.length-1,k));el.scrollTo({left:n*el.clientWidth,behavior:'smooth'});};
const onScroll=()=>{const el=ref.current;if(el)setCur(Math.round(el.scrollLeft/el.clientWidth));};
const arrow=(dir)=>React.createElement('button',{'aria-label':dir<0?'Previous':'Next',onClick:()=>go(cur+dir),disabled:dir<0?cur===0:cur===images.length-1,style:{position:'absolute',top:'50%',[dir<0?'left':'right']:10,transform:'translateY(-50%)',width:40,height:40,borderRadius:20,border:'none',cursor:'pointer',background:'rgba(255,255,255,0.92)',boxShadow:'0 4px 14px -6px rgba(19,26,36,0.35)',color:'#131A24',padding:0,display:window.__csPhone?'none':'flex',alignItems:'center',justifyContent:'center',opacity:(dir<0?cur===0:cur===images.length-1)?0:1,transition:'opacity 0.2s'}},React.createElement('svg',{width:18,height:18,viewBox:'0 0 24 24',fill:'none',stroke:'currentColor',strokeWidth:2.2,strokeLinecap:'round',strokeLinejoin:'round','aria-hidden':true},React.createElement('path',{d:dir<0?'M15 6l-6 6 6 6':'M9 6l6 6-6 6'})));
return React.createElement('div',{style:{display:'flex',flexDirection:'column',gap:12}},
React.createElement('style',null,'.cs-carousel::-webkit-scrollbar{display:none}'),
React.createElement('div',{style:{position:'relative'}},
React.createElement('div',{ref,onScroll,className:'cs-carousel',style:{display:'flex',overflowX:'auto',scrollSnapType:'x mandatory',scrollbarWidth:'none',borderRadius:'var(--radius-lg,16px)',border:'1px solid color-mix(in srgb, var(--ink-900) 8%, transparent)',background:'#FFFFFF'}},
images.map((im,k)=>React.createElement('div',{key:im.src,style:{flex:'0 0 100%',scrollSnapAlign:'start',display:'flex',alignItems:'center',justifyContent:'center',background:'#FFFFFF'}},
React.createElement('img',{src:im.src,alt:window.t(im.label),loading:k===0?'eager':'lazy',decoding:'async',draggable:false,style:{display:'block',width:'100%',maxHeight:window.__csPhone?420:560,objectFit:'contain'}})))),
arrow(-1),arrow(1)),
React.createElement('div',{style:{display:'flex',justifyContent:'center'}},
React.createElement('div',{style:{display:'flex',gap:6}},images.map((im,k)=>React.createElement('button',{key:im.src,'aria-label':window.t(im.label),onClick:()=>go(k),style:{width:k===cur?22:8,height:8,borderRadius:0,border:'none',padding:0,cursor:'pointer',background:k===cur?accent:'color-mix(in srgb, var(--ink-900) 18%, transparent)',transition:'width 0.25s, background 0.25s'}}))))
);
}

// Looping demo video that only starts loading when it scrolls near the viewport.
function LazyVideo({src,poster,label}){
const ref=React.useRef(null);const [on,setOn]=React.useState(false);
React.useEffect(()=>{const el=ref.current;if(!el)return;if(!('IntersectionObserver' in window)){setOn(true);return;}const io=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting)){setOn(true);io.disconnect();}},{rootMargin:'300px'});io.observe(el);return ()=>io.disconnect();},[]);
return React.createElement('div',{ref,style:{width:'100%',height:'100%'}},
on?React.createElement('video',{src,poster,autoPlay:true,muted:true,loop:true,playsInline:true,preload:'auto','aria-label':label,style:{display:'block',width:'100%',height:'100%',objectFit:'cover'}})
:React.createElement('img',{src:poster,alt:label,style:{display:'block',width:'100%',height:'100%',objectFit:'cover'}}));
}

// ---- Data story: a news-style reading section that breaks out of the two-column case layout ----
const ST={ink:'#1C1C1E',body:'#3A3A3C',muted:'#8E8E93',rule:'#1C1C1E',hl:'#F0642D',base:'#D1D1D6',track:'#E9E9EC',paper:'#FAFAFB',line:'#E3E3E8',sans:"'Albert Sans','Noto Sans TC','PingFang TC','Microsoft JhengHei',var(--font-sans,sans-serif)"};
function useInView(){const ref=React.useRef(null);const [on,setOn]=React.useState(false);
React.useEffect(()=>{const el=ref.current;if(!el)return;if(!('IntersectionObserver' in window)){setOn(true);return;}
const io=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting)){setOn(true);io.disconnect();}},{threshold:0.25});io.observe(el);return ()=>io.disconnect();},[]);return [ref,on];}
const ST_RM=typeof window!=='undefined'&&window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function CountUp({to,on,dur,delay,suffix,fmt}){const dec=(String(to).split('.')[1]||'').length;const [v,setV]=React.useState(ST_RM?to:0);
React.useEffect(()=>{if(!on||ST_RM){if(ST_RM)setV(to);return;}let raf,t0;const d=dur||1100,wait=(delay||0)*1000;
const tick=ts=>{if(!t0)t0=ts;const k=Math.min(1,Math.max(0,(ts-t0-wait)/d));const e=1-Math.pow(1-k,3);setV(to*e);if(k<1)raf=requestAnimationFrame(tick);};
raf=requestAnimationFrame(tick);return ()=>cancelAnimationFrame(raf);},[on,to]);
const n=Number(v.toFixed(dec));return (fmt?n.toLocaleString('en-US',{minimumFractionDigits:dec,maximumFractionDigits:dec}):n.toFixed(dec))+(suffix||'');}
function Reveal({children,as,style}){const [ref,on]=useInView();
return React.createElement(as||'div',{ref,style:{...style,opacity:on||ST_RM?1:0,transform:on||ST_RM?'none':'translateY(18px)',transition:'opacity .7s ease, transform .7s cubic-bezier(.2,.7,.2,1)'}},children);}
function StoryFrame({c,children,refEl}){
return React.createElement('figure',{ref:refEl,style:{margin:'40px 0',paddingTop:14,borderTop:'2px solid '+ST.rule}},
c.title&&React.createElement('figcaption',{style:{fontSize:16,fontWeight:700,color:ST.ink,lineHeight:1.5,marginBottom:20}},window.t(c.title)),
children,
c.note&&React.createElement('div',{style:{fontSize:13,lineHeight:1.6,color:ST.muted,marginTop:18}},window.t(c.note)));}
function StoryFunnel({c}){const [ref,on]=useInView();const max=c.rows[0].value;
return React.createElement(StoryFrame,{c,refEl:ref},React.createElement('div',{style:{display:'flex',flexDirection:'column',gap:16}},c.rows.map((r,j)=>React.createElement('div',{key:j},
React.createElement('div',{style:{display:'flex',alignItems:'baseline',gap:10,marginBottom:6}},
React.createElement('span',{style:{fontSize:28,fontWeight:700,color:j===c.rows.length-1?ST.hl:ST.ink,fontVariantNumeric:'tabular-nums',letterSpacing:'-0.02em'}},React.createElement(CountUp,{to:r.value,on,fmt:true,delay:j*0.15,dur:1300})),
React.createElement('span',{style:{fontSize:15,color:ST.body}},window.t(r.label))),
React.createElement('div',{style:{height:14,background:ST.track,borderRadius:2}},React.createElement('div',{style:{height:'100%',width:(on?r.value/max*100:0)+'%',background:j===c.rows.length-1?ST.hl:(j===0?'#3A3A3C':'#8E8E93'),borderRadius:2,transition:'width 1s cubic-bezier(.2,.7,.2,1) '+(j*0.15)+'s'}}))))));}
function StoryBars({c}){const [ref,on]=useInView();const phone=window.__csPhone;const max=c.max||100;
return React.createElement(StoryFrame,{c,refEl:ref},React.createElement('div',{style:{display:'flex',flexDirection:'column',gap:phone?14:10}},c.rows.map((r,j)=>{const col=r.hl?ST.hl:ST.base;
const label=React.createElement('span',{style:{width:phone?'auto':170,flexShrink:0,fontSize:15,color:r.hl?ST.ink:ST.body,fontWeight:r.hl?700:400,textAlign:phone?'left':'right'}},window.t(r.label));
const bar=React.createElement('div',{style:{flex:1,display:'flex',alignItems:'center',gap:10,minWidth:0}},
React.createElement('div',{style:{height:18,width:(on?r.value/max*100:0)+'%',background:col,borderRadius:2,transition:'width .9s cubic-bezier(.2,.7,.2,1) '+(j*0.05)+'s'}}),
React.createElement('span',{style:{fontSize:15,fontWeight:700,color:r.hl?ST.hl:ST.ink,fontVariantNumeric:'tabular-nums',whiteSpace:'nowrap',opacity:on?1:0,transition:'opacity .3s ease '+(j*0.05)+'s'}},React.createElement(CountUp,{to:r.value,on,suffix:c.unit||'',delay:j*0.05,dur:900})));
return React.createElement('div',{key:j},React.createElement('div',{style:{display:'flex',flexDirection:phone?'column':'row',alignItems:phone?'stretch':'center',gap:phone?4:14}},label,bar),
r.hl&&r.annot&&React.createElement('div',{style:{marginLeft:phone?0:184,marginTop:6,paddingLeft:10,borderLeft:'2px solid '+ST.hl,fontSize:14,lineHeight:1.6,color:ST.body}},window.t(r.annot)));})));}
function StoryStat({it}){const [ref,on]=useInView();const m=String(it.stat).match(/^([\d.,]+)(.*)$/);
return React.createElement('div',{ref,style:{display:'flex',gap:20,alignItems:'baseline',margin:'36px 0',padding:'22px 0',borderTop:'1px solid '+ST.line,borderBottom:'1px solid '+ST.line,flexWrap:window.__csPhone?'wrap':'nowrap'}},
React.createElement('span',{style:{fontFamily:ST.sans,fontSize:'clamp(44px,5.5vw,58px)',fontWeight:700,color:ST.hl,lineHeight:1,letterSpacing:'-0.02em',flexShrink:0,fontVariantNumeric:'tabular-nums',minWidth:'2.6ch'}},m?React.createElement(CountUp,{to:parseFloat(m[1].replace(/,/g,'')),on,suffix:m[2],dur:1200,fmt:true}):it.stat),
React.createElement('span',{style:{fontSize:17,lineHeight:1.7,color:ST.body,opacity:on||ST_RM?1:0,transition:'opacity .6s ease .4s'}},window.t(it.text)));}
function StoryFlow({c}){const [ref,on]=useInView();const phone=window.__csPhone;
return React.createElement(StoryFrame,{c,refEl:ref},React.createElement('ol',{style:{listStyle:'none',padding:0,margin:0}},c.steps.map((st,k)=>{const hl=!!st.hl;
return React.createElement('li',{key:k,style:{display:'grid',gridTemplateColumns:phone?'36px minmax(0,1fr)':'40px minmax(0,1fr) 190px',gap:phone?'6px 12px':'0 18px',alignItems:'start',padding:'16px 0',borderBottom:k<c.steps.length-1?'1px solid '+ST.line:'none',position:'relative'}},
React.createElement('span',{style:{width:32,height:32,borderRadius:'50%',background:hl?ST.hl:ST.ink,color:'#fff',fontSize:14,fontWeight:700,display:'flex',alignItems:'center',justifyContent:'center',fontVariantNumeric:'tabular-nums',gridRow:phone?'span 2':'auto'}},k+1),
React.createElement('div',null,React.createElement('div',{style:{fontSize:17,fontWeight:700,color:hl?ST.hl:ST.ink,lineHeight:1.5}},window.t(st.name)),
React.createElement('div',{style:{fontSize:15,lineHeight:1.7,color:ST.body,marginTop:2}},window.t(st.ai))),
React.createElement('div',{style:{paddingTop:phone?4:4}},(st.human||[]).map((h,hi)=>React.createElement('div',{key:hi,style:{display:'flex',alignItems:'center',gap:8,marginBottom:6}},
React.createElement('span',{style:{fontSize:12,color:ST.muted,width:56,flexShrink:0}},window.t(h.label)),
React.createElement('div',{style:{flex:1,height:8,background:ST.track,borderRadius:2}},React.createElement('div',{style:{height:'100%',width:(on||ST_RM?h.value:0)+'%',background:hl&&h.hl?ST.hl:'#AEAEB2',borderRadius:2,transition:'width .9s cubic-bezier(.2,.7,.2,1) '+(k*0.06)+'s'}})),
React.createElement('span',{style:{fontSize:13,fontWeight:700,width:36,textAlign:'right',color:hl&&h.hl?ST.hl:ST.ink,fontVariantNumeric:'tabular-nums'}},React.createElement(CountUp,{to:h.value,on,suffix:'%',delay:k*0.06,dur:900}))))));})),
c.legend&&React.createElement('div',{style:{fontSize:13,color:ST.muted,marginTop:10}},window.t(c.legend)));}
function StoryGrid({c}){const phone=window.__csPhone;
return React.createElement(StoryFrame,{c},React.createElement('div',{style:{display:'grid',gridTemplateColumns:phone?'minmax(0,1fr)':'repeat(2,minmax(0,1fr))',gap:'0 32px'}},c.items.map((x,k)=>React.createElement(Reveal,{key:k,style:{display:'flex',gap:12,alignItems:'baseline',padding:'12px 0',borderBottom:'1px solid '+ST.line}},
React.createElement('span',{style:{width:8,height:8,borderRadius:2,background:ST.hl,flexShrink:0,transform:'translateY(-2px)'}}),
React.createElement('span',{style:{fontSize:16,lineHeight:1.6,color:ST.ink}},window.t(x)))) ),
c.footer&&React.createElement('div',{style:{marginTop:16,padding:'14px 16px',background:'#F0F0F3',borderRadius:0,fontSize:15,lineHeight:1.7,color:ST.body}},inl(window.t(c.footer))));}
function StoryItem(it,j){
const P={fontSize:17,lineHeight:1.9,color:ST.body,fontWeight:400,margin:'0 0 24px',textWrap:'pretty'};
if(it.h)return React.createElement(Reveal,{key:j,as:'h3',style:{fontFamily:ST.sans,fontSize:'clamp(22px,2.4vw,26px)',fontWeight:700,lineHeight:1.4,color:ST.ink,margin:'56px 0 18px',letterSpacing:'-0.01em'}},window.t(it.h));
if(it.p)return React.createElement(Reveal,{key:j,as:'p',style:P},inl(window.t(it.p)));
if(it.stat)return React.createElement(StoryStat,{key:j,it});
if(it.chart==='flow')return React.createElement(StoryFlow,{key:j,c:it});
if(it.chart==='grid')return React.createElement(StoryGrid,{key:j,c:it});
if(it.chart==='funnel')return React.createElement(StoryFunnel,{key:j,c:it});
if(it.chart==='bars')return React.createElement(StoryBars,{key:j,c:it});
if(it.img)return React.createElement('figure',{key:j,style:{margin:'32px 0 40px'}},React.createElement('div',{style:{borderRadius:0,overflow:'hidden'}},React.createElement('image-slot',{id:'block-'+it.img,shape:'rect',fit:'contain','natural-ratio':'',placeholder:'Add illustration'})),
it.caption&&React.createElement('figcaption',{style:{fontSize:14,lineHeight:1.6,color:ST.muted,marginTop:10}},window.t(it.caption)));
if(it.list)return React.createElement('ol',{key:j,style:{listStyle:'none',padding:0,margin:'8px 0 24px',display:'flex',flexDirection:'column',gap:22}},it.list.map((x,k)=>React.createElement(Reveal,{key:k,as:'li',style:{display:'flex',gap:16}},
React.createElement('span',{style:{fontFamily:'var(--font-mono,monospace)',fontSize:14,fontWeight:700,color:ST.hl,paddingTop:3,flexShrink:0,width:22}},String(k+1).padStart(2,'0')),
React.createElement('div',null,React.createElement('div',{style:{fontSize:17,fontWeight:700,color:ST.ink,lineHeight:1.5,marginBottom:4}},window.t(x.t)),
React.createElement('div',{style:{fontSize:16,lineHeight:1.8,color:ST.body}},window.t(x.d))))));
if(it.method)return React.createElement('div',{key:j,style:{marginTop:56,padding:'20px 22px',background:'#F0F0F3',borderRadius:0,fontSize:14,lineHeight:1.8,color:ST.body}},
React.createElement('div',{style:{fontWeight:700,color:ST.ink,marginBottom:6}},window.t('About the data')),window.t(it.method));
return null;}
function StorySection({story,narrow}){
return React.createElement('section',{style:{background:ST.paper,backgroundImage:'linear-gradient(rgba(28,28,30,.045) 1px,transparent 1px),linear-gradient(90deg,rgba(28,28,30,.045) 1px,transparent 1px)',backgroundSize:'28px 28px',backgroundPosition:'-1px -1px',fontFamily:ST.sans,borderTop:'1px solid '+ST.line,borderBottom:'1px solid '+ST.line,padding:narrow?'56px 20px 64px':'88px 48px 96px'}},
React.createElement('article',{style:{maxWidth:720,margin:'0 auto'}},
React.createElement('div',{style:{fontSize:13,fontWeight:700,letterSpacing:'0.12em',textTransform:'uppercase',color:ST.hl,marginBottom:16}},window.t(story.kicker)),
React.createElement('h2',{style:{fontFamily:ST.sans,fontSize:'clamp(30px,4vw,44px)',fontWeight:700,lineHeight:1.3,color:ST.ink,margin:'0 0 20px',letterSpacing:'-0.01em',textWrap:'balance'}},window.t(story.headline)),
React.createElement('p',{style:{fontSize:19,lineHeight:1.75,color:ST.body,fontWeight:400,margin:'0 0 24px'}},window.t(story.dek)),
React.createElement('div',{style:{fontSize:13,lineHeight:1.6,color:ST.muted,paddingBottom:28,marginBottom:36,borderBottom:'1px solid '+ST.line}},window.t(story.source)),
story.items.map(StoryItem)));}
// ---- Deck story: the report deck rebuilt as responsive web sections ----
const DK={card:'#fff',white:'#fff',night:'#141414',bg:'var(--paper-bg)',ink:'#141414',or:'#F0642D',g1:'#DADAE0',g2:'#8E8E93',mut:'#5A5A5F',line:'rgba(20,20,20,.14)',dline:'rgba(255,255,255,.16)'};
const DI={phone:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',hello:'<path d="M4 5h16v11H9l-5 4z"/><path d="M8 10h8"/>',cal:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',person:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',tag:'<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.5"/>',star:'<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',repeat:'<path d="M17 2l3 3-3 3"/><path d="M4 11V9a4 4 0 0 1 4-4h12M7 22l-3-3 3-3"/><path d="M20 13v2a4 4 0 0 1-4 4H4"/>',bye:'<path d="M5 12h14M13 6l6 6-6 6"/>',users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><circle cx="17" cy="9" r="2.5"/><path d="M16 14a5 5 0 0 1 6 5"/>',card:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20M6 15h4"/>',baby:'<circle cx="12" cy="7" r="4"/><path d="M6 21v-3a6 6 0 0 1 12 0v3"/><path d="M10 7h.01M14 7h.01"/>',cake:'<path d="M4 21V12h16v9M2 21h20M4 16c2 1.5 4 1.5 6 0s4-1.5 6 0 4 1.5 4 0"/><path d="M12 12V8M12 5v.5"/>',leaf:'<path d="M5 19C5 9 11 4 20 4c0 9-5 15-15 15z"/><path d="M5 19 13 11"/>',full:'<circle cx="12" cy="12" r="9"/><path d="m5.5 5.5 13 13"/>',room:'<path d="M3 21V9l9-6 9 6v12"/><path d="M9 21v-6h6v6"/>',menu:'<path d="M6 3h12v18H6z"/><path d="M9 8h6M9 12h6M9 16h4"/>',alert:'<circle cx="12" cy="12" r="9"/><path d="M12 7v6M12 16.5v.5"/>',box:'<path d="M3 7l9-4 9 4v10l-9 4-9-4z"/><path d="M3 7l9 4 9-4M12 11v10"/>',mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',upset:'<circle cx="12" cy="12" r="9"/><path d="M8 16c2.5-2 5.5-2 8 0M9 9.5h.01M15 9.5h.01"/>',ear:'<path d="M6 9a6 6 0 1 1 12 0c0 4-4 4.5-4 8a3 3 0 0 1-6 0"/><path d="M9.5 9a2.5 2.5 0 1 1 5 0"/>',brain:'<path d="M9 4a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 2 5 3 3 0 0 0 3 3V4zM15 4a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-2 5 3 3 0 0 1-3 3V4z"/>',bot:'<rect x="4" y="8" width="16" height="12" rx="3"/><path d="M12 4v4M9 13h.01M15 13h.01M9 17h6"/>',send:'<path d="M21 3 10 14"/><path d="M21 3l-7 18-4-7-7-4z"/>',db:'<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v6c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 11v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6"/>',moon:'<path d="M20 14.5A8 8 0 1 1 9.5 4 6.5 6.5 0 0 0 20 14.5z"/>',route:'<circle cx="6" cy="19" r="2.5"/><circle cx="18" cy="5" r="2.5"/><path d="M8.5 19H16a3.5 3.5 0 0 0 0-7H8a3.5 3.5 0 0 1 0-7h7.5"/>',chat:'<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9h8M8 12h5"/>',hand:'<path d="M7 11V5a1.5 1.5 0 0 1 3 0v5M10 10V4a1.5 1.5 0 0 1 3 0v6M13 10V5a1.5 1.5 0 0 1 3 0v6M16 11V8a1.5 1.5 0 0 1 3 0v6a7 7 0 0 1-7 7h-1a6 6 0 0 1-5-3l-3-5a1.5 1.5 0 0 1 2.5-1.6L7 14"/>',sparkle:'<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z"/>'};
const dh=React.createElement;
function DIcon({n,size,color}){return dh('svg',{width:size||28,height:size||28,viewBox:'0 0 24 24',fill:'none',stroke:color||'currentColor',strokeWidth:1.8,strokeLinecap:'round',strokeLinejoin:'round',style:{flexShrink:0},dangerouslySetInnerHTML:{__html:DI[n]||''}});}
// "__text__" renders in the accent color
function dhl(s){const parts=String(window.t(s)).split(/__(.+?)__/);return parts.map((x,i)=>i%2?dh('span',{key:i,style:{color:DK.or}},x):x);}
function DDonut({v,size,w,col,on,delay,children}){const r=(size-w)/2,c=2*Math.PI*r;
return dh('div',{style:{position:'relative',width:size,height:size,flexShrink:0}},
dh('svg',{width:size,height:size,style:{transform:'rotate(-90deg)',display:'block'}},
dh('circle',{cx:size/2,cy:size/2,r,fill:'none',stroke:DK.g1,strokeWidth:w}),
dh('circle',{cx:size/2,cy:size/2,r,fill:'none',stroke:col,strokeWidth:w,strokeDasharray:((on||ST_RM?v:0)/100*c)+' '+c,style:{transition:'stroke-dasharray 1.1s cubic-bezier(.2,.7,.2,1) '+(delay||0)+'s'}})),
dh('div',{style:{position:'absolute',inset:0,display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',gap:4}},children));}
const dNum=(size,color)=>({fontFamily:"'Albert Sans',sans-serif",fontWeight:900,letterSpacing:'-0.03em',lineHeight:1,fontVariantNumeric:'tabular-nums',fontSize:size,color:color||'inherit'});
function DHead({s,dark}){return dh(React.Fragment,null,
s.kicker&&dh('div',{style:{fontSize:15,fontWeight:800,letterSpacing:'.16em',color:DK.or,marginBottom:14}},window.t(s.kicker)),
s.title&&dh('h2',{style:{fontSize:s.small?'clamp(24px,2.6vw,32px)':'clamp(30px,4vw,52px)',lineHeight:1.2,fontWeight:900,letterSpacing:'-0.01em',margin:0,color:dark?'#fff':DK.ink,textWrap:'balance'}},dhl(s.title)),
s.text&&dh('p',{style:{fontSize:'clamp(16px,1.5vw,19px)',lineHeight:1.75,color:dark?'rgba(255,255,255,.72)':DK.mut,margin:'18px 0 0',maxWidth:820}},window.t(s.text)));}
function DNote({t,dark}){return t?dh('div',{style:{fontSize:13,lineHeight:1.6,color:dark?'rgba(255,255,255,.5)':DK.mut,marginTop:32}},window.t(t)):null;}
function DCover({s}){const [ref,on]=useInView();const phone=window.__csPhone;const R=170,cx=200,cy=200;const rs=s.stats.map(x=>R*Math.sqrt(x[0]/s.stats[0][0]));
return dh('div',{ref,style:{display:'grid',gridTemplateColumns:phone?'1fr':'minmax(0,1.1fr) minmax(0,1fr)',gap:phone?32:56,alignItems:'center'}},
dh('div',null,dh('div',{style:{fontSize:15,fontWeight:800,letterSpacing:'.16em',color:DK.or,marginBottom:18}},window.t(s.kicker)),
dh('h2',{style:{fontSize:'clamp(34px,5vw,64px)',lineHeight:1.18,fontWeight:900,margin:0,color:'#fff',textWrap:'balance'}},dhl(s.title)),
dh('p',{style:{fontSize:'clamp(16px,1.5vw,19px)',lineHeight:1.75,color:'rgba(255,255,255,.72)',margin:'24px 0 0'}},window.t(s.text))),
dh('svg',{viewBox:'0 0 560 400',style:{width:'100%',maxWidth:560,justifySelf:'center',overflow:'visible'}},
dh('line',{x1:cx,y1:0,x2:cx,y2:400,stroke:'rgba(255,255,255,.22)'}),dh('line',{x1:0,y1:cy+R,x2:560,y2:cy+R,stroke:'rgba(255,255,255,.22)'}),
dh('circle',{cx,cy,r:on||ST_RM?rs[0]:0,fill:'#2A2A2A',style:{transition:'r .9s ease'}}),
dh('circle',{cx,cy:cy+R-rs[1],r:on||ST_RM?rs[1]:0,fill:'none',stroke:'rgba(255,255,255,.55)',strokeWidth:1.5,style:{transition:'r .9s ease .15s'}}),
dh('circle',{cx,cy:cy+R-rs[2],r:on||ST_RM?rs[2]:0,fill:DK.or,style:{transition:'r .9s ease .3s'}}),
s.stats.map((x,i)=>dh('text',{key:i,x:cx+(i?rs[i]:rs[0]*.72)+10,y:i?cy+R-rs[i]+5:cy-rs[0]*.72,fill:i===2?DK.or:'#fff',fontSize:14,fontWeight:800,fontFamily:"'Albert Sans','Noto Sans TC',sans-serif",opacity:on||ST_RM?1:0,style:{transition:'opacity .5s ease .9s'}},x[0].toLocaleString('en-US')+' '+window.t(x[1])))));}
function DSummary({s}){const [ref,on]=useInView();const phone=window.__csPhone;
return dh('div',null,dh(DHead,{s}),dh('div',{ref,style:{display:'grid',gridTemplateColumns:phone?'1fr':'repeat('+s.items.length+',minmax(0,1fr))',marginTop:48}},s.items.map((x,i)=>dh('div',{key:i,style:{padding:phone?'24px 0':'0 '+(s.items.length>3?24:36)+'px 0 '+(i?(s.items.length>3?24:36):0)+'px',minWidth:0,borderLeft:!phone&&i?'1px solid '+DK.line:'none',borderTop:phone&&i?'1px solid '+DK.line:'none'}},
dh('div',{style:{fontSize:14,fontWeight:800,color:DK.g2,letterSpacing:'.1em'}},'0'+(i+1)),
dh('div',{style:{...dNum(s.items.length>3?(s.items.some(z=>(String(z.prefix||'')+z.n+(z.suffix||'')).length>5)?'clamp(32px,3.6vw,52px)':'clamp(44px,5vw,72px)'):'clamp(64px,8vw,110px)',x.hl?DK.or:DK.ink),margin:'14px 0 10px',whiteSpace:'nowrap'}},x.prefix||'',dh(CountUp,{to:x.n,on,suffix:x.suffix||'',dur:1100})),
dh('div',{style:{fontSize:22,fontWeight:800,marginBottom:12,color:DK.ink}},window.t(x.unit)),
dh('div',{style:{fontSize:16,lineHeight:1.7,color:DK.mut}},window.t(x.text))))));}
function DBars({s}){const [ref,on]=useInView();const max=s.rows[0].value;const phone=window.__csPhone;
return dh('div',{style:{display:'grid',gridTemplateColumns:phone?'1fr':'minmax(0,.8fr) minmax(0,1.2fr)',gap:phone?32:64,alignItems:'center'}},dh('div',null,dh(DHead,{s})),
dh('div',{ref,style:{display:'flex',flexDirection:'column',gap:30}},s.rows.map((r,i)=>dh('div',{key:i},
dh('div',{style:{display:'flex',alignItems:'center',gap:14,marginBottom:12,flexWrap:'wrap'}},dh(DIcon,{n:r.icon,size:30,color:r.color}),dh('span',{style:dNum('clamp(36px,4vw,52px)',r.color)},dh(CountUp,{to:r.value,on,fmt:true,delay:i*.15,dur:1200})),dh('span',{style:{fontSize:18,fontWeight:700,color:DK.ink}},window.t(r.label))),
dh('div',{style:{height:20,background:DK.g1}},dh('div',{style:{height:'100%',width:(on||ST_RM?r.value/max*100:0)+'%',background:r.color,transition:'width 1.1s cubic-bezier(.2,.7,.2,1) '+(i*.15)+'s'}}))))));}
function DChapter({s}){const phone=window.__csPhone;
return dh('div',{style:{display:'grid',gridTemplateColumns:phone?'1fr':'minmax(0,1.4fr) minmax(0,1fr)',gap:40,alignItems:'center'}},
dh(Reveal,null,s.num&&dh('div',{style:dNum('clamp(110px,16vw,220px)',DK.or)},s.num),
s.kicker&&dh('div',{style:{fontSize:15,fontWeight:800,letterSpacing:'.16em',color:DK.or,marginBottom:14}},window.t(s.kicker)),
dh('h2',{style:{fontSize:'clamp(34px,5vw,64px)',lineHeight:1.18,fontWeight:900,margin:s.num?'24px 0 0':0,color:s.dark?'#fff':DK.ink,textWrap:'balance'}},dhl(s.title)),
dh('p',{style:{fontSize:'clamp(16px,1.6vw,20px)',lineHeight:1.75,color:s.dark?'rgba(255,255,255,.72)':DK.mut,margin:'20px 0 0',maxWidth:640}},window.t(s.text))),
!phone&&dh('svg',{viewBox:'0 0 300 300',style:{width:'100%',maxWidth:320,justifySelf:'end'}},dh('circle',{cx:150,cy:150,r:145,fill:'none',stroke:s.dark?'rgba(255,255,255,.18)':DK.line,strokeWidth:1.5}),dh('circle',{cx:150,cy:150,r:92,fill:'none',stroke:s.dark?'rgba(255,255,255,.18)':DK.line,strokeWidth:1.5}),dh('path',{d:'M150 5 A145 145 0 0 1 295 150 L150 150 Z',fill:DK.or})));}
function DSteps({s}){const [ref,on]=useInView();const phone=window.__csPhone;
return dh('div',null,dh(DHead,{s}),dh('div',{ref,style:{display:'grid',gridTemplateColumns:phone?'repeat(2,minmax(0,1fr))':'repeat(auto-fit,minmax(120px,1fr))',gap:phone?'32px 16px':'0 12px',marginTop:48}},s.steps.map((x,k)=>{const c=x.hl?DK.or:DK.ink;
return dh('div',{key:k,style:{textAlign:'center'}},dh('div',{style:{display:'flex',justifyContent:'center'}},dh(DDonut,{v:x.value,size:116,w:10,col:c,on,delay:k*.08},dh(DIcon,{n:x.icon,size:26,color:c}),dh('span',{style:dNum(20,c)},dh(CountUp,{to:x.value,on,suffix:'%',delay:k*.08,dur:1000})))),
dh('div',{style:{marginTop:18,fontSize:12,fontWeight:800,letterSpacing:'.1em',color:x.hl?DK.or:DK.g2}},'STEP '+(k+1)),
dh('div',{style:{fontSize:18,fontWeight:900,margin:'4px 0 6px',color:c}},window.t(x.name)),
dh('div',{style:{fontSize:14,lineHeight:1.5,color:DK.mut}},window.t(x.desc)));})),dh(DNote,{t:s.note}));}
function DRings({s}){const [ref,on]=useInView();const phone=window.__csPhone;
return dh('div',null,dh(DHead,{s}),dh('div',{ref,style:{display:'grid',gridTemplateColumns:phone?'repeat(2,minmax(0,1fr))':'repeat(4,minmax(0,1fr))',gap:phone?'32px 16px':24,marginTop:48}},s.items.map((x,i)=>{const c=x.hl?DK.or:DK.ink;
return dh('div',{key:i,style:{display:'flex',flexDirection:'column',alignItems:'center'}},dh(DDonut,{v:x.value,size:phone?140:190,w:phone?16:22,col:c,on,delay:i*.1},dh('span',{style:dNum(phone?38:52,c)},dh(CountUp,{to:x.value,on,suffix:'%',delay:i*.1,dur:1100}))),
dh('div',{style:{marginTop:20,fontSize:22,fontWeight:900,color:c}},window.t(x.label)),dh('div',{style:{fontSize:14,color:DK.mut,marginTop:4}},window.t(x.sub)));})),dh(DNote,{t:s.note}));}
function DCompare({s}){const phone=window.__csPhone;
return dh('div',null,dh(DHead,{s}),dh('div',{style:{display:'grid',gridTemplateColumns:phone?'1fr':'1fr 1fr',gap:20,marginTop:40}},s.cols.map((c,i)=>dh(Reveal,{key:i,style:{background:c.dark?DK.ink:'#fff',color:c.dark?'#fff':DK.ink,padding:'clamp(24px,3vw,40px)'}},
dh('div',{style:{display:'flex',alignItems:'center',gap:14,marginBottom:24}},dh(DIcon,{n:c.icon,size:40,color:c.dark?DK.or:DK.ink}),dh('span',{style:{fontSize:'clamp(24px,2.6vw,32px)',fontWeight:900}},window.t(c.title))),
c.items.map((x,k)=>dh('div',{key:k,style:{padding:'18px 0',borderTop:'1px solid '+(c.dark?DK.dline:DK.line)}},dh('div',{style:{fontSize:19,fontWeight:800}},window.t(x[0])),dh('div',{style:{fontSize:16,lineHeight:1.65,marginTop:4,color:c.dark?'rgba(255,255,255,.7)':DK.mut}},window.t(x[1]))))))),
s.conclusion&&dh(Reveal,{style:{display:'flex',alignItems:'center',gap:14,marginTop:28,fontSize:'clamp(18px,1.8vw,22px)',fontWeight:800,lineHeight:1.5,color:DK.ink}},dh(DIcon,{n:'send',size:30,color:DK.or}),dh('span',null,dhl(s.conclusion))));}
function DDots({s}){const [ref,on]=useInView();const phone=window.__csPhone;
return dh('div',null,dh(DHead,{s}),dh('div',{ref,style:{display:'grid',gridTemplateColumns:phone?'1fr':'1fr 1fr',gap:'0 56px',marginTop:36}},s.rows.map((r,i)=>{const c=r.hl?DK.or:DK.ink;const n=Math.round(r.value/5);
return dh('div',{key:i,style:{display:'flex',alignItems:'center',gap:14,padding:'16px 0',borderBottom:'1px solid '+DK.line}},dh(DIcon,{n:r.icon,size:26,color:c}),
dh('div',{style:{flex:1,minWidth:0}},dh('div',{style:{fontSize:16,fontWeight:r.hl?900:600,color:c,marginBottom:8}},window.t(r.label)),
dh('div',{style:{display:'grid',gridTemplateColumns:'repeat(10,12px)',gap:5}},Array.from({length:20},(_,k)=>dh('span',{key:k,style:{width:12,height:12,borderRadius:'50%',background:k<n&&(on||ST_RM)?c:DK.g1,transition:'background .2s ease '+(k*.04+i*.05)+'s'}})))),
dh('span',{style:dNum(30,c)},dh(CountUp,{to:r.value,on,suffix:'%',delay:i*.05,dur:900})));})),dh(DNote,{t:s.note}));}
function DTiles({s}){const phone=window.__csPhone;
return dh('div',null,dh(DHead,{s}),dh('div',{style:{display:'grid',gridTemplateColumns:phone?'repeat(2,minmax(0,1fr))':'repeat(4,minmax(0,1fr))',gap:phone?12:20,marginTop:40}},s.items.map((x,i)=>dh(Reveal,{key:i,style:{background:x.dark?DK.ink:'#fff',color:x.dark?'#fff':DK.ink,padding:phone?'20px 18px':'26px 24px',minHeight:phone?130:160,display:'flex',flexDirection:'column',justifyContent:'space-between',gap:16}},dh(DIcon,{n:x.icon,size:36,color:DK.or}),dh('div',{style:{fontSize:phone?16:19,fontWeight:800,lineHeight:1.4}},window.t(x.text))))),
s.footer&&dh('div',{style:{display:'flex',alignItems:'flex-start',gap:12,marginTop:28,fontSize:16,lineHeight:1.65,color:DK.mut}},dh(DIcon,{n:'moon',size:24,color:DK.ink}),dh('span',null,inl(window.t(s.footer)))));}
function DQuestions({s}){const phone=window.__csPhone;
return dh('div',null,dh(DHead,{s}),dh('div',{style:{marginTop:32}},s.rows.map((r,i)=>dh(Reveal,{key:i,style:{display:'grid',gridTemplateColumns:phone?'44px 1fr':'60px minmax(0,1fr) 150px 220px',gap:phone?'6px 0':'0 16px',alignItems:'center',padding:'20px 0',borderBottom:'1px solid '+DK.line}},
dh('span',{style:dNum(phone?24:30,DK.or)},'0'+(i+1)),dh('span',{style:{fontSize:phone?17:20,fontWeight:800,lineHeight:1.45,color:DK.ink}},window.t(r.q)),
dh('span',{style:{...dNum(phone?20:28,DK.ink),textAlign:phone?'left':'right',gridColumn:phone?'2':'auto'}},window.t(r.n)),dh('span',{style:{fontSize:15,lineHeight:1.5,color:DK.mut,gridColumn:phone?'2':'auto'}},window.t(r.d))))));}
function DCols({s}){const phone=window.__csPhone;
return dh('div',null,dh(DHead,{s,dark:true}),dh('div',{style:{display:'grid',gridTemplateColumns:phone?'1fr':'repeat('+s.cols.length+',minmax(0,1fr))',gap:phone?28:40,marginTop:40}},s.cols.map((c,i)=>dh(Reveal,{key:i,style:{borderTop:'3px solid '+DK.or,paddingTop:22}},dh('div',{style:{fontSize:24,fontWeight:900,marginBottom:12,color:'#fff'}},window.t(c[0])),dh('div',{style:{fontSize:16,lineHeight:1.75,color:'rgba(255,255,255,.72)'}},window.t(c[1]))))));}
function DImages({s}){const phone=window.__csPhone;const cols=!phone&&s.cols?s.cols:1;
return dh('div',null,dh(DHead,{s}),dh('div',{style:{display:'grid',gridTemplateColumns:'repeat('+cols+',minmax(0,1fr))',gap:24,marginTop:32,alignItems:'start'}},s.imgs.map((x,i)=>dh('figure',{key:i,style:{margin:0}},x.label&&dh('div',{style:{fontSize:13,fontWeight:800,letterSpacing:'.12em',color:x.hl?DK.or:DK.g2,marginBottom:10}},window.t(x.label)),dh('div',{style:{overflow:'hidden',borderRadius:0,background:DK.card,border:'1px solid '+DK.bd}},x.src?dh('img',{src:x.src,alt:window.t(x.caption||x.label||''),loading:'lazy',style:{display:'block',width:'100%',height:'auto'}}):dh('image-slot',{id:'block-'+x.img,shape:'rect',fit:'contain','natural-ratio':'',placeholder:'Add illustration'})),x.caption&&dh('figcaption',{style:{fontSize:14,lineHeight:1.6,color:DK.mut,marginTop:10}},window.t(x.caption))))));}
function DList({s}){const phone=window.__csPhone;
return dh('div',null,dh(DHead,{s}),dh('div',{style:{display:'grid',gridTemplateColumns:phone?'1fr':'1fr 1fr',gap:'0 48px',marginTop:32}},s.items.map((x,i)=>dh(Reveal,{key:i,style:{display:'flex',gap:16,padding:'20px 0',borderTop:'1px solid '+DK.line}},dh('span',{style:dNum(22,DK.or)},'0'+(i+1)),dh('div',null,dh('div',{style:{fontSize:19,fontWeight:800,color:DK.ink,lineHeight:1.45}},window.t(x[0])),dh('div',{style:{fontSize:16,lineHeight:1.75,color:DK.mut,marginTop:6}},window.t(x[1])))))));}
function DShift({s}){const [ref,on]=useInView();const phone=window.__csPhone;
const ring=(v,label,col,i)=>dh('div',{key:'r'+i,style:{display:'flex',flexDirection:'column',alignItems:'center',gap:14}},
dh(DDonut,{v,size:phone?130:190,w:phone?14:20,col,on,delay:i*.3},dh('span',{style:dNum(phone?36:54,col)},dh(CountUp,{to:v,on,suffix:'%',delay:i*.3,dur:1300}))),
dh('div',{style:{fontSize:15,color:DK.mut,textAlign:'center'}},window.t(label)));
const arrow=dh('svg',{key:'a',width:phone?30:48,height:24,viewBox:'0 0 48 24',fill:'none',stroke:DK.ink,strokeWidth:2.5,strokeLinecap:'round',strokeLinejoin:'round',style:{marginBottom:30,flexShrink:0}},dh('path',{d:'M2 12h42M34 3l10 9-10 9'}));
const stat=(x,i)=>dh('div',{key:i,style:{padding:'20px 0',borderTop:'1px solid '+DK.line}},
dh('div',{style:{display:'flex',alignItems:'baseline',gap:10,flexWrap:'wrap'}},dh('span',{style:dNum('clamp(40px,4.4vw,56px)',DK.ink)},x.prefix||'',dh(CountUp,{to:x.n,on,suffix:x.suffix||'',dur:1100,fmt:true})),dh('span',{style:{fontSize:17,fontWeight:800,color:DK.ink}},window.t(x.unit))),
dh('div',{style:{fontSize:15,lineHeight:1.65,color:DK.mut,marginTop:6}},window.t(x.text)));
return dh('div',null,dh(DHead,{s}),
dh('div',{ref,style:{display:'grid',gridTemplateColumns:phone?'1fr':'minmax(0,1.2fr) minmax(0,1fr)',gap:phone?40:64,alignItems:'center',marginTop:44}},
dh('div',{style:{display:'flex',alignItems:'center',justifyContent:phone?'center':'flex-start',gap:phone?14:28}},ring(s.from,s.fromLabel,DK.ink,0),arrow,ring(s.to,s.toLabel,DK.or,1)),
dh('div',{style:{display:'flex',flexDirection:'column'}},s.stats.map(stat))));}
function ctxHd(t){return dh('div',{style:{display:'inline-flex',alignItems:'center',gap:8,fontSize:13,fontWeight:500,color:DK.ink,padding:'8px 14px',background:DK.card,border:'1px solid '+DK.bd,position:'relative',zIndex:1,marginBottom:-1}},dh('span',{style:{width:7,height:7,background:DK.ink,flex:'none'}}),window.t(t));}
function DThink({s}){const phone=window.__csPhone;const ds=s.decisions||[];
return dh('div',null,
ctxHd('The problem'),dh('div',{style:{background:DK.card,border:'1px solid '+DK.bd,padding:phone?'18px 18px':'22px 24px',fontSize:phone?19:'clamp(20px,2vw,24px)',fontWeight:600,lineHeight:1.5,color:DK.ink,textWrap:'pretty'}},window.t(s.problem)),
dh('div',{style:{marginTop:32}},ctxHd('Key decisions'),dh('div',{style:{display:'grid',gridTemplateColumns:phone?'minmax(0,1fr)':'repeat('+ds.length+',minmax(0,1fr))',gap:1,background:DK.bd,border:'1px solid '+DK.bd}},ds.map((d,k)=>dh('div',{key:k,style:{position:'relative',background:DK.card,padding:phone?'40px 18px 18px':'44px 24px 24px'}},
dh('div',{style:{position:'absolute',left:0,top:0,background:DK.ink,color:DK.card,fontSize:12,fontWeight:500,lineHeight:1,padding:'7px 10px'}},String(k+1).padStart(2,'0')),
dh('div',{style:{fontSize:18,fontWeight:700,lineHeight:1.45,color:DK.ink,marginBottom:10,textWrap:'pretty'}},window.t(d.title)),
dh('div',{style:{fontSize:15,lineHeight:1.75,color:DK.mut}},window.t(d.text)))))),
s.result&&dh('div',{style:{marginTop:32}},ctxHd('Outcome'),dh('div',{style:{background:DK.card,border:'1px solid '+DK.bd,borderLeft:'3px solid '+DK.or,padding:phone?'18px 18px':'20px 24px',fontSize:16,lineHeight:1.8,color:DK.ink}},window.t(s.result))));}
function ctxPara(P){const phone=window.__csPhone;const val=(t,st)=>dh('div',{style:{fontSize:15,lineHeight:1.6,color:DK.ink,whiteSpace:'pre-line',...st}},window.t(t));const hd=ctxHd;const _unused=t=>dh('div',{style:{display:'inline-flex',alignItems:'center',gap:8,fontSize:13,fontWeight:500,color:DK.ink,padding:'8px 14px',background:DK.card,border:'1px solid '+DK.bd,position:'relative',zIndex:1,marginBottom:-1}},dh('span',{style:{width:7,height:7,background:DK.ink,flex:'none'}}),window.t(t));const roles=(window.t(P.scope)||'').split('\n').map(x=>x.replace(/^[•\s]+/,'')).filter(Boolean);
return dh('div',null,
hd('About the project'),dh('div',{style:{background:DK.card,border:'1px solid '+DK.bd,padding:'18px 20px'}},val(P.contextLine,{fontSize:16,lineHeight:1.8})),
dh('div',{style:{marginTop:32}},hd('My Role'),
dh('div',{style:{display:'grid',gridTemplateColumns:phone?'minmax(0,1fr) minmax(0,1fr)':'repeat('+Math.min(roles.length,5)+',minmax(0,1fr))',gap:1,background:DK.bd,border:'1px solid '+DK.bd}},roles.map((r,k)=>dh('div',{key:k,style:{position:'relative',background:DK.card,padding:'36px 16px 14px',gridColumn:(phone&&roles.length%2&&k===roles.length-1)?'1 / -1':undefined}},
dh('div',{style:{position:'absolute',left:0,top:0,background:DK.ink,color:DK.card,fontSize:12,fontWeight:500,lineHeight:1,padding:'7px 10px'}},String(k+1).padStart(2,'0')),
val(r,{fontSize:15,fontWeight:500,lineHeight:1.5}))))));}
function DContext({s}){const phone=window.__csPhone;const P=window.__csProject;const mode=P&&P.metaInContext;
const lab=t=>dh('div',{style:{fontSize:12,fontWeight:700,letterSpacing:'.08em',color:DK.g2}},window.t(t));
const val=(t,st)=>dh('div',{style:{fontSize:15,lineHeight:1.6,color:DK.ink,whiteSpace:'pre-line',...st}},window.t(t));
if(!mode)return dh('div',{style:{display:'grid',gridTemplateColumns:phone?'1fr 1fr':'repeat('+s.items.length+',minmax(0,1fr))',gap:phone?16:28}},s.items.map((x,i)=>dh('div',{key:i},dh('div',{style:{fontSize:12,fontWeight:800,letterSpacing:'.12em',color:DK.g2,marginBottom:4}},window.t(x[0])),val(x[1]))));
const meta=[['Project Type',P.projectType],['Timeline',P.timeline],['Collaborators',P.collaborators]].filter(x=>x[1]);
const rows=s.items.concat(meta);
if(mode==='para'&&P.contextLine)return ctxPara(P);
if(mode==='table'){
const row=(x,i)=>dh('div',{key:i,style:{display:'grid',gridTemplateColumns:'96px minmax(0,1fr)',gap:16,padding:i===0?'0 0 12px':'12px 0',borderTop:i===0?'none':'1px solid '+DK.line,alignItems:'baseline'}},lab(x[0]),val(x[1]));
return dh('div',{style:{display:'grid',gridTemplateColumns:phone?'minmax(0,1fr)':'minmax(0,1fr) minmax(0,1.1fr)',gap:phone?28:56}},
P.scope&&dh('div',null,dh('div',{style:{paddingBottom:8}},lab('My Role')),val(P.scope)),
dh('div',null,rows.map(row)));}
// 'split': context as 4 cards, then one quiet meta line, then role
return dh('div',null,
dh('div',{style:{display:'grid',gridTemplateColumns:phone?'1fr 1fr':'repeat('+s.items.length+',minmax(0,1fr))',gap:phone?10:14}},s.items.map((x,i)=>dh('div',{key:i,style:{background:DK.card,border:'1px solid '+DK.bd,padding:'16px 18px'}},dh('div',{style:{marginBottom:6}},lab(x[0])),val(x[1],{fontSize:15,fontWeight:500})))),
dh('div',{style:{display:'grid',gridTemplateColumns:phone?'minmax(0,1fr)':'minmax(0,1fr) minmax(0,1.4fr)',gap:phone?20:56,marginTop:28}},
dh('div',{style:{display:'flex',flexDirection:'column',gap:14}},meta.map((x,i)=>dh('div',{key:i},dh('div',{style:{marginBottom:2}},lab(x[0])),val(x[1],{fontSize:14})))),
P.scope&&dh('div',null,dh('div',{style:{marginBottom:6}},lab('My Role')),val(P.scope,{fontSize:14,lineHeight:1.8}))));}
function DGlance({s}){const phone=window.__csPhone;const facts=s.facts||[];const free=!facts.length;const cols=s.cols||facts.length||Math.min(s.imgs.length,4);
return dh('div',null,dh(DHead,{s}),
dh('div',{style:{display:'grid',gridTemplateColumns:phone?'repeat(2,minmax(0,1fr))':'repeat('+cols+',minmax(0,1fr))',gap:phone?16:28,marginTop:36,alignItems:'end'}},s.imgs.map((x,i)=>{const nat=!x.bleed&&!x.media&&!x.dark;return dh(Reveal,{key:i,style:{gridColumn:phone?(s.imgs.length%2&&i===s.imgs.length-1?'1 / -1':undefined):(!free&&x.span?'span '+x.span:undefined)}},
dh('div',{style:{background:x.dark?'#141414':'transparent',height:nat?'auto':(phone?180:(x.h||280)),padding:0,boxSizing:'border-box',overflow:'hidden',borderRadius:0}},x.media?dh(LazyVideo,{src:x.media,poster:x.poster,label:window.t(x.caption)}):x.src?dh('img',{src:x.src,alt:window.t(x.caption),loading:'lazy',style:{display:'block',width:'100%',height:'100%',objectFit:x.fit||'contain'}}):dh('image-slot',{id:'block-'+x.img,shape:'rect',fit:x.fit||'contain',bare:'','natural-ratio':nat?'':undefined,style:{display:'block',width:'100%',height:nat?'auto':'100%',background:x.dark?'#141414':'transparent'},placeholder:'Add illustration'})),
dh('div',{style:{fontSize:14,lineHeight:1.6,color:DK.mut,marginTop:10}},window.t(x.caption)));})),
facts.length>0&&dh('div',{style:{display:'grid',gridTemplateColumns:phone?'1fr':'repeat('+cols+',minmax(0,1fr))',gap:phone?0:28,marginTop:48}},facts.map((x,i)=>dh(Reveal,{key:i,style:{borderTop:'2px solid '+(i===cols-1?DK.or:DK.ink),paddingTop:16,paddingBottom:phone?20:0}},
dh('div',{style:{fontSize:13,fontWeight:800,letterSpacing:'.12em',color:i===cols-1?DK.or:DK.g2,marginBottom:8}},window.t(x[0])),
dh('div',{style:{fontSize:'clamp(17px,1.6vw,20px)',fontWeight:700,lineHeight:1.55,color:DK.ink}},dhl(x[1]))))));}
function DCards({s}){const phone=window.__csPhone;
return dh('div',null,dh(DHead,{s}),dh('div',{style:{display:'grid',gridTemplateColumns:phone?'1fr':'repeat('+s.items.length+',minmax(0,1fr))',gap:20,marginTop:40}},s.items.map((x,i)=>dh(Reveal,{key:i,style:{background:DK.card,padding:'clamp(24px,2.6vw,34px)',borderTop:'3px solid '+DK.or}},
dh('div',{style:{display:'flex',alignItems:'center',justifyContent:'space-between',marginBottom:22}},dh(DIcon,{n:x.icon,size:36,color:DK.or}),dh('span',{style:dNum(20,DK.g2)},'0'+(i+1))),
dh('div',{style:{fontSize:'clamp(19px,1.8vw,22px)',fontWeight:900,lineHeight:1.4,color:DK.ink,marginBottom:10}},window.t(x.title)),
dh('div',{style:{fontSize:16,lineHeight:1.75,color:DK.mut}},window.t(x.text))))));}
function DDecisions({s}){const phone=window.__csPhone;
return dh('div',null,dh(DHead,{s}),s.items.map((x,i)=>{const img=!!(x.img||x.media);
return dh(Reveal,{key:i,style:{display:'grid',gridTemplateColumns:phone||!img?'1fr':'minmax(0,1fr) minmax(0,1.15fr)',gap:phone?24:48,alignItems:'center',padding:'44px 0',borderTop:'1px solid '+DK.line,marginTop:i?0:40}},
dh('div',null,dh('div',{style:{display:'flex',alignItems:'baseline',gap:14,marginBottom:14}},dh('span',{style:dNum(28,DK.or)},'0'+(i+1)),dh('span',{style:{fontSize:13,fontWeight:800,letterSpacing:'.14em',color:DK.g2}},window.t('DECISION'))),
dh('div',{style:{fontSize:'clamp(22px,2.3vw,28px)',fontWeight:900,lineHeight:1.35,color:DK.ink,marginBottom:20,textWrap:'balance'}},window.t(x.title)),
dh('div',{style:{display:'grid',gridTemplateColumns:phone||img?'1fr':'1fr 1fr',gap:14}},
dh('div',{style:{background:'#fff',padding:'18px 20px',borderLeft:'3px solid '+DK.or}},dh('div',{style:{fontSize:13,fontWeight:800,letterSpacing:'.1em',color:DK.or,marginBottom:6}},window.t('What I decided')),dh('div',{style:{fontSize:16,lineHeight:1.7,color:DK.ink}},window.t(x.decision))),
dh('div',{style:{background:'#fff',padding:'18px 20px',borderLeft:'3px solid '+DK.g1}},dh('div',{style:{fontSize:13,fontWeight:800,letterSpacing:'.1em',color:DK.g2,marginBottom:6}},window.t('What it cost')),dh('div',{style:{fontSize:16,lineHeight:1.7,color:DK.mut}},window.t(x.tradeoff))))),
img&&(x.media?dh('div',{style:{overflow:'hidden',borderRadius:0,aspectRatio:x.mediaRatio||'16/9',background:'#E6E7EA'}},dh(LazyVideo,{src:x.media,poster:x.poster,label:window.t(x.title)})):dh('div',{style:{overflow:'hidden',borderRadius:0}},dh('image-slot',{id:'block-'+x.img,shape:'rect',fit:'contain','natural-ratio':'',placeholder:'Add illustration'}))));}));}
function DProcess({s}){const phone=window.__csPhone;
return dh('div',null,dh(DHead,{s}),
dh('ol',{style:{listStyle:'none',padding:0,margin:'40px 0 0',display:'grid',gridTemplateColumns:phone?'1fr':'repeat('+s.steps.length+',minmax(0,1fr))',gap:phone?10:0}},s.steps.map((x,i)=>dh(Reveal,{key:i,as:'li',style:{position:'relative',padding:phone?'0 0 0 44px':'0 14px 0 0'}},
dh('div',{style:{display:'flex',alignItems:'center',gap:0,marginBottom:phone?0:16,position:phone?'absolute':'relative',left:0,top:0}},dh('span',{style:{width:30,height:30,borderRadius:'50%',background:DK.ink,color:'#fff',fontSize:13,fontWeight:800,display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0}},i+1),!phone&&i<s.steps.length-1&&dh('span',{style:{flex:1,height:2,background:DK.g1,marginLeft:10}})),
dh('div',{style:{fontSize:16,fontWeight:700,lineHeight:1.5,color:DK.ink,paddingTop:phone?4:0}},window.t(x))))),
s.roles&&dh('div',{style:{display:'grid',gridTemplateColumns:phone?'1fr':'repeat('+s.roles.length+',minmax(0,1fr))',gap:20,marginTop:48}},s.roles.map((r,i)=>dh(Reveal,{key:i,style:{background:i===0?DK.ink:'#fff',color:i===0?'#fff':DK.ink,padding:'26px 26px'}},
dh('div',{style:{display:'flex',alignItems:'center',gap:12,marginBottom:14}},dh(DIcon,{n:r.icon,size:30,color:i===0?DK.or:DK.ink}),dh('span',{style:{fontSize:20,fontWeight:900}},window.t(r.title))),
dh('div',{style:{fontSize:16,lineHeight:1.75,color:i===0?'rgba(255,255,255,.72)':DK.mut}},window.t(r.text))))),
s.imgs&&s.imgs.map((x,i)=>dh('div',{key:i,style:{marginTop:28,overflow:'hidden',borderRadius:0}},dh('image-slot',{id:'block-'+x,shape:'rect',fit:'contain','natural-ratio':'',placeholder:'Add illustration'}))));}
function DBlock({s}){return dh('div',null,dh(DHead,{s}),dh('div',{style:{marginTop:s.title?32:(s.kicker?24:0)}},CaseBlock(s.block,0,'deck')));}
function DClosing({s}){const phone=window.__csPhone;
return dh('div',{style:{display:'grid',gridTemplateColumns:phone||!s.nextTitle?'1fr':'minmax(0,1.5fr) minmax(0,1fr)',maxWidth:s.small?900:undefined,gap:phone?32:64,alignItems:'end'}},
dh(Reveal,null,s.kicker&&dh('div',{style:{fontSize:15,fontWeight:800,letterSpacing:'.16em',color:DK.or,marginBottom:20}},window.t(s.kicker)),dh('h2',{style:{fontSize:s.small?'clamp(20px,2.2vw,28px)':'clamp(30px,4.2vw,54px)',lineHeight:s.small?1.6:1.22,fontWeight:s.small?700:900,fontWeight:900,margin:0,color:'#fff',textWrap:'balance'}},dhl(s.title))),
s.nextTitle&&dh(Reveal,{style:{borderTop:'3px solid '+DK.or,paddingTop:20}},dh('div',{style:{fontSize:18,fontWeight:900,color:'#fff',marginBottom:10}},window.t(s.nextTitle)),dh('div',{style:{fontSize:16,lineHeight:1.75,color:'rgba(255,255,255,.72)'}},window.t(s.next))));}
function DCase({s}){const phone=window.__csPhone;const [ref,on]=useInView();
const cell=(lab,txt,hl)=>txt?dh(Reveal,{key:lab,style:{background:'#fff',padding:'20px 22px',borderLeft:'3px solid '+(hl?DK.or:DK.g1)}},dh('div',{style:{fontSize:13,fontWeight:800,letterSpacing:'.1em',color:hl?DK.or:DK.g2,marginBottom:8}},window.t(lab)),dh('div',{style:{fontSize:16,lineHeight:1.75,color:hl?DK.ink:DK.mut}},window.t(txt))):null;
const cells=[cell('Problem',s.problem),cell('Decision',s.decision,true),cell('Trade-off',s.tradeoff),cell('Solution',s.solution)].filter(Boolean);
return dh('div',null,
dh('div',{style:{display:'flex',alignItems:'baseline',gap:16,marginBottom:14}},dh('span',{style:dNum('clamp(48px,6vw,80px)',DK.or)},s.num),dh('span',{style:{fontSize:15,fontWeight:800,letterSpacing:'.14em',color:DK.g2}},window.t(s.tag))),
dh('h2',{style:{fontSize:'clamp(26px,3.4vw,42px)',lineHeight:1.25,fontWeight:900,margin:0,color:DK.ink,textWrap:'balance'}},dhl(s.title)),
dh('div',{style:{display:'grid',gridTemplateColumns:phone?'1fr':'repeat(2,minmax(0,1fr))',gap:14,marginTop:32}},cells),
dh('div',{ref,style:{display:'flex',flexDirection:phone?'column':'row',alignItems:phone?'flex-start':'center',gap:phone?10:28,background:DK.ink,color:'#fff',padding:'clamp(22px,2.6vw,32px)',marginTop:14}},
dh('div',{style:{display:'flex',alignItems:'baseline',gap:10,flexShrink:0}},dh('span',{style:dNum('clamp(40px,4.6vw,58px)',DK.or)},s.statPrefix||'',typeof s.stat==='number'?dh(CountUp,{to:s.stat,on,suffix:s.statSuffix||'',dur:1100}):s.stat),s.statUnit&&dh('span',{style:{fontSize:16,fontWeight:800}},window.t(s.statUnit))),
dh('div',{style:{fontSize:16,lineHeight:1.7,color:'rgba(255,255,255,.78)',borderLeft:phone?'none':'1px solid rgba(255,255,255,.2)',paddingLeft:phone?0:28}},dh('span',{style:{fontWeight:800,color:'#fff'}},window.t('Result')+'　'),window.t(s.result))),
(s.imgs||[]).map((x,i)=>dh('div',{key:i,style:{marginTop:24,overflow:'hidden',borderRadius:0}},dh('image-slot',{id:'block-'+x,shape:'rect',fit:'contain','natural-ratio':'',placeholder:'Add illustration'}))),
s.block&&dh('div',{style:{marginTop:28}},CaseBlock(s.block,0,'deck')));}
function DQuote({s}){const phone=window.__csPhone;const qs=s.items||[{quote:s.quote,by:s.by}];
return dh('div',{style:{display:'grid',gridTemplateColumns:phone||qs.length<2?'1fr':'repeat('+qs.length+',minmax(0,1fr))',gap:phone?36:56}},qs.map((q,i)=>dh(Reveal,{key:i,style:{maxWidth:qs.length<2?900:'none'}},
dh('div',{style:dNum(qs.length<2?120:96,DK.or),'aria-hidden':true},'“'),
dh('blockquote',{style:{margin:qs.length<2?'-40px 0 0':'-32px 0 0',fontSize:qs.length<2?'clamp(22px,2.6vw,32px)':'clamp(19px,1.9vw,24px)',lineHeight:1.6,fontWeight:700,color:DK.ink,textWrap:'pretty'}},window.t(q.quote)),
dh('div',{style:{marginTop:20,fontSize:15,fontWeight:800,color:DK.mut}},'— '+window.t(q.by)))));}
function DSplit({s}){const narrow=window.__csNarrow;
return dh('div',{style:{display:'grid',gridTemplateColumns:narrow?'minmax(0,1fr)':'minmax(0,1fr) minmax(0,1.25fr)',gap:narrow?28:64,alignItems:'center'}},
dh('div',null,dh(DHead,{s}),s.refs&&dh('div',{style:{marginTop:24}},dh('div',{style:{fontSize:12,fontWeight:800,letterSpacing:'.12em',color:DK.g2,marginBottom:10}},window.t('REFERENCES')),dh('div',{style:{display:'flex',flexWrap:'wrap',gap:8}},s.refs.map((r,i)=>dh('span',{key:i,style:{fontSize:14,fontWeight:700,color:DK.ink,background:DK.bg,border:'1px solid '+DK.bd,borderRadius:999,padding:'6px 14px'}},window.t(r)))))),
dh(Reveal,null,dh('div',{style:{borderRadius:0,overflow:'hidden',maxWidth:s.mediaMax||'none',margin:s.mediaMax?'0 auto':0,aspectRatio:s.media?(s.mediaRatio||'16/9'):undefined,background:s.media?'#141414':undefined}},s.media?dh(LazyVideo,{src:s.media,poster:s.poster,label:window.t(s.caption||'')}):s.src?dh('img',{src:s.src,alt:window.t(s.caption||''),loading:'lazy',style:{display:'block',width:'100%',height:'auto',border:'1px solid '+DK.bd,borderRadius:0}}):dh('image-slot',{id:'block-'+s.img,shape:'rect',fit:'contain','natural-ratio':'',placeholder:'Add illustration'})),
s.caption&&dh('div',{style:{fontSize:14,lineHeight:1.6,color:DK.mut,marginTop:10,maxWidth:s.mediaMax||'none',marginLeft:s.mediaMax?'auto':0,marginRight:s.mediaMax?'auto':0}},window.t(s.caption))));}
const DTYPES={context:DContext,think:DThink,glance:DGlance,cover:DCover,summary:DSummary,bars:DBars,chapter:DChapter,steps:DSteps,rings:DRings,compare:DCompare,dots:DDots,tiles:DTiles,questions:DQuestions,cols:DCols,images:DImages,list:DList,shift:DShift,cards:DCards,decisions:DDecisions,process:DProcess,block:DBlock,closing:DClosing,case:DCase,quote:DQuote,split:DSplit};
function DeckSection({deck,narrow}){const phone=window.__csPhone;const dm=!!deck.dark;DK.or=deck.accent||'#F0642D';Object.assign(DK,dm?{bg:deck.bg||'#0E0E10',ink:'#F5F5F7',mut:'rgba(255,255,255,.66)',g1:'#2C2C31',g2:'#8E8E93',line:'rgba(255,255,255,.14)',bd:'#232327',card:'#18181B',white:'#141416',night:'#000'}:{bg:deck.bg||'var(--paper-bg)',ink:'#141414',mut:'#5A5A5F',g1:'#D3D4D9',g2:'#8E8E93',line:'rgba(20,20,20,.14)',bd:'#C9CACF',card:'#F3F4F6',white:'#EBECEF',night:'#141414'});
return dh('div',{style:{fontFamily:"'Albert Sans','Noto Sans TC',sans-serif"}},deck.sections.map((s,i)=>{const dark=!!s.dark;const C=DTYPES[s.type];
return dh('section',{key:i,style:{background:dark?DK.night:(s.white?DK.white:DK.bg),color:dark?'#fff':DK.ink,position:'relative',borderTop:'1px solid '+(dark?DK.night:DK.bd)}},
!narrow&&s.side&&dh('div',{style:{position:'absolute',left:0,top:0,bottom:0,width:64,borderRight:'1px solid '+(dark?DK.dline:DK.line)}},dh('div',{style:{position:'absolute',left:-1,top:64,width:3,height:80,background:DK.or}}),
dh('div',{style:{position:'absolute',left:'50%',top:'50%',transform:'translate(-50%,-50%) rotate(-90deg)',whiteSpace:'nowrap',fontSize:12,fontWeight:700,letterSpacing:'.24em',color:dark?'rgba(255,255,255,.45)':DK.mut}},s.side)),
dh('div',{style:{maxWidth:1120,margin:'0 auto',padding:s.compact?(phone?'24px 20px':(narrow?'28px 32px':'32px 64px 32px 112px')):(phone?'56px 20px':(narrow?'72px 32px':'96px 64px 96px 112px'))}},C?dh(C,{s}):null));}));}
function SideItem(label,value){
if(!value)return null;
return React.createElement('div',null,
React.createElement('div',{style:{fontFamily:'var(--font-mono)',fontSize:13,letterSpacing:'var(--tracking-wide)',textTransform:'uppercase',color:'var(--text-faint)',marginBottom:window.__csNarrow?2:4}},window.t(label)),
React.createElement('div',{style:{fontSize:14,lineHeight:window.__csNarrow?1.5:1.6,color:'var(--text)',whiteSpace:'pre-line'}},value)
);
}

// Dark theme for projects with dark:true: these tokens override the light ones for everything inside the case study.
const CASE_DARK_VARS={'--surface':'#0E0E10','--text':'#EDEDEF','--text-muted':'#A3A3AA','--text-faint':'#7A7A82','--ink-900':'#E6E7EA','--ink-700':'#D4D4D8','--border':'rgba(255,255,255,0.12)','--primary-strong':'#F47A4C'};

function DarkBackButton({onClick,style}){
const [hover,setHover]=React.useState(false);
return React.createElement('button',{onClick,onMouseEnter:()=>setHover(true),onMouseLeave:()=>setHover(false),style:{fontFamily:'var(--font-sans)',fontSize:12,fontWeight:'var(--fw-medium)',border:'none',borderRadius:'var(--radius-sm)',cursor:'pointer',background:hover?'rgba(255,255,255,0.08)':'transparent',color:hover?'var(--text)':'var(--text-muted)',transition:'all var(--dur-base) var(--ease-expo-out)',...style}},window.t('← Back to all work'));
}

function KeepReading(project,onOpenOther){
return React.createElement('div',{style:{marginTop:24,paddingTop:40,borderTop:'1px solid var(--border)'}},
React.createElement('div',{style:{fontFamily:'var(--font-mono)',fontSize:16,letterSpacing:'var(--tracking-wide)',textTransform:'uppercase',color:window.__csDark?'#F47A4C':'#F0642D',marginBottom:20}},window.t('Keep Reading')),
React.createElement('div',{style:{display:'grid',gridTemplateColumns:window.__csPhone?'minmax(0,1fr)':'repeat(2,minmax(0,1fr))',gap:24}},
window.SITE_VARIANT.order.concat(window.SITE_VARIANT.sideOrder||[]).filter(id=>id!==project.id).map(id=>(window.PROJECTS_DATA||[]).find(p=>p.id===id)).filter(Boolean).map(p=>React.createElement('div',{key:p.id,onClick:()=>onOpenOther(p),style:{cursor:'pointer',display:'flex',flexDirection:'column',gap:12},onMouseEnter:e=>{e.currentTarget.style.transform='translateY(-4px)';},onMouseLeave:e=>{e.currentTarget.style.transform='translateY(0)';}},
React.createElement('div',{style:{position:'relative',width:'100%',aspectRatio:'4/3',overflow:'hidden',borderRadius:0,background:window.__csDark?'#18181B':'#E6E7EA',boxShadow:'0 6px 18px -12px color-mix(in srgb, var(--ink-900) 18%, transparent)',pointerEvents:'none'}},
React.createElement('image-slot',{id:'cover-'+p.id+(p.id==='aca-ai'?'-v3':''),shape:'rect',placeholder:'Add a lifestyle photo for '+p.title})
),
React.createElement('div',{style:{display:'flex',flexWrap:'wrap',gap:6}},(p.labels||[]).map(l=>React.createElement('div',{key:l,style:{fontSize:12,fontWeight:500,color:'var(--ink-700,#3a3935)',background:window.__csDark?'#F3F4F6':'#1D1D1F',color:window.__csDark?'#141414':'#F3F4F6',padding:'6px 10px',borderRadius:0,whiteSpace:'nowrap'}},l))),
React.createElement('div',{style:{fontSize:17,fontWeight:600,letterSpacing:'-0.01em',color:'var(--ink-900)',lineHeight:1.4}},p.title)
))
)
);
}
function CaseStudy({project,onBack,hideCover,onOpenOther}){
const rootRef=React.useRef(null);
React.useEffect(()=>{let el=rootRef.current&&rootRef.current.parentElement;while(el&&el!==document.body){const oy=getComputedStyle(el).overflowY;if(oy==='auto'||oy==='scroll'){el.scrollTop=0;break;}el=el.parentElement;}},[project&&project.id]);
const [vw,setVw]=React.useState(window.innerWidth);
React.useEffect(()=>{const f=()=>setVw(window.innerWidth);window.addEventListener('resize',f);return ()=>window.removeEventListener('resize',f);},[]);
window.__csNarrow=vw<820;window.__csPhone=vw<560;window.__csWide=vw>=1100;
if(!project)return null;
const dark=!!project.dark;window.__csDark=dark;window.__csProject=project;
const narrow=vw<820;
const {Button}=window.LunaLiuDesignSystem_29754e;
return React.createElement('div',{ref:rootRef,style:dark?{...CASE_DARK_VARS,background:'var(--surface)',color:'var(--text)',colorScheme:'dark',minHeight:'100%'}:undefined},
React.createElement('section',{style:{padding:narrow?((project.story||project.deck)?'24px 20px 40px':'24px 20px 72px'):((project.story||project.deck)?'40px 48px 48px':'40px 48px 96px'),maxWidth:1120,margin:'0 auto',animation:'caseTextFadeIn 0.5s ease-in-out 0.15s both'}},
React.createElement('div',{style:{minWidth:0}},
dark?React.createElement(DarkBackButton,{onClick:onBack,style:{padding:'10px 14px',marginLeft:-14,marginBottom:20}}):React.createElement(Button,{variant:'ghost',size:'sm',onClick:onBack,style:{padding:'10px 14px',marginLeft:-14,marginBottom:20}},window.t('← Back to all work')),
!hideCover&&React.createElement('div',{style:{position:'relative',width:'100%',height:(project.coverNatural||project.coverRatio||narrow)?'auto':(project.id==='guestweb'?'clamp(340px,58vh,580px)':'clamp(280px,44vh,440px)'),aspectRatio:narrow?undefined:(project.coverRatio||undefined),overflow:'hidden',borderRadius:0,border:dark?'none':'1px solid var(--line)',marginBottom:36,opacity:0,animation:'caseImgSlideIn 0.6s cubic-bezier(0.16,1,0.3,1) both'}},
React.createElement('image-slot',{key:'cv'+(narrow?1:0),id:'modal-cover-'+project.id,shape:'rect','natural-ratio':(project.coverNatural||narrow)?'':undefined,placeholder:'Add a lifestyle photo for '+project.title})
),
React.createElement('div',{style:{fontSize:14,fontWeight:500,color:dark?'#F47A4C':'#F0642D',marginBottom:12}},project.title),
project.coverHeadline&&React.createElement('div',{style:{fontSize:'clamp(26px,3vw,38px)',fontWeight:600,letterSpacing:'-0.03em',lineHeight:1.25,color:'var(--ink-900)',marginBottom:36,textWrap:'pretty',maxWidth:900}},project.coverHeadline),
!project.metaInContext&&React.createElement('div',{style:{display:'grid',gridTemplateColumns:narrow?'repeat(2,minmax(0,1fr))':'repeat(4,minmax(0,1fr))',gap:narrow?'16px 20px':'0 32px',padding:'20px 0',borderTop:'1px solid '+(dark?'#2C2C31':'var(--line)'),borderBottom:'1px solid '+(dark?'#2C2C31':'var(--line)'),marginBottom:project.scope?20:40}},
SideItem('Project Type',project.projectType||'UX Design · Data Analysis'),
SideItem('Timeline',project.timeline),
SideItem('Platform',project.platform),
SideItem('Collaborators',project.collaborators)
),
!project.metaInContext&&project.scope&&React.createElement('div',{style:{marginBottom:40,maxWidth:820}},SideItem('My Role',project.scope)),
project.metaInContext&&!project.deck&&!project.story&&project.contextLine&&(Object.assign(DK,{ink:'#141414',card:'#F3F4F6',bd:'#C9CACF'}),React.createElement('div',{style:{marginBottom:48}},ctxPara(project))),
// Results and the finished product come first, so the page opens on outcomes and visuals before the story.
project.blocks.map((b,i)=>[b,i]).sort((x,y)=>((x[0].pin||9)-(y[0].pin||9))||(x[1]-y[1])).map(([b,i])=>CaseBlock(b,i,project.id)),
!project.story&&!project.deck&&KeepReading(project,onOpenOther)
)
),
project.story&&React.createElement(StorySection,{story:project.story,narrow}),
project.deck&&React.createElement(DeckSection,{deck:project.deck,narrow}),
(project.story||project.deck)&&onOpenOther&&React.createElement('div',{style:{padding:narrow?'40px 20px 72px':'56px 48px 96px',maxWidth:1120,margin:'0 auto'}},KeepReading(project,onOpenOther))
);
}
window.PortfolioCaseStudy=CaseStudy;
window.LunaCaseBlock=CaseBlock;
