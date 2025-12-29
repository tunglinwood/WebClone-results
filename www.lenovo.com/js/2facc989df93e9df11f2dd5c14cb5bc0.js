$(function () {
  var REG_DOMAIN = window.baseutils && baseutils.isProduction() ? 'https://reg.lenovo.com.cn' : 'https://reg.lenovouat.com';
  if (window.passport && window.passport.isLogin()) {
    // 登录，读取接口判断是否要展示
    $.ajax({
      type: 'get',
      url: REG_DOMAIN + '/privacyPolicy/getPrompt',
      dataType: 'jsonp',
      success: function (res) {
        if (res.ret == 0 && res.isUpPrompt == 0) {
          //展示
          $('#privacy-policy').css('display', 'flex');
          $('.footer').css('padding-bottom', '60px');
        }
      },
      error: function (err) {
        console.log('Get product error' + err);
      },
    });
  } else {
    // 未登录，
    var privacy_policy_value = window.localStorage.getItem('privacy_policy_value');
    if (!privacy_policy_value) {
      //展示
      $('#privacy-policy').css('display', 'flex');
      $('.footer').css('padding-bottom', '60px');
    }
  }

  $('.click-here').on('click', function () {
    setItem(0).then(() => {
      if (window.baseutils && baseutils.isProduction()) {
        window.open('https://www.lenovo.com.cn/statement/register_protocol.html?tab=0');
      } else {
        window.open('https://www.lenovouat.com/statement/register_protocol.html?tab=0');
      }
    });
  });

  $('.i-know-btn').on('click', function () {
    setItem(1);
  });

  $('.refuse-btn').on('click', function () {
    setItem(2);
  });

  $('.click-here,.privacy-policy-close-btn').on('click', function () {
    setItem(0);
  });

  function setItem(_type) {
    return new Promise((resolve, reject) => {
      window.localStorage.setItem('privacy_policy_value', 'close');
      if (window.passport && window.passport.isLogin()) {
        $.ajax({
          type: 'get',
          url: REG_DOMAIN + '/privacyPolicy/recordPrompt',
          dataType: 'jsonp',
          data: {
            agreeStatus: _type,
          },
          error: function (err) {
            console.log('Get product error' + err);
          },
          success: function (res) {
            // if (res.ret == 0) {
            //关闭后隐藏
            $('#privacy-policy').hide();
            $('.footer').css('padding-bottom', 0);
            resolve(res);
            // }
          },
        });
      } else {
        $('#privacy-policy').hide();
        $('.footer').css('padding-bottom', 0);
        resolve();
      }
    });
  }
});

;
