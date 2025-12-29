'use strict';

const emailID = window.emailID;
const emailID_SHA1 = window.emailID_SHA1;

var gtCurPage = window.User.clickStream;
let customerNo = window.User.customerNo;
let userId = '';

if (window.User.isCustomerAuthenticated) {
    userId = window.User.id;
} else if (typeof orderCustomerNo !== 'undefined' && orderCustomerNo) {
    customerNo = orderCustomerNo;
}

if (gtCurPage == 'newsletter-optin' && orderConfirmation) {
    gtCurPage = 'cosummary-submit';
}

/**
 * Filters an object, removing properties with falsy values.
 * @param {Object} obj - The object to be filtered.
 * @returns {Object} The filtered object with non-falsy values.
 */
const filterObject = (obj) => {
    return Object.keys(obj).reduce((acc, key) => {
        if (obj[key]) {
            acc[key] = obj[key];
        }
        return acc;
    }, {});
};

/**
 * Filters an array, removing falsy values and empty objects, and returns a new array.
 * This function is used recursively by filterDt for array properties.
 * @param {Array} arr - The array to be filtered.
 * @returns {Array} The filtered array with non-falsy values and non-empty objects.
 */
const filterArrDt = arr => {
    return arr.reduce((acc, item) => {
        if (typeof item === 'object' && item !== null) {
            const filteredObject = filterObject(item);
            if (Object.keys(filteredObject).length > 0) {
                acc.push(filteredObject);
            }
        } else if (item) {
            acc.push(item);
        }
        return acc;
    }, []);
};

/**
 * Filters an object's properties based on their values. It removes properties with falsy values
 * and recursively filters array properties.
 * @param {Object} obj - The object to be filtered.
 * @returns {Object} The filtered object with non-falsy values and filtered arrays.
 */
const filterDt = (obj) => {
    return Object.keys(obj).reduce((acc, key) => {
        const value = obj[key];
        if (value) {
            acc[key] = Array.isArray(value) ? filterArrDt(value) : value;
        }
        return acc;
    }, {});
};

/**
 * Pushes an object to the global dataLayer after filtering out falsy values and empty objects.
 * This function ensures that only meaningful data is sent to the dataLayer for analytics.
 * @param {Object} data - The data object to be pushed to the dataLayer.
 */
const pushDtLayer = (data) => {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push(filterDt(data));
};

/**
 * Determines the category for search pages based on additional conditions.
 */
const determineSearchPageCategory = () => {
    if (document.body.classList.contains('offers-landing-page')) return 'Exclusive Offers';
    if (typeof searchItems !== 'undefined' && !searchItems.rs55) {
        return 'General Error';
    }
    
    if (sessionStorage.getItem('navlink') == 'footer > About the Brand') {
        return 'Brand';
    } else if (sessionStorage.getItem('navlink') == 'footer > Virtual Consultation') {
        return 'Consultation Tool';
    } else if (sessionStorage.getItem('navlink') == 'footer > Livestreams') {
        return 'Content';
    }

    return (typeof searchItems !== 'undefined' && searchItems.search) ? 'Site Search' : 'Product List Page';
};

/**
 * Determines the category based on the URL of the page for 'page-show' cases.
 */
const determinePageShowCategory = () => {
    const pageUrl = window.location.href;
    const pageMappings = [
        { keyword: 'customer-service.html', category: 'Customer Service' },
        { keyword: 'concierge-form.html', category: 'Ask An Expert' },
        { keyword: 'replenishment.html', category: 'Replenishment' },
        { keyword: 'privacy.html', category: 'Privacy Policy' },
        { keyword: 'terms.html', category: 'Terms and Condition' },
        { keyword: 'returns-and-exchanges.html', category: 'Returns and Exchange' },
        { keyword: 'staticcountryselect.html', category: 'Select Country' },
        { keyword: 'exclusive-online-offers.html', category: 'Exclusive Offers' },
    ];

    for (const mapping of pageMappings) {
        if (pageUrl.includes(mapping.keyword)) {
            return mapping.category;
        }
    }

    const pageContext = '${pageContext.title}';
    if (pageContext === 'Consultations') {
        return 'Consultation Tool';
    }

    return 'Content';
};

/**
 * Determines whether to categorize as 'Shipping' or 'Payment' based on conditions.
 */
const determineShippingOrPayment = () => {
    return basketConfirmation && basketConfirmation.noProductLineItems ? 'Payment' : 'Shipping';
}

/**
 * Determines whether to categorize as 'Payment' or 'Review' based on the presence of an error message.
 */
const determinePaymentOrReview = () => {
    return basketConfirmation && basketConfirmation.checkoutErrorMessage ? 'Payment' : 'Review';
}

/**
 * Determines whether to return 'Review' or an empty string based on the presence of an error message.
 */
const determineReviewOrEmpty = () => {
    if (basketConfirmation) {
        return basketConfirmation.checkoutErrorMessage ? 'Review' : '';
    }
    return '';
}

/**
 * Retrieves the page category based on the current page identifier.
 * This function maps various page identifiers to human-readable page category names.
 * @returns {string} The human-readable page category.
 */
