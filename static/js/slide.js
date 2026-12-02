(function(){
  var root=document.documentElement;
  document.addEventListener("click",function(e){
    var a=e.target.closest&&e.target.closest("a[data-slide]");
    if(!a||e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
    if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
    e.preventDefault();
    var dir=a.getAttribute("data-slide");
    try{sessionStorage.setItem("slide",dir);}catch(err){}
    root.classList.add("leaving-"+dir);
    setTimeout(function(){window.location.href=a.href;},300);
  });
  // coming back with the browser's back button: reset the slide state
  window.addEventListener("pageshow",function(e){
    if(e.persisted){root.classList.remove("leaving-forward","leaving-back");root.removeAttribute("data-slide");}
  });
})();
