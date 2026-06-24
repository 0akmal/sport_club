const cards = document.querySelectorAll('.feature-card');

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if(entry.isIntersecting){

            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
            observer.unobserve(entry.target);

        }

    });

});

cards.forEach(card => {

    card.style.opacity = "0";
    card.style.transform = "translateY(50px)";
    card.style.transition = "0.8s";

    observer.observe(card);

});

const trainerCards = document.querySelectorAll('.trainer-card');

trainerCards.forEach(card => {

    card.style.opacity = "0";
    card.style.transform = "translateY(50px)";
    card.style.transition = ".8s";

    observer.observe(card);

});

const priceCards = document.querySelectorAll('.price-card');

priceCards.forEach(card => {

    card.style.opacity = "0";
    card.style.transform = "translateY(50px)";
    card.style.transition = ".8s";

    observer.observe(card);

});

const reviewCards = document.querySelectorAll('.review-card');

reviewCards.forEach(card => {

    card.style.opacity = "0";
    card.style.transform = "translateY(50px)";
    card.style.transition = ".8s";

    observer.observe(card);

});

const contactItems = document.querySelectorAll(
    '.info-item, .contact-form'
);

contactItems.forEach(item => {

    item.style.opacity = "0";
    item.style.transform = "translateY(50px)";
    item.style.transition = ".8s";

    observer.observe(item);

});

const form = document.getElementById('contactForm');
const success = document.querySelector('.success-message');

if(form){

    form.addEventListener('submit', function(e){

        e.preventDefault();

        success.style.display = 'block';

        form.reset();

    });

}

const phoneInput = document.getElementById('phone');

if(phoneInput){

    phoneInput.addEventListener('input', function(e){

        let x = e.target.value.replace(/\D/g, '');

        if(x.startsWith('992')){
            x = x.substring(3);
        }

        let result = '+992 ';

        if(x.length > 0)
            result += '(' + x.substring(0,2);

        if(x.length >= 2)
            result += ') ';

        if(x.length > 2)
            result += x.substring(2,5);

        if(x.length > 5)
            result += '-' + x.substring(5,7);

        if(x.length > 7)
            result += '-' + x.substring(7,9);

        e.target.value = result;

    });

}

const burger = document.getElementById('burger');
const nav = document.getElementById('nav');

if(burger){

    burger.addEventListener('click', () => {
        nav.classList.toggle('active');
    });

}

const counters = document.querySelectorAll('.counter');

counters.forEach(counter => {

    const update = () => {

        const target = +counter.getAttribute('data-count');
        const current = +counter.innerText;

        const step = target / 100;

        if(current < target){
            counter.innerText = Math.ceil(current + step);
            setTimeout(update, 30);
        } else {
            counter.innerText = target;
        }

    };

    update();

});