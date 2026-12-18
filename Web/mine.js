// Profile text and balances are static values supplied in the reference screenshots.
function mineTime(d){
 const pad=n=>String(n).padStart(2,'0');
 return [d.getFullYear(),pad(d.getMonth()+1),pad(d.getDate())].join('/')+' '+[d.getHours(),d.getMinutes(),d.getSeconds()].map(pad).join(':');
}
function minePreviousLogin(now){
 const previous=new Date(now);
 previous.setDate(previous.getDate()-1);
 previous.setMinutes(previous.getMinutes()-80);
 return mineTime(previous);
}
function mineCrop(n,x,y,w,h,label=''){return `<svg class="mine-art" viewBox="${x} ${y} ${w} ${h}" role="img" aria-label="${label}"><image href="assets/mine-${n}.jpg" width="946" height="2048" preserveAspectRatio="none"/></svg>`;}
function mineButton(label,content,cls=''){if(label==='昨日收益')return `<button class="${cls}" data-go="income-report" aria-label="${esc(label)}">${content}</button>`;if(label==='我的待办')return `<button class="${cls}" data-go="financial-calendar" aria-label="${esc(label)}">${content}</button>`;if(label==='我的福气值')return `<button class="${cls}" data-go="fortune" aria-label="${esc(label)}">${content}</button>`;if(label==='我的权益'||label==='权益中心')return `<button class="${cls}" data-go="benefits-center" aria-label="${esc(label)}">${content}</button>`;return `<button class="${cls}" data-mine-service="${esc(label)}" aria-label="${esc(label)}">${content}</button>`;}
function mineNavigation(){return `<nav class="reference-nav" aria-label="主导航">${mineCrop(1,0,1845,946,120,'首页、信用卡、财富、生活、我的')}${['home','credit','wealth','life','mine'].map((t,i)=>`<button data-tab="${t}" aria-label="${['首页','信用卡','财富','生活','我的'][i]}" ${t==='mine'?'aria-current="page"':''}></button>`).join('')}</nav>`;}
function mineVisibleAmount(value){return wealthConcealed?'******':value;}
function mineTitle(label,right=''){return `<div class="mine-section-title"><h2>${label}</h2>${right}</div>`;}
function referenceMine(){const now=new Date();return `<div class="reference-mine">
 <header class="mine-header"><div class="mine-header-white">${mineCrop(3,0,112,946,112,'退出、搜索账户交易记录、设置、客服、消息')}</div><div class="mine-header-red">${mineCrop(1,0,112,946,112,'退出、搜索账户交易记录、设置、客服、消息')}</div><button data-mine-service="退出" aria-label="退出"></button><button data-go="search" aria-label="搜索账户交易记录"></button><button data-go="settings" aria-label="设置"></button><button data-go="help" aria-label="客服"></button><button data-go="messages" aria-label="消息"></button></header>
 <section class="mine-profile-zone"><div class="mine-profile-row"><button data-go="settings" aria-label="头像设置">${mineCrop(1,48,255,157,157,'头像设置')}</button><div><h1>下午好，李*</h1><p>上次登录(模拟):${minePreviousLogin(now)}</p></div></div>${mineButton('权益中心','<span class="mine-vip-badge">V</span><span>大众客户</span><span>权益中心 ›</span>','mine-vip')}</section>
 <div class="mine-content"><button class="mine-todo" data-go="financial-calendar"><b>待<span>办</span></b><i>•</i><span>近期暂无事项，点击查看更多</span></button>
 <section class="mine-metrics" aria-label="我的常用功能"><button data-go="account-overview"><strong>1</strong><span>我的账户</span></button>${[['我的权益',321],['我的福气值',547],['我的待办',768]].map(([t,x])=>mineButton(t,`${mineCrop(1,x,780,74,68,t)}<span>${t}</span>`)).join('')}</section>
 <div class="mine-section-title mine-assets-title"><h2>我的资产</h2><button class="mine-eye" data-mine-eye aria-label="${wealthConcealed?'显示':'隐藏'}资产和收支金额" aria-pressed="${!wealthConcealed}">${wealthEyeIcon()}</button><span class="mine-refresh-info" ${wealthConcealed?'hidden':''}><time>${mineTime(now)}</time><button data-mine-refresh aria-label="刷新展示">⟳</button></span></div>
 <section class="mine-money-card mine-assets-card"><div class="mine-money-labels"><button data-go="asset-management">资产 › <em>资产诊断</em></button>${mineButton('昨日收益','昨日收益 ›')}</div><div class="mine-money-values"><button class="mine-assets-amount" data-go="asset-management">${mineVisibleAmount('¥1.41')}</button>${mineButton('昨日收益',mineVisibleAmount('--'),'mine-yesterday-amount')}</div></section>
 ${mineTitle('本月收支')}
 <button class="mine-money-card mine-cashflow" data-go="cashflow-records" aria-label="查看本月收支"><span class="mine-money-labels"><span>收入</span><span>支出</span></span><span class="mine-money-values"><span class="mine-income">${mineVisibleAmount('¥10,353.41')}</span><span class="mine-expense">${mineVisibleAmount('¥10,378.00')}</span></span><span class="mine-income-bar ${wealthConcealed?'concealed':''}"></span></button>
 ${mineTitle('五险一金')}
 <section class="mine-insurance" aria-label="五险一金">${['医保','社保','公积金'].map(t=>mineButton(t,`<b>${t}</b><span>查看</span>`)).join('')}</section>
 ${mineTitle('我的网点',mineButton('查看网点','查看网点 就近办理›'))}
 <section class="mine-branch" aria-label="我的网点">${mineCrop(3,39,830,868,362,'中国银行广州工业园支行 广州市天河区科韵路16号自编第3栋101（01梯首层）中位 距离81m 离你最近')}<button class="mine-branch-info" data-mine-service="中国银行广州工业园支行" aria-label="中国银行广州工业园支行"></button><button class="mine-branch-navigation" data-mine-service="导航" aria-label="导航"></button><button class="mine-branch-phone" data-mine-service="电话" aria-label="电话"></button><button class="mine-branch-book" data-mine-service="立即预约" aria-label="立即预约"></button><button class="mine-branch-loss" data-mine-service="卡片挂失" aria-label="卡片挂失"></button><button class="mine-branch-foreign" data-mine-service="外币预约" aria-label="外币预约"></button></section>
 ${mineTitle('更多服务')}
 <section class="mine-more" aria-label="更多服务">${[['个人信用报告',39,369],['我的分享',483,369],['自选中心',39,956]].map(([t,x,y])=>mineButton(t,mineCrop(4,x,y,425,562,t))).join('')}</section>
 </div><footer class="mine-footer"><button data-go="privacy">隐私政策</button><i></i><button data-go="about">关于我们</button><i></i><button data-go="help">投诉渠道</button></footer></div>`;}
