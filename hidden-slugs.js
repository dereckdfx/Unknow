window.UNKNOW_HIDDEN_SLUGS=Object.freeze(['rebollar-carranza-dereck-josue']);
window.isHiddenSlug=function(s){return (window.UNKNOW_HIDDEN_SLUGS||[]).indexOf(s)>=0};
(function(){
  try{
    const slug=decodeURIComponent(location.pathname.split('/').pop().replace(/\.html$/,''));
    if(!isHiddenSlug(slug))return;
    if(!document.querySelector('meta[name="robots"]')){
      const m=document.createElement('meta');
      m.name='robots';
      m.content='noindex,nofollow,noarchive';
      document.head.appendChild(m);
    }
  }catch(e){}
})();
