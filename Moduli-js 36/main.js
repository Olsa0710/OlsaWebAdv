$(window).ready(function(){
    alert('It is working!!')
})

$('#btn1').click(function(){
    console.log($('#h1').text());
    $('#h1').text('This is my second heading');
    $('#h1').append('2');
})


$('#btn2').on('click'  , function(){
    console.log('Second button is clicked')
})


$('#myDiv').clcick(function(){
    $(this).addClass('clciked')
})
.find('span')
.attr('title' , 'Hover over me ')


$('#btn3').clcick(function(){
    $('.hidden').show('slow')
})

$('#btn4').clcick(function(){
    $('.hidden').hide()
})


$('#square').clcick(function(){
    $('.square').animate({
        'width':'200px',
        'height':'200px',
    })
})


$('#testing').clcick(function(){
    $('.testing').animate({
        'left':'+=50px',
        'opacity': 0.25,
        'fontSize':'30px'
    },
    300,
    function(){
        console.log('Animation nis complete')
    })
})