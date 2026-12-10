function benefitsCrop(x,y,w,h,label=''){return `<svg class="benefits-art" viewBox="${x} ${y} ${w} ${h}" role="img" aria-label="${label}"><image href="assets/benefits-center.jpg" width="946" height="2048" preserveAspectRatio="none"/></svg>`;}
function benefitsButton(label,content,cls=''){if(label==='福气值')return `<button class="${cls}" data-go="fortune" aria-label="${esc(label)}">${content}</button>`;return `<button class="${cls}" data-benefits-service="${esc(label)}" aria-label="${esc(label)}">${content}</button>`;}
function benefitsCenter(){return `<div class="reference-benefits">
 <header class="benefits-header"><button data-action="back" aria-label="返回">${icon('back')}</button><h1>权益中心</h1><span></span></header>
 <div class="benefits-hero"><div class="benefits-tier">${benefitsButton('大众客户当前等级',benefitsCrop(39,218,866,309,'大众客户 当前等级 月日均金融资产较上个月提升199968.26元 可升级为理财客户'),'benefits-tier-card')}<div class="benefits-next-tier" aria-hidden="true"></div></div></div>
 <div class="benefits-content"><section class="benefits-owned"><div class="benefits-owned-heading"><h2>我的权益</h2>${benefitsButton('全部权益','全部 ›')}</div><div class="benefits-counts">${['礼券','立减金','实物礼品','福气值'].map(t=>benefitsButton(t,`<b>0</b><span>${t}</span>`)).join('')}</div></section>
 <section class="benefits-points"><div class="benefits-section-heading"><h2>攒福气·兑美好</h2><span>积分体系焕新升级</span>${benefitsButton('全部积分兑换','全部')}</div><div class="benefits-point-cards">${[['跨境汇款优惠券',58],['机票·火车票',269],['酒店住宿',480],['景点门票',691]].map(([t,x])=>benefitsButton(t,benefitsCrop(x,1030,197,412,t))).join('')}</div></section>
 <section class="benefits-ecology"><div class="benefits-section-heading"><h2>向善积福</h2><span>沙漠锁边生态林</span></div>${benefitsButton('沙漠锁边生态林',benefitsCrop(65,1590,816,293,'积攒福气，「植」此青绿 用福气值在沙漠边缘种下一片希望'),'benefits-ecology-banner')}</section>
 </div></div>`;}
document.addEventListener('click',event=>{
 const button=event.target.closest('[data-benefits-service]');if(!button)return;
 const title=button.dataset.benefitsService;
 sheet(`<h2 id="sheet-title">${esc(title)}</h2><p>此入口的详情页尚未提供截图，目前保留本地入口。权益数量和等级文字按参考截图展示，不会领取或兑换真实权益。</p><button class="primary" data-action="close-sheet">返回权益中心</button>`);
});
