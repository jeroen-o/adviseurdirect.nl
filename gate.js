/* Eenvoudige wachtwoordpoort (client-side). Geen echte beveiliging: alleen een drempel. */
(function(){
  var H='3080162c4b10abf59a29668e0045a35dc68931bae1460d6cf648a57bc0dfc76b', K='ad_ok';
  try{ if(sessionStorage.getItem(K)===H) return; }catch(e){}
  var d=document.documentElement; d.classList.add('gated');
  var st=document.createElement('style');
  st.textContent='html.gated body>*:not(#adGate){display:none!important}html.gated body{background:#004365!important}'+
  '#adGate{position:fixed;inset:0;z-index:99999;display:flex;align-items:center;justify-content:center;background:#004365;font-family:Inter,system-ui,Arial,sans-serif;padding:16px}'+
  '#adGate form{background:#fff;border-radius:16px;padding:32px 28px;width:100%;max-width:380px;box-shadow:0 20px 60px rgba(0,0,0,.25);text-align:center}'+
  '#adGate img{width:220px;max-width:100%;height:auto;margin-bottom:18px}'+
  '#adGate p{color:#4a5a66;font-size:15px;margin:0 0 16px}'+
  '#adGate input{width:100%;box-sizing:border-box;padding:13px 14px;border:1.5px solid #cfd8de;border-radius:10px;font-size:16px;margin-bottom:12px}'+
  '#adGate input:focus{outline:none;border-color:#FF5000}'+
  '#adGate button{width:100%;padding:13px;border:0;border-radius:999px;background:#FF5000;color:#fff;font-weight:700;font-size:16px;cursor:pointer}'+
  '#adGate .err{color:#c62828;font-size:14px;min-height:18px;margin:8px 0 0}';
  d.appendChild(st);
  function hex(b){return Array.prototype.map.call(new Uint8Array(b),function(x){return('0'+x.toString(16)).slice(-2)}).join('')}
  function mount(){
    if(document.getElementById('adGate')) return;
    var g=document.createElement('div'); g.id='adGate';
    g.innerHTML='<form autocomplete="off"><img src="assets/logo-blauw.svg" alt="AdviseurDirect.nl"><p>Deze site is nog niet openbaar. Voer het wachtwoord in.</p>'+
      '<input type="password" aria-label="Wachtwoord" placeholder="Wachtwoord" autofocus><button type="submit">Toegang</button><p class="err" role="alert"></p></form>';
    document.body.appendChild(g);
    var f=g.querySelector('form'), i=g.querySelector('input'), e=g.querySelector('.err');
    i.focus();
    f.addEventListener('submit',function(ev){
      ev.preventDefault();
      if(!(window.crypto&&crypto.subtle)){e.textContent='Browser ondersteunt dit niet.';return;}
      crypto.subtle.digest('SHA-256',new TextEncoder().encode(i.value)).then(function(b){
        if(hex(b)===H){ try{sessionStorage.setItem(K,H);}catch(x){} d.classList.remove('gated'); g.remove(); }
        else { e.textContent='Onjuist wachtwoord.'; i.value=''; i.focus(); }
      });
    });
  }
  if(document.body) mount(); else document.addEventListener('DOMContentLoaded',mount);
})();
