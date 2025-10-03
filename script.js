
        $(document).ready(function() {
            // Mobile menu toggle
            $('.mobile-menu').click(function() {
                $('.nav-links').toggleClass('active');
            });

            // Header scroll effect
            $(window).scroll(function() {
                if ($(this).scrollTop() > 50) {
                    $('#header').addClass('header-scrolled');
                } else {
                    $('#header').removeClass('header-scrolled');
                }
            });

            // Smooth scrolling for anchor links
            $('a[href*="#"]').on('click', function(e) {
                e.preventDefault();
                
                $('html, body').animate(
                    {
                        scrollTop: $($(this).attr('href')).offset().top - 80,
                    },
                    500,
                    'linear'
                );
                
                // Close mobile menu after click
                $('.nav-links').removeClass('active');
            });

            // Fade in animation on scroll
            function checkFade() {
                $('.fade-in').each(function() {
                    var elementTop = $(this).offset().top;
                    var elementBottom = elementTop + $(this).outerHeight();
                    var viewportTop = $(window).scrollTop();
                    var viewportBottom = viewportTop + $(window).height();
                    
                    if (elementBottom > viewportTop && elementTop < viewportBottom) {
                        $(this).addClass('visible');
                    }
                });
            }
            
            // Check fade on load and scroll
            $(window).on('load scroll', checkFade);
            
            // Service cards hover effect
            $('.service-card').hover(
                function() {
                    $(this).find('.service-icon').css({
                        'background': 'var(--primary)',
                        'color': 'white'
                    });
                },
                function() {
                    $(this).find('.service-icon').css({
                        'background': 'rgba(67, 97, 238, 0.1)',
                        'color': 'var(--primary)'
                    });
                }
            );
            
            // Animate CTA button on hover
            $('.cta-button').hover(
                function() {
                    $(this).css('transform', 'translateY(-3px)');
                },
                function() {
                    $(this).css('transform', 'translateY(0)');
                }
            );
        });
   