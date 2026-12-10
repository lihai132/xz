// Reference artwork is bundled locally; all controls are offline buttons.
function creditCrop(n,x,y,w,h,label='') {
 return `<svg class="credit-art" viewBox="${x} ${y} ${w} ${h}" role="img" aria-label="${label}"><image href="assets/credit-${n}.jpg" width="946" height="2048" preserveAspectRatio="none"/></svg>`;
}
function creditButton(label,content,cls=''){return `<button class="${cls}" data-credit-service="${esc(label)}" aria-label="${esc(label)}">${content}</button>`;}
function creditArtButton(n,x,y,w,h,label,cls=''){return creditButton(label,creditCrop(n,x,y,w,h,label),cls);}
function creditTitle(title,more=false){return `<div class="credit-section-title"><h2>${title}</h2>${more?creditButton('更多'+title,'更多›'):''}</div>`;}
function creditNavigation(){return `<nav class="reference-nav credit-navigation" aria-label="主导航">${creditCrop(1,0,1845,946,120,'首页、信用卡、财富、生活、我的')}${['home','credit','wealth','life','mine'].map((t,i)=>`<button data-tab="${t}" aria-label="${['首页','信用卡','财富','生活','我的'][i]}" ${t==='credit'?'aria-current="page"':''}></button>`).join('')}</nav>`;}
function referenceCredit(){return `<div class="reference-credit">
 <header class="credit-header">${creditCrop(1,0,112,946,112,'搜索账户交易记录、客服')}<button data-go="search" aria-label="搜索账户交易记录"></button><button data-go="help" aria-label="客服"></button></header>
 <section class="credit-apply"><h1>您的预计额度可达25,000.00元</h1><div class="credit-apply-body">${creditCrop(1,65,373,151,128,'中国银行信用卡')}<div class="credit-tags"><span>消费分期</span><span>还款</span><span>提额</span><span>借款</span></div>${creditButton('极速办卡','极速办卡','credit-apply-now')}</div><div class="credit-apply-links">${['进度查询','卡片激活','一键绑卡'].map(t=>creditButton(t,t)).join('')}</div></section>
 <section class="credit-shortcuts" aria-label="信用卡常用功能">${[['分期还款',58,708],['余额转出',248,708],['额度管理',437,708],['立即还款',628,708],['信用卡申请',816,708],['一键绑卡',58,905],['年费/卡信息',248,905],['数字信用卡',437,905],['卡片激活',628,905],['更多',816,905]].map(([t,x,y],i)=>creditButton(t,`${creditCrop(1,x,y,80,75)}<span>${t}</span>${i===0?'<i class="credit-shortcut-badge">惠</i>':''}`)).join('')}</section>
 <div class="credit-content">
 ${creditButton('现金分期',`<span><b>现金分期</b><small>暂无可借金额</small></span>${creditCrop(1,700,1103,143,132,'现金分期')}`,'credit-cash')}
 ${creditArtButton(1,39,1264,868,224,'中国银行信用卡分期财政贴息 点击申请财政贴息','credit-subsidy credit-banner')}
 ${creditTitle('热卡精彩',true)}
 <section class="credit-hot-grid" aria-label="热卡精彩">${creditArtButton(2,39,319,572,362,'卓隽留学卡 境外笔笔1%返消费金 立即申请','credit-wide')}${creditArtButton(2,631,319,276,362,'卓悦商旅 无限次贵宾厅 立即申请')}${creditArtButton(2,39,702,276,362,'年轻时尚 笔笔消费抽最高66元立减金 立即申请')}${creditArtButton(2,335,702,276,362,'车享生活 新户办卡享百元礼包 立即申请')}${creditArtButton(2,631,702,276,362,'商旅跨境 消费自动兑换航空里程 立即申请')}</section>
 ${creditTitle('权益领取')}
 <section class="credit-benefits"><div>${creditArtButton(2,39,1194,868,173,'新客户办卡消费满50元享百元礼包 立即参与')}</div><div class="credit-four">${[[67,'点击享权','卓悦PLUS卡'],[283,'点击享权','财富私行卡'],[499,'点击享权','年轻主题卡'],[715,'查看权益','每月3笔199']].map(([x,t,s])=>creditButton(t+' '+s,`${creditCrop(2,x,1415,164,164,t+' '+s)}<b>${t}</b><small>${s}</small>`)).join('')}</div></section>
 ${creditTitle('活动优享')}
 <section class="credit-activity-scroll" aria-label="活动优享">${creditArtButton(3,39,359,348,136,'绑卡有礼 快捷支付优惠')}${creditArtButton(3,408,359,348,136,'越刷月返活动 至高999元')}${creditButton('跨境活动报名', '<b>跨境活动报名</b><small>境外消费享优惠</small>','credit-activity-third')}</section>
 ${creditTitle('中行惠精彩')}
 <section class="credit-feature-grid" aria-label="中行惠精彩">${creditArtButton(3,39,641,425,464,'乐享文娱 娱乐休闲有满减','credit-feature-tall')}${creditArtButton(3,483,641,424,222,'惠享吃喝 优惠享不停')}${creditArtButton(3,483,883,424,222,'畅享购物 嗨购优惠多')}${creditArtButton(3,39,1125,425,222,'惠兑福气值 攒福气兑美好')}${creditArtButton(3,483,1125,424,222,'惠享留学 留学全旅程攻略')}</section>
 ${creditTitle('分期优惠')}
 <section class="credit-two" aria-label="分期优惠">${creditArtButton(4,39,318,425,282,'账单分期 折扣优惠 立即办理')}${creditArtButton(4,483,318,424,282,'商户分期 立减优惠 立即查看')}</section>
 ${creditTitle('汽车专区')}
 <section class="credit-hot-grid" aria-label="汽车专区">${creditArtButton(4,39,727,572,363,'Model Y L 分期购车 解锁福利 首付9.99万元起 至高5年0息 立即申请','credit-wide')}${creditArtButton(4,631,727,276,363,'路虎揽胜运动 分期购车 立即查看')}${creditArtButton(4,39,1110,276,363,'小鹏汽车 分期购车优惠 立即查看')}${creditArtButton(4,335,1110,276,363,'理想汽车 分期焕新车 优惠一步到位 立即申请')}${creditArtButton(4,631,1110,276,363,'一汽奥迪 分期启新出行 优享购车礼遇 立即申请')}</section>
 ${creditTitle('环球精彩')}
 <section class="credit-feature-grid" aria-label="环球精彩">${creditArtButton(5,39,344,425,464,'跨境活动报名 境外消费享优惠','credit-feature-tall')}${creditArtButton(5,483,344,424,222,'跨境优享 开启环球精彩')}${creditArtButton(5,483,586,424,222,'Apple Pay 中国银行信用卡绑定Apple Pay')}${creditArtButton(5,39,828,425,222,'出境用卡小贴士 用卡必备攻略')}${creditArtButton(5,483,828,424,222,'出境助手 用卡功能便捷入口')}</section>
 ${creditTitle('特色专区')}
 <section class="credit-special"><div>${creditArtButton(6,39,784,868,172,'国补乐享 以旧换新 手机、家电换新选中行信用卡')}</div><div class="credit-four">${[[67,'跨境新户礼','首刷享百元礼'],[283,'双标卡换芯','银联-VISA'],[499,'保险服务','凭证查询下载'],[715,'航延理赔','延误自助理赔']].map(([x,t,s])=>creditButton(t,`${creditCrop(6,x,1027,164,127,t)}<b>${t}</b><small>${s}</small>`)).join('')}</div></section>
 ${creditTitle('银联优惠')}
 ${creditArtButton(6,39,1467,868,223,'银联优惠 享银联云闪付优惠','credit-banner')}
 </div><div class="credit-page-end"></div></div>`;}
document.addEventListener('click',event=>{
 const button=event.target.closest('[data-credit-service]');
 if(!button)return;
 const title=button.dataset.creditService;
 sheet(`<h2 id="sheet-title">${esc(title)}</h2><p>此入口已在本地页面中保留，尚未制作对应的详情页。当前不会申请信用卡、查询真实额度或办理银行业务。</p><button class="primary" data-action="close-sheet">返回信用卡页</button>`);
});