const DtgetPageCategory = () => {
    const pageCategoryMap = {
        'product-showincategory': 'Product Page',
        'product-show': 'Product Page',
        'search-show': determineSearchPageCategory,
        'search-showcontent': 'Product List Page',
        'home-show': 'Home Page',
        'default-start': 'Home Page',
        'cart-show': 'Cart Page',
        'cart-addtowishlist': 'Cart Page',
        'customerservice-contactus': 'Contact Customer Service',
        'customerservice-concierge': 'Ask An Expert',
        'account-startregister': 'My Account',
        'account-editprofile': 'My Account',
        'beautystation-show': 'My Account',
        'address-list': 'My Account',
        'paymentinstruments-list': 'My Account',
        'wishlist-show': 'My Account',
        'order-history': 'My Account',
        'orderreplenishment-show': 'My Account',
        'login-show': 'Login Page',
        'cocustomer-start': 'Checkout',
		'cosinglepagecheckout-start': 'Checkout',
        'coshipping-start': 'Checkout',
        'coshipping-singleshipping': 'Checkout',
        'cobilling-start': 'Checkout',
        'cobilling-billing': 'Checkout',
        'cosummary-start': 'Checkout',
        'giftcert-purchase': 'Gift Card Page',
        'cocustomer-loginform': 'Customer Login',
        'login-checkorder': 'Check Your Order',
        'search-brandify': 'Store Locator',
        'cosummary-submit': 'Checkout',
        'afterpayredirect-placeorder': 'Checkout',
        'page-show': determinePageShowCategory,
        'customerservice-submit': 'Ask An Expert',
        'home-errornotfound': 'Error Page',
        'login-loginform': 'Login Page',
        'gatedlandingpage-show': 'Gated Landing Page',
    };

    // Default category for unrecognized or new page identifiers
    const defaultCategory = 'Content';

    // Retrieve the category or use a function to determine it
    const category = pageCategoryMap[gtCurPage];

    // For E-Gift card page from the Footer section needs to have a specific page category
    if ( gtCurPage === 'product-show' && sessionStorage.getItem('navlink') == 'footer > E-Gift Cards') {
        return 'Gift Card';
    }

    if (gtCurPage === 'fca-reactdev' && sessionStorage.getItem('navlink') == 'footer > 3-Minutes Skin Analysis') {
        return 'Consultation Tool';
    }

    return typeof category === 'function' ? category() : category || defaultCategory;
};

/**
 * Determines the subcategory of the current page based on its identifier.
 * This function maps various page identifiers to human-readable subcategory names.
 * Specific for checkout and cart page only
 * @returns {string} The determined subcategory.
 */
const CouponSubCategory = () => {
    const subCategoryMap = {
        'cart-show': 'Cart',
        'coshipping-start': determineShippingOrPayment,
        'coshipping-singleshipping': 'Payment',
        'cobilling-start': 'Payment',
        'cobilling-removegiftcertificate': 'Payment',
        'cobilling-billing': determinePaymentOrReview,
        'cosummary-submit': determineReviewOrEmpty,
        'account-editprofile': 'Profile',
        'beautystation-show': 'Profile',
        'address-list': 'Addresses',
        'paymentinstruments-list': 'Payment Methods',
        'wishlist-show': 'Saved For Later',
        'order-history': 'Order History',
        'orderreplenishment-show': 'Replenishment',
        'account-startregister': 'Create Account',
        'tutorial-show': 'Tutorial Page',
        'customerservice-showcontent': 'Customer Service'
    };

    // Retrieve the subcategory or use a function to determine it
    const subCategory = subCategoryMap[gtCurPage];

    return (typeof subCategory === 'function') ? subCategory() : (subCategory || '');
}

const DtgetPageSubcategory = () => {
    return window.pageContext.title || 'Content';
};

/**
 * Determines the language of the current page based on specific substrings in the URL.
 * This function maps URL substrings to corresponding languages and uses a more efficient search strategy.
 * @returns {string} The determined language.
 */
const DtgetLanguage = () => {
    const url = window.location.href.toLowerCase();
    const languageMap = {
        'zh.shiseido': 'Chinese',
        'es.shiseido': 'Spanish',
        'fr.shiseido': 'French',
        'fr-development.shiseido': 'French',
        'fr.staging.shiseido': 'French'
    };

    const foundLanguage = Object.entries(languageMap).find(([key]) => url.includes(key));

    return foundLanguage ? foundLanguage[1] : 'English';
};

/**
 * Retrieves the product category from the breadcrumb on the webpage.
 * Specific for PDP
 * @returns {string} The text content of the second breadcrumb element, representing the product category.
 */
const dtGetProductCategory = () => {
    return $('.breadcrumb .breadcrumb-element:eq(1)')
        .text()
        .trim();
};

/**
 * Retrieves the product subcategory from the breadcrumb on the webpage.
 * Specific for PDP
 * @returns {string} The text content of the third breadcrumb element, representing the product subcategory.
 */
const DtgetProductsubCategory = () => {
    return $('.breadcrumb .breadcrumb-element:eq(2)')
        .text()
        .trim();
};

const getCookie = (name) => {
    var re = new RegExp(name + '=([^;]+)');
    var value = re.exec(document.cookie);
    return value != null ? unescape(value[1]) : null;
}

const DtgetCountry = () => {
    var country = document.getElementById('websiteCountryCode').value;
    return country != '' ? country : 'US';
}

const dtGetError = () => {
    switch (DtgetPageCategory()) {
        case 'Checkout Page':
        case 'Cart Page':
            if (basketConfirmation != null) {
                return basketConfirmation.checkoutErrorMessage;
            }
            break;
        case 'General Error':
            return searchItems.error;
            break;
        case 'Error Page':
            return 'Page Not Found';
            break;
        default:
            break;
    }
};

const receiveMessage = event => {
    if (typeof event.data === 'object' && event.origin === 'https://hosted.where2getit.com') {
        pushDtLayer(event.data);
    }
};

const dtGetPage = () => {
    var url = window.location.href;
    var splittedurl = url.split('?');
    var page = splittedurl[0].split('/');
    return page[page.length - 1];
};

/**
 * Retrieves the type of external authentication used by the logged-in user.
 * @returns {string} The type of external authentication, such as 'Google', 'Facebook', 'Apple', or other.
 */
const getLoggedInUserAccountType = () => {
    const user = window.User;

    if (user.isExternallyAuthenticated === 'Social' && user.userAcountType) {
        const accountTypeMap = {
            'Google': 'Google',
            'Facebook': 'Facebook',
            'apple': 'Apple',
        };

        // Iterate through the accountTypeMap to find a matching account type
        for (const [key, value] of Object.entries(accountTypeMap)) {
            if (user.userAcountType.includes(key)) {
                return value;
            }
        }
    }

	return user.isExternallyAuthenticated;
};

