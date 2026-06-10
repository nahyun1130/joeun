$(function(){
    $('header nav.pc-nav > ul').mouseenter(function(){
        $('nav.pc-nav').css({
            height : '264px'
        })
        $('header nav.pc-nav > ul ul').css({
            display : 'block'
        })
    })
    $('header nav.pc-nav').mouseleave(function(){
        $('nav.pc-nav').css({
            height : '64px'
        })
        $('header nav.pc-nav > ul ul').css({
            display : 'none'
        })
    })

    $('.hamburger').click(function(){
        $(this).toggleClass('active');
        $('.mobile-nav').toggleClass('active');
    });

    $('.mo-main-menu > li > a').click(function(e){
        e.preventDefault();
        var $subMenu = $(this).next('.mo-sub-menu');
        if($subMenu.is(':visible')){
            $subMenu.slideUp();
        } else {
            $('.mo-sub-menu').slideUp();
            $subMenu.slideDown();
        }
    });
});