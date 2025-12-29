(function($, IHG){

    /**
     * jQuery on-screen method to return back if element is in viewable screen
     */
    $.fn.is_on_screen = function () {

        var win = $(window);

        var viewport = {
            top: win.scrollTop(),
            left: win.scrollLeft()
        };

        viewport.right = viewport.left + win.width();
        viewport.bottom = viewport.top + win.height() - 100;

        var bounds = this.offset();
        bounds.right = bounds.left + this.outerWidth();
        bounds.bottom = bounds.top + this.outerHeight() - 100;

        return (!(viewport.right < bounds.left || viewport.left > bounds.right || viewport.bottom < bounds.top || viewport.top > bounds.bottom));
    };

    /*****
     * RESOPTIONS START
     * this iife is to support legacy pages with the new kernal component
     * heavily deprecated and at some point when all brands have been converted to kernal this can be removed
     * *****/
    (function(){
        var options,
            bookingcomponent = document.querySelector('.booking-component');

        if (!bookingcomponent) {
            console.log('Logging: MESSAGE RECEIVED... Eating all cookies complete');
            return;
        }

        function ResOptionsFunc(obj) {
            var showRooms = obj.search.hasOwnProperty('rooms');

            return {
                "searchConfig": {
                    "type": obj.search.behavior.toLowerCase(),
                    "places": [],
                    "fieldLabel1": "Country", // used in /ui/src/main/content/jcr_root/static/ihg/staybridge/components/resmodule/js/resmodule-home.js
                    "fieldLabel2": "Destination"
                },
                "dateConfig": {
                    "dateRequired": obj.search.dates.isRequired,
                    "minStay": obj.search.dates.minStay,
                    "maxStay": obj.search.dates.maxStay
                },
                "roomConfig": {
                    "showRooms": showRooms,
                    "maxRooms": obj.search.rooms.max
                },
                "rateConfig": {
                    "showRatePref": obj.search.rates.isHidden,
                    "rateCodes": "",
                    "marketingMode": false,
                    "optionalRateCodes": obj.search.rates.additionalRates,
                    "requiredRateCodes": ""
                },
                "otherConfig": {
                    "showCorpID": !obj.search.corporateId.isHidden,
                    "showIATA": !obj.search.iata.isHidden,
                    "showAdultChild": true,
                    "showStrikeThrough": false,
                    "sortOrder": "sDD",
                    "hidedesktoptabs": false
                }
            };
        }

        options = ResOptionsFunc(window.getBehaviorConfig());
        window.resOptions = options;
    })();
    /*****
    * RESOPTIONS END
    *****/

    /**
     * BOOKING
     * Logic to ONLY control the mobile sticky footer of BOOKNOW, the navigation BOOKNOW button, and to some exception of content #booknow cta's
     * Does nothing else to effect the Booking component itself
     * @type {{init: init}}
     */
    var Booking = (function() {
        var bookNowButton = $(".nav-booknowbutton", ".calltoaction");
        if (bookNowButton.length == 0) {
            bookNowButton = $(".booknow", ".brandNavContainer");
        }
        var component = $(".booking-component"),
            reservationFooter = component.siblings(".ihg-bookingclient-footer"),
            primaryNavigation = $("#primary-nav"),
            xfPrimaryNavigation = $('#xf-primary-nav').closest('.responsivegrid').length > 0 ? $('#xf-primary-nav').closest('.responsivegrid') : undefined,
            utilityNav = $(".uhf_header_utility_bar"),
            primaryNavigationMobile = $(".cmp-navigation"),
            headerWrapper = $("#uhf_headerWrapper"),
            $document = $(document);

        var bcsContainer = $('.bookingcomponent').parent();
        if (bcsContainer.length > 0) {
            if (bcsContainer.attr('class').trim() === 'cmp-container') {
                bcsContainer.css('overflow', 'visible');
            }
        }
        // ! no majik numbers !
        var mobileViewPort = 991,
            offset = 75;    
        var compHeight;
        var componentIsHidden = function componentIsHidden () {
            return $(".booking-component").is(":hidden");
        };
        var searchModalIsHidden = true;
        var searchModalIsHiddenElement = document.getElementsByClassName("search-modal-layout")[0];
        var bodyShots = function bodyShots () {
            function padBody() {
                var footerHeight = reservationFooter.outerHeight();

                if (window.innerWidth <= mobileViewPort) {
                    $("body").css("paddingBottom", footerHeight);
                } else {
                    $("body").css("paddingBottom", 0);
                }
            }

            $(window).on("load resize scroll ratesloaded", function(evt) {
                var bookComp = $(".booking-component");
                searchModalIsHidden = true;
                searchModalIsHiddenElement = document.getElementsByClassName("search-modal-layout")[0];
                if(searchModalIsHiddenElement !=null) {
                    searchModalIsHidden = searchModalIsHiddenElement.getAttribute('hidden')!=null;
                }
                if (window.innerWidth <= mobileViewPort) {
                    padBody();
                    if (!componentIsHidden()) {
                        if (bookComp.is_on_screen() || !searchModalIsHidden) {
                            reservationFooter.hide();
                            if(!searchModalIsHidden) {
                                headerWrapper.hide();
                            }
                        } else {
                            reservationFooter.show();
                            if(searchModalIsHidden) {
                                headerWrapper.show();
                            }
                        }
                    } else {
						reservationFooter.show();
						if(searchModalIsHidden) {
                            headerWrapper.show();
                        }
                    }
                    $document.trigger('xfbooknowshow');
                } else if (reservationFooter.is(":visible")) {
                    padBody();
                    reservationFooter.hide();
                     $document.trigger('xfbooknowshow');
                }
            });
        };

        var manageBookButton = function manageBookButton () {
            window.addEventListener(
                "load",
                function() {
                    searchModalIsHidden = true;
                    searchModalIsHiddenElement = document.getElementsByClassName("search-modal-layout")[0];
                    if(searchModalIsHiddenElement !=null) {
                        searchModalIsHidden = searchModalIsHiddenElement.getAttribute('hidden')!=null;
                    }
                    var bookComponent = $(".booking-component");
                    compHeight = bookComponent.height();
					if (window.innerWidth > mobileViewPort) {
                        if (!componentIsHidden()) {
                            if (bookComponent.is_on_screen()) {
                                $document.trigger('xfbooknowhide');
                                bookNowButton.hide().removeClass("show");
                            }
                            else
                            {
                               $document.trigger('xfbooknowshow');
                               bookNowButton.show().addClass("show");
                            }
                        } else {
								$document.trigger('xfbooknowshow');
                               bookNowButton.show().addClass("show");
                        }
                    }
                    if (window.innerWidth <= mobileViewPort) {
                        if (!componentIsHidden()) {
                        	if (bookComponent.is_on_screen() || !searchModalIsHidden) {
                            	reservationFooter.hide();
                                if(!searchModalIsHidden) {
                                    headerWrapper.hide();
                                }
                        	} else {
                            	reservationFooter.show();
                            	if(searchModalIsHidden) {
                                    headerWrapper.show();
                                }
                        	}
                        } else {
							reservationFooter.show();
							if(searchModalIsHidden) {
                                headerWrapper.show();
                            }
                        }
                    }
                },
                false
            );

            // just to find out if we should show or hide the button as component is in view
            $(window).on("load scroll", function() {
                component = $(".booking-component");
                searchModalIsHidden = true;
                searchModalIsHiddenElement = document.getElementsByClassName("search-modal-layout")[0];
                if(searchModalIsHiddenElement !=null) {
                    searchModalIsHidden = searchModalIsHiddenElement.getAttribute('hidden')!=null;
                }
                var componentSpace =
                        component.offset().top + compHeight,
                    scrollPosition = window.scrollY || window.pageYOffset;

                if (window.innerWidth > mobileViewPort) {
                    // desktop viewport
                    reservationFooter.hide();
                    componentSpace = componentSpace - offset;

                    if (
                        scrollPosition >= componentSpace ||
                        scrollPosition + window.innerHeight <
                        component.offset().top
                    ) {
                        $document.trigger('xfbooknowshow');
                        bookNowButton.show().addClass("show");
                    } else {
                        if (!componentIsHidden()) {
                            if (component.is_on_screen()) {
                                $document.trigger('xfbooknowhide');
                                bookNowButton.hide().removeClass("show");
                            } else {
                                $document.trigger('xfbooknowshow');
                                bookNowButton.show().addClass("show");
                            }
                        }
                    }

                    if (scrollPosition == 0 && componentIsHidden()) {
                        $document.trigger('xfbooknowshow');
                        bookNowButton.show().addClass("show");
                    }
                } else {
                    // mobile viewport
                    bookNowButton.hide().removeClass("show");
                    $document.trigger('xfbooknowhide');
                    if (
                        scrollPosition > componentSpace  ||
                        scrollPosition + window.innerHeight <
                        component.offset().top
                    ) {
                        reservationFooter.show();
                        if (componentIsHidden()) {
                            component.hide();
                        }
                        if(searchModalIsHidden) {
                            headerWrapper.show();
                        }
                    } else {
                        if (!componentIsHidden() || !searchModalIsHidden) {
                            reservationFooter.hide();
                            if(!searchModalIsHidden && componentIsHidden()) {
                                headerWrapper.hide();
                            }
                            else {
                                headerWrapper.show();
                            }
                        }
                    }
                }
            });
        };

        var bindBookHandler = function bindBookHandler () {
            // sticky header
            var uhfHeaderId = $('#uhf_headerWrapper');
            let variationPrimaryNav = $('#header-variations-container');
            $(document).on("click", ".brandNavContainer .booknow, .brandNavContainer .booknow span, .booknow .content .tile-desc .link, #booknow .primary, #booknow .cmp-button, .nav-booknowbutton .cmp-button",
                function (e) {
                    if (!componentIsHidden()) {
                        if (window.innerWidth > mobileViewPort) {
                            e.preventDefault();
                            component = $(".booking-component");
                            if (variationPrimaryNav &&  variationPrimaryNav.length > 0) {
                                xfPrimaryNavigation = variationPrimaryNav[0];
                            }

                            var navHeight = typeof xfPrimaryNavigation !== 'undefined' ? (typeof xfPrimaryNavigation.outerHeight === 'function' ? xfPrimaryNavigation.outerHeight() : xfPrimaryNavigation.offsetHeight || 0) :  primaryNavigation.height();
                            const grid = component.closest('.responsivegrid');
                            const gridHeight = (grid && grid.length) ? grid.outerHeight() : 0;

                            $("html, body").animate({
                                scrollTop: component.offset().top - (navHeight + utilityNav.height() + gridHeight)
                            }, "slow");
                        }
                    } else {
                        if (window.innerWidth > mobileViewPort) {
                            e.preventDefault();
                            component = $(".booking-component");
                            if (variationPrimaryNav &&  variationPrimaryNav.length > 0) {
                                xfPrimaryNavigation = variationPrimaryNav[0];
                            }
                            var navHeight = typeof xfPrimaryNavigation !== 'undefined' ? (typeof xfPrimaryNavigation.outerHeight === 'function' ? xfPrimaryNavigation.outerHeight() : xfPrimaryNavigation.offsetHeight || 0) :  primaryNavigation.height();
                            var componentSpace = component.offset().top + component.height() - (navHeight + utilityNav.height());
                            var scrollPosition = window.scrollY || window.pageYOffset;
                            if (scrollPosition > componentSpace || scrollPosition < component.offset().top + window.innerHeight) {
                                component.slideDown(400);
                                $("html, body").animate({
                                    scrollTop: component.offset().top - (navHeight + offset)
                                }, "slow");
                            }
                        }
                    }
                }
            );

            $(document).on("click", ".booknow .content .tile-desc .link, #booknow .cmp-button", function() {
                component = $(".booking-component");
                if (window.innerWidth <= mobileViewPort) {
                    component.slideDown(400);

                    $("html, body").animate({
                        scrollTop: component.offset().top - primaryNavigationMobile.height()
                    }, "slow");
                }
            });
            $(document).on("click", ".ihg-bookingclient-footer", function () {
                var componentBCS = $(".booking-component");
                var bcsMobileView = $('#consolidate-search-mobile');
                var mobileSVP = 767;
                if (window.innerWidth <= mobileSVP && bcsMobileView.length && uhfHeaderId.length) {
                    componentBCS.css('display', 'block');
                    bcsMobileView.trigger("click");
                    uhfHeaderId.css('z-index', '0');
                } else {
                    var offsetTop = primaryNavigationMobile?.height() || 0;
                    componentBCS.slideDown(400);
                    $("html, body").animate({
                        scrollTop: componentBCS.offset().top - offsetTop
                    }, "slow");
                }
            });
                // Revert back z-index for UHF when clicked on back button of Booking component 
            $(document).on("click", ".cta-go-back", function () {
                        uhfHeaderId.css('z-index', 'initial');
                    });
        };

        var init = function init () {
            manageBookButton();
            bindBookHandler();
            bodyShots();
        };

        return { init: init };
    })();

    // assign Components to within IHG namespace
    IHG.Components = IHG.Components || {};

    // assign booking object over to components
    Object.assign(IHG.Components, { Booking: Booking });

    IHG.Components.Booking.init();

})(jQuery || $, window.IHG = window.IHG || {}, undefined);
