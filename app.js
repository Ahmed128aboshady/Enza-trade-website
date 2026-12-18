const models = {
 shuangxin: {name:'Shuangxin', grade:'26-88A · 20 kg'},
 sundy: {name:'SUNDY / Sinopec', grade:'PVA · 20 kg'},
 wanwei: {name:'WANWEI', grade:'1799 / 2488 · 25 kg'}
};
const products = [
 {brand:'Shuangxin',grade:'26-88A',weight:'20 kg',model:'shuangxin',filter:'88',name:'Shuangxin 26-88A'},
 {brand:'WANWEI',grade:'2488',weight:'25 kg',model:'wanwei',filter:'88',name:'WANWEI 2488'},
 {brand:'WANWEI',grade:'1799',weight:'25 kg',model:'wanwei',filter:'99',name:'WANWEI 1799'},
 {brand:'SUNDY / Sinopec',grade:'PVA',weight:'20 kg',model:'sundy',filter:'sundy',name:'SUNDY PVA'}
];
let arabic = false;
let filter = 'all';
const lang = document.querySelector('#lang');
const translate = element => arabic ? element.dataset.ar : element.dataset.en;
document.querySelectorAll('[data-ar]').forEach(el=>el.dataset.en=el.textContent);
document.querySelectorAll('[data-ph]').forEach(el=>el.dataset.original=el.placeholder);
function setLanguage(){
 document.documentElement.lang=arabic?'ar':'en';document.documentElement.dir=arabic?'rtl':'ltr';
 document.querySelectorAll('[data-ar]').forEach(el=>{if(el.dataset.en)el.textContent=translate(el)});
 document.querySelectorAll('[data-ph]').forEach(el=>el.placeholder=arabic?el.dataset.ph:el.dataset.original);
 lang.textContent=arabic?'EN':'عربي';
 renderCatalog();
}
lang.addEventListener('click',()=>{arabic=!arabic;setLanguage()});
const catalog=document.querySelector('#catalog');
function renderCatalog(){
 catalog.innerHTML=products.filter(p=>filter==='all'||p.filter===filter).map(p=>'<article class="card"><div class="product-photo"><img src="assets/'+p.model+'-clean.webp" alt="'+p.brand+' PVA bag"><span>PVA</span></div><div class="card-content"><small>'+p.brand+'</small><h3>'+p.grade+'</h3><div class="card-info"><span>'+ (arabic?'وزن العبوة':'Pack size')+'</span><b>'+p.weight+'</b></div><button class="card-action" data-quote="'+p.name+'">'+(arabic?'طلب عرض سعر':'Request quote')+'</button></div></article>').join('');
}
renderCatalog();
document.querySelectorAll('[data-filter]').forEach(button=>button.addEventListener('click',()=>{
 filter=button.dataset.filter;document.querySelectorAll('[data-filter]').forEach(b=>b.classList.toggle('active',b===button));renderCatalog();
}));
catalog.addEventListener('click',e=>{
 const button=e.target.closest('[data-quote]');if(!button)return;
 document.querySelector('[name=product]').value=button.dataset.quote;
 document.querySelector('#quote').scrollIntoView({behavior:'smooth'});
});
document.querySelectorAll('[data-model]').forEach(button=>button.addEventListener('click',()=>{
 const name=button.dataset.model,model=models[name];
 document.querySelector('#model-image').src='assets/'+name+'-clean.webp';
 document.querySelector('#model-image').alt=model.name+' PVA package';
 document.querySelector('#model-name').textContent=model.name;document.querySelector('#model-grade').textContent=model.grade;
 document.querySelectorAll('[data-model]').forEach(b=>{b.classList.toggle('active',b===button);b.setAttribute('aria-pressed',String(b===button))});
}));
const menu=document.querySelector('.menu-toggle'),nav=document.querySelector('#nav-links');
menu.addEventListener('click',()=>menu.setAttribute('aria-expanded',String(nav.classList.toggle('open'))));
nav.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false')});
document.querySelector('#quote-form').addEventListener('submit',e=>{
 e.preventDefault();const data=new FormData(e.currentTarget);
 const message=arabic?'مرحباً ENZA TRADE، أود طلب عرض سعر.\nالشركة: '+data.get('company')+'\nمسؤول التواصل: '+data.get('person')+'\nالمنتج: '+data.get('product')+'\nالكمية (كجم): '+(data.get('quantity')||'غير محددة')+'\nالتفاصيل: '+(data.get('details')||'—'):'Hello ENZA TRADE, I would like to request a business quotation.\nCompany: '+data.get('company')+'\nContact: '+data.get('person')+'\nProduct: '+data.get('product')+'\nQuantity (kg): '+(data.get('quantity')||'To discuss')+'\nDetails: '+(data.get('details')||'—');
 window.open('https://wa.me/201208640240?text='+encodeURIComponent(message),'_blank','noopener');
});



