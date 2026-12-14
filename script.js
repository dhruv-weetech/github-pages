const $=s=>document.querySelector(s);
$('#year').textContent=new Date().getFullYear();
$('#theme').addEventListener('click',()=>{document.body.classList.toggle('light');$('#theme').textContent=document.body.classList.contains('light')?'☀':'☾'});
$('#menu').addEventListener('click',()=>$('#nav').classList.toggle('open'));
document.querySelectorAll('#nav a').forEach(a=>a.addEventListener('click',()=>$('#nav').classList.remove('open')));
document.querySelectorAll('.card').forEach(card=>card.addEventListener('click',()=>{document.querySelectorAll('.card').forEach(c=>c.classList.remove('selected'));card.classList.add('selected');$('#detail').innerHTML=card.querySelector('small').textContent+'<p>'+card.dataset.info+'</p>'}));
$('#update').addEventListener('click',()=>{const value=$('#message').value.trim();if(!value){$('#message').focus();return}$('#previewtext').textContent=value;$('#toast').textContent='Preview updated in your browser!';$('#toast').classList.add('show');setTimeout(()=>$('#toast').classList.remove('show'),2200)});
$('#message').addEventListener('keydown',e=>{if(e.key==='Enter')$('#update').click()});