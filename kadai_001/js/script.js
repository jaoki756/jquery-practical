'use strict';

{
    $(function() {
        // ナビメニューの不透明度変移
        $('.home').on('mouseover', function() {
            $(this).css('opacity', '0.5');
            $(this).css('transition', 'opacity 0.3s');
        });
        $('.home').on('mouseout', function() {
            $(this).css('opacity', '1');
            $(this).css('transition', 'opacity 0.3s');
        });
        $('.menu__item').on('mouseover', function() {
            $(this).css('opacity', '0.5');
            $(this).css('transition', 'opacity 0.3s');
        });
        $('.menu__item').on('mouseout', function() {
            $(this).css('opacity', '1');
            $(this).css('transition', 'opacity 0.3s');
        });

        // カルーセル
        $('.carousel').slick({
            autoplay: true,
            dots: true,
            infinite: true,
            autoplaySpeed: 3000,
            arrows: false,
            fade: true,
            speed: 1500,
            pauseOnHover: false,
        });

        // TOPボタンの表示
        const showPosition = 100; // 表示を切り替える位置(px)
        const fadeTime = 600;     // フェードにかける時間(ms)
        let isVisible = false;    // ボタンが表示状態かどうか

        // 初期状態では非表示
        $('.pageTopBtn').hide();

        function togglePageTopBtn() {
            const showArea = $(window).scrollTop() >= showPosition;

            // 状態が変わらないときは何もしない
            if (showArea === isVisible) return;
            isVisible = showArea;

            if (showArea) {
                $('.pageTopBtn').stop(true).fadeIn(1, function() {
                    $('.pageTopBtn').animate({'opacity': '1'}, fadeTime);
                });
                // この記述でもOK
                // $('.pageTopBtn').stop(true).fadeTo(fadeTime, 1);
            } else {
                $('.pageTopBtn').stop(true).fadeOut(fadeTime, function() {
                    $('.pageTopBtn').css('opacity', '0');
                });
            }
        }

        $(window).on('scroll', togglePageTopBtn);

        togglePageTopBtn();

        // ページ内リンクへのスクロールのなめらかにする
        let scrollTarget = 0;

        $('a[href^="#"]').on('click', function(e) {
            e.preventDefault();
            // ターゲット位置を取得する
            if($(this).attr('href') === '#') {
                scrollTarget = 0;
            } else {
                scrollTarget = $($(this).attr('href')).offset().top;
            }

            // ターゲット位置までスクロールする
            $('html, body').animate({scrollTop: scrollTarget}, 500);
        });

        // スクロール時にセクションをフェードインさせる
        const $sections = $('.about, .works');

        // 初期設定
        $sections.css('opacity', '0');

        function fadeInSections() {
            const posNow = $(window).scrollTop();

            $sections.each(function() {
                // セクションの上端が画面の下端に入る位置(画像の読み込みで変わるため毎回計算する)
                const showPos = Math.max($(this).offset().top - $(window).height(), 0);
                const shouldShow = posNow > (showPos + 100);

                // 状態が変わらないときは何もしない
                if (shouldShow === $(this).hasClass('is-show')) return;
                $(this).toggleClass('is-show', shouldShow);

                if (shouldShow) {
                    $(this).stop(true).animate({'opacity': '1'}, fadeTime);
                } else {
                    $(this).stop(true).css('opacity', '0');
                }
            });
        }

        $(window).on('scroll', fadeInSections);

        fadeInSections();

        // モーダル表示
        $('#works__dialog').css('display', 'none'); // 初期化

        // サムネイル画像のマウスホバー処理
        $('.item img').mouseover(function() {
            $(this).animate({'opacity' : '0.5'}, fadeTime);
        });
        $('.item img').mouseout(function() {
            $(this).animate({'opacity' : '1'}, fadeTime);
        });

        // サムネイル画像をクリックしたらモーダルを表示する
        $('.item img').on('click', function() {
            $('#works__dialog img').attr('src', $(this).attr('src'));
            $('#works__dialog img').attr('alt', $(this).attr('alt'));
            $('#works__dialog').addClass('is-opened');
            // $('#works__dialog').css('display', 'block');
            $('#works__dialog').fadeIn(fadeTime);
        });
        
        // Closeボタンをクリックしたらモーダルを閉じる
        $('.closeBtn__dialog').on('click', function() {
            $('#works__dialog').removeClass('is-opened');
            // $('#works__dialog').css('display', 'none');
            $('#works__dialog').fadeOut(fadeTime);
        });
    });
}