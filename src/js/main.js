import $ from 'jquery';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import ScrollReveal from 'scrollreveal';

// ハンバーガーメニューの実装
$(document).ready(function () {
  let scrollTop = 0;

  $('.menu').on('click', function () {
    $('.Header').toggleClass('is-open');
    $(this).toggleClass('is-open');

    // ヘッダーのis-openクラスを監視して背景スクロール制御
    if ($('.Header').hasClass('is-open')) {
      // 現在のスクロール位置を保存
      scrollTop = $(window).scrollTop();
      $('body').css('--scroll-top', `-${scrollTop}px`);
      $('body').addClass('no-scroll');
    } else {
      // スクロール位置を復元
      $('body').removeClass('no-scroll');
      $('body').css('--scroll-top', '');
      $(window).scrollTop(scrollTop);
    }
  });

  // ハンバーガーメニュー内のリンクをクリックしたらメニューを閉じる
  $('.Header .expand .details a').on('click', function () {
    if ($('.Header').hasClass('is-open')) {
      $('.Header').removeClass('is-open');
      $('.menu').removeClass('is-open');
      $('body').removeClass('no-scroll');
      $('body').css('--scroll-top', '');
      $(window).scrollTop(scrollTop);
    }
  });

  // アンカーリンクのスムーススクロール（ヘッダー高さ考慮）
  $('a[href^="#"]').on('click', function (e) {
    const href = $(this).attr('href');

    if (href === '#') {
      return;
    }

    e.preventDefault();

    const target = $(href);
    if (target.length) {
      const headerHeight = $('.Header').outerHeight();
      const targetPosition = target.offset().top - headerHeight;

      $('html, body').animate(
        {
          scrollTop: targetPosition
        },
        200
      );
    }
  });

  // モーダルの実装（data-modal -> data-modal-content 対応）
  $('.js-modal').on('click', function (e) {
    e.preventDefault();
    scrollTop = $(window).scrollTop();

    const modalId = $(this).data('modal'); // 1,2,3 など
    const $target = $(`.Modal[data-modal-content="${modalId}"]`);
    if (!$target.length) return;

    // 必要なら他のモーダルは閉じる
    $('.Modal.is-open').not($target).removeClass('is-open');

    $target.addClass('is-open');
    $('body').css('--scroll-top', `-${scrollTop}px`).addClass('no-scroll');
  });

  // 共通のモーダル閉鎖処理
  function closeModal($modal) {
    if (!$modal || !$modal.length) return;
    $modal.removeClass('is-open');
    $('body').removeClass('no-scroll').css('--scroll-top', '');
    $(window).scrollTop(scrollTop);
  }

  // オーバーレイ（モーダル本体）をクリックしたらそのモーダルのみ閉じる
  $(document).on('click', '.Modal', function (e) {
    if (e.target === this) {
      closeModal($(this));
    }
  });

  // モーダル内の閉じるボタン（.js-modal-close）でその親モーダルのみ閉じる
  $(document).on('click', '.js-modal-close', function (e) {
    e.preventDefault();
    const $modal = $(this).closest('.Modal');
    closeModal($modal);
  });

  // ========================================
  // ScrollReveal の設定
  // ========================================
  const sr = ScrollReveal({
    duration: 1000,
    distance: '50px',
    origin: 'bottom',
    opacity: 0,
    easing: 'ease-in-out',
    reset: false,
    viewFactor: 0.2
  });

  // ----------------------------------------
  // セクションタイトル（モーダル内は除外）
  // ----------------------------------------
  const sectionTitles = Array.from(document.querySelectorAll('.SectionTitle')).filter(
    el => !el.closest('.Modal')
  );
  if (sectionTitles.length) {
    sr.reveal(sectionTitles, {
      distance: '30px'
    });
  }

  // ----------------------------------------
  // Lead セクション
  // ----------------------------------------
  sr.reveal('.Lead .Card', {
    delay: 200
  });

  // ----------------------------------------
  // Tour セクション
  // ----------------------------------------
  sr.reveal('.Tour .content', {
    delay: 200
  });

  sr.reveal('.Tour .Card', {
    delay: 400
  });

  // ----------------------------------------
  // Event セクション
  // ----------------------------------------
  sr.reveal('.Event .list .Card', {
    interval: 100
  });

  // ----------------------------------------
  // PreOrder セクション
  // ----------------------------------------
  sr.reveal('.PreOrder .texts', {
    distance: '30px'
  });

  // ----------------------------------------
  // EventFree セクション
  // ----------------------------------------
  sr.reveal('.EventFree .header', {
    distance: '30px'
  });

  sr.reveal('.EventFree .list-2col .Card', {
    interval: 150
  });

  sr.reveal('.EventFree .list-3col .Card', {
    interval: 100,
    delay: 200
  });

  // ----------------------------------------
  // Map セクション
  // ----------------------------------------
  sr.reveal('.Map .access', {
    delay: 100
  });

  sr.reveal('.Map .info .heading', {
    distance: '30px',
    delay: 200
  });

  sr.reveal('.Map .info .list .text', {
    distance: '20px',
    interval: 50,
    delay: 300
  });

  sr.reveal('.Map .shareholder', {
    delay: 400
  });

  // ----------------------------------------
  // 汎用クラス
  // ----------------------------------------
  sr.reveal('.reveal', {
    interval: 100
  });

  sr.reveal('.reveal-left', {
    origin: 'left'
  });

  sr.reveal('.reveal-right', {
    origin: 'right'
  });

  sr.reveal('.reveal-fade', {
    distance: '0px'
  });
});