function customizeBundleProduct(productCache) {
    let prodArr = [];
    let product = {};
    product.name = productCache.name;
    product.id = productCache.ID;
    product.productVariantID = productCache.ID;
    product.price = productCache.pricing.sale;
    product.brand = productCache.brand;
    product.productType = productCache.productType;
    product.category = productCache.catid;
    product.variant = productCache.size;
    product.productOutofStock = productCache.productOutOfStock;
    product.productNumReviews = productCache.productNumReviews;
    product.productStarRating = productCache.productStarRating;
    product.subcategory = productCache.subcategory;
    product.subsubcategory = productCache.subsubcategory;
    product.productColor = '';
    product.list = 'Bundle Page > Step 1';
    product.collectionName = productCache.brand;
    product.lastChance = productCache.lastChance;
    product.productLiveDate = productCache.productLiveDate;
    product.new = productCache.new;
    product.listType = sessionStorage.getItem('listType');
    product.listName = sessionStorage.getItem('listName');
    prodArr.push(product);

    return prodArr;
}

function getRecommendedProductStatus(productID){
    const recommendedProductFcaArr = getListTypeAndName();
    if(recommendedProductFcaArr != null && recommendedProductFcaArr && recommendedProductFcaArr.length >= 3 ){
        return recommendedProductFcaArr[2];
    } else {
	var recoProds= sessionStorage.getItem('recommendedproducts');
	if(recoProds != null && recoProds != '') {
		var storedRecommendedProduts = JSON.parse(recoProds);
	}
	if(storedRecommendedProduts != undefined && storedRecommendedProduts.length > 0) {
        if (storedRecommendedProduts.indexOf(productID) > -1) {
        	return 'recommended';
        } else {
        	return 'non-recommended';
        }
	} else {
		return 'non-recommended';
	}
}
}

function getListTypeAndName() {
    let listTypeNameArr = [];
    let url = decodeURI(window.location.href);
    if (url.split('?').length > 1) {
        let urlparam;
        if (url.split('?')[1].indexOf('&') > -1) {
            urlparam = url.split('?')[1].split('&');
            var length = urlparam.length;
            var  listTypeValue, listNameValue,recommendedProductFcaValue;
            for (var i = 0; i < length; i++) {
                var preftype = urlparam[i].indexOf('listType');
                var prefname = urlparam[i].indexOf('listName');
                var prefrecommededProduct = urlparam[i].indexOf('recommendedProductFCA');
                if (preftype > -1) {
                    listTypeValue = urlparam[i].split('=')[1];
                }
                if (prefname > -1) {
                    listNameValue = urlparam[i].split('=')[1];
                }
                if (prefrecommededProduct > -1) {
                    recommendedProductFcaValue = urlparam[i].split('=')[1];
                }
            }
            listTypeNameArr.push(listTypeValue);
            listTypeNameArr.push(listNameValue);
            listTypeNameArr.push(recommendedProductFcaValue);
        }
    }
    return listTypeNameArr;
}

function getRRProvider() {
    var rrFlag= document.getElementById('rrprovider').getAttribute('data-rr-provider');
    return rrFlag;
}

const getProductObject = (product, price, listTypeAndName, fromARRecommender = '') => {
    let listType = listTypeAndName[0] || '';
    let listName = listTypeAndName[1] || '';
    const productType = product.productType === 'e-Gift Card'
                        ? 'e-Gift Card' : product.bundle ? 'Bundle' : 'Product';

    if (fromARRecommender === 'true') {
        listType = 'My Account Recommender';
        listName = 'Replenishment Recommender';
    }

    listType && sessionStorage.setItem('listType', listType);
    listName && sessionStorage.setItem('listName', listName);
    
    return {
        id: product.variant ? product.masterID : product.ID,
        category: product.mainCategoryID,
        price: price,
        name: product.name,
        brand: product.brand,
        quantity: product.quantity,
        size: product.size,
        subCategory: product.subcategory,
        subSubCategory: product.subsubcategory,
        productAutoReplen: product.productautoreplenish,
        productOutOfStock: product.productOutOfStock,
        productColor: product.productColor,
        productType: productType,
        productVariantID: product.master ? product.defalutvariant : product.ID,
        collectionName: product.customBrand,
        productNumReviews: product.productNumReviews,
        productStarRating: product.productStarRating,
        recommendedProduct: getRecommendedProductStatus(product.ID),
        lastChance: product.lastChance,
        new: product.new,
        productLiveDate: product.productLiveDate,
        listType: listType,
        listName: listName,
    };
};

/** Trigger the following datalayers before gtm.js container  * */

