(function () {
  "use strict";
  var items = [
    { title: "ChatGPT integration", image: "poster.jpg?v=6f95c29", video: "demo.mp4?v=6f95c29" },
    { title: "Portfolio management · product visualization", image: "portfolio.webp" },
    { title: "Real-time market data & trading", image: "amazon.webp" }
  ];
  var base = "assets/marketlab/";
  var esc = function (v) { return String(v).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/"/g,"&quot;"); };
  function markup(p) {
    return '<article id="project-marketlab" class="card reveal ml-project"><div class="ml-heading"><div><p class="project-when">'+esc(p.when)+'</p><h3 class="project-title">'+esc(p.title)+'</h3></div><a class="btn btn-sm" href="https://github.com/ethanokelberry824/MarketLab" target="_blank" rel="noopener">View on GitHub ↗</a></div><p class="project-summary">'+esc(p.summary)+'</p><p class="project-summary">MarketLab aims to generate training and evaluation data for AI-powered day trading agents, comparing how different prompts and AI models perform under simulated market conditions.</p><div class="ml-features"><span>◇ Portfolio management</span><span>⌁ Real-time trading</span><span>◎ AI agent integration</span><span>☁ Azure deployment</span></div><div class="ml-gallery"><button class="ml-arrow ml-prev" aria-label="Previous preview">‹</button><div class="ml-track"></div><button class="ml-arrow ml-next" aria-label="Next preview">›</button></div><div class="ml-dots" aria-label="Choose preview"></div><div class="tags">'+p.stack.map(function(s){return '<span class="tag">'+esc(s)+'</span>';}).join("")+'</div><p class="ml-note">All funds are simulated. Portfolio visualization contains illustrative data.</p><dialog class="ml-modal" aria-label="MarketLab media gallery"><div class="ml-modal-head"><span class="ml-modal-title"></span><button class="ml-close" aria-label="Close gallery">×</button></div><div class="ml-modal-body"><button class="ml-modal-prev" aria-label="Previous media">‹</button><div class="ml-media"></div><button class="ml-modal-next" aria-label="Next media">›</button></div><p class="ml-counter"></p></dialog></article>';
  }
  function mount(root) {
    var el=root.querySelector("#project-marketlab"); if(!el)return;
    var track=el.querySelector(".ml-track"), dots=el.querySelector(".ml-dots"), modal=el.querySelector("dialog"), active=1, focusBefore;
    function render(){
      track.innerHTML=[-1,0,1].map(function(offset){var i=(active+offset+3)%3, item=items[i];return '<button class="ml-tile '+(offset===0?'ml-active':'')+'" data-index="'+i+'" aria-label="Open '+esc(item.title)+'"><span class="ml-image"><img src="'+base+item.image+'" alt="'+esc(item.title)+'" loading="lazy">'+(item.video?'<span class="ml-play">▶</span>':'')+'</span><span class="ml-caption">'+esc(item.title)+'</span></button>';}).join("");
      dots.innerHTML=items.map(function(item,i){return '<button data-index="'+i+'" aria-label="'+esc(item.title)+'" aria-pressed="'+(i===active)+'"></button>';}).join("");
    }
    function show(i){active=(i+3)%3;render();if(modal.open){var item=items[active];modal.querySelector(".ml-modal-title").textContent=item.title;modal.querySelector(".ml-media").innerHTML=item.video?'<video controls playsinline preload="metadata" poster="'+base+item.image+'" src="'+base+item.video+'"></video>':'<img src="'+base+item.image+'" alt="'+esc(item.title)+'">';modal.querySelector(".ml-counter").textContent=(active+1)+" / "+items.length;}}
    track.addEventListener("click",function(e){var b=e.target.closest("button[data-index]");if(!b)return;focusBefore=b;modal.showModal();show(Number(b.dataset.index));modal.querySelector(".ml-close").focus();});
    dots.addEventListener("click",function(e){var b=e.target.closest("button[data-index]");if(b)show(Number(b.dataset.index));});
    el.querySelector(".ml-prev").onclick=function(){show(active-1);};
    el.querySelector(".ml-next").onclick=function(){show(active+1);};
    modal.querySelector(".ml-modal-prev").onclick=function(){show(active-1);};
    modal.querySelector(".ml-modal-next").onclick=function(){show(active+1);};
    modal.querySelector(".ml-close").onclick=function(){modal.close();};
    modal.addEventListener("click",function(e){if(e.target===modal)modal.close();});
    modal.addEventListener("keydown",function(e){if(e.target.tagName==="VIDEO")return;if(e.key==="ArrowLeft"||e.key==="ArrowRight"){e.preventDefault();show(active+(e.key==="ArrowLeft"?-1:1));}});
    modal.addEventListener("close",function(){modal.querySelector(".ml-media").replaceChildren();var b=track.querySelector('[data-index="'+active+'"]');if(b)b.focus();});
    render();
  }
  window.MarketLabGallery={markup:markup,mount:mount};
})();
