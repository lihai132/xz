// Amounts, rates and articles here are fixed reference content, not live bank data.
let wealthConcealed=true,wealthSlide=0;
try{wealthConcealed=localStorage.getItem('boc-wealth-concealed')!=='false';}catch(_){}
const wealthSelections={term:0,theme:0,allocation:0};
const wealthOffsets={term:0,theme:0,allocation:0};
const wealthProducts={
 term:[
  {rate:'4.29%',name:'稳富中短久期日开A',caption:'成立以来年化',tag:'短期理财 申赎便利',date:'2026/08/21-2026/12/09'},
  {rate:'2.50%',name:'（新城镇惠盈）稳富全球配…',caption:'成立以来年化',tag:'灵活申赎 运作稳健',date:'2026/06/23-2026/12/09'},
  {rate:'3.13%',name:'招睿丰和日开29号',caption:'成立以来年化',tag:'精挑细选 灵活申赎',date:'2026/05/18-2026/12/09'}],
 theme:[
  {rate:'3.06%',name:'中银季季享90天滚动中短债A',caption:'近1年回报',tag:'R2-中低风险'},
  {rate:'1.62%',name:'国泰利盈60天滚动中短债A',caption:'近1年回报',tag:'R2-中低风险'},
  {rate:'1.75%',name:'易方达稳鑫30天滚动持有A',caption:'近1年回报',tag:'R2-中低风险'}],
 allocation:[
  {rate:'活钱宝',name:'丰富多样增值服务',caption:'R1风险',tag:'1分起购'},
  {rate:'1.77%',name:'申赎灵活 稳健策略',caption:'成立以来年化',tag:'中银理财-稳富信用精选稳健日开理财…',date:'2024/10/23-2026/12/09'},
  {rate:'1.84%',name:'每日开放 运作稳健',caption:'成立以来年化',tag:'信银理财安盈象固收稳利日开30号B',date:'2024/08/07-2026/12/09'}]
};
function wealthCrop(n,x,y,w,h,label=''){return `<svg class="wealth-art" viewBox="${x} ${y} ${w} ${h}" role="img" aria-label="${label}"><image href="assets/wealth-${n}.jpg" width="946" height="2048" preserveAspectRatio="none"/></svg>`;}
function wealthButton(label,html,cls=''){return `<button class="${cls}" data-wealth-service="${esc(label)}" aria-label="${esc(label)}">${html}</button>`;}
function wealthArtButton(n,x,y,w,h,label,cls=''){return wealthButton(label,wealthCrop(n,x,y,w,h,label),cls);}
function wealthEyeIcon(){return wealthConcealed?'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 8c5 6 13 6 18 0M5 10l-2 4m6-2-1 4m7-4 1 4m3-6 2 4"/></svg>':icon('eye');}
function wealthNavigation(){return `<nav class="reference-nav" aria-label="主导航">${wealthCrop(1,0,1845,946,120,'首页、信用卡、财富、生活、我的')}${['home','credit','wealth','life','mine'].map((t,i)=>`<button data-tab="${t}" aria-label="${['首页','信用卡','财富','生活','我的'][i]}" ${t==='wealth'?'aria-current="page"':''}></button>`).join('')}</nav>`;}
function wealthTitle(title,more=true){return `<div class="wealth-section-title"><h2>${title}</h2>${wealthButton(title+'更多',more?'更多›':'›')}</div>`;}
function wealthTabs(group,labels){return `<div class="wealth-tabs" role="tablist" aria-label="${{term:'按期理财',theme:'热门主题',allocation:'四笔钱'}[group]}">${labels.map((t,i)=>`<button role="tab" aria-selected="${wealthSelections[group]===i}" data-wealth-group="${group}" data-wealth-index="${i}">${t}</button>`).join('')}</div>`;}
function wealthProductMarkup(p){return `<article class="wealth-product ${p.date?'has-period':''}"><button class="wealth-product-main" data-wealth-service="${esc(p.name)}"><div><strong>${p.rate}</strong><span>${p.caption}</span></div><div><b>${p.name}</b><em>${p.tag}</em></div></button>${p.date?`<p class="wealth-period">业绩周期：${p.date}</p><button class="wealth-risk" aria-expanded="false"><span>理财产品过往业绩不代表其未来表现，不等于理财产品实…</span>${icon('arrow')}</button><p class="wealth-risk-detail" hidden>理财产品过往业绩不代表其未来表现，不等于理财产品实际收益。产品展示值来自参考截图，未接入实时数据。</p>`:''}</article>`;}
function wealthPanel(group){if(wealthSelections[group]!==0)return `<div class="wealth-unprovided"><p class="pending-loading" role="status">加载中…</p><button data-wealth-group="${group}" data-wealth-index="0">返回已还原分类</button></div>`;const items=wealthProducts[group],offset=wealthOffsets[group];return items.map((_,i)=>wealthProductMarkup(items[(i+offset)%items.length])).join('')+`<button class="wealth-refresh" data-wealth-refresh="${group}">⟳ 换一换</button>`;}
function wealthSummary(group){return {term:'近几天要用的钱就选日日盈',theme:'灵活申赎，短期配置',allocation:'流动性强，兼顾收益与灵活性'}[group];}
function wealthProductSection(group,title,labels,more){return `<section class="wealth-product-section" data-wealth-section="${group}">${wealthTitle(title,more)}${wealthTabs(group,labels)}<p class="wealth-section-summary">${wealthSummary(group)}</p><div class="wealth-product-panel ${group}">${wealthPanel(group)}</div></section>`;}
function referenceWealth(){wealthSlide=0;return `<div class="reference-wealth">
 <header class="wealth-header">${wealthCrop(1,0,112,946,112,'搜索账户交易记录、购物车、客服')}<button data-go="search" aria-label="搜索账户交易记录"></button><button data-wealth-service="购物车" aria-label="购物车"></button><button data-go="help" aria-label="客服"></button></header>
 <section class="wealth-assets"><div class="wealth-assets-watermark">${icon('bank')}</div><div class="wealth-assets-head"><span>总资产(折算人民币元)</span><button data-wealth-eye aria-label="${wealthConcealed?'显示':'隐藏'}资产金额" aria-pressed="${!wealthConcealed}">${wealthEyeIcon()}</button><span>昨日收益(元)</span></div><div class="wealth-assets-values"><button data-go="accounts" class="wealth-total">${wealthConcealed?'******':'12,743.30'}</button><button data-go="accounts" class="wealth-yesterday">${wealthConcealed?'******':'--'} ${icon('arrow')}</button></div><button class="wealth-assets-expand" data-wealth-service="资产总览" aria-label="展开资产总览">${icon('arrow')}</button></section>
 <section class="wealth-shortcuts" aria-label="财富常用功能">${[['理财',58,574],['存款管理',248,574],['结汇购汇',437,574],['基金',628,574],['结构性存款',816,574],['活钱宝',58,769],['账户贵金属',248,769],['贵金属积存',437,769],['中银慧投',628,769],['更多',816,769]].map(([t,x,y])=>wealthButton(t,`${wealthCrop(1,x,y,80,80)}<span>${t}</span>`)).join('')}</section>
 <div class="wealth-content"><button class="wealth-market" data-wealth-service="市场指数"><span class="wealth-market-name">沪深300</span><b class="wealth-market-value">4018.19↑</b><span class="wealth-market-change">22.34</span><span class="wealth-market-percent">0.56%</span><i>›</i></button>
 <div class="wealth-carousel" aria-label="财富推荐轮播"><div class="wealth-carousel-track">${wealthArtButton(1,39,1071,868,494,'短期巧理财 闲钱动起来 短期理财 灵活之选 立即查看')}${wealthArtButton(2,39,1071,868,494,'新发产品专区 主打全新及次新产品 一站集齐 快速上车 点击抢购')}</div><div class="wealth-carousel-dots"><button data-wealth-slide="0" aria-label="短期理财" aria-pressed="true"></button><button data-wealth-slide="1" aria-label="新发产品" aria-pressed="false"></button></div></div>
 ${wealthProductSection('term','按期理财',['日日盈','月月盈','季季盈','年年盈'],false)}
 ${wealthArtButton(4,39,392,868,223,'瞄准财富航向 中行甄选 基金季度配置指南','wealth-banner wealth-fund-banner')}
 ${wealthProductSection('theme','热门主题',['货币+','红利','美元','指数'],true)}
 ${wealthArtButton(5,39,265,868,116,'测测你的资产配置','wealth-banner wealth-allocation-test')}
 ${wealthProductSection('allocation','轻松配置“四笔钱”',['灵活','稳健','进取','保障'],true)}
 ${wealthTitle('机构观点')}
 <section class="wealth-institutions">${wealthArtButton(6,39,425,868,271,'华夏基金 为信任奉献回报。12-10 慢是红利珍贵的品质——从巴菲特的滚…','wealth-institution-wide')}${wealthArtButton(6,39,715,425,416,'华安基金 加息符合预期，流动性环境有望改善——… 93阅读 12-10')}${wealthArtButton(6,483,715,424,416,'富国基金 从跑上赛场到批量进厂，人形机器人进… 69阅读 12-10')}</section>
 ${wealthTitle('资讯')}
 <section class="wealth-news"><div class="wealth-news-feature">${wealthButton('市场情报局',wealthCrop(6,39,1278,868,562,'市场情报局')+wealthCrop(7,39,643.35,868,17,'市场情报局'))}<button class="wealth-news-feature-title" data-wealth-service="加息符合预期，流动性环境有望改善——12月美…"><b>加息符合预期，流动性环境有望改善——12月美…</b><span>华安基金 · 93阅读 · 0赞<time>12-10</time></span></button></div>${[['从跑上赛场到批量进厂，人形机器人进展到哪了？','69','0'],['围炉待春——2027年行业配置展望','50','0'],['当AI由硬件转向应用，27年资产如何配置？','65','1']].map(([t,r,l])=>wealthButton(t,`<div><b>${t}</b><span>富国基金 · ${r}阅读 · ${l}赞<time>12-10</time></span></div>${wealthCrop(7,689,889,218,146,'投教专区')}`,'wealth-news-row')).join('')}</section>
 </div><div class="wealth-page-end"></div></div>`;}
