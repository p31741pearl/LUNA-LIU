function Contact(){
const link={display:'inline-block',fontSize:15,fontWeight:500,padding:'12px 24px',borderRadius:0,textDecoration:'none',lineHeight:1.2};
return React.createElement('section',{id:'contact-section',style:{position:'relative',zIndex:3,background:'var(--paper-bg)',padding:'72px 24px 112px',textAlign:'center'}},
React.createElement('div',{'aria-hidden':true,style:{position:'absolute',left:'50%',top:'46%',width:'min(640px,92vw)',height:280,transform:'translate(-50%,-50%)',pointerEvents:'none',display:'none'}}),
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
