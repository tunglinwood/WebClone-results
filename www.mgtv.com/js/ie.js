var userAgent = navigator.userAgent //取得浏览器的userAgent字符串
var isIE =
  userAgent.indexOf('compatible') > -1 && userAgent.indexOf('MSIE') > -1 //判断是否IE<11浏览器
var isIE11 =
  userAgent.indexOf('Trident') > -1 && userAgent.indexOf('rv:11.0') > -1
var browser = {
  versions: (function () {
    var u = navigator.userAgent
    return {
      trident: u.indexOf('Trident') > -1, //IE内核
    }
  })(),
}
//ie10 以下提示弹窗
if ( (browser.versions.trident && !isIE11) || isIE11) {
  var ieHTML =
    '<div class="ie-dialog-wrap" id="ie-dialog-wrap" style="position: fixed;width: 100%;height: 100%;left: 0;top: 0;z-index: 9999;">' +
    '<div class="ie-dialog-bg" style="height: 100%;width: 100%;opacity: 0.95;background-color: #eee;filter: alpha(opacity=100);"></div>' +
    '<div class="ie-dialog-box" style="position: absolute;width: 700px;height: 400px;text-align: center;left: 50%;top: 50%;margin: -240px 0 0 -360px;padding: 60px 30px 30px 30px;box-shadow: 0 1px 6px 0 rgb(0,0,0,0.3);background-color: #fff;">' +
    '<i class="ie-dialog-close" id="ie-dialog-close" style="position: absolute;right: 10px;top: 10px;width: 18px;height: 18px;cursor: pointer;background: url(//img.mgtv.com/imgotv-member/vip/m-del.png) no-repeat center center;"></i>' +
    '<p class="ie-dialog-p" style="font-size: 34px;color: #111;font-weight: 700;line-height: 32px;height: 32px;margin: 20px 0 60px;">' +
    '<span style="padding-left: 28px;display: inline-block;background: url(//img.mgtv.com/imgotv-member/feedback/warning.png) no-repeat left 11px;">芒果TV检测到您使用的IE浏览器版本过低</span>' +
    '</p>' +
    '<p class="ie-dialog-txt" style="font-size: 20px;line-height: 30px;color: #222;">低版本IE浏览器微软已停止更新和安全维护，具有极大安全隐患<br>为了您的帐号安全，建议您使用其他浏览器</p>' +
    '<a target="_blank" href="//pcconf.api.mgtv.com/getPcDownloadUrl?source=ie8" class="download-btn" style="margin: 60px auto 20px;font-size: 30px;line-height: 74px;width: 350px;height: 74px;display: block;border: 0;font-weight: 700;cursor: pointer;color: #fff;background-color: #f50;">下载芒果TV客户端</a>' +
    '</div>' +
    '</div>'
  var div = document.createElement('div')
  div.innerHTML = ieHTML
  document.childNodes[1].appendChild(div)

  var ieDialogClose = document.getElementById('ie-dialog-close')
  ieDialogClose.addEventListener(
    'click',
    function () {
      document.getElementById('ie-dialog-wrap').style.display = 'none'
    },
    false
  )
}