// document ready
window.addEventListener('load', function() {
    // fire when coupon is added after page load.
    if (DtgetPageCategory() == 'Checkout Page') {
        var error = basketConfirmation.checkoutErrorMessage
            ? basketConfirmation.checkoutErrorMessage
            : $('.error-form')
                  .text()
                  .trim();
        var errormsgtype = '';
        if (error.indexOf('Payment') > -1) {
            errormsgtype = 'Payment';
        } else if (error.indexOf('email') > -1) {
            errormsgtype = 'Email';
        } else if (error.indexOf('Server') > -1) {
            errormsgtype = 'Server';
        }
        if (error) {
            pushDtLayer({
                checkoutErrorMessage: basketConfirmation.checkoutErrorMessage
                    ? basketConfirmation.checkoutErrorMessage
                    : $('.error-form')
                          .text()
                          .trim(),
                event: 'transactionError',
                pageSubCategory: CouponSubCategory(),
                pageCategory: 'Checkout Page',
                emailhash: emailID,
                emailHashTwo: emailID_SHA1,
                checkoutErrorType: errormsgtype,
            });
        }

        if ($('.gtpromochecker').length > 0) {
            if (!localStorage.getItem('couponvalidation')) {
                pushDtLayer({
                    productCoupon: $('.gtpromochecker').data('name'),
                    event: 'couponSubmission',
                    pageSubCategory: CouponSubCategory(),
                    pageCategory: DtgetPageCategory(),
                    emailhash: emailID,
                    emailHashTwo: emailID_SHA1,
                });
                localStorage.couponvalidation = true;
            }
        } else {
            localStorage.removeItem('couponvalidation');
        }
    }

    switch (gtCurPage) {
        case 'cart-show':
        case 'cart-addtowishlist':
            // fire when coupon is added after page load.
            if (
                $('.gtpromochecker').length > 0 &&
                $('.rowcoupons').length > 0 &&
                $('.rowcoupons .show-for-large .bonus-item')
                    .text()
                    .trim() == 'Applied'
            ) {
                if (!localStorage.getItem('couponvalidation')) {
                    pushDtLayer({
                        productCoupon: $('.gtpromochecker').data('name'),
                        event: 'couponSubmission',
                        pageSubCategory: CouponSubCategory(),
                        pageCategory: DtgetPageCategory(),
                        emailhash: emailID,
                        emailHashTwo: emailID_SHA1,
                    });
                    localStorage.couponvalidation = true;
                }
            } else if ($('.gtpromochecker').length > 0 && $('.rowcoupons').length == 0) {
                localStorage.couponvalidation = true;
            } else {
                localStorage.removeItem('couponvalidation');
            }
            break;
        case 'account-editprofile':
        case 'beautystation-show':
            // user loggedin
            if (window.User.isRegistered && !localStorage.getItem('uservalidation')) {
            	if (window.User.isExternallyAuthenticated == 'Social') {
            		pushDtLayer({
                        event: 'accountLogin',
                        userId: customerNo != null ? customerNo : null,
                        accountType: getLoggedInUserAccountType(),
                        pageSubCategory: 'Profile',
                        pageCategory: 'Account',                   
                        loginLocation: 'Logged in from Account',
                    });
                    localStorage.uservalidation = true;
            	} else if ($('.user-info-section.row.loggedin-magic-link').length > 0) {
                    pushDtLayer({
                        event: "accountLogin",
                        accountType: "Magic Link",
                        loginLocation: "Logged in from Account"
                    });
                } else {
            		pushDtLayer({
                        event: 'accountLogin',
                        userId: customerNo != null ? customerNo : null,
                        accountType: window.User.isExternallyAuthenticated,
                        pageSubCategory: 'Profile',
                        pageCategory: 'Account',
                        emailhash: emailID,
                        emailHashTwo: emailID_SHA1,
                        loginLocation: 'Logged in from Account',
                    });
                    localStorage.uservalidation = true;
            	}
            }

            // Account Registration
            if (window.Resources.ACCOUNT_REGISTRATION) {
                pushDtLayer({
                    event: 'accountCreation',
                    userId: customerNo != null ? customerNo : null,
                    accountType: window.User.isExternallyAuthenticated,
                    pageSubCategory: 'Profile',
                    pageCategory: 'Account',
                    emailhash: emailID,
                    emailHashTwo: emailID_SHA1,
                });
            }
            if (window.Resources.SOCIAL_ACCOUNT_REGISTRATION) {
            	pushDtLayer({
                    event: 'accountCreation',
                    userId: customerNo != null ? customerNo : null,
                    accountType: getLoggedInUserAccountType(),
                    pageSubCategory: 'Profile',
                    pageCategory: 'Account',
                    loginLocation: 'Logged in from Account',
                });
            }
            
            
            break;
        case 'cosinglepagecheckout-start':
            if ($('.spc-orderconfirmation-div.login-user.loggedin-magic-link').length > 0) {
                pushDtLayer({
                    event: "accountLogin",
                    accountType: "Magic Link",
                    loginLocation: "Logged in from Account"
                });
            } else if (window.Resources.SOCIAL_ACCOUNT_REGISTRATION) {
            	pushDtLayer({
                    event: 'accountCreation',
                    userId: customerNo != null ? customerNo : null,
                    accountType: getLoggedInUserAccountType(),
                    pageSubCategory: 'Login',
                    pageCategory: 'Checkout',
                    loginLocation: 'Checkout',
                });
            } else if (window.User.isRegistered && !localStorage.getItem('uservalidation')) {
            	pushDtLayer({
                    event: 'accountLogin',
                    userId: customerNo != null ? customerNo : null,
                    accountType: getLoggedInUserAccountType() == 'Regular' ? (customerNo != null ? 'Regular' : 'Guest') : getLoggedInUserAccountType(),
                    pageSubCategory: 'Login',
                    pageCategory: 'Checkout',
                    loginLocation: 'Checkout'
            	});
                localStorage.uservalidation = true;
            }
        	break;
        default:
            break;
    }
});

switch (gtCurPage) {
    case 'cart-show':
    case 'cart-addtowishlist':
        // car show data layer
        if (typeof basketConfirmation !== 'undefined' && basketConfirmation !== null) {
            pushDtLayer({
                checkoutErrorMessage: basketConfirmation.checkoutErrorMessage,
                giftWrapping: basketConfirmation.giftWrapping,
                pageSubCategory: 'Cart',
                funnelType: basketConfirmation.funnelType,
                eeAction: 'eeCheckout',
                checkoutStep: '1',
                pageCategory: 'Checkout',
                products: basketConfirmation.productLineItems,
                emailhash: emailID,
                emailHashTwo: emailID_SHA1,
            });
            if(basketConfirmation.coupons.length > 0){
                for(i= 0; i< basketConfirmation.coupons.length ;i++ ) {
                    pushDtLayer({
                        event: 'couponSubmission',
                        pageSubCategory: CouponSubCategory(),
                        pageCategory: DtgetPageCategory(),
                        productCoupon: basketConfirmation.coupons[i],
                        couponCode: basketConfirmation.coupons[i],
                        navigationLocationClicked: 'topmenu',
                    });
                }
            }
        }

        break;

    case 'cocustomer-loginform':
        if (typeof basketConfirmation != 'undefined' && basketConfirmation !== null) {
            pushDtLayer({
                checkoutErrorMessage: basketConfirmation.checkoutErrorMessage,
                giftWrapping: basketConfirmation.giftWrapping,
                pageSubCategory: 'Cart',
                funnelType: basketConfirmation.funnelType,
                eeAction: 'eeCheckout',
                checkoutStep: '2',
                productOrderType: basketConfirmation.productOrderType,
                pageCategory: 'Checkout',
                products: basketConfirmation.productLineItems,
            });
        }

        break;

    case 'cocustomer-start':
        // populate data layer for checkout login page
        if (typeof basketConfirmation !== 'undefined' && basketConfirmation !== null) {
            pushDtLayer({
                checkoutErrorMessage: basketConfirmation.checkoutErrorMessage,
                giftWrapping: basketConfirmation.giftWrapping,
                pageSubCategory: 'Checkout Login',
                funnelType: basketConfirmation.funnelType,
                eeAction: 'eeCheckout',
                checkoutStep: '2',
                pageCategory: 'Checkout',
                products: basketConfirmation.productLineItems,
                emailhash: emailID,
                emailHashTwo: emailID_SHA1,
            });
        }

        break;
    case 'coshipping-start':
        // populate data layer for shipping
        var checkoutStepVal = '3';
        var pageSubCategoryVal = 'Shipping';
        if (basketConfirmation.noProductLineItems == true) {
            checkoutStepVal = '4';
            pageSubCategoryVal = 'Billing';
        }
        if (typeof basketConfirmation !== 'undefined' && basketConfirmation !== null) {
            pushDtLayer({
                checkoutErrorMessage: basketConfirmation.checkoutErrorMessage,
                giftWrapping: basketConfirmation.giftWrapping,
                pageSubCategory: pageSubCategoryVal,
                funnelType: basketConfirmation.funnelType,
                eeAction: 'eeCheckout',
                checkoutStep: checkoutStepVal,
                pageCategory: 'Checkout',
                checkoutVersion: 'Legacy checkout',
                emailhash: emailID,
                emailHashTwo: emailID_SHA1,
                products: basketConfirmation.productLineItems,
            });
        }
        break;
    case 'cosinglepagecheckout-start':
        // populate data layer for OPC shipping
        let checkoutPageLoadStep = true;
        if (typeof spcCheckoutStep != 'undefined' && spcCheckoutStep == '4.0') {
            checkoutPageLoadStep = false;
        }
        var URLParams = window.location.search.substring(1).split('&');
        var isFourthStepPaypal = URLParams.includes('SPCPMRedirectUrlSteps=fourth') && basketConfirmation.paymentMethod.includes('PayPal');
        if (checkoutPageLoadStep && typeof basketConfirmation != 'undefined' && basketConfirmation !== null && !isFourthStepPaypal) {
            sessionStorage.setItem('checkoutVersionType', 'OPC');
            pushDtLayer({
                checkoutErrorMessage: basketConfirmation.checkoutErrorMessage,
                giftWrapping: basketConfirmation.giftWrapping,
                pageSubCategory: 'Shipping',
                funnelType: basketConfirmation.funnelType,
                eeAction: 'eeCheckout',
                checkoutStep: '3',
                productOrderType: basketConfirmation.productOrderType,
                pageCategory: 'Checkout',
                checkoutVersion: 'One page checkout',
                products: basketConfirmation.productLineItems,
                conversionLocation: window.metaCheckout,
            });
        } else if (isFourthStepPaypal) {
            if (checkoutPageLoadStep) {
                sessionStorage.setItem('checkoutVersionType', 'OPC');
                var couponCode = '';
                for (var i = 0; i < basketConfirmation.coupons.length; i++) {
                    if (basketConfirmation.coupons[i]) {
                        couponCode += basketConfirmation.coupons[i] + ',';
                    }
                }
                if (couponCode.length > 0) {
                    couponCode = couponCode.substr(0, couponCode.length - 1);
                }
                var pageUrl = '/checkout/order-review';

                if (User && User.locale != null && User.locale != undefined) {
                    if (User.locale == 'en_CA') {
                        pageUrl = '/ca/en/checkout/order-review';
                    } else if (User.locale == 'fr_CA') {
                        pageUrl = '/ca/fr/checkout/order-review';
                    }
                }
                pushDtLayer({
                    eeAction: 'eeCheckout',
                    event: 'virtualPageview',
                    page: pageUrl,
                    checkoutStep: '5',
                    funnelType: basketConfirmation.funnelType,
                    giftWrapping: basketConfirmation.giftWrapping,
                    checkoutErrorMessage: basketConfirmation.checkoutErrorMessage,
                    pageCategory: 'Checkout',
                    pageSubCategory: 'Review',
                    checkoutVersion: 'One page checkout',
                    couponCode: couponCode,
                    paymentType: basketConfirmation.paymentMethod.includes('PayPal') ? sessionStorage.getItem('PayPalSource') ? sessionStorage.getItem('PayPalSource'): basketConfirmation.paymentMethod.join("/"): basketConfirmation.paymentMethod.join("/"),
                    products: basketConfirmation.productLineItems,
                });
            }
        }
        break;
    case 'coshipping-singleshipping':
        // populate data layer for successful billing
        if (typeof basketConfirmation !== 'undefined' && basketConfirmation !== null) {
            pushDtLayer({
                checkoutErrorMessage: basketConfirmation.checkoutErrorMessage,
                giftWrapping: basketConfirmation.giftWrapping,
                pageSubCategory: 'Billing',
                funnelType: basketConfirmation.funnelType,
                eeAction: 'eeCheckout',
                checkoutStep: '4',
                pageCategory: 'Checkout',
                checkoutVersion: 'Legacy checkout',
                products: basketConfirmation.productLineItems,
                emailhash: emailID,
                emailHashTwo: emailID_SHA1,
            });
        }
        break;
    case 'cobilling-billing':
    case 'cobilling-start':
    case 'cosummary-start':
        // populate data layer for successful billing
        if (typeof basketConfirmation !== 'undefined' && basketConfirmation !== null) {
            pushDtLayer({
                checkoutErrorMessage: basketConfirmation.checkoutErrorMessage,
                giftWrapping: basketConfirmation.giftWrapping,
                pageSubCategory: 'Review',
                funnelType: basketConfirmation.funnelType,
                eeAction: 'eeCheckout',
                checkoutStep: '5',
                pageCategory: 'Checkout',
                checkoutVersion: 'Legacy checkout',
                paymentType: basketConfirmation.paymentMethod.includes('PayPal') ? sessionStorage.getItem('PayPalSource') ? sessionStorage.getItem('PayPalSource'): basketConfirmation.paymentMethod.join("/"): basketConfirmation.paymentMethod.join("/"),
                products: basketConfirmation.productLineItems,
                emailhash: emailID,
                emailHashTwo: emailID_SHA1,
            });
        }
        break;
    case 'cosummary-submit':
    case 'coplaceorder-submit':
    case 'afterpayredirect-placeorder':
    case 'cosummary-showconfirmation':
    case 'shoprunner-setupconfirmation':
    case 'flexredirect-submit':
        // populate data layer for sucessful transaction
        if (typeof orderConfirmation !== 'undefined') {
            var checkoutVersion;
            if (
                sessionStorage.getItem('checkoutVersionType') &&
                sessionStorage.getItem('checkoutVersionType') === 'OPC'
            ) {
                checkoutVersion = 'One Page Checkout';
            } else {
                checkoutVersion = 'Legacy Checkout';
            }

            var tansactionCouponCode = '';
            for (var i = 0; i < orderConfirmation.coupons.length; i++) {
                if (orderConfirmation.coupons[i]) {
                    tansactionCouponCode += orderConfirmation.coupons[i] + ',';
                }
            }
            if (tansactionCouponCode.length > 0) {
                tansactionCouponCode = tansactionCouponCode.substr(0, tansactionCouponCode.length - 1);
            }
            for (var i = 0; i < orderConfirmation.productLineItems.length; i++) {
                if(orderConfirmation.productLineItems[i].recommendedProduct != null && orderConfirmation.productLineItems[i].recommendedProduct && orderConfirmation.productLineItems[i].recommendedProduct.length < 1){
                    orderConfirmation.productLineItems[i].recommendedProduct = getRecommendedProductStatus(orderConfirmation.productLineItems[i].productVariantID);
                }
            }
            var paymentType = '';
            if (orderConfirmation.paymentMethod) {
                if (orderConfirmation.paymentMethod === 'AFTERPAY_PBI') {
                    paymentType = 'After Pay';
                } else if (orderConfirmation.paymentMethod == "ApplePay") {
                    paymentType = orderConfirmation.paymentMethod + sessionStorage.applePayLoc;
                } else if (orderConfirmation.paymentMethod === 'PayPal' && sessionStorage.getItem('PayPalSource')) {
                    paymentType = sessionStorage.getItem('PayPalSource');
                } else if(orderConfirmation.paymentMethod == 'FLEX') {
                    paymentType = 'Flex';
                } else {
                    paymentType = orderConfirmation.paymentMethod;
                }
            }
            // the push must be placed before the gtm.js container call
            pushDtLayer({
                transactionId: orderConfirmation.transactionId,
                transactionShipping: orderConfirmation.transactionShipping,
                transactionTotal: orderConfirmation.adjMerchandizeTotalNet,
                transactionCoupon: orderConfirmation.transactionCoupon,
                transactionTax: orderConfirmation.tax,
                currencyCode: orderConfirmation.currencyCode,
                transactionTotalWithoutCoupon: orderConfirmation.merchandizeTotalNet,
                giftWrapping: orderConfirmation.giftWrapping,
                pageSubCategory: 'Confirmation',
                checkoutVersion: checkoutVersion,
                funnelType: orderConfirmation.funnelType,
                paymentType: paymentType,
                shippingType: orderConfirmation.defaultShipping,
                pageCategory: 'Checkout',
                emailhash: emailID,
                emailHashTwo: emailID_SHA1,
                products: orderConfirmation.productLineItems,
                orderDiscount: orderConfirmation.orderDiscount,
                couponCode: tansactionCouponCode,
                conversionLocation: window.metaCheckout,
                orderType: orderConfirmation.orderType
            });
        }
        break;
        case 'search-show':
        case 'search-getsuggestions':
            if (typeof searchItems !== 'undefined' && searchItems.search) {
                pushDtLayer({
                    pageCategory:'Site Search',
                    cat55: 'Site Search',
                    kw55: searchItems.kw55,
                    emailhash: emailID,
                    emailHashTwo: emailID_SHA1,
                });

                pushDtLayer({
                    res55: searchItems.rs55,
                    pageCategory: 'Site Search',
                    emailhash: emailID,
                    emailHashTwo: emailID_SHA1,
                    kw55: searchItems.kw55,
                });
            }
        break;
    case 'product-showincategory':
    case 'product-show':
        // product detail page load page
        if (DtgetPageCategory() === 'Product Page' && !productCache.isCustomizableBundle) {
            const products = [];
            const isProductArray = Array.isArray(productCache);
            let listTypeAndName = getListTypeAndName() || [sessionStorage.getItem('listType'), sessionStorage.getItem('listName')];

            if (!listTypeAndName.length) {
                listTypeAndName = [sessionStorage.getItem('listType'), sessionStorage.getItem('listName')];
            }

            listTypeAndName = listTypeAndName.map(type => type && type.replaceAll('+', ' '));

            if (isProductArray) {
                productCache.forEach(product => {
                    if (product && product.pricing) {
                        const price = product.pricing.sale || product.pricing.minprice || '';
                        products.push(getProductObject(product, price, listTypeAndName));
                    }
                });
            } else {
                const price = productCache.pricing ? productCache.pricing.minprice : '';
                const fromARRecommender = sessionStorage.getItem('isFromARRecommeder');
                products.push(getProductObject(productCache, price, listTypeAndName, fromARRecommender));
            }

            pushDtLayer({
                eeAction: 'eeProductDetail',
                pageCategory: productCache.productType == 'e-Gift Card' ? 'Gift Card' : 'Product Page',
                products: products,
                siteLocation: "Product Page",
            });
        }

        /*CB-1 Point-39*/
        if (productCache.isCustomizableBundle) {
            let bundleProduct = customizeBundleProduct(productCache);
            pushDtLayer({
                eeAction: 'eeProductDetail',
                pageCategory: 'Product Page',
                products: bundleProduct,
                siteLocation: "Product Page",
            });
        }
        if (typeof $BV !== 'undefined') {
            $BV.configure('global', {
                events: {
                    submissionSubmitted: function(data) {
                        // NEW Request fix for submit question in PDP
                        if ($(".bv-submission-button-submit:contains('Post Question')").length > 0) {
                            pushDtLayer({
                                page: dtGetPage(),
                                event: 'submitQuestion',
                                productCategory: dtGetProductCategory(),
                                question: $('#bv-textarea-field-questionsummary').val(),
                                productName: productCache.name,
                                pageSubCategory: 'Ask a Question',
                                pageCategory: 'Product Page',
                                emailhash: emailID,
                                emailHashTwo: emailID_SHA1,
                            });
                        }
                        // NEW Request fix for submit review in PDP
                        if ($(".bv-submission-button-submit:contains('Post Review')").length > 0) {
                            pushDtLayer({
                                event: 'submitReview',
                                productCategory: dtGetProductCategory(),
                                productSubCategory: DtgetProductsubCategory(),
                                pageSubCategory: 'Reviews',
                                productName: productCache.name,
                                pageCategory: 'Product Page',
                                productId: data.Id,
                                emailhash: emailID,
                                emailHashTwo: emailID_SHA1,
                            });
                        }
                    },
                },
            });
        }
        break;
    case 'search-brandify':
        pushDtLayer({
            cat55: 'Store Locator',
            pageCategory: 'Store Locator',
            emailhash: emailID,
            emailHashTwo: emailID_SHA1,
            kw55: kw55,
        });
        window.addEventListener('message', receiveMessage);
        break;
    case 'giftcert-purchase':
        if (DtgetPageCategory() == 'Gift Card Page') {
            if (typeof productCache !== 'undefined') {
                if (productCache.productType == 'Gift Card') {
                    var products = new Array();
                    let prod = {
                        id: 'Gift Card',
                        productVariantID: 'Gift Card - ' + productCache.giftCardName,
                        category: 'Gift Card',
                        price: productCache.giftCardPrice,
                        name: 'Gift Card',
                        brand: productCache.brand,
                        quantity: 1,
                        subCategory: 'Gift Card',
                        productType: productCache.productType,
                        lastChance : productCache.lastChance,
                        productLiveDate : productCache.productLiveDate,
                        listType: sessionStorage.getItem('listType'),
                        listName: sessionStorage.getItem('listName'),
                    };
                    prod.new = productCache.new;
                    products.push(prod);
                    pushDtLayer({
                        eeAction: 'eeProductDetail',
                        event: 'eeProductDetail',
                        pageCategory: 'Gift Card Page',
                        emailhash: emailID,
                        emailHashTwo: emailID_SHA1,
                        products: products,
                    });
                }
            }
        }
        break;
    default:
        break;
}