function syncMineScroll(){document.body.classList.toggle('mine-at-top',page==='mine'&&window.scrollY<20);}
window.addEventListener('scroll',syncMineScroll,{passive:true});
function updateMineAmounts(){const button=document.querySelector('[data-mine-eye]');if(!button)return;button.innerHTML=wealthEyeIcon();button.setAttribute('aria-label',(wealthConcealed?'显示':'隐藏')+'资产和收支金额');button.setAttribute('aria-pressed',String(!wealthConcealed));document.querySelector('.mine-assets-amount').textContent=mineVisibleAmount('¥1.41');document.querySelector('.mine-yesterday-amount').textContent=mineVisibleAmount('--');document.querySelector('.mine-income').textContent=mineVisibleAmount('¥10,353.41');document.querySelector('.mine-expense').textContent=mineVisibleAmount('¥10,378.00');document.querySelector('.mine-refresh-info').hidden=wealthConcealed;document.querySelector('.mine-income-bar').classList.toggle('concealed',wealthConcealed);}
document.addEventListener('click',event=>{
 if(event.target.closest('[data-mine-eye]')){wealthConcealed=!wealthConcealed;try{localStorage.setItem('boc-wealth-concealed',String(wealthConcealed));}catch(_){}updateMineAmounts();return;}
 if(event.target.closest('[data-mine-refresh]')){document.querySelector('.mine-refresh-info time').textContent=mineTime(new Date());toast('已刷新');return;}
 const service=event.target.closest('[data-mine-service]');if(service&&service.dataset.mineService==='退出'&&window.webkit?.messageHandlers?.localLock){window.webkit.messageHandlers.localLock.postMessage(true);return;}if(service){sheet(`<h2 id="sheet-title">${esc(service.dataset.mineService)}</h2><p class="pending-loading" role="status">加载中…</p><button class="primary" data-action="close-sheet">返回我的页面</button>`);}
});
