/* globals Visitor */
(function () {
  const cnPerf = 'TOYOTANATIONAL_ENSIGHTEN_PRIVACY_FunctionalCookies';

  function readCookie(name) {
    if (!name) return null;
    const prefix = encodeURIComponent(name) + '=';
    const parts = document.cookie ? document.cookie.split(';') : [];
    for (const part of parts) {
      let segment = part.trim();
      if (segment.startsWith(prefix)) {
        return decodeURIComponent(segment.slice(prefix.length));
      }
    }
    return null;
  }

  function allowsPerformanceCookies() {
    const val = readCookie(cnPerf);
    return val !== '0';
  }
  
  if (!allowsPerformanceCookies()) {
    return;
  };


  var visitorObj = {
    trackingServer: 'metrics.toyota.com',
    cookieLifetime: '',
    cookieDomain: '',
    disableIdSyncs: false,
    overwriteCrossDomainMCIDAndAID: true,
    trackingServerSecure: 'smetrics.toyota.com',
    marketingCloudServer: 'metrics.toyota.com',
    marketingCloudServerSecure: 'smetrics.toyota.com',
    loadTimeout: '',
    idSyncContainerID: '',
    secureCookie: true,
    disableThirdPartyCookies: false
  };
  window.visitor = Visitor.getInstance('8F8B67C25245B30D0A490D4C@AdobeOrg', visitorObj);
  var vid = (document.cookie.match(/(^| )tms_vi=([^;]+)/) || [])[2] || '';
  var ecid = window.visitor.getMarketingCloudVisitorID();
  var ids = {};

  if (ecid) {
    ids.nba_poc = {
      id: ecid,
      authState: 1
    };
  }

  if (vid || ecid) {
    window.visitor.setCustomerIDs(ids);
  }
}());
