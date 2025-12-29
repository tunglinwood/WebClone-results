(function (window, _shoprunner_com) {
  _shoprunner_com.calls.on_sign_in_click = function () {
    window.dataLayer.push({
      event: "shopRunnerClick",
      pageCategory: getPageCategory(),
      shopRunnerLink: "Sign In",
    });
    window.sr_UpdateMessages();
  };
  _shoprunner_com.calls.on_learn_more_click = function () {
    window.dataLayer.push({
      event: "shopRunnerClick",
      pageCategory: getPageCategory(),
      shopRunnerLink: "Sign Up",
    });
    window.sr_UpdateMessages();
  };
  _shoprunner_com.calls.on_ec_open = function () {
    window.dataLayer.push({
      event: "eeCheckoutOption",
      checkoutStep: "1",
      checkoutOption: "ShopRunner",
    });
    window.sr_UpdateMessages();
  };
})(window, _shoprunner_com);

function getPageCategory() {
  // return window.pageContext.title || "Content"; ###### this throws product name
  switch (window.Resources.PAGE_CATEGORY) {
    case "product-showincategory":
      return "Product Page";
    case "product-show":
      return "Product Page";
    case "search-show": {
      let params = new URL(document.location).searchParams;
      let q = params.get("q");
      if (q != null) {
        return "Search Results Page";
      }
      return "Product List Page";
    }
    case "home-show":
      return "Home Page";
    case "cart-show":
      return "Cart Page";
    case "cart-addtowishlist":
      return "Cart Page";
    case "customerservice-contactus":
      return "Contact Customer Care";
    case "customerservice-concierge":
      return "Ask An Expert";
    case "account-startregister":
      return "Account Creation";
    case "account-editprofile":
      return "My Account";
    case "address-list":
      return "My Account";
    case "paymentinstruments-list":
      return "My Account";
    case "wishlist-show":
      return "My Account";
    case "order-history":
      return "My Account";
    case "orderreplenishment-show":
      return "My Account";
    case "login-show":
      return "Account Registration";
    case "coshipping-start":
      return "Checkout";
    case "coshipping-singleshipping":
      return "Checkout";
    case "cobilling-start":
      return "Checkout";
    case "cobilling-billing":
      return "Checkout";
    case "search-showcontent":
      return "Site Search";
    case "giftcert-purchase":
      return "Gift Card Page";
    case "cocustomer-loginform":
      return "Customer Login";
    case "default-start":
      return "Home Page";
    case "search-brandify":
      return "Store Locator Page";
    case "sharedbeauty-start":
      return "ShareBeauty";
    case "cosummary-submit":
      return "Order Confirmation";
    case "cosinglepagecheckout-start":
      return "Checkout";
    default:
      return "Content";
  }
}
