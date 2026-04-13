$(window).on("scroll", function () {
    let scrollTop = $(this).scrollTop();
    let bannerHeight = $(".banner-block").outerHeight();

    let opacity = 1 - (scrollTop / bannerHeight);

    if (opacity < 0) opacity = 0;

    $(".banner-block").css("opacity", opacity);
});