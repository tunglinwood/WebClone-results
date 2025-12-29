// Target Configuration Toyota
// disable target when performance cookies are not allowed
// PUWYLO updates 2023-07-07
(function (window) {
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

  window._dL = window._dL || {};
  const dl = window._dL;
  dl.pageConfig = dl.pageConfig || {};
  dl.pageConfig.target = dl.pageConfig.target || {};
  const targetProps = dl.pageConfig.target;
  window.targetGlobalSettings = {
    bodyHidingEnabled: targetProps.bodyHidingEnabled || false,
    enabled: allowsPerformanceCookies(),
  };

  const strip = (str = '') =>
    (str || '').toLowerCase().replace(/[^a-z0-9]/g, '');
  const dgAccum = (map, entry) => {
    const key = strip(entry?.detail?.title);
    map[key] = key;
    return map;
  };
  const snapAccum = (map, entry) => {
    const key = strip(entry?.detail?.model);
    map[key] = key;
    return map;
  };

  window.targetPageParams = function () {
    const dl = window._dL || {};
    const page = dl.page || {};
    const config = dl.pageConfig || {};
    const target = config.target || {};
    // PUWYLO
    const puwylo = {
      hasSaves: false,
      hasSnapshots: false,
      shouldShow: false,
      savedModels: '',
      snapshotModels: '',
    };

    try {
      const pu = JSON.parse(window.localStorage.getItem('UAT_REPORTER'));
      // pu.applications.bap.history.snapshots.all.entrances
      if (pu && pu.applications) {
        const bap = (pu.applications || {}).bap || {};
        const { history = {}, dg_bap = [] } = bap;
        const entrances = ((history.snapshots || {}).all || {}).entrances || [];
        puwylo.hasSaves = dg_bap.length > 0;
        puwylo.hasSnapshots = entrances.length > 0;
        puwylo.shouldShow = puwylo.hasSnapshots || puwylo.hasSaves;

        if (puwylo.hasSaves) {
          puwylo.savedModels = Object.keys(dg_bap.reduce(dgAccum, {})).join(
            ','
          );
        }
        if (puwylo.hasSnapshots) {
          puwylo.snapshotModels = Object.keys(
            entrances.reduce(snapAccum, {})
          ).join(',');
        }
      }
    } catch (e) {
      console.log('Cannot send PUWYLO to Target', e);
    }

    return {
      at_property: target.at_property,
      ...page,
      ...puwylo,
    };
  };
})(window);

document.addEventListener('at-request-succeeded', function (event) {
  window.ttMETA = typeof window.ttMETA != 'undefined' ? window.ttMETA : [];
  if (event && event.detail) {
    const tokens = event.detail.responseTokens;
    const exps = {}
    if (tokens && tokens.length > 0) {
      tokens.forEach(function (token) {
        const { 
            'activity.name': 
            campaign, 'experience.name': 
            recipe, 'activity.id': 
            CampaignId, 'experience.id': 
            RecipeId, 'offer.id': 
            OfferId, 'offer.name': 
            OfferName 
        } = token;
        // dedupe by campaign/recipe
        if (campaign && recipe) {
          exps[campaign] = {
            campaign,
            recipe,
            token,
          }
        }
        window.ttMETA.push({
          CampaignName: campaign,
          CampaignId,
          RecipeName: recipe,
          RecipeId,
          OfferId,
          OfferName,
        });
      });
    }

    window.mboxRecipe = Object.values(exps);
  }
});
