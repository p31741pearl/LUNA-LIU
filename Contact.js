function Contact(){
const link={display:'inline-block',fontSize:15,fontWeight:500,padding:'12px 24px',borderRadius:0,textDecoration:'none',lineHeight:1.2};
return React.createElement('section',{id:'contact-section',style:{position:'relative',zIndex:3,background:'var(--paper-bg)',padding:'72px 24px 112px',textAlign:'center'}},
React.createElement('div',{'aria-hidden':true,style:{position:'absolute',left:'50%',top:'46%',width:'min(640px,92vw)',height:280,transform:'translate(-50%,-50%)',pointerEvents:'none',display:'none'}}),
React.createElement('svg',{'aria-hidden':true,className:'th-nodes',width:130,height:24,viewBox:'-6 -4 136 28',style:{position:'absolute',right:'calc(50% - 560px)',bottom:40}},React.createElement('polyline',{points:'0,6 16,18 32,4 48,16 64,2 80,12 96,4',fill:'none',stroke:'#9A9BA1',strokeWidth:1}),React.createElement('circle',{key:0,cx:0,cy:6,r:3.4,fill:'#E0E1E5',stroke:'#9A9BA1',strokeWidth:1}),React.createElement('circle',{key:1,cx:16,cy:18,r:3.4,fill:'#9A9BA1',stroke:'#9A9BA1',strokeWidth:1}),React.createElement('circle',{key:2,cx:32,cy:4,r:3.4,fill:'#E0E1E5',stroke:'#9A9BA1',strokeWidth:1}),React.createElement('circle',{key:3,cx:48,cy:16,r:3.4,fill:'#E0E1E5',stroke:'#9A9BA1',strokeWidth:1}),React.createElement('circle',{key:4,cx:64,cy:2,r:3.4,fill:'#9A9BA1',stroke:'#9A9BA1',strokeWidth:1}),React.createElement('circle',{key:5,cx:80,cy:12,r:3.4,fill:'#E0E1E5',stroke:'#9A9BA1',strokeWidth:1}),React.createElement('circle',{key:6,cx:96,cy:4,r:3.4,fill:'#E0E1E5',stroke:'#9A9BA1',strokeWidth:1}),React.createElement('circle',{cx:120,cy:18,r:3.4,fill:'#9A9BA1'})),
React.createElement('div',{style:{position:'relative',maxWidth:560,margin:'0 auto'}},
React.createElement('div',{style:{fontFamily:"'Noto Sans TC','Space Grotesk',sans-serif",fontSize:28,fontWeight:700,letterSpacing:'0.04em',textTransform:'uppercase',color:'var(--ink-900)',marginBottom:20}},window.t('Contact')),
React.createElement('p',{style:{fontSize:17,lineHeight:1.7,color:'var(--text)',margin:'0 0 32px',textWrap:'pretty'}},window.t(window.SITE_VARIANT.contactLine||'Open to UI/UX and product design roles. Happy to walk through any project in detail.')),
React.createElement('div',{style:{display:'flex',gap:12,justifyContent:'center',flexWrap:'wrap'}},
React.createElement('a',{href:'mailto:pearl880517@gmail.com',style:{...link,color:'#fff',background:'var(--ink-900)'}},'pearl880517@gmail.com')
)
)
);
}
window.SiteContact=Contact;
