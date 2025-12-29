$(".mask").click(function() {
     // alert(0)
     $('.mask,.maskNei').hide();
     $('.shareWrap').hide();
 })


 $('.maskRule').click(function() {
     $('.ruleWrap').show();
     $('.shareWrap').hide();
 })
 $('.maskBack').click(function() {
     $('.shareWrap').show();
     $('.ruleWrap').hide();
 })
 $('.maskNote').click(function() {
     $('.noteContent').show();
 })

 $('.maskClose').click(function() {
     $('.mask,.maskNei').hide();
 })




 function sendFacebook(uid) {
     // var aid = 3;
     // var uid = 251;
     // var uid = "<?php echo Yii::app()->user->id ?>";
     // $(this).attr('href', "https://www.facebook.com/sharer/sharer.php?u=" + encodeURIComponent(
     //     'https://www.freshgogo.com/share/index?aid=') + aid + encodeURIComponent('&uid=') + uid)
     // $(this).click();
 }



 function sendEmail(uid,name) {
     var aid = 3;
     // var uid = 251;
     // var uid = "<?php echo Yii::app()->user->id ?>";
     // var name = 'jimmy';
     // var name = "<?php echo Yii::app()->user->name ?>";
     // $(this).attr('href', "mailto:1054498124@qq.com?subject=您的朋友" + name +
     //     "送您一张$5的FreshGoGo代金券!&body=邀您体验FreshGoGo！复制链接并打开领取：" + encodeURIComponent(
     //         'https://www.freshgogo.com/share/index?aid=') + aid + encodeURIComponent('&uid=') + uid);
     // $(this).click();
 }
