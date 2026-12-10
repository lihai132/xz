let cfSelectedId='cf-0';
let cfEdits={};try{cfEdits=JSON.parse(localStorage.getItem('boc-cashflow-edits-v1')||'{}');}catch(_){}
function cfEffective(r){return {...r,...cfEdits[r.id]};}
function cfDetailMeta(r){let name=r.name.replace(/^网上快捷退款-/,'').replace(/^工资-/,''),account='--',type=r.amount>0?'其他收入':'网上快捷支付',channel='--',balance='--',time=r.date.replaceAll('-','/');
 if(r.kind==='wallet'){name='云南南天电子信息产业股份有限公司广州分公司';type='工资';channel='网上银行';}
 else if(r.kind==='refund'){type='网上快捷退款';channel='银企对接';}
 else if(['shop','fund'].includes(r.kind)){type='网上快捷支付';channel='银企对接';}
 else if(r.kind==='transfer')type='转账';else if(r.kind==='card')type='信用卡还款';else if(r.kind==='interest')type='结息';
 // Only these transactions have supplied detail screenshots. Other balances, numbers and times remain unspecified.
 if(r.date==='2026-12-10'&&r.kind==='wallet'){account='6886 ****** 8750';balance='12,743.30';time+=' 13:24:42';}
 if(r.date==='2026-11-20'&&r.kind==='refund'&&r.amount===4.9){account='8000 ****** 1303';balance='49.83';time+=' 11:21:21';}
 if(r.date==='2026-11-10'&&r.amount===-10300){account='Z200 ****** 010N';balance='61.12';time+=' 20:49:27';}
 if(r.date==='2026-11-15'&&r.kind==='fund'&&r.id===cashflowRows.find(x=>x.date===r.date&&x.kind==='fund')?.id){account='Z200 ****** 010N';balance='53.60';time+=' 16:13:20';}
 if(r.date==='2026-10-29'&&r.amount===-18){account='Z200 ****** 010N';balance='20.07';time+=' 23:54:25';}
 return {name,account,type,channel,balance,time,remark:r.kind==='wallet'?'工资':name};
}
function cfdRow(label,value,cls=''){return `<div class="cfd-row ${cls}"><span>${label}</span><b>${esc(value)}</b></div>`;}
function cfdEditRow(label,key,value,action='修改'){return `<div class="cfd-row cfd-edit"><span>${label}</span><b>${esc(value)}</b><button data-cfd-edit="${key}">${action}</button></div>`;}
function cfdArt(x,y,w,h,label){return `<svg viewBox="${x} ${y} ${w} ${h}" class="cfd-art" role="img" aria-label="${label}"><image href="assets/cashflow-detail-more.jpg" width="946" height="2048" preserveAspectRatio="none"/></svg>`;}
function cashflowDetail(){const source=cashflowRows.find(x=>x.id===cfSelectedId)||cashflowRows[0],r=cfEffective(source),m=cfDetailMeta(source);return `<div class="reference-cashflow-detail"><header class="cfd-header"><button data-action="back" aria-label="返回">${icon('back')}</button><h1>明细</h1><button data-go="help" aria-label="客服"><svg viewBox="0 0 24 24"><path d="M3 13v-3a9 9 0 0118 0v5a5 5 0 01-5 5h-3 M3 10H2v6h4v-6z M21 10h1v6h-4v-6z"/></svg></button></header>
 <section class="cfd-summary"><div class="cfd-amount"><p>${r.amount>0?'收入':'支出'}金额(人民币)</p><h2>${Math.abs(r.amount).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2})}</h2></div>${cfdRow('交易账户','借记卡 6235 ****** 8879')}${cfdRow('交易后余额',m.balance==='--'?'--':'人民币 '+m.balance)}</section><div class="cfd-divider"></div>
 <section class="cfd-information">${cfdRow('对方名称',m.name,r.kind==='wallet'?'cfd-long':'')}${cfdRow('对方账号',m.account)}${cfdRow('交易类型',m.type)}${cfdRow('交易渠道/<br>场所',m.channel,'cfd-channel')}${cfdRow('附言',m.remark)}${cfdRow('交易时间',m.time)}</section>
 <p class="cfd-hint">可修改分类、备注、所属账本、交易对象和计入收支情况</p><section class="cfd-editable">${cfdEditRow('分类','category',r.category)}${cfdEditRow('交易备注','note',r.note||'')}${cfdEditRow('所属账本','book',r.book||'','选择账本')}${cfdEditRow('交易对象','person',r.person||'本人')}<div class="cfd-row cfd-edit"><span>计入收支</span><b>${r.excluded?'不计入':'计入'}</b><button class="cfd-switch" data-cfd-toggle role="switch" aria-label="计入收支" aria-checked="${!r.excluded}"><i></i></button></div></section><div class="cfd-divider"></div>
 <section class="cfd-needs"><h2>您可能需要</h2><div>${[['月度账单',128],['我的账本',443],['账户管理',754]].map(([t,x])=>`<button ${t==='账户管理'?'data-go="account-overview"':`data-cf-service="${t}"`}>${cfdArt(x,1026,68,61,t)}<span>${t}</span></button>`).join('')}</div><h2>更多推荐</h2>${[['中银活期宝A',1262],['乐享天天',1586]].map(([t,y])=>`<button class="cfd-recommendation" data-cf-service="${t}">${cfdArt(39,y,868,283,t)}</button>`).join('')}</section><div class="cfd-end"></div></div>`;}
function cfdSave(values){cfEdits[cfSelectedId]={...cfEdits[cfSelectedId],...values};try{localStorage.setItem('boc-cashflow-edits-v1',JSON.stringify(cfEdits));}catch(_){}const y=scrollY;render();scrollTo(0,y);}
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
 if(b.hasAttribute('data-cfd-toggle')){const r=cfEffective(cashflowRows.find(x=>x.id===cfSelectedId));cfdSave({excluded:!r.excluded});return;}
 if(b.dataset.cfdEdit){const key=b.dataset.cfdEdit,r=cfEffective(cashflowRows.find(x=>x.id===cfSelectedId)),titles={category:'修改分类',note:'交易备注',book:'选择账本',person:'交易对象'};sheet(`<h2 id="sheet-title">${titles[key]}</h2><label>${titles[key]}<input id="cfd-input" maxlength="80" value="${esc(r[key]||(key==='person'?'本人':''))}" placeholder="${key==='book'?'输入本地账本名称':'请输入'}"></label><button class="primary" data-cfd-save="${key}">保存</button><button data-action="close-sheet">取消</button>`);return;}
 if(b.dataset.cfdSave){const key=b.dataset.cfdSave,value=document.getElementById('cfd-input').value.trim();if((key==='category'||key==='person')&&!value){toast('请输入内容');return;}closeSheet();cfdSave({[key]:value});}
});