// Navigation click
if (typeof searchItems !== 'undefined') {
    if (searchItems.error === 'Page Not Found') {
        pushDtLayer({
            userId: customerNo != null ? customerNo : null,
            language: DtgetLanguage(),
            websiteCountry: DtgetCountry(),
            pageCategory: 'Error Page',
            pageSubCategory: '',
            navigationLinkClicked: sessionStorage.getItem('navlink') ? '1' : '0',
            navigationLinkNameClicked: sessionStorage.getItem('navlink'),
            navigationLocationClicked: sessionStorage.getItem('menuloc'),
            pageError: searchItems.error,
            emailhash: emailID,
            emailHashTwo: emailID_SHA1,
            dropDown: '',
            filterChoice: '',
            productUpdate: sessionStorage.getItem('productUpdate') ? '1' : '0',
        });
    } else if (DtgetPageCategory() == 'Product List Page') {
        if (
            searchItems.lastclk == 'account-editprofile' ||
            searchItems.lastclk == 'address-list' ||
            searchItems.lastclk == 'paymentinstruments-list' ||
            searchItems.lastclk == 'wishlist-show' ||
            searchItems.lastclk == 'order-history' ||
            searchItems.lastclk == 'orderreplenishment-show' ||
            searchItems.lastclk == 'customerservice-contactus'
        ) {
            pushDtLayer({
                userId: customerNo != null ? customerNo : null,
                language: DtgetLanguage(),
                websiteCountry: DtgetCountry(),
                pageCategory: DtgetPageCategory(),
                pageSubCategory: CouponSubCategory(),
                navigationLinkClicked: getCookie('navdata') ? '1' : '0',
                navigationLinkNameClicked: sessionStorage.getItem('navlink')
                    ? sessionStorage.getItem('navlink')
                    : getCookie('navdata'),
                navigationLocationClicked: 'topmenu',
                pageError: dtGetError(),
                dropDown: '',
                emailhash: emailID,
                emailHashTwo: emailID_SHA1,
                filterChoice: '',
                productUpdate: sessionStorage.getItem('productUpdate') ? '1' : '0',
            });
        } else {
            pushDtLayer({
                navigationLinkClicked: sessionStorage.getItem('navlink') ? '1' : '0',
                navigationLocationClicked: sessionStorage.getItem('menuloc'),
                websiteCountry: DtgetCountry(),
                userId: customerNo ? customerNo : '',
                navigationLinkNameClicked: sessionStorage.getItem('navlink'),
                language: DtgetLanguage(),
                pageSubCategory: CouponSubCategory(),
                pageCategory: DtgetPageCategory(),
                emailAddress: emailAddress ? emailAddress : '',
            });
        }
    } else if (gtCurPage == 'customerservice-contactus') {
        pushDtLayer({
            userId: customerNo != null ? customerNo : null,
            language: DtgetLanguage(),
            websiteCountry: DtgetCountry(),
            pageCategory: DtgetPageCategory(),
            pageSubCategory: CouponSubCategory(),
            navigationLinkClicked: '0',
            emailhash: emailID,
            emailHashTwo: emailID_SHA1,
            navigationLinkNameClicked: '',
            navigationLocationClicked: '',
            pageError: dtGetError(),
            dropDown: '',
            filterChoice: '',
            productUpdate: '0',
        });
    } else if (gtCurPage == 'account-editprofile') {
        if (sessionStorage.getItem('navlink') != 'Profile') {
            pushDtLayer({
                userId: customerNo != null ? customerNo : null,
                language: DtgetLanguage(),
                websiteCountry: DtgetCountry(),
                pageCategory: DtgetPageCategory(),
                pageSubCategory: CouponSubCategory(),
                navigationLinkClicked: '0',
                navigationLinkNameClicked: '',
                navigationLocationClicked: '',
                emailhash: emailID,
                emailHashTwo: emailID_SHA1,
                pageError: dtGetError(),
                dropDown: '',
                filterChoice: '',
                productUpdate: '0',
            });
        } else {
            pushDtLayer({
                userId: customerNo != null ? customerNo : null,
                language: DtgetLanguage(),
                websiteCountry: DtgetCountry(),
                pageCategory: DtgetPageCategory(),
                pageSubCategory: CouponSubCategory(),
                navigationLinkClicked: sessionStorage.getItem('navlink') ? '1' : '0',
                navigationLinkNameClicked: sessionStorage.getItem('navlink'),
                navigationLocationClicked: sessionStorage.getItem('menuloc'),
                pageError: dtGetError(),
                dropDown: '',
                emailhash: emailID,
                emailHashTwo: emailID_SHA1,
                filterChoice: '',
                productUpdate: sessionStorage.getItem('productUpdate') ? '1' : '0',
            });
        }
    } else {
        pushDtLayer({
            navigationLinkClicked: sessionStorage.getItem('navlink') ? '1' : '0',
            navigationLocationClicked: sessionStorage.getItem('menuloc'),
            websiteCountry: DtgetCountry(),
            userId: customerNo ? customerNo : '',
            navigationLinkNameClicked: sessionStorage.getItem('navlink'),
            language: DtgetLanguage(),
            pageSubCategory: CouponSubCategory(),
            pageCategory: DtgetPageCategory(),
            emailAddress: emailAddress ? emailAddress : '',
        });
    }
} else if (DtgetPageCategory() == 'Product List Page') {
    if (typeof searchItems !== 'undefined' &&
        (searchItems.lastclk == 'account-editprofile' ||
        searchItems.lastclk == 'address-list' ||
        searchItems.lastclk == 'paymentinstruments-list' ||
        searchItems.lastclk == 'wishlist-show' ||
        searchItems.lastclk == 'order-history' ||
        searchItems.lastclk == 'orderreplenishment-show' ||
        searchItems.lastclk == 'customerservice-contactus')
    ) {
        pushDtLayer({
            userId: customerNo != null ? customerNo : null,
            language: DtgetLanguage(),
            websiteCountry: DtgetCountry(),
            pageCategory: DtgetPageCategory(),
            emailhash: emailID,
            emailHashTwo: emailID_SHA1,
            pageSubCategory: CouponSubCategory(),
            navigationLinkClicked: getCookie('navdata') ? '1' : '0',
            navigationLinkNameClicked: sessionStorage.getItem('navlink')
                ? sessionStorage.getItem('navlink')
                : getCookie('navdata'),
            navigationLocationClicked: 'topmenu',
            pageError: dtGetError(),
            dropDown: '',
            filterChoice: '',
            productUpdate: sessionStorage.getItem('productUpdate') ? '1' : '0',
        });
    } else {
        pushDtLayer({
            userId: customerNo != null ? customerNo : null,
            language: DtgetLanguage(),
            websiteCountry: DtgetCountry(),
            pageCategory: DtgetPageCategory(),
            emailhash: emailID,
            emailHashTwo: emailID_SHA1,
            pageSubCategory: CouponSubCategory(),
            navigationLinkClicked: sessionStorage.getItem('navlink') ? '1' : '0',
            navigationLinkNameClicked: sessionStorage.getItem('navlink'),
            navigationLocationClicked: sessionStorage.getItem('menuloc'),
            pageError: dtGetError(),
            dropDown: '',
            filterChoice: '',
            productUpdate: sessionStorage.getItem('productUpdate') ? '1' : '0',
        });
    }
} else if (gtCurPage == 'customerservice-contactus') {
    pushDtLayer({
        userId: customerNo != null ? customerNo : null,
        language: DtgetLanguage(),
        websiteCountry: DtgetCountry(),
        pageCategory: DtgetPageCategory(),
        pageSubCategory: CouponSubCategory(),
        navigationLinkClicked: '0',
        emailhash: emailID,
        emailHashTwo: emailID_SHA1,
        navigationLinkNameClicked: '',
        navigationLocationClicked: '',
        pageError: dtGetError(),
        dropDown: '',
        filterChoice: '',
        productUpdate: '0',
    });
} else if (gtCurPage == 'account-editprofile') {
    if (sessionStorage.getItem('navlink') != 'Profile') {
        pushDtLayer({
            userId: customerNo != null ? customerNo : null,
            language: DtgetLanguage(),
            websiteCountry: DtgetCountry(),
            pageCategory: DtgetPageCategory(),
            pageSubCategory: CouponSubCategory(),
            navigationLinkClicked: '0',
            emailhash: emailID,
            emailHashTwo: emailID_SHA1,
            navigationLinkNameClicked: '',
            navigationLocationClicked: '',
            pageError: dtGetError(),
            dropDown: '',
            filterChoice: '',
            productUpdate: '0',
        });
    } else {
        pushDtLayer({
            userId: customerNo != null ? customerNo : null,
            language: DtgetLanguage(),
            websiteCountry: DtgetCountry(),
            pageCategory: DtgetPageCategory(),
            pageSubCategory: CouponSubCategory(),
            navigationLinkClicked: sessionStorage.getItem('navlink') ? '1' : '0',
            emailhash: emailID,
            emailHashTwo: emailID_SHA1,
            navigationLinkNameClicked: sessionStorage.getItem('navlink'),
            navigationLocationClicked: sessionStorage.getItem('menuloc'),
            pageError: dtGetError(),
            dropDown: '',
            filterChoice: '',
            productUpdate: sessionStorage.getItem('productUpdate') ? '1' : '0',
        });
    }
} else {
    pushDtLayer({
        navigationLinkClicked: sessionStorage.getItem('navlink') ? '1' : '0',
        navigationLocationClicked: sessionStorage.getItem('menuloc'),
        websiteCountry: DtgetCountry(),
        userId: customerNo ? customerNo : '',
        navigationLinkNameClicked: sessionStorage.getItem('navlink'),
        language: DtgetLanguage(),
        pageSubCategory: CouponSubCategory(),
        pageCategory: DtgetPageCategory(),
        emailAddress: emailAddress ? emailAddress : '',
    });
}

sessionStorage.setItem('navlink', '');
sessionStorage.setItem('menuloc', '');
sessionStorage.setItem('productUpdate', '');
sessionStorage.setItem('userid', userId);
sessionStorage.setItem('languange', DtgetLanguage());
sessionStorage.setItem('webCountry', DtgetCountry());