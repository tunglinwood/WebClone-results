var bcxBeacon = (function () {

  //If using domain cookie, set domain name.
  var _domain = "";

  //Internal valiables
  var _requestUrl = "",
      _referrerUrl = "",
      _alterUrl = "",
      _aqusr = "",
      _beaconFile = "",
      _beaconPath = "",
      _date = "",
      _header = [],
      _query = [],
      _group = "0";


  //Add strings as X-aq-opt header
  function _addHeader(s) {
    var _s = '' + s;
    if (_s.length > 0) {
      _header.push(_s);
    }
  }

  //Add strings as GET query
  function _addQuery(s) {
    var _s = '' + s;
    if (_s.length > 0) {
      _query.push(_s);
    }
  }

  //Set Alternative Page Name
  function _setAltName(s) {
    var _s = '' + s;
    if (_s.charAt(0) == '/') {
      _alterUrl = _s;
    }
  }

  //Set GroupID
  function _setGroup(s) {
    var _s = '' + s;
    if (! _s.match(/[^0-9]/)) {
      _group = _s;
    }
  }
    
  //Reset Custom Data
  function _reset() {
    _alterUrl = "";
    _header = [];
    _query = [];
    _group = "0";
  }

  //Internal function
  //GetCookie "aqusr="
  function _GetCookieValue(s) {
    var _cookie = "",
        _val = "";
    if (document.cookie) {
      _cookie = document.cookie;
      while (_cookie.length > s.length) {
        if (_cookie.substring(0,s.length) == s) {
          if ((i = _cookie.indexOf(';')) < 0) {
            i = _cookie.length;
          }
          _val = _cookie.substring(s.length,i);
          break;
        }
        if ((i = _cookie.indexOf(';')) < 0) {
          break;
        }
        for (i += 1; i < _cookie.length; ++i) {
          if (_cookie.charAt(i) != ' ') {
            break;
          }
        }
        _cookie = _cookie.substring(i, _cookie.length);
      }
    }
    return _val;
  }

  //Prepare UserTracking Cookie("aqusr")
  function _mntCookie() {
    var _expireDate;
    _expireDate = new Date();
    _expireDate.setFullYear(_expireDate.getFullYear() + 1);

    var _cookieDomain = "";
    if (_domain.length > 0 && document.domain.substring(document.domain.length - _domain.length, document.domain.length) == _domain) {
      _cookieDomain = 'domain=' + _domain + '; ';
    }
    _aqusr = _GetCookieValue('aqusr=');
    if (_aqusr == "") {
      _aqusr = 'RTBC.560258BB021B7A3539';
      document.cookie = 'aqusr=' + _aqusr + '; ' + _cookieDomain + 'path=/; expires=' + _expireDate.toUTCString() + '; ';
      _aqusr = _GetCookieValue('aqusr=');
    } else {
      document.cookie = 'aqusr=' + _aqusr + '; ' + _cookieDomain + 'path=/; expires=' + _expireDate.toUTCString() + '; ';
    }
  }

  //URLencode function
  function _encode(s) {
    if (typeof(encodeURIComponent) == 'function') {
      return encodeURIComponent(s);
    } else {
      return escape(s);
    }
  }

  //Initialize
  function _init() {

    //initialize bcx server path
    _beaconFile = document.location.protocol + '//rt.nc0006rtbc.nikon.com/bcx/ap/';

    //initialize request URL
    _requestUrl = document.URL;

    //initialize referrer
    _referrerUrl = document.referrer;

    //initialize User Tracking Cookie
    _mntCookie();
  }

  //Send WebBeacon
  function _send() {
    if (!document.URL) return;

    //cache control (no cache by adding date)
    _date = new Date();
    _beaconPath = _beaconFile;

    _beaconPath += _date.getTime();

    //Group ID (default: 0(ALL group))
    _beaconPath += '/' + _group + '/';

    //User Tracking ID (aqusr)
    _beaconPath += '?1=' + _aqusr;

    //Request URL
    _beaconPath += '&2=' + _encode(_requestUrl);

    //Alternative Name
    if (_alterUrl.length > 1) {
      _beaconPath += '&3=' + _encode(_alterUrl);
    }

    //Referer URL
    _beaconPath += '&4=' + _encode(_referrerUrl);

    //Additional Query
    for (var i =0; i < _query.length; i++) {
      _beaconPath += '&11=' + _encode(_query[i]);
    }

    //Additional Header
    for (var i =0; i < _header.length; i++) {
      _beaconPath += '&101=' + _encode(_header[i]);
    }

    //Create dummy image to send beacon
    var _image = new Image(1, 1);
    _image.src = _beaconPath;
  }


  //Do Initialize
  _init();

  //Published method
  return {
    addHeader  : _addHeader,
    addQuery   : _addQuery,
    setAltName : _setAltName,
    setGroup   : _setGroup,
    reset      : _reset,
    send       : _send
  };
}());
