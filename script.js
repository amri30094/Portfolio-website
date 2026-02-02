// script.js
$(document).ready(function(){

  /* Sticky navbar + scroll-up */
  $(window).on('scroll', function(){
    if ($(this).scrollTop() > 20) $('.navbar').addClass('sticky'); else $('.navbar').removeClass('sticky');
    if ($(this).scrollTop() > 500) $('.scroll-up-btn').addClass('show'); else $('.scroll-up-btn').removeClass('show');

    /* animate skill bars when visible */
    $('.progress').each(function(){
      var topOfElement = $(this).offset().top;
      var bottomOfWindow = $(window).scrollTop() + $(window).height();
      if (topOfElement < bottomOfWindow - 50) {
        var w = $(this).attr('data-width') || $(this).data('width') || '0%';
        $(this).css('width', w);
      }
    });
  });

  /* scroll-up click */
  $('.scroll-up-btn').on('click', function(){
    $('html, body').animate({scrollTop: 0}, 500);
  });

  /* navbar hamburger toggle */
  $('.menu-btn-icon').on('click', function(){
    $('.menu').toggleClass('active');
    $(this).find('i').toggleClass('fa-times');
  });

  /* Typed.js */
  var typed = new Typed('.typing', {
    strings: ["Fullstack Web Developer", "UI/UX Designer", "Creative Thinker"],
    typeSpeed: 80,
    backSpeed: 50,
    loop: true
  });

  $('.bar').each(function() {
  const topOfElement = $(this).offset().top;
  const bottomOfWindow = $(window).scrollTop() + $(window).height();
  if (topOfElement < bottomOfWindow - 50) {
    const width = $(this).attr('style').match(/--progress-width:\s*(\d+%)/)[1];
    $(this).css('--progress-width', width);
  }
});


  /* Contact form: simple front-end behavior (no server). Shows a friendly message and clears inputs. */
  $('#contactForm, #contactForm *').off(); // ensure no duplicate handlers
  $('#contactForm').on('submit', function(e){
    e.preventDefault();
    var name = $('#name').val() || $('#name').val();
    var email = $('#email').val() || $('#email').val();
    var subject = $('#subject').val() || $('#subject').val();
    var message = $('#message').val() || $('#message').val();

    // Basic front-end validation
    if (!name || !email || !subject || !message) {
      $('#formMessage').css('color','crimson').text('Please fill in all fields.');
      return;
    }

    // Simulate send (replace with real AJAX to server if available)
    $('#sendBtn').prop('disabled', true).text('Sending...');
    setTimeout(function(){
      $('#sendBtn').prop('disabled', false).text('Send Message');
      $('#formMessage').css('color','green').text('Thank you — your message was sent (simulated).');
      $('#contactForm')[0].reset();
    }, 900);
  });

});
