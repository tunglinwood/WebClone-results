"use strict";

var controller;

window.addEventListener('DOMContentLoaded', (event) => {
    //injecting ScrollMagic.min.js library dynamically
    var script = document.createElement('script');
    script.type = 'text/javascript';
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/ScrollMagic/2.0.7/ScrollMagic.min.js';
    document.body.appendChild(script);

    var heros = document.querySelectorAll(".hero__container");
    heros.forEach(function(hero) {
        var link = hero.querySelector(".hero__background a");
        var content = hero.querySelector(".hero__content");
        if ((siteId === 'CPB' || siteId === 'CPB_CA') && pageContext.title === 'Storefront') {
            return;
        }
        if(link && content) {
            content.addEventListener('click', function(e) {
                if(e.target == this) {
                    link.click();
                }
            });
        }
    });
    script.onload = function () {
        controller = new ScrollMagic.Controller();
        initializeScrollScenes();
    };

    function initializeScrollScenes() {
        $('[data-trigger="scroll"], [data-anim="scroll"]').each(function() {
            var scrollWrapper = this;
            var scrollOffset = $(this).data('offset') || 0;
            new ScrollMagic.Scene({
                triggerElement: this,
                offset: scrollOffset,
                triggerHook: .85
            }).setClassToggle(this, "js-animate")
            .reverse(false)
            .addTo(controller);
        });
    }
    
    if (window.sitePromotionArr === undefined) {
        window.sitePromotionArr = [];
    }
    
    const observer = new MutationObserver((mutationsList, observer) => {
        for(let mutation of mutationsList) {
            if(mutation.type === 'attributes' && mutation.attributeName === 'class') {
                const targetElement = mutation.target;
                if(siteId === 'CPB' || siteId === 'CPB_CA') {
                    if(targetElement.closest('.carousel-wrapper')  || $(targetElement).find('.carousel-wrapper').length) {
                        return;
                    }
                }
                if(targetElement.classList.contains('js-animate') && !targetElement.classList.contains('adxl__tracked')) {
                    if (window.pageContext.ns == 'storefront') {
                        var _prefix = 'homepage-row-';
                    } else {
                        var _prefix = 'landing-row-';
                    }

                    const index = sections.indexOf(targetElement);
                    let _row = index +1;
                    _row = `homepage-row-${_row}`;
                    let id = _prefix + _row;
                    let name = _prefix + _row;

                    const creativeChildren = targetElement.querySelectorAll('.promo-creative[data-creative]:not(.slick-cloned)');
                    if(creativeChildren.length > 0) {
                        creativeChildren.forEach((child, child_index) => {
                            if($(child).hasClass('slick-cloned')){
                                return;
                            }
                            let creative = child.getAttribute('data-creative');
                            let slot = _row + '-' + (child_index + 1);
                            child.dataset.slot = slot;
                            if(creative && slot){
                                window.adxanalytics.view(creative, slot);
                            } 
                        });
                    } else {
                        const promoCreative = targetElement.closest(".promo-creative");
                        if(!promoCreative) {
                            return;
                        }         
                        let creative = promoCreative.getAttribute('data-creative');
                        let slot = _row;
                        promoCreative.dataset.slot = slot;
                        if(creative && slot){
                            window.adxanalytics.view(creative, slot);
                        }
                    }

                    targetElement.classList.add('adxl__tracked');
                }
            }
        }
    });

    const carouselslides = Array.from(document.querySelectorAll('.carousel-wrapper.adxl__section:not(.adxl__section--ingrid) .promo-creative'));
    const observer1 = new MutationObserver((mutationsList, observer) => {
        for(let mutation of mutationsList) {
            if(mutation.type === 'attributes' && mutation.attributeName === 'class') {
                const targetElement = mutation.target;
                if(!targetElement.classList.contains('adxl__tracked') && targetElement.classList.contains('promo-creative')) { 
                    const index = $('.adxl__section:not(.adxl__section--ingrid)').index('.carousel-wrapper');
                    const allPromoCreative = $(targetElement.closest('.carousel-wrapper')).find('.promo-creative');
                    const child_index = allPromoCreative.index(targetElement); // Get the index of the target element
                    const creative = targetElement.getAttribute('data-creative');
                    const slot = `homepage-row-${index + 1}-${child_index + 1}`;
                    targetElement.dataset.slot = slot;
                    if (creative && slot) {
                        window.adxanalytics.view(creative, slot);
                    }
                    targetElement.classList.add('adxl__tracked');
                }
            }
        }
    });
    const config = { attributes: true, subtree: true };
    if(siteId === 'CPB' || siteId === 'CPB_CA') {
        var adxSections = $('.carousel-wrapper .adxl__section');
        adxSections.removeClass('adxl__section');
        carouselslides.forEach((carouselslides) => observer1.observe(carouselslides, config));
    }

    const sections = Array.from(document.querySelectorAll('.adxl__section:not(.adxl__section--ingrid)'));
    sections.forEach((section) => observer.observe(section, config));
    
    var lazyVideos = [].slice.call(document.querySelectorAll("video.lazy"));
    if ("IntersectionObserver" in window) {
        var lazyVideoObserver = new IntersectionObserver(function(entries, observer) {
            entries.forEach(function(video) {
                if (video.isIntersecting) {
                    for (var source in video.target.children) {
                        var videoSource = video.target.children[source];
                        if (typeof videoSource.tagName === "string" && videoSource.tagName === "SOURCE") {
                            videoSource.src = videoSource.dataset.src;
                        }
                    }
                    video.target.load();
                    video.target.classList.remove("lazy");
                    lazyVideoObserver.unobserve(video.target);
                }
            });
        });
        lazyVideos.forEach(function(lazyVideo) {
            lazyVideoObserver.observe(lazyVideo);
        });
    }
    if (window.innerWidth > 768) {
        var elements = document.querySelectorAll('.glide__slide.show-for-small-only');
        // Loop through the selected elements
        for (var i = 0; i < elements.length; i++) {
            // Remove the current element
            elements[i].parentNode.removeChild(elements[i]);
        }
    }
    $(".adxl__section").on("click", ".video-modal-trigger", function(e){
        e.preventDefault();
        $("#youtube-iframe").attr("src", $(this).data("embed"));
        var popup = new Foundation.Reveal($('#modal-youtube-embed'));
        popup.open();
    });
    const findation = document.querySelectorAll('.launch-findation');
    findation.forEach((div, index) => {
        let productUrl = div.dataset.producturl;
        let $findationButton = document.getElementById('findation-widget-button');
        window.Findation.init($findationButton, window.SitePreferences.FINDATION_CLIENT_KEY, {
            productUrl: productUrl,
            domain: window.SitePreferences.FINDATION_DOMAIN,
        });
    });
});
window.addEventListener('load', (event) => {
    const car_elements = document.querySelectorAll('.adxl__section-carousel');
    if (car_elements.length > 0) {
        car_elements.forEach(function(container) {
            var carousel = container.querySelector('.glide');
            var car_glide =  new Glide(carousel, {
                type: 'carousel',
                perView: 1,
                gap: 0
            }).mount();
        });
    };
    $('[data-reveal]').on('closed.zf.reveal', function () {
        var modal = $(this);
        let ytvideo = document.getElementById("youtube-iframe");
        if (ytvideo != null && ytvideo.length ) {
            ytvideo.contentWindow.postMessage('{"event":"command","func":"stopVideo","args":""}', '*');
        }
    });        
});
window.adxanalytics = {
    view: function(creative, slot) {
        app.gtmInternalPromotion.pageview({
            creative_name: creative,
            creative_slot: slot
        });
    },
    click: function(creative, slot) {
        app.gtmInternalPromotion.click({
            creative_name: creative,
            creative_slot: slot
        });
    }
}

$(document).ready(function() {
    if (siteId === 'shiseido_us' || siteId === 'shiseido_ca') {
        return;
    }
    $(document).on("click", '.promo-creative', function() {
        let $this = $(this); // The clicked element
        let creative = $this.data('creative');
        let slot = $this.data('slot'); 
        if(creative && slot){
            window.adxanalytics.click(creative, slot);
        }
    });
});