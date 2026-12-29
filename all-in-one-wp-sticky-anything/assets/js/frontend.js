/******/ (() => { // webpackBootstrap
function _createForOfIteratorHelper(r, e) { var t = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (!t) { if (Array.isArray(r) || (t = _unsupportedIterableToArray(r)) || e && r && "number" == typeof r.length) { t && (r = t); var _n = 0, F = function F() {}; return { s: F, n: function n() { return _n >= r.length ? { done: !0 } : { done: !1, value: r[_n++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var o, a = !0, u = !1; return { s: function s() { t = t.call(r); }, n: function n() { var r = t.next(); return a = r.done, r; }, e: function e(r) { u = !0, o = r; }, f: function f() { try { a || null == t["return"] || t["return"](); } finally { if (u) throw o; } } }; }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
;
(function ($) {
  var applyFilters = wp.hooks.applyFilters;
  var app = {
    init: function init() {
      var _ai1wpsa = ai1wpsa,
        settings = _ai1wpsa.settings;
      var stickyToc = settings.stickyToc;

      // Sticky Table of Content
      if (!!stickyToc) {
        app.handleStickyToc();
      }
    },
    ready: function ready() {
      var _ai1wpsa2 = ai1wpsa,
        settings = _ai1wpsa2.settings,
        isLoggedIn = _ai1wpsa2.isLoggedIn;
      var stickyClass = settings.stickyClass,
        stickyZIndex = settings.stickyZIndex,
        fixDefaultSticky = settings.fixDefaultSticky,
        stickyHeader = settings.stickyHeader,
        stickySidebar = settings.stickySidebar,
        stickyCookieConsent = settings.stickyCookieConsent,
        fixedWidget = settings.fixedWidget,
        clicktoCall = settings.clicktoCall;
      var topOffset = isLoggedIn ? 32 : 0;
      var elementorStickyHeader = $('.elementor-element.ai1wpsa-yes');

      // Whether the sticky header runs at all. The Premium add-on can
      // turn this off (e.g. on mobile-sized screens, via its "Disable
      // Sticky on Mobile" option); the free plugin always keeps it on.
      var stickyHeaderEnabled = applyFilters('ai1wpsa_sticky_header_enabled', true);
      if (stickyHeaderEnabled) {
        // Fix Sticky
        if (!fixDefaultSticky || !!fixDefaultSticky) {
          app.handleFixDefaultSticky();
        }

        // Customizer sticky
        if (!!stickyHeader) {
          app.handleCustomizerStickyHeader();
        }

        // set z-index
        $(stickyClass).css('z-index', stickyZIndex);

        // Logo swap on sticky
        app.handleLogoSwap();
      }

      // Sticky Sidebar
      if (!!stickySidebar) {
        app.handleStickySidebar();
      }

      // Elementor Sticky
      if (!!elementorStickyHeader.length) {
        app.handleElementorStickyHeader(elementorStickyHeader);
      }

      // sticky cookie consent close
      if (!!stickyCookieConsent) {
        app.handleStickyCookieConsentClose();
        $(document).on('click', '.ai1wpsa-cookie-consent .ai1wpsa-cookie-consent-button', app.handleStickyCookieConsentActions);

        // Modal layout: lock page scroll while the backdrop is showing.
        if ($('.ai1wpsa-cookie-consent-overlay').length) {
          $('html').addClass('ai1wpsa-cookie-lock');
        }
      }

      // Fixed Widget
      if (!!fixedWidget) {
        app.handleFixedWidget();
      }

      // Click to Call
      if (!!clicktoCall) {
        app.handleClicktoCall();
      }
    },
    handleFixDefaultSticky: function handleFixDefaultSticky() {
      var _ai1wpsa3 = ai1wpsa,
        settings = _ai1wpsa3.settings;
      var stickyClass = settings.stickyClass,
        _settings$stickyScrol = settings.stickyScrollOffset,
        stickyScrollOffset = _settings$stickyScrol === void 0 ? 0 : _settings$stickyScrol;
      var header = $(stickyClass);
      if (!header.length) return;
      var scrollOffset = parseInt(stickyScrollOffset, 10) || 0;
      var stickyOffset = header.offset().top + scrollOffset;
      $(window).on('scroll', function () {
        if ($(window).scrollTop() > stickyOffset) {
          // added fix sticky class
          header.addClass('ai1wpsa-fix-sticky');
          if (!header.hasClass('sticky')) {
            header.addClass('sticky');
          }
        } else {
          header.removeClass('sticky');
        }
      });
    },
    handleCustomizerStickyHeader: function handleCustomizerStickyHeader() {
      var _ai1wpsa4;
      var _ref = ((_ai1wpsa4 = ai1wpsa) === null || _ai1wpsa4 === void 0 ? void 0 : _ai1wpsa4.settings) || {},
        stickyCIndex = _ref.stickyCIndex,
        _ref$stickyScrollOffs = _ref.stickyScrollOffset,
        stickyScrollOffset = _ref$stickyScrollOffs === void 0 ? 0 : _ref$stickyScrollOffs;
      var element = $('header.site-header, header#site-header, header.header, header#header, header#zak-masthead');
      if (!element.length) return;
      var scrollOffset = parseInt(stickyScrollOffset, 10) || 0;
      var stickyOffset = element.offset().top + scrollOffset;

      // reset any existing listeners
      $(window).off('.ai1wpsaSticky');
      element.css('z-index', stickyCIndex);
      element.css('top', '0');
      $(window).on('scroll.ai1wpsaSticky', function () {
        if ($(window).scrollTop() > stickyOffset) {
          // added fix sticky class
          element.addClass('ai1wpsa-fix-sticky');
          if (!element.hasClass('sticky')) {
            element.addClass('sticky');
          }
        } else {
          element.removeClass('sticky');
        }
      });
    },
    // Logo Swap on Sticky — a no-op whenever the selector/image settings
    // are empty (nothing configured yet).
    //
    // Decoupled from which sticky mechanism is active: it just watches
    // for the shared `.ai1wpsa-fix-sticky.sticky` pair every sticky-header
    // code path above (fix-default, Customizer, Elementor) adds, same as
    // the Sticky Header Background/Shrink CSS in Hooks.php does.
    handleLogoSwap: function handleLogoSwap() {
      var _ai1wpsa5 = ai1wpsa,
        settings = _ai1wpsa5.settings;
      var _settings$stickyLogoS = settings.stickyLogoSwapSelector,
        stickyLogoSwapSelector = _settings$stickyLogoS === void 0 ? '' : _settings$stickyLogoS,
        _settings$stickyLogoS2 = settings.stickyLogoSwapImage,
        stickyLogoSwapImage = _settings$stickyLogoS2 === void 0 ? '' : _settings$stickyLogoS2;
      if (!stickyLogoSwapSelector || !stickyLogoSwapImage) return;
      var logo = $(stickyLogoSwapSelector);
      if (!logo.length) return;
      var originalSrc = logo.attr('src');
      var isSwapped = false;
      $(window).on('scroll.ai1wpsaLogoSwap', function () {
        var isSticky = $('.ai1wpsa-fix-sticky.sticky').length > 0;
        if (isSticky && !isSwapped) {
          logo.attr('src', stickyLogoSwapImage);
          isSwapped = true;
        } else if (!isSticky && isSwapped) {
          logo.attr('src', originalSrc);
          isSwapped = false;
        }
      });

      // Covers the page loading already past the sticky threshold
      // (e.g. reloaded mid-scroll, or arriving via an in-page anchor).
      $(window).trigger('scroll.ai1wpsaLogoSwap');
    },
    handleStickySidebar: function handleStickySidebar() {
      var _$;
      var _ai1wpsa6 = ai1wpsa,
        settings = _ai1wpsa6.settings;
      var stickySidebarElement = settings.stickySidebarElement,
        stickySidebarContainer = settings.stickySidebarContainer,
        StickySidebarMarginTop = settings.StickySidebarMarginTop,
        StickySidebarMarginBottom = settings.StickySidebarMarginBottom,
        stickyMinWidth = settings.stickyMinWidth,
        stickySidebarHeight = settings.stickySidebarHeight;

      // check & return if not script loaded
      if (typeof $.fn.theiaStickySidebar !== 'function') {
        return;
      }
      (_$ = $(stickySidebarElement)) === null || _$ === void 0 || _$.theiaStickySidebar({
        containerSelector: stickySidebarContainer,
        additionalMarginTop: StickySidebarMarginTop,
        additionalMarginBottom: StickySidebarMarginBottom,
        minWidth: stickyMinWidth,
        updateSidebarHeight: stickySidebarHeight
      });
    },
    handleElementorStickyHeader: function handleElementorStickyHeader(element) {
      var _$2, _$3, _ai1wpsa7;
      var settings = (_$2 = $(element)) !== null && _$2 !== void 0 && _$2.data('settings') ? (_$3 = $(element)) === null || _$3 === void 0 ? void 0 : _$3.data('settings') : {};
      var stickyStatus = settings === null || settings === void 0 ? void 0 : settings.ai1wpsa_status;
      var stickyZIndex = (settings === null || settings === void 0 ? void 0 : settings.ai1wpsa_z_index) || 99999;
      var _ref2 = ((_ai1wpsa7 = ai1wpsa) === null || _ai1wpsa7 === void 0 ? void 0 : _ai1wpsa7.settings) || {},
        _ref2$stickyScrollOff = _ref2.stickyScrollOffset,
        stickyScrollOffset = _ref2$stickyScrollOff === void 0 ? 0 : _ref2$stickyScrollOff;
      var scrollOffset = parseInt(stickyScrollOffset, 10) || 0;
      var stickyOffset = element.offset().top + scrollOffset;
      if (stickyStatus == 'yes') {
        $('.ai1wpsa-yes').css('z-index', stickyZIndex);
        $(window).on('scroll', function () {
          if ($(window).scrollTop() > stickyOffset) {
            // added fix sticky class
            element.addClass('ai1wpsa-fix-sticky');
            if (!element.hasClass('sticky')) {
              element.addClass('sticky');
            }
          } else {
            element.removeClass('sticky');
          }
        });
      }
    },
    handleStickyCookieConsentClose: function handleStickyCookieConsentClose() {
      var element = $('.ai1wpsa-cookie-consent button.close-button');
      if (!element.length) return;
      element.on('click', function () {
        app.dismissCookieConsent($(this).closest('.ai1wpsa-cookie-consent'));
      });
    },
    // Hides the banner (and its modal backdrop, if any) and releases the scroll lock.
    dismissCookieConsent: function dismissCookieConsent(bannerEl) {
      var overlay = bannerEl.closest('.ai1wpsa-cookie-consent-overlay');
      (overlay.length ? overlay : bannerEl).hide();
      $('html').removeClass('ai1wpsa-cookie-lock');
    },
    handleStickyCookieConsentActions: function handleStickyCookieConsentActions(e) {
      var _ai1wpsa8 = ai1wpsa,
        settings = _ai1wpsa8.settings;
      var _settings$stickyCooki = settings.stickyCookieConsentExpires,
        stickyCookieConsentExpires = _settings$stickyCooki === void 0 ? 90 : _settings$stickyCooki,
        _settings$stickyCooki2 = settings.stickyCookieConsentRejectRedirect,
        stickyCookieConsentRejectRedirect = _settings$stickyCooki2 === void 0 ? false : _settings$stickyCooki2,
        _settings$stickyCooki3 = settings.stickyCookieConsentRejectURL,
        stickyCookieConsentRejectURL = _settings$stickyCooki3 === void 0 ? '' : _settings$stickyCooki3;
      e.preventDefault();
      var element = $(e.currentTarget);
      var isAccept = element === null || element === void 0 ? void 0 : element.hasClass('accept');
      var isReject = element === null || element === void 0 ? void 0 : element.hasClass('reject');
      app.dismissCookieConsent(element.closest('.ai1wpsa-cookie-consent'));
      if (isReject && stickyCookieConsentRejectRedirect && stickyCookieConsentRejectURL) {
        window.location.href = stickyCookieConsentRejectURL;
        return;
      }
      var cookieData = {
        essential: true,
        statistics: isAccept ? true : false,
        marketing: isAccept ? true : false
      };
      var cookieValue = JSON.stringify(cookieData);
      var expires = new Date(Date.now() + stickyCookieConsentExpires * 24 * 60 * 60 * 1000).toUTCString();
      document.cookie = "ai1wpsa_preferences=".concat(cookieValue, "; expires=").concat(expires, "; path=/; SameSite=Lax");
    },
    handleFixedWidget: function handleFixedWidget() {
      var fixedWidgets = $('[data-ai1wpsa-fixed="true"]');
      if (!fixedWidgets.length) return;
      var widgets = fixedWidgets.closest('.widget');
      var GAP = 10;
      var MIN_SCREEN_WIDTH = 992;

      // A placeholder keeps the widget's space in the sidebar while it is fixed, so the page (and the
      // footer) does not jump up the moment the widget leaves the layout.
      var spacers = widgets.map(function () {
        return $('<div class="ai1wpsa-fixed-spacer" aria-hidden="true"></div>').hide().insertAfter(this)[0];
      });
      var data = [];
      var startTop = 0;
      var topOffset = function topOffset() {
        var _ai1wpsa$settings$fix, _ai1wpsa9;
        var value = parseInt((_ai1wpsa$settings$fix = (_ai1wpsa9 = ai1wpsa) === null || _ai1wpsa9 === void 0 || (_ai1wpsa9 = _ai1wpsa9.settings) === null || _ai1wpsa9 === void 0 ? void 0 : _ai1wpsa9.fixedWidgetTopOffset) !== null && _ai1wpsa$settings$fix !== void 0 ? _ai1wpsa$settings$fix : 100, 10);
        return isNaN(value) ? 100 : value;
      };

      // The element the widgets stop above. A theme can point this somewhere else with the
      // `ai1wpsa_fixed_widget_stop_selectors` filter (an array of selectors, first match wins).
      var getStopElement = function getStopElement() {
        var selectors = applyFilters('ai1wpsa_fixed_widget_stop_selectors', ['#colophon', '.site-footer', '#site-footer', '#footer', 'body > footer', '[role="contentinfo"]', '.footer']);
        var _iterator = _createForOfIteratorHelper(selectors),
          _step;
        try {
          for (_iterator.s(); !(_step = _iterator.n()).done;) {
            var selector = _step.value;
            var el = document.querySelector(selector);
            if (el && !el.contains(widgets[0])) {
              return el;
            }
          }
        } catch (err) {
          _iterator.e(err);
        } finally {
          _iterator.f();
        }
        return null;
      };
      var reset = function reset() {
        widgets.css({
          position: '',
          top: '',
          left: '',
          right: '',
          width: ''
        });
        $(spacers).hide();
      };
      var measure = function measure() {
        reset();
        data = widgets.map(function () {
          var $el = $(this);
          return {
            el: $el,
            width: $el.outerWidth(),
            height: $el.outerHeight(),
            marginTop: $el.css('margin-top'),
            marginBottom: $el.css('margin-bottom')
          };
        }).get();
        startTop = widgets.first().offset().top;
      };
      var update = function update() {
        // Off on small screens, where the sidebar sits below the content.
        if ($(window).width() < MIN_SCREEN_WIDTH) {
          reset();
          return;
        }
        var offset = topOffset();

        // Still at its natural place.
        if ($(window).scrollTop() < startTop - offset) {
          reset();
          return;
        }
        var stackHeight = data.reduce(function (sum, item) {
          return sum + item.height;
        }, 0) + GAP * (data.length - 1);

        // Taller than the screen: fixing it would cut off the bottom, so it scrolls with the page.
        if (stackHeight > window.innerHeight - offset - GAP) {
          reset();
          return;
        }

        // Stop above the footer: slide up with the page once the footer comes into view.
        var stopEl = getStopElement();
        var limit = stopEl ? stopEl.getBoundingClientRect().top - GAP : Infinity;
        var top = Math.min(offset, limit - stackHeight);
        data.forEach(function (item, i) {
          item.el.css({
            position: 'fixed',
            top: "".concat(top, "px"),
            left: 'auto',
            right: 'auto',
            width: "".concat(item.width, "px")
          });
          // Same height and margins as the widget, so the space around it collapses exactly as before.
          $(spacers[i]).css({
            height: "".concat(item.height, "px"),
            marginTop: item.marginTop,
            marginBottom: item.marginBottom
          }).show();
          top += item.height + GAP;
        });
      };
      var queued = false;
      var schedule = function schedule() {
        if (queued) return;
        queued = true;
        window.requestAnimationFrame(function () {
          queued = false;
          update();
        });
      };
      var remeasure = function remeasure() {
        measure();
        update();
      };
      measure();
      update();
      $(window).on('scroll', schedule);
      $(window).on('resize load', remeasure);
    },
    handleClicktoCall: function handleClicktoCall() {
      var _ai1wpsa$settings, _ai1wpsa10;
      var _ref3 = (_ai1wpsa$settings = (_ai1wpsa10 = ai1wpsa) === null || _ai1wpsa10 === void 0 ? void 0 : _ai1wpsa10.settings) !== null && _ai1wpsa$settings !== void 0 ? _ai1wpsa$settings : {},
        _ref3$clicktoCall = _ref3.clicktoCall,
        clicktoCall = _ref3$clicktoCall === void 0 ? false : _ref3$clicktoCall,
        _ref3$clicktoCallPosi = _ref3.clicktoCallPosition,
        clicktoCallPosition = _ref3$clicktoCallPosi === void 0 ? 'bottom-center' : _ref3$clicktoCallPosi,
        _ref3$clicktoCallPhon = _ref3.clicktoCallPhones,
        clicktoCallPhones = _ref3$clicktoCallPhon === void 0 ? [{
          label: 'Support',
          number: '+8801512345678'
        }] : _ref3$clicktoCallPhon,
        _ref3$clicktoCallBgCo = _ref3.clicktoCallBgColor,
        clicktoCallBgColor = _ref3$clicktoCallBgCo === void 0 ? '#004bcb' : _ref3$clicktoCallBgCo,
        _ref3$clicktoCallIcon = _ref3.clicktoCallIconColor,
        clicktoCallIconColor = _ref3$clicktoCallIcon === void 0 ? '#ffffff' : _ref3$clicktoCallIcon;
      if (!clicktoCall) return;

      // Free-tier widget options. The Premium add-on appends the
      // premium ones (widget style, device targeting, animation,
      // auto-open, badge, chip, schedules, …) through this filter.
      var options = applyFilters('ai1wpsa_click_to_call_options', {
        phones: clicktoCallPhones,
        style: 'popup',
        theme: {
          '--ctc-bg': clicktoCallBgColor,
          '--ctc-icon': clicktoCallIconColor
        },
        labels: {},
        showHours: false,
        showChip: false,
        showChipDot: false,
        position: clicktoCallPosition,
        display: 'all',
        animation: 'none',
        autoOpen: 0,
        badge: 0,
        schedule: {}
      });
      CTC.init(options);
    },
    handleStickyToc: function handleStickyToc() {
      var _ai1wpsa11 = ai1wpsa,
        settings = _ai1wpsa11.settings;
      var _settings$stickyTocTi = settings.stickyTocTitle,
        stickyTocTitle = _settings$stickyTocTi === void 0 ? 'Table of Contents' : _settings$stickyTocTi,
        _settings$stickyTocTa = settings.stickyTocTarget,
        stickyTocTarget = _settings$stickyTocTa === void 0 ? 'body .entry-content' : _settings$stickyTocTa,
        _settings$stickyTocMi = settings.stickyTocMinHeadings,
        stickyTocMinHeadings = _settings$stickyTocMi === void 0 ? 2 : _settings$stickyTocMi,
        _settings$stickyTocHe = settings.stickyTocHeadingLevels,
        stickyTocHeadingLevels = _settings$stickyTocHe === void 0 ? ['h2', 'h3'] : _settings$stickyTocHe,
        _settings$stickyTocMa = settings.stickyTocMaxDepth,
        stickyTocMaxDepth = _settings$stickyTocMa === void 0 ? 3 : _settings$stickyTocMa,
        _settings$stickyTocSh = settings.stickyTocShowNumbers,
        stickyTocShowNumbers = _settings$stickyTocSh === void 0 ? true : _settings$stickyTocSh,
        _settings$stickyTocSc = settings.stickyTocScrollOffset,
        stickyTocScrollOffset = _settings$stickyTocSc === void 0 ? 80 : _settings$stickyTocSc,
        _settings$stickyTocSh2 = settings.stickyTocShowInline,
        stickyTocShowInline = _settings$stickyTocSh2 === void 0 ? true : _settings$stickyTocSh2,
        _settings$stickyTocSt = settings.stickyTocStartCollapsed,
        stickyTocStartCollapsed = _settings$stickyTocSt === void 0 ? false : _settings$stickyTocSt,
        _settings$stickyTocSi = settings.stickyTocSidebar,
        stickyTocSidebar = _settings$stickyTocSi === void 0 ? false : _settings$stickyTocSi,
        _settings$stickyTocSi2 = settings.stickyTocSidebarPosition,
        stickyTocSidebarPosition = _settings$stickyTocSi2 === void 0 ? 'right' : _settings$stickyTocSi2,
        _settings$stickyTocSc2 = settings.stickyTocScrollBehavior,
        stickyTocScrollBehavior = _settings$stickyTocSc2 === void 0 ? 'smooth' : _settings$stickyTocSc2,
        _settings$stickyTocAc = settings.stickyTocAccentColor,
        stickyTocAccentColor = _settings$stickyTocAc === void 0 ? '#004bcb' : _settings$stickyTocAc,
        _settings$stickyTocBg = settings.stickyTocBgColor,
        stickyTocBgColor = _settings$stickyTocBg === void 0 ? '#ffffff' : _settings$stickyTocBg,
        _settings$stickyTocRa = settings.stickyTocRadius,
        stickyTocRadius = _settings$stickyTocRa === void 0 ? 0 : _settings$stickyTocRa;

      // Free-tier TOC options. The Premium add-on appends the premium
      // ones (inline / sidebar presets, sidebar edge gap, progress
      // bars) through this filter.
      var options = applyFilters('ai1wpsa_sticky_toc_options', {
        target: stickyTocTarget,
        minHeadings: stickyTocMinHeadings,
        title: stickyTocTitle,
        scrollOffset: stickyTocScrollOffset,
        headingLevels: stickyTocHeadingLevels,
        maxDepth: stickyTocMaxDepth,
        showNumbers: stickyTocShowNumbers,
        inline: {
          show: stickyTocShowInline,
          preset: 'card',
          collapsed: stickyTocStartCollapsed,
          injectInto: 'auto'
        },
        sidebar: {
          enabled: stickyTocSidebar,
          preset: 'default',
          position: stickyTocSidebarPosition,
          edgeGap: 24,
          progress: false
        },
        showProgressBar: false,
        vars: {
          '--stoc-color': stickyTocAccentColor,
          '--stoc-color-bg': stickyTocBgColor,
          '--stoc-radius': "".concat(stickyTocRadius, "px")
        },
        scrollBehavior: stickyTocScrollBehavior,
        onInit: null,
        onActivate: null
      });

      // The script is only loaded on the chosen post types; on any other page there is nothing to start.
      if ('undefined' === typeof SmartTOC) {
        return;
      }
      new SmartTOC(options).init();
    }
  };

  // Run on DOM ready so every wp.hooks filter the Premium add-on registers
  // (in its own footer script, which loads after this one but before
  // DOMContentLoaded) is in place before we build the widget options.
  $(document).ready(function () {
    app.init();
    app.ready();
  });
})(jQuery);
/******/ })()
;