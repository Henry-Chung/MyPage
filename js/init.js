/*-----------------------------------------------------------------------------------
/*
/* Init JS (React-compatible mount detection)
/*
-----------------------------------------------------------------------------------*/

jQuery(document).ready(function($) {
  function initPortfolioUI() {
    var sections = $("header#home, section");
    if ($("section").length === 0) {
      setTimeout(initPortfolioUI, 100);
      return;
    }

    /* FitText Settings */
    setTimeout(function() {
      $("h1.responsive-headline").fitText(1.1, {
        minFontSize: "36px",
        maxFontSize: "84px"
      });
    }, 100);

    /* Smooth Scrolling */
    $(document)
      .off("click.smoothscroll", ".smoothscroll")
      .on("click.smoothscroll", ".smoothscroll", function(e) {
        var target = this.hash;
        var $target = $(target);
        if (!$target.length) return;
        e.preventDefault();

        $("html, body")
          .stop()
          .animate(
            {
              scrollTop: $target.offset().top
            },
            700,
            "swing",
            function() {
              if (window.history && window.history.pushState) {
                window.history.pushState(null, null, target);
              } else {
                window.location.hash = target;
              }
            }
          );
      });

    /* Highlight the current section in the navigation bar */
    function updateActiveNav() {
      var scrollPos = $(window).scrollTop() + $(window).height() * 0.35;
      var currentId = "home";

      sections.each(function() {
        var top = $(this).offset().top;
        if (scrollPos >= top) {
          currentId = $(this).attr("id") || currentId;
        }
      });

      if ($(window).scrollTop() + $(window).height() >= $(document).height() - 20) {
        currentId = "contact";
      }

      $("#nav li").removeClass("current");
      $('#nav a[href="#' + currentId + '"]')
        .parent()
        .addClass("current");
    }

    /* Header height & Scroll Spy */
    $("header").css({ height: $(window).height() });
    $(window).on("resize", function() {
      $("header").css({ height: $(window).height() });
      updateActiveNav();
    });

    $(window).on("scroll", function() {
      var h = $("header").height();
      var y = $(window).scrollTop();
      var nav = $("#nav-wrap");

      if (y < h * 0.15) {
        nav.removeClass("opaque");
      } else {
        nav.addClass("opaque");
      }

      updateActiveNav();
    });

    updateActiveNav();
  }

  initPortfolioUI();
});
