document.addEventListener('DOMContentLoaded', function() {
    const header = '#header2025'

    const header2025Navi = `${header} .header2025_navi`
    const categoryWrapper = `${header} .category_wrapper`
    const openGNaviBtn = `${header} button.category_top`
    const headerAnchorLink = `${header} .header2025_navi a[href*="#"]`

    const closeGNaviWrapper = `${header} .nav_close`
    const closeGNaviBtn = `${header} button.navCloseBtn`

    const secondLevelWrapper = `${header} .level_second`
    const secondLevelBtn = `${header} .secondLevelBtn`

    const spOpenGNaviBtn = `${header} button.openSpMenu`

    const localNavi = '#localnavi2025'

    const pulldownMenu = `${header} .pulldownBtn`
    const pulldownOptions = `${header} .pulldown_wrapper .options`

    // Tab操作調整
    const submenuLastLinks = `${header2025Navi} a.lastChild`;
    const closeSubmenu = document.querySelector(`${header2025Navi} .nav_close .navCloseBtn`);

    const mode = window.innerWidth <= 767 ? 'sp' : 'pc'

    const currentURL = window.location.pathname.split('/').filter(Boolean)

    const current = {
        page: '',
        category: '',
        hash: ''
    }

    const header2025NaviElm = document.querySelector(`${header2025Navi}`)

    let currentPath = ''
    let animFlg = false

    function on(selector, event, handler) {
        document.querySelectorAll(selector).forEach(el => {
            el.addEventListener(event, handler)
        })
    }

    on(closeGNaviBtn, 'click', closeGNavi)
    on(openGNaviBtn, 'click', openGNavi)
    on(secondLevelBtn, 'click', toggleSecondLevel)
    on(pulldownMenu, 'click', toggleLanguageMenu)
    on(spOpenGNaviBtn, 'click', toggleGNavi)

    if(mode === 'sp') {
        on(headerAnchorLink, 'click', toggleGNavi)
    }else {
        on(headerAnchorLink, 'click', closeGNavi)
    }

    /** ------------------------------
     * グローバルナビを開く処理
     * @param {Event} e - クリックイベント
     * ------------------------------ */
    function openGNavi(e) {
        if(animFlg) return
        const target = e.currentTarget
        const parentElm = target.parentElement
        const flg = target.classList.contains('active')
    
        const firstLevelWrapper = parentElm.querySelector('.nav_level_first_wrapper')
        firstLevelWrapper.setAttribute('aria-hidden', flg ? 'true' : 'false')
    
        const firstLevelWrapperAll = [...document.querySelectorAll('.nav_level_first_wrapper')] // 配列化して効率化
    
        switch (mode) {
            case 'sp':
                document.querySelectorAll(openGNaviBtn).forEach(btn => {
                    btn.classList.remove('active')
                    btn.setAttribute('aria-expanded', 'false')
                })
    
                if (flg) {
                    // 開いていたら閉じる
                    animFlg = true
                    slideUp(firstLevelWrapper, 400, () => {
                        document.querySelectorAll(closeGNaviWrapper).forEach(btn => {
                            btn.style.display = 'none'
                        })
                        document.querySelector(categoryWrapper).classList.remove('active')
                        animFlg = false
                    })
                    return;
                }
    
                // 非表示処理を最適化
                function updateCategoryWrapper(callback) {
                    requestAnimationFrame(() => {
                        document.querySelector(categoryWrapper).classList.remove('active');
                        document.querySelectorAll(`${categoryWrapper} .nav_level_first_wrapper`).forEach(el => el.style.display = 'none');
                
                        if (callback) callback(); // コールバック関数を実行
                    });
                }
                
                updateCategoryWrapper(() => {
                    target.classList.add('active')
                    target.setAttribute('aria-expanded', 'true')
                    parentElm.classList.add('active')
        
                    animFlg = true
                    slideDown(firstLevelWrapper, 400, () => {
                        animFlg = false
                    })
                });
                
                break
    
            default:
                // PC
                let maxH = 0
    
                requestAnimationFrame(() => {
                    header2025NaviElm.querySelectorAll(`${categoryWrapper} .nav_level_first_wrapper`).forEach(elm => elm.style.display = 'none')

                    allClose(() => {
                        header2025NaviElm.querySelectorAll(openGNaviBtn).forEach(btn => {
                            btn.classList.remove('active')
                            btn.setAttribute('aria-expanded', 'false')
                        });
        
                        if (flg) {
                            closeGNavi()
                            return
                        }
        
                        header2025NaviElm.querySelector(categoryWrapper).classList.remove('active')
                        parentElm.classList.add('active')
                        header2025NaviElm.querySelectorAll(closeGNaviWrapper).forEach(btn => btn.style.display = 'block')
        
                        // 3階層目の高さ計算を最適化
                        const heights = firstLevelWrapperAll.map(c => {
                            c.style.display = 'block'
                            let h = c.clientHeight
                            c.querySelectorAll(`${header2025Navi} .nav_level_third_wrapper`).forEach(elm => {
                                elm.style.display = 'block'
                                h = Math.max(h, elm.clientHeight)
                                elm.style.display = 'none'
                            })
                            c.style.display = 'none'
                            return h
                        })
        
                        maxH = Math.max(...heights)
                        firstLevelWrapper.style.display = 'block'
                        activeCurrentPage()
        
                        target.classList.add('active')
                        target.setAttribute('aria-expanded', 'true')
                        firstLevelWrapper.style.height = maxH ? `${maxH}px` : '500px'
                    })
                })
                break
        }
    }
    
    // slideUp関数 (jQueryのslideUp代替)
    function slideUp(element, duration = 400, callback) {
        element.style.height = `${element.offsetHeight}px`
        element.offsetHeight // reflow
        element.style.transition = `height ${duration}ms`
        element.style.overflow = 'hidden'
        element.style.height = '0'
    
        setTimeout(() => {
            element.style.display = 'none'
            element.style.removeProperty('height')
            element.style.removeProperty('transition')
            element.style.removeProperty('overflow')
            if (callback) callback()
        }, duration)
    }
    
    // slideDown関数 (jQueryのslideDown代替)
    function slideDown(element, duration = 400, callback) {
        element.style.removeProperty('display')
        let display = window.getComputedStyle(element).display
        if (display === 'none') display = 'block'
        element.style.display = display
    
        const height = element.offsetHeight
        element.style.overflow = 'hidden'
        element.style.height = '0'
        element.style.opacity = '0'
        element.offsetHeight // reflow
    
        element.style.transition = `height ${duration}ms`
        element.style.height = `${height}px`
        element.style.opacity = '1'
    
        setTimeout(() => {
            element.style.removeProperty('height')
            element.style.removeProperty('opacity')
            element.style.removeProperty('transition')
            element.style.removeProperty('overflow')
            if (callback) callback()
        }, duration)
    }

    /** ------------------------------
     * グローバルナビを閉じる処理
     * ------------------------------ */
    function closeGNavi() {
        document.querySelector(categoryWrapper).classList.remove('active')
        document.querySelectorAll(`${header} .nav_level_first_wrapper`).forEach(elm => elm.style.display = 'none')

        document.querySelectorAll(openGNaviBtn).forEach(btn => btn.classList.remove('active'))
        
        document.querySelector(closeGNaviWrapper).style.display = 'none'
    }

    /** ------------------------------
     * グローバルナビの開閉処理（SP）
     * ------------------------------ */
    function toggleGNavi() {
        const headerElm = document.querySelector(header)
        const navi = document.querySelector(header2025Navi)
        const flg = navi.classList.contains('active')

        if (flg) {
            document.body.style.overflow = 'auto'
            headerElm.classList.remove('fixed')
        } else {
            document.body.style.overflow = 'hidden'
            headerElm.classList.add('fixed')
        }

        document.querySelector(spOpenGNaviBtn).classList.toggle('active')
        document.querySelector(spOpenGNaviBtn).setAttribute('aria-expanded', flg ? 'false' : 'true')

        navi.classList.toggle('active')
        navi.setAttribute('aria-hidden', flg ? 'true' : 'false')

        document.querySelectorAll(`${header2025Navi} .active .nav_level_first_wrapper, ${header2025Navi} .active .nav_level_third_wrapper`)
            .forEach(el => el.style.display = 'none')

        document.querySelectorAll(`${header2025Navi} .active`)
            .forEach(el => {
                el.classList.remove('active')
                el.setAttribute('aria-expanded', 'false')
            })

        activeCurrentPage()
    }

    /** ------------------------------
     * 第二階層の開閉処理
     * @param {Event} e - クリックイベント
     * ------------------------------ */
    function toggleSecondLevel(e) {
        if(animFlg) return
        const btn = e.currentTarget
        const parentElm = btn.parentElement
        const isActive = parentElm.classList.contains('active')
        const displayElm = parentElm.querySelector('.nav_level_third_wrapper')

        // ボタンを全て非アクティブに
        document.querySelectorAll(secondLevelBtn).forEach(btn => {
            btn.classList.remove('active')
            btn.setAttribute('aria-expanded', 'false')
        })

        // 閉じる処理
        if(isActive) {
            if(mode === 'pc') {
                displayElm.style.display = 'none'
                displayElm.setAttribute('aria-hidden', 'true')
                allClose()
            }else {
                animFlg = true
                slideUp(displayElm, 400, () => {
                    displayElm.setAttribute('aria-hidden', 'true')
                    allClose()
                    animFlg = false
                })
            }
            return
        }

        allClose(() => {
            // ボタンアクティブ & 要素の表示
            if (!isActive) {
                btn.classList.add('active')
                btn.setAttribute('aria-expanded', 'true')
                parentElm.classList.add('active')
                displayElm.setAttribute('aria-hidden', 'false')

                if(mode === 'pc') {
                    displayElm.style.display = 'block'
                }else {
                    animFlg = true
                    slideDown(displayElm, 400, () => {
                        animFlg = false
                    })
                }
            }
        })
    }

    /** ------------------------------
     * 全ての第二階層を非アクティブにする処理
     * ------------------------------ */
    function allClose(callback) {
        header2025NaviElm.querySelectorAll(secondLevelWrapper).forEach(wrapper => {
            wrapper.classList.remove('active');
            const navLevelThirdWrapper = wrapper.querySelector('.nav_level_third_wrapper');
            if (navLevelThirdWrapper) {
                navLevelThirdWrapper.setAttribute('aria-hidden', 'true');
                navLevelThirdWrapper.style.display = 'none';
            }
        });

        // 処理が終わった後にコールバックを実行
        if (typeof callback === 'function') callback()
    }

    /** ------------------------------
     * 言語メニューの開閉処理
     * ------------------------------ */
    function toggleLanguageMenu() {
        document.querySelector(pulldownMenu).classList.toggle('active')
        const options = document.querySelector(pulldownOptions)
        options.style.display = options.style.display === 'block' ? 'none' : 'block'
    }

    /** ------------------------------
     * カレントページのアクティブ処理
     * ------------------------------ */
    function activeCurrentPage() {
        const currentPage = document.querySelector(`${header} .nav_${current.category} [data-url="${current.page}"]`) ? document.querySelector(`${header} .nav_${current.category} [data-url="${current.page}"]`) : document.querySelector(`${header} .nav_${current.category} [data-url="${current.page}.html"]`)
        
        const firstLevel = document.querySelector(`${header} .nav_${current.category}`)
        const secondLevel = currentPage ? currentPage.closest('.level_second') : ''

        document.querySelectorAll(`${categoryWrapper} .active`).forEach(el => {
            el.classList.remove('active')
            if(el.querySelector('.nav_level_first_wrapper')) el.querySelector('.nav_level_first_wrapper').style.display = 'none'
        })

        if(currentPage) currentPage.classList.add('current')

        // SP時カレントカテゴリーを開く
        if(mode === 'sp' && firstLevel) {
            firstLevel.classList.add('active')
            firstLevel.querySelector('.nav_level_first_wrapper').style.display = 'block'
            firstLevel.querySelector('button.category_top').classList.add('active')
        }

        // SP時カレントカテゴリーを開く
        if(secondLevel) {
            secondLevel.classList.add('active')
            if(secondLevel.querySelector('.nav_level_third_wrapper')) secondLevel.querySelector('.nav_level_third_wrapper').style.display = 'block'
            if(secondLevel.querySelector('.secondLevelBtn')) secondLevel.querySelector('.secondLevelBtn').classList.add('active')
        }
    }

    /** ------------------------------
     * カレントページの取得・設定
     * ------------------------------ */
    function getCurrentPage() {
        getHash()
        setLocalNavi()

        if (mode === 'pc') {
            const categoryBtn = document.querySelector(`${categoryWrapper}.nav_${current.category} button.category_top`)
            if(categoryBtn) categoryBtn.classList.add('current')
        }
    }

    /** ------------------------------
     * ハッシュの取得
     * ------------------------------ */
    function getHash() {
        current.hash = window.location.hash.slice(1)
    }

    /** ------------------------------
     * カレントページの取得・設定
     * ------------------------------ */
    function getCurrentLevel() {
        let path = ''

        /** ------------------------------
         * currentURLはドメイン以降のURLを分割したもの
         * 例) https://global.canon/ja/corporate/greeting/
         * currentURL = ['ja','corporate','greeting']
         * ------------------------------ */
        switch(true) {
            case 
            currentURL[0] === 'en'
            && currentURL[1] === 'business' && ((currentURL[2] == 'material.html' || currentURL[2] == 'components.html')):
            // currentURL[0] === 'en' && currentURL[1] === 'business' && ((currentURL[2] == 'material.html' || currentURL[2] == 'components.html')):

                // ENのみ businesカテゴリーとする
                path = window.location.pathname
                current.category = 'business'

                if(currentURL[2] != 'material.html' && currentURL[2] != 'components.html') {
                    current.page = currentURL[3]
                }
                break

            case  
            currentURL[0] === 'en' && currentURL[1] === 'product' && currentURL[2] === 'indtech' && ((currentURL[3] == 'semicon' || currentURL[3] == 'fpd')):
            // currentURL[0] === 'en' && currentURL[1] === 'business' && ((currentURL[2] == 'material.html' || currentURL[2] == 'components.html')):

                // ENのみ businesカテゴリーとする
                path = current_2nd_level;
                current.category = 'business'
            
				break          
            
            
            case currentURL[0] === 'en'
            && currentURL[1] === 'business'
            && currentURL[2] === 'group'
            && (currentURL[3] === 'printing-gr.html' || currentURL[3] === 'medical-gr.html' || currentURL[3] === 'imaging-gr.html' || currentURL[3] === 'industrial-gr.html'):
                // ENのみ「corporate > new-business」とする
                path = current_2nd_level;
                current.category = 'business'
                //current.page = 'group'
                break
            case currentURL[1] === 'design':
                //「corporate > design」とする
                path = '/ja/corporate/'
                current.category = 'corporate'
                current.page = 'design'
                break
            case currentURL[1] === 'quality':
                // 「corporate > quality」とする
                path = '/ja/corporate/'
                current.category = 'corporate'
                current.page = 'quality'
                break
            case typeof current_3rd_level !== 'undefined':
                // current_3rd_level
                path = current_3rd_level;
                current.category = current_1st_level.split('/').filter(part => part.length > 0)[1]
                break;
            case typeof current_2nd_level !== 'undefined':
                // current_2nd_level
                path = current_2nd_level;
                current.category = current_1st_level.split('/').filter(part => part.length > 0)[1]
                break
            case typeof current_1st_level !== 'undefined':
                // current_1st_level
                path = current_1st_level;
                current.category = current_1st_level.split('/').filter(part => part.length > 0)[1]
                break
            default:
                // パラメータがないもの
                path = window.location.pathname
                
                switch(true) {
                    case currentURL[1] === 'employ' || currentURL[1] === 'mfg':
                        current.category = 'corporate'
                        break
                    default:
                        current.category = currentURL[1]
                        break
                }
                break
        }

        currentPath = path.split('/').filter(part => part.length > 0)

        if(current.page == '') current.page = currentPath[currentPath.length > 0 ? currentPath.length - 1 : 0]
        if(typeof current.page  === "undefined") current.page = ''
        if(current.page.includes('.')) current.page = current.page.split('.')[0]
    }

    /** ------------------------------
     * ローカルナビの表示処理
     * ------------------------------ */
    function setLocalNavi() {
        if (currentPath.length === 0 || current.category === '' || currentPath[1] === 'mfg') return

        // 親カテゴリーが存在しなければ終了
        if (document.querySelectorAll(`${localNavi} .${current.category}`).length === 0) return
    
        const currentBtn = document.querySelector(`${localNavi} .${current.category} a[data-url="${current.page}"]`) ? document.querySelector(`${localNavi} .${current.category} a[data-url="${current.page}"]`) : document.querySelector(`${localNavi} .${current.category} a[data-url="${current.page}.html"]`)
        let cb = document.querySelector(`${localNavi} .${current.category} [data-url="${current.page}"]`) ? document.querySelector(`${localNavi} .${current.category} [data-url="${current.page}"]`) : document.querySelector(`${localNavi} .${current.category} [data-url="${current.page}.html"]`)

        switch (true) {
            case 
                (current.category === 'corporate' && current.page === 'v-square') ||
                (current.category === 'corporate' && current.page === 'ad') ||
                (current.category === 'corporate' && current.page === 'design') ||
                (current.category === 'corporate' && current.page === 'quality') ||
                (current.category === 'corporate' && current.page === 'mfg') ||
                (current.category === 'corporate' && current.page === 'procurement'):
                // ディレクトリ上 第二階層だが、会社概要配下とする
    
                cb.closest('.first_level').style.display = 'block'
                cb.closest('.first_level').setAttribute('aria-hidden', 'false')
    
                cb.closest('.third_level_wrapper').style.display = 'block'
                cb.closest('.third_level_wrapper').setAttribute('aria-hidden', 'false')
    
                cb.closest('.category_wrapper').style.display = 'block'
                cb.closest('.category_wrapper').setAttribute('aria-hidden', 'false')
    
                document.querySelector(localNavi).classList.add('level3')
                break
    
            case currentPath.length === 2 || currentPath[1] === 'employ':
                // カテゴリートップ

                document.querySelectorAll(`${localNavi} .${current.category} .first_level`)
                .forEach(elm => {
                    elm.style.display = 'block'
                    elm.setAttribute('aria-hidden', 'false')
                })
    
                document.querySelector(localNavi).classList.add('level2')
                break

// 				20251118不要            
//             case currentPath[0] === 'en' // '英語ページ'
//             && current.category === 'group'
//             && (
//                 current.page === 'printing-gr' 
//                 || current.page === 'medical-gr'
//                 || current.page === 'imaging-gr'
//                 || current.page === 'industrial-gr'
//             ):
//                // 英語 Our Businessの一部
//                 cb = document.querySelector(`${localNavi} .${current.category} [data-url="group"]`)
// 
//                 cb.closest('.first_level').style.display = 'block'
//                 cb.closest('.first_level').setAttribute('aria-hidden', 'false')
// 
//                 cb.closest('.third_level_wrapper').style.display = 'block'
//                 cb.closest('.third_level_wrapper').setAttribute('aria-hidden', 'false')
// 
//                 cb.closest('.category_wrapper').style.display = 'block'
//                 cb.closest('.category_wrapper').setAttribute('aria-hidden', 'false')
// 
//                 document.querySelector(localNavi).classList.add('level3')
// 
//                 cb.style.display = 'inline'
//                 cb.setAttribute('aria-hidden', 'false')
// 
//                 cb.classList.add('current')
//                 break
            
            case currentPath.length >= 3:
                // currentPath.lengthが3以上

                if(!cb) {
                    // カレントが存在しない
                    document.querySelectorAll(`${localNavi} .${current.category} .first_level`).forEach(elm => {
                        elm.style.display = 'block'
                        elm.setAttribute('aria-hidden', 'false')
                    })

                    document.querySelector(`${localNavi} .${current.category} .first_level`).setAttribute('aria-hidden', 'false')
                    document.querySelector(localNavi).classList.add('level2')
                }else if (cb.closest('.second_level') === null) {
                    document.querySelectorAll(`${localNavi} .${current.category} .first_level`).forEach(elm => {
                        elm.style.display = 'block'
                        elm.setAttribute('aria-hidden', 'false')
                    })

                    document.querySelector(`${localNavi} .${current.category} .first_level`).setAttribute('aria-hidden', 'false')
                    document.querySelector(localNavi).classList.add('level2')
                } else {
                    switch (true) {
                        case (current.category === 'sustainability' && current.page === 'environment')
                        || (current.category === 'sustainability' && current.page === 'society')
                        || (current.category === 'sustainability' && current.page === 'governance'):
                            // サステナビリティ 3階層TOPページ
                            cb.closest('.first_level').querySelector('.second_level .parent a').classList.add('current')
                        

    
                        default:
                            cb.closest('.first_level').style.display = 'block'
                            cb.closest('.first_level').setAttribute('aria-hidden', 'false')
    
                            cb.closest('.third_level_wrapper').style.display = 'block'
                            cb.closest('.third_level_wrapper').setAttribute('aria-hidden', 'false')
    
                            cb.closest('.category_wrapper').style.display = 'block'
                            cb.closest('.category_wrapper').setAttribute('aria-hidden', 'false')
    
                            document.querySelector(localNavi).classList.add('level3')
    
                            cb.style.display = 'inline'
                            cb.setAttribute('aria-hidden', 'false')
                            break
                    }
                }
                break
            default:
                // 該当無し
                break
        }
    
        if (currentBtn !== null) currentBtn.classList.add('current')
    
        document.querySelector(`${localNavi} .${current.category}`).style.display = 'block'
        document.querySelector(`${localNavi} .${current.category}`).setAttribute('aria-hidden', 'false')
    
        document.querySelector(localNavi).style.display = 'block'
    }
    
    getCurrentLevel()
    getCurrentPage()
})