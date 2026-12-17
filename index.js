
// ================= NAVBAR SMOOTH SCROLL =================

$('.nav-link, .navbar-brand').on('click', function(e) {

    const href = $(this).attr('href');

    if (!href || !href.startsWith('#')) {
        return;
    }

    const target = document.querySelector(href);

    if (!target) {
        return;
    }

    e.preventDefault();

    const navElement = document.getElementById('mainNavbar');

    const navInstance =
        bootstrap.Collapse.getInstance(navElement);

    if (navInstance && navElement.classList.contains('show')) {
        navInstance.hide();
    }

    history.replaceState(null, '', href);

    $('html, body').stop().animate({
        scrollTop: $(target).offset().top - 70
    }, 500);

});


// ================= ACTIVE NAVBAR ON SCROLL =================

const sections = document.querySelectorAll('section[id]');

const navLinks = document.querySelectorAll('.nav-link[data-page]');

const sectionObserver = new IntersectionObserver(function(entries) {

    entries.forEach(function(entry) {

        if (entry.isIntersecting) {

            navLinks.forEach(function(link) {

                link.classList.remove('active');

                if (link.dataset.page === entry.target.id) {
                    link.classList.add('active');
                }

            });

        }

    });

}, {
    root: null,
    rootMargin: '-25% 0px -65% 0px',
    threshold: 0
});

sections.forEach(function(section) {
    sectionObserver.observe(section);
});


// ================= PROJECT FILTER =================

$('.filter-btn').on('click', function() {

    $('.filter-btn').removeClass('active');

    $(this).addClass('active');

    const filter = $(this).attr('data-filter');

    $('.project-item').each(function() {

        const category = $(this).attr('data-category');

        if (filter === 'all' || category === filter) {

            $(this).stop(true, true).fadeIn(300);

        } else {

            $(this).stop(true, true).fadeOut(200);

        }

    });

});


// ================= SKILLS ANIMATION =================

let skillsAnimated = false;

const skillsSection = document.getElementById('skills');

const skillsObserver = new IntersectionObserver(function(entries) {

    entries.forEach(function(entry) {

        if (entry.isIntersecting && !skillsAnimated) {

            skillsAnimated = true;

            document.querySelectorAll('.progress-bar').forEach(function(bar) {

                bar.style.width = bar.dataset.width;

            });

        }

    });

}, {
    threshold: 0.2
});

skillsObserver.observe(skillsSection);


// ================= COUNTER ANIMATION =================

let counterAnimated = false;

function animateCounters() {

    if (counterAnimated) return;

    counterAnimated = true;

    $('.counter').each(function() {

        const counter = $(this);

        const target = Number(counter.attr('data-count'));

        $({number: 0}).animate(
            {number: target},
            {
                duration: 1500,

                easing: 'swing',

                step: function() {
                    counter.text(Math.ceil(this.number) + '+');
                },

                complete: function() {
                    counter.text(target + '+');
                }
            }
        );

    });

}

const homeObserver = new IntersectionObserver(function(entries) {

    entries.forEach(function(entry) {

        if (entry.isIntersecting) {
            animateCounters();
        }

    });

}, {
    threshold: 0.3
});

homeObserver.observe(document.getElementById('home'));


// ================= REVEAL ANIMATION =================

const revealObserver = new IntersectionObserver(function(entries) {

    entries.forEach(function(entry) {

        if (entry.isIntersecting) {

            entry.target.classList.add('visible');

            revealObserver.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.1
});

document.querySelectorAll('.reveal').forEach(function(element) {
    revealObserver.observe(element);
});


// ================= DOWNLOAD RESUME =================

function downloadResume() {

    const resumeText = `
MUHAMMAD ARSLAN
Frontend Developer

CONTACT DETAILS
Phone: 03485400726
Email: muhammadarslan76932@gmail.com
Location: Azad Jammu and Kashmir

PROFESSIONAL SUMMARY

Creative and motivated frontend developer interested in
building modern and responsive web applications.

TECHNICAL SKILLS

HTML5
CSS3
Bootstrap 5
JavaScript
jQuery
React.js
Responsive Web Design

FEATURED PROJECTS

1. Vehicle Management Website
2. Explore Azad Jammu and Kashmir Tourism Website
3. Live Weather Website
4. Responsive Mobile Website

EDUCATION

Add your actual education details.

EXPERIENCE

Add your actual work experience.

`;

    const blob = new Blob(
        [resumeText],
        {type: 'text/plain;charset=utf-8'}
    );

    const url = URL.createObjectURL(blob);

    const link = document.createElement('a');

    link.href = url;

    link.download = 'Muhammad-Arslan-Resume.txt';

    document.body.appendChild(link);

    link.click();

    link.remove();

    setTimeout(function() {
        URL.revokeObjectURL(url);
    }, 1000);

}


// ================= CONTACT FORM =================

$('#contactForm').on('submit', function(e) {

    e.preventDefault();

    const name = $('#name').val().trim();

    const email = $('#email').val().trim();

    const subject = $('#subject').val().trim();

    const message = $('#message').val().trim();

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name || !email || !subject || !message) {

        $('#formMessage').html(
            '<div class="alert alert-danger">Please fill in all fields.</div>'
        );

        return;
    }

    if (!emailPattern.test(email)) {

        $('#formMessage').html(
            '<div class="alert alert-danger">Please enter a valid email address.</div>'
        );

        return;
    }

    const mailto =
        'mailto:muhammadarslan76932@gmail.com' +
        '?subject=' + encodeURIComponent(subject) +
        '&body=' + encodeURIComponent(
            'Name: ' + name +
            '\nEmail: ' + email +
            '\n\nMessage:\n' + message
        );

    $('#formMessage').html(
        '<div class="alert alert-info">Opening your email application to send the message...</div>'
    );

    window.location.href = mailto;

});


// ================= BACK TO TOP =================

$(window).on('scroll', function() {

    if ($(this).scrollTop() > 300) {

        $('#backTop').fadeIn();

    } else {

        $('#backTop').fadeOut();

    }

});

$('#backTop').on('click', function() {

    $('html, body').animate({
        scrollTop: 0
    }, 500);

});


// ================= CURRENT YEAR =================

$('#currentYear').text(new Date().getFullYear());


// ================= INITIAL PAGE / HASH =================

$(document).ready(function() {

    const hash = window.location.hash;

    if (hash) {

        const target = document.querySelector(hash);

        if (target && target.matches('section[id]')) {

            setTimeout(function() {

                window.scrollTo({
                    top: target.offsetTop - 70,
                    behavior: 'smooth'
                });

            }, 200);

        }

    }

});

