// mobile nav toggle (same behaviour as the homepage)
(function(){
  var t=document.getElementById('navToggle'),m=document.getElementById('mobileMenu');
  if(t&&m){
    t.addEventListener('click',function(){var o=m.classList.toggle('open');t.classList.toggle('open',o);t.setAttribute('aria-expanded',o);});
    m.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){m.classList.remove('open');t.classList.remove('open');t.setAttribute('aria-expanded','false');});});
  }
  // contact form -> mailto (same fallback the homepage form uses)
  var f=document.getElementById('caseForm');
  if(f){f.addEventListener('submit',function(e){
    e.preventDefault();
    var v=function(id){var el=document.getElementById(id);return el?el.value:''};
    var subject=encodeURIComponent('New Recovery Case: '+v('uname'));
    var body=encodeURIComponent('Platform: '+v('platform')+'\nUsername / URL: '+v('uname')+'\nIssue: '+v('issue')+'\nDetails: '+v('details')+'\nReply-to: '+v('cemail'));
    window.location.href='mailto:unbaninstagramm@gmail.com?subject='+subject+'&body='+body;
  });}
})();
