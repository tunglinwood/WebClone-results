if (typeof pnx_common_run_seo == 'undefined' && typeof pnx_common_run == 'undefined') {
//PNX_COMMON - START
var pnx_common_run_seo_script = function () {
    if(!document.querySelector('script[src$="pnx_common.min.js"]')){
        const scriptCommon = document.createElement("script");
        scriptCommon.setAttribute("src","https://assets2.razerzone.com/js/pnx.assets/pnx_common.min.js");
        document.querySelector('body').appendChild(scriptCommon);
    }

    if(!document.querySelector('head meta[name="thumbnail"]') && document.querySelector('head meta[property="og:image"]')){
        const metaThumb = document.createElement("meta");
        metaThumb.setAttribute("name","thumbnail");
        metaThumb.setAttribute("content",document.querySelector('head meta[property="og:image"]').getAttribute("content"));
        document.querySelector('head').appendChild(metaThumb);
    }
}

var pnx_common_run_seo_mega_menu_remove_heading = function () {

    var botsAgent = ["AdsBot-Google","Google-InspectionTool","Googlebot-Image","Googlebot","Bingbot","Baiduspider","GPTBot","PerplexityBot","ClaudeBot","Google-Extended","YandexBot","Qwantify","SeznamBot","Yeti","Slurp"]
    var isAgent = true;
    if(typeof navigator.userAgent == 'string'){
        isAgent = false;
    }
    botsAgent.every(function(agent){
        if(navigator.userAgent.indexOf(agent) != -1){
            isAgent = true;
            return false;
        }else{
            return true;
        }
    });
    if(isAgent){
        setTimeout(function(){
            console.log("PNX SEO Mega Menu - Removed Headings");
            document.querySelectorAll("header :is(h2,h3,h4,h5,h6)").forEach(function(c){
            var div = document.createElement('div');
            div.innerHTML = c.innerHTML;
            div.dataset.wasHeading=c.nodeName.toLowerCase();
            c.parentNode.replaceChild(div, c);
            });
        },2000);
    }
}

if (document.readyState === "complete" || document.readyState === "interactive") {
    setTimeout(pnx_common_run_seo_script, 1);
    setTimeout(pnx_common_run_seo_mega_menu_remove_heading, 1);
} else {
    document.addEventListener("DOMContentLoaded", pnx_common_run_seo_script);
    document.addEventListener("DOMContentLoaded", pnx_common_run_seo_mega_menu_remove_heading);
}

}

const redCss = document.createElement('style');
redCss.textContent = `cx-storefront[data-language="fr_CA"] .redemption-notification {
   border: 0 !important;
}
 
cx-storefront[data-language="fr_CA"] .redemption-notification .redemption-notification-content,
.razer-checkout-page cx-storefront[data-language="fr_CA"] cx-global-message>div .alert.alert-warning {
    display: none !important;
}`;
 
document.head.append(redCss);