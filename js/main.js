
const toggle=document.querySelector('.menu-toggle');
const links=document.querySelector('.nav-links');
if(toggle&&links){toggle.addEventListener('click',()=>{const open=links.classList.toggle('show');toggle.setAttribute('aria-expanded',String(open));});links.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{links.classList.remove('show');toggle.setAttribute('aria-expanded','false');}));}
document.querySelectorAll('.faq-question').forEach(btn=>btn.addEventListener('click',()=>{const item=btn.closest('.faq-item');item.classList.toggle('open');btn.setAttribute('aria-expanded',String(item.classList.contains('open')));}));
const tabs=[...document.querySelectorAll('.tabs button')];
const screen=document.querySelector('#screen');
if(screen){let current=0,timer;
const show=i=>{current=i;const t=tabs[i];tabs.forEach(x=>x.setAttribute('aria-pressed',String(x===t)));screen.style.opacity=0;setTimeout(()=>{screen.src=`assets/screens/${t.dataset.screen}.webp`;screen.alt=`${t.textContent} screen`;screen.style.opacity=1;},200);document.querySelector('#screen-text').textContent=t.dataset.text;};
if(!matchMedia('(prefers-reduced-motion: reduce)').matches)timer=setInterval(()=>show((current+1)%tabs.length),4500);
tabs.forEach((t,i)=>t.addEventListener('click',()=>{clearInterval(timer);show(i);}));}
const deletionForm=document.querySelector('#deletion-form');
if(deletionForm){deletionForm.addEventListener('submit',e=>{e.preventDefault();const email=document.querySelector('#account-email').value.trim();const details=document.querySelector('#account-details').value.trim();const checked=document.querySelector('#confirm-request').checked;if(!email||!checked)return;const subject=encodeURIComponent('PAXELUNE LIFE Account Deletion Request');const body=encodeURIComponent(`Hello PAXELUNE Support,\\n\\nI would like to request deletion of my PAXELUNE LIFE account and associated data.\\n\\nAccount email: ${email}\\nAdditional account identification (optional): ${details}\\n\\nI understand that support may need to verify my ownership before processing this request.\\n\\nThank you.`);window.location.href=`mailto:support.paxelune@gmail.com?subject=${subject}&body=${body}`;const status=document.querySelector('#request-status');if(status)status.textContent='Your email app should open with a pre-filled request. The request is not submitted until you send that email.';});}
