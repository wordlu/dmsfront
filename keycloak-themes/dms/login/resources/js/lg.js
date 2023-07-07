$(function(){
  $('#username').on('focus',function(){
    $(this).parent('.lg-from-username').css('border','1px solid #FF7900')
  })

  $('#username').on('blur',function(){
    $(this).parent('.lg-from-username').css('border','1px solid #E1E3EB')
  })

  $('#password').on('focus',function(){
    $(this).parent('.lg-from-password').css('border','1px solid #FF7900')
  })

  $('#password').on('blur',function(){
    $(this).parent('.lg-from-password').css('border','1px solid #E1E3EB')
  })
})