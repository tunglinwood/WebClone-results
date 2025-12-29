(function () {
  const style = `
    @font-face {
      font-family: forma-djr-micro;
      src: url(https://www.hp.com/etc.clientlibs/HPIT-AEM-GLOBALNAV/clientlibs-globalnav/clientlibs-fonts/clientlib-hf-fontface-core/resources/fonts/FormaDJRUI.woff2) format("woff2"),url(https://www.hp.com/etc.clientlibs/HPIT-AEM-GLOBALNAV/clientlibs-globalnav/clientlibs-fonts/clientlib-hf-fontface-core/resources/fonts/FormaDJRUI.woff) format("woff")
    }
    @font-face {
      font-family: aemHPIcons;
      src: url(https://www.hp.com/etc.clientlibs/HPIT-AEM-GLOBALNAV/clientlibs-globalnav/clientlib-hpi-hf-forma-css/resources/fonts/latest_icons.woff) format("woff")
    }

    .privacy-nb * {
      font-family: forma-djr-micro,Arial;
      font-size: 14px;
      line-height: 1.29;
      color: #191919;
    }
    .privacy-nb {
      min-height: 50px;
      background: #E6E6E6;
      margin: 0px 0px 0px 0px;
      padding: 0px 0 0px 0;
      position: sticky;
      z-index: 19;
      top: 0;
    }
    .privacy-nb a:not(.c-button-link) {
      color: inherit;
      text-decoration: underline !important;
      outline: none
    }
    .privacy-nb a:focus,
    .privacy-nb a:hover {
      color: inherit;
      background: rgba(0,0,0,.1);
    }
    .privacy-notice-wrapper div,
    .privacy-notice-wrapper p{
      margin: 0;
      padding: 0;
    }
    .privacy-notice-wrapper > div{
      width: 100%;
      display: flex;
      justify-content: space-between;
    }
    .privacy-nb .mobile {
      display:none;
    }

    .privacy-nb .c-button-link:before{
      box-sizing: border-box;
    }

    .privacy-nb .c-button-link {
        display: flex;
        width: 29px;
        height: 30px;
        font-size: 0;
        margin: auto 0;
        padding: 0;
    }

    .privacy-nb .c-button-link,
    .privacy-nb .c-button-link:hover{
        color: #000000;
    }
    .privacy-nb .c-button-link:focus{
      outline: 3px solid #bbd8fc;
    }
    .privacy-nb .c-button-link:before {
        font-family: "aemHPIcons";
        font-size: 13px;
        content: "\\e992";
        padding: 6px;
        border: 1px solid #000000;
    }

    .privacy-notice-wrapper{
      display: flex;
      justify-content: space-between;
      margin: 0 auto;
      max-width: 1280px;
      min-height: inherit;
      padding: 0 30px;
      position: relative;
      width: 100%;
    }
    @media screen and (max-width:719px) {
      .privacy-notice-wrapper{
        padding: 0 20px;
      }
      .privacy-nb .desktop {
        display: none;
      }
      .privacy-nb .mobile {
        display: flex;
      }
    }
    .privacy-notice-wrapper p {
      width: 83%;
      min-height: 48px;
      height: auto;
      padding-top: 16px;
      padding-bottom: 12px;
    }

    @media (min-width: 720px){
      .privacy-notice-wrapper p {
        width: 93%;
      }
    }

    @media (min-width: 1280px){
      .privacy-notice-wrapper p {
        width: 93%;
      }
    }
  `;
  const oddCountries = [
    'emea_middle_east',
    'emea_africa',
    'lamerica_nsc_cnt_amer',
    'lamerica_nsc_carib',
    'emea_europe',
  ];
  const scriptRef = document.currentScript;
  const dom = '<div class="desktop"></div> <div class="mobile"></div>';
  const privacyBannerSeen = localStorage.getItem('privacyBannerSeen');

  const privacyBanner = document.createElement('div');
  const privacyBannerWrapper = document.createElement('div');
  const privacyBannerStyle = document.createElement('style');
  let translations;

  privacyBanner.classList.add('privacy-nb');
  privacyBannerWrapper.classList.add('privacy-notice-wrapper');
  privacyBannerWrapper.innerHTML = dom;
  privacyBannerStyle.innerHTML = style;
  privacyBanner.appendChild(privacyBannerWrapper);
  privacyBannerWrapper.appendChild(privacyBannerStyle);

  function fetchTranslations() {
    const path = '/content/dam/hpit-aem-globalnav/hp-graybanner/translations.json';
    const isDev = location.origin.match('publish|author|localhost') ? true : false;
    const host = isDev ? location.origin : 'https://www.hp.com';

    fetch(host + path)
      .then((response) => {
        if (!response.ok) console.error('Unable to fetch translation');
        return response.json();
      })
      .then((data) => {
        translations = data.translations;
        const [country, language] = getLocale();
        data && startPrivacyBanner(country, language);
      });
  }

  function getLocale() {
    const regex = /\/(\w{2})[-|\/](\w{2})[\/|\.html]/m;
    localeLanguage = location.pathname.match(regex);
    if (localeLanguage == null) return [,];
    localeLanguage.shift();
    return ([country, language] = localeLanguage);
  }

  function getTranslationFrom(country, language) {
    const englishTranslation = translations.find(
      (translation) => translation.country === 'us' && translation.language === 'en'
    );
    let translation;

    if (country && language) {
      translation = translations.find((tr) => tr.language === language && tr.country === country);
    } else {
      const oddCountry = oddCountries.find((oddCountry) => location.pathname.match(oddCountry));
      translation = oddCountry && translations.find((tr) => tr.country === oddCountry);
    }

    return translation || englishTranslation;
  }

  function closeButtonHandler(e) {
    if (e.type === 'keydown' && e.key !== 'Enter') return;

    localStorage.setItem('privacyBannerSeen', 'true');
    privacyBanner.remove();
  }

  function setAttributesCTA(cta, linkId, linkPlacement) {
    cta.setAttribute('target', '_self');
    cta.setAttribute('data-metrics-event', 'e_linkClick');
    cta.setAttribute('data-metrics-link-id', linkId);
    cta.setAttribute('data-metrics-link-placement', linkPlacement);
    cta.setAttribute('tabindex', 0);
  }

  function createCloseButton() {
    const closeButton = document.createElement('a');
    closeButton.classList.add('c-button-link');
    setAttributesCTA(closeButton, 'privacy-banner-close-button', 'privacy-banner');
    closeButton.addEventListener('click', closeButtonHandler);
    closeButton.addEventListener('keydown', closeButtonHandler);

    return closeButton;
  }

  function generateContent(wrapper, htmlContent) {
    let content = wrapper.querySelector('p') || document.createElement('p');
    content.innerHTML = htmlContent;

    let ctas = content.querySelectorAll('a');
    ctas.forEach((cta) => setAttributesCTA(cta, 'privacy-statement', 'ribbon'));

    let closeBtn = wrapper.querySelector('.c-button-link') || createCloseButton();
    wrapper.append(content, closeBtn);
  }

  function populatePrivacyBanner(translation) {
    let countryLanguage = translation.country + '-' + translation.language;
    let desktop = privacyBannerWrapper.querySelector('.desktop');
    let mobile = privacyBannerWrapper.querySelector('.mobile');

    generateContent(desktop, translation.contentDesktop.text);
    generateContent(mobile, translation.contentMobile.text);
  }

  function startPrivacyBanner(country, language) {
    if (privacyBannerSeen) return;

    const translation = getTranslationFrom(country, language);
    if (typeof translation === 'object') {
      populatePrivacyBanner(translation);
    }
    scriptRef.insertAdjacentElement('beforebegin', privacyBanner);
    scriptRef.remove();
  }

  function setMessageHandler() {
    let delayMS = 50;
    window.addEventListener('message', function (event) {
      let data = event.data;
      if (event.origin === window.origin && data.cc && data.ll) {
        let timer = setTimeout(() => {
          if (translations === 'undefined') return;
          const translation = getTranslationFrom(data.cc, data.ll);
          if (typeof translation === 'object') {
            populatePrivacyBanner(translation);
            console.log('this is the first message');
            clearTimeout(timer);
          }
        }, delayMS);
      }
    });
  }

  setMessageHandler();
  fetchTranslations();
})();