function setWealthSlide(index){const track=document.querySelector('.wealth-carousel-track');if(!track)return;wealthSlide=index;track.scrollTo({left:track.clientWidth*index,behavior:'smooth'});syncWealthSlide(index);}
function syncWealthSlide(index){wealthSlide=index;document.querySelectorAll('[data-wealth-slide]').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));const quote=index?['上证指数','3653.75↑','18.68','0.51%']:['沪深300','4018.19↑','22.34','0.56%'];['name','value','change','percent'].forEach((key,i)=>{const el=document.querySelector('.wealth-market-'+key);if(el)el.textContent=quote[i];});}
document.addEventListener('click',event=>{
 const eyeButton=event.target.closest('[data-wealth-eye]');if(eyeButton){wealthConcealed=!wealthConcealed;try{localStorage.setItem('boc-wealth-concealed',String(wealthConcealed));}catch(_){}eyeButton.innerHTML=wealthEyeIcon();eyeButton.setAttribute('aria-label',(wealthConcealed?'显示':'隐藏')+'资产金额');eyeButton.setAttribute('aria-pressed',String(!wealthConcealed));document.querySelector('.wealth-total').textContent=wealthConcealed?'******':'12,743.30';document.querySelector('.wealth-yesterday').innerHTML=(wealthConcealed?'******':'--')+' '+icon('arrow');return;}
 const tab=event.target.closest('[data-wealth-group]');if(tab){const group=tab.dataset.wealthGroup,index=Number(tab.dataset.wealthIndex);wealthSelections[group]=index;const section=document.querySelector(`[data-wealth-section="${group}"]`);section.querySelectorAll('[role="tab"]').forEach((b,i)=>b.setAttribute('aria-selected',String(i===index)));section.querySelector('.wealth-product-panel').innerHTML=wealthPanel(group);section.querySelector('.wealth-section-summary').textContent=index===0?wealthSummary(group):tab.textContent+' · 本地分类';return;}
 const refresh=event.target.closest('[data-wealth-refresh]');if(refresh){const group=refresh.dataset.wealthRefresh;wealthOffsets[group]=(wealthOffsets[group]+1)%wealthProducts[group].length;refresh.closest('.wealth-product-panel').innerHTML=wealthPanel(group);return;}
 const risk=event.target.closest('.wealth-risk');if(risk){const expanded=risk.getAttribute('aria-expanded')==='true';risk.setAttribute('aria-expanded',String(!expanded));risk.nextElementSibling.hidden=expanded;return;}
 const slide=event.target.closest('[data-wealth-slide]');if(slide){setWealthSlide(Number(slide.dataset.wealthSlide));return;}
 const service=event.target.closest('[data-wealth-service]');if(service){sheet(`<h2 id="sheet-title">${esc(service.dataset.wealthService)}</h2><p class="pending-loading" role="status">加载中…</p><button class="primary" data-action="close-sheet">返回财富页</button>`);}
});
document.addEventListener('scroll',event=>{const track=event.target;if(track instanceof Element&&track.matches('.wealth-carousel-track'))syncWealthSlide(Math.round(track.scrollLeft/track.clientWidth));},true);
window.setInterval(()=>{if(page==='wealth'&&!document.hidden&&!document.body.classList.contains('no-scroll')&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches)setWealthSlide(1-wealthSlide);},6500);
