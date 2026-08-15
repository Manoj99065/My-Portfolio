// // // // Navbar elements
// // // const navs = document.querySelectorAll('.nav-list li');
// // // const cube = document.querySelector('.box');

// // // // section
// // // const sections = document.querySelectorAll('.section');

// // // // Resume section
// // // const resumeLists = document.querySelectorAll('.resume-list');
// // // const resumeBoxs = document.querySelectorAll('.resume-box');

// // // // Portfolio section
// // // const PortfolioLists = document.querySelectorAll('.portfolio-list');
// // // const portfolioBoxs = document.querySelectorAll('.portfolio-box');


// // // // Navbar actions + cube rotation
// // // navs.forEach((nav, idx) => {
// // //     nav.addEventListener('click', () => {

// // //         document.querySelector('.nav-list li.active').classList.remove('active');
// // //         nav.classList.add('active');

// // //         // cube.style.transform = `rotateY(${idx * -90}deg)`;
// // //         cube.style.transform = `rotateY(${idx * -90}deg)`;



// // //         document.querySelector('.section.active').classList.remove('active');
// // //         sections[idx].classList.add('active');
// // //         const array = Array.from(sections);
// // //         const arrSecs = array.slice(1, -1); // only require indexes 1,2,3 or does not require start and end indexes;
// // //         arrSecs.forEach(arrSec => {
// // //             if (arrSec.classList.contains('active')) {
// // //                 // console.log('ok');
// // //                 section[4].classList.add('action-contact');
// // //             }
// // //         });
// // //         if (sections[0].classList.contains('active')) {
// // //             sections[4].classList.remove('action-contact');
// // //         }
// // //     });
// // // });


// // // // Resume tab switching
// // // resumeLists.forEach((list, idx) => {
// // //     list.addEventListener('click', () => {

// // //         document.querySelector('.resume-list.active').classList.remove('active');
// // //         list.classList.add('active');

// // //         document.querySelector('.resume-box.active').classList.remove('active');
// // //         resumeBoxs[idx].classList.add('active');
// // //     });
// // // });


// // // // Portfolio tab switching
// // // PortfolioLists.forEach((list, idx) => {
// // //     list.addEventListener('click', () => {

// // //         document.querySelector('.portfolio-list.active').classList.remove('active');
// // //         list.classList.add('active');

// // //         document.querySelector('.portfolio-box.active').classList.remove('active');
// // //         portfolioBoxs[idx].classList.add('active');
// // //     });
// // // });

// // // setTimeout(() => {
// // //     sections[4].classList.remove('active');
// // // }, 2000);


// // // Navbar elements
// // const navs = document.querySelectorAll('.nav-list li');
// // const cube = document.querySelector('.box');

// // // section
// // const sections = document.querySelectorAll('.section');

// // // Resume section
// // const resumeLists = document.querySelectorAll('.resume-list');
// // const resumeBoxs = document.querySelectorAll('.resume-box');

// // // Portfolio section
// // const PortfolioLists = document.querySelectorAll('.portfolio-list');
// // const portfolioBoxs = document.querySelectorAll('.portfolio-box');


// // // Navbar actions + cube rotation
// // navs.forEach((nav, idx) => {
// //     nav.addEventListener('click', () => {

// //         document.querySelector('.nav-list li.active').classList.remove('active');
// //         nav.classList.add('active');

// //         cube.style.transform = `rotateY(${idx * -90}deg)`;

// //         document.querySelector('.section.active').classList.remove('active');
// //         sections[idx].classList.add('active');

// //         const array = Array.from(sections);
// //         const arrSecs = array.slice(1, -1);

// //         arrSecs.forEach(arrSec => {
// //             if (arrSec.classList.contains('active')) {
// //                 // Your existing code
// //                 // section[4].classList.add('action-contact');
// //             }
// //         });

// //         if (sections[0].classList.contains('active')) {
// //             sections[4].classList.remove('action-contact');
// //         }
// //     });
// // });


// // // Resume tab switching
// // resumeLists.forEach((list, idx) => {
// //     list.addEventListener('click', () => {

// //         document.querySelector('.resume-list.active').classList.remove('active');
// //         list.classList.add('active');

// //         document.querySelector('.resume-box.active').classList.remove('active');
// //         resumeBoxs[idx].classList.add('active');
// //     });
// // });


// // // Portfolio tab switching
// // PortfolioLists.forEach((list, idx) => {
// //     list.addEventListener('click', () => {

// //         document.querySelector('.portfolio-list.active').classList.remove('active');
// //         list.classList.add('active');

// //         document.querySelector('.portfolio-box.active').classList.remove('active');
// //         portfolioBoxs[idx].classList.add('active');
// //     });
// // });


// // // Contact section
// // setTimeout(() => {
// //     sections[4].classList.remove('active');
// // }, 2000);



// // // ==================================================
// // // CONTACT FORM - EMAILJS
// // // ==================================================

// // (function() {
// //     emailjs.init({
// //         publicKey: "AncCPv9c4B94ULauL"
// //     });
// // })();


// // const contactForm = document.querySelector('.contact-form');

// // if (contactForm) {

// //     contactForm.addEventListener('submit', function(event) {

// //         event.preventDefault();

// //         const button = contactForm.querySelector('button[type="submit"]');

// //         // Change button text
// //         button.innerText = "Sending...";
// //         button.disabled = true;


// //         emailjs.sendForm(
// //                 'service_7msemcf',
// //                 '45awvf2',
// //                 contactForm
// //             )
// //             .then(function() {

// //                 alert("Message sent successfully! ✅");

// //                 contactForm.reset();

// //                 button.innerText = "Send Message";
// //                 button.disabled = false;

// //             })
// //             .catch(function(error) {

// //                 console.error("EmailJS Error:", error);

// //                 alert("Message failed to send. Please try again. ❌");

// //                 button.innerText = "Send Message";
// //                 button.disabled = false;

// //             });

// //     });

// // }



// // ============================================================
// // 1. NAVBAR, CUBE ROTATION, SECTIONS
// // ============================================================
// const navs = document.querySelectorAll('.nav-list li');
// const cube = document.querySelector('.box');
// const sections = document.querySelectorAll('.section');

// const resumeLists = document.querySelectorAll('.resume-list');
// const resumeBoxs = document.querySelectorAll('.resume-box');

// const PortfolioLists = document.querySelectorAll('.portfolio-list');
// const portfolioBoxs = document.querySelectorAll('.portfolio-box');

// // Navbar actions + cube rotation
// navs.forEach((nav, idx) => {
//     nav.addEventListener('click', () => {

//         document.querySelector('.nav-list li.active').classList.remove('active');
//         nav.classList.add('active');

//         cube.style.transform = `rotateY(${idx * -90}deg)`;

//         document.querySelector('.section.active').classList.remove('active');
//         sections[idx].classList.add('active');

//         const array = Array.from(sections);
//         const arrSecs = array.slice(1, -1);

//         arrSecs.forEach(arrSec => {
//             if (arrSec.classList.contains('active')) {
//                 // Your existing code
//             }
//         });

//         if (sections[0].classList.contains('active')) {
//             sections[4].classList.remove('action-contact');
//         }
//     });
// });

// // Resume tab switching
// resumeLists.forEach((list, idx) => {
//     list.addEventListener('click', () => {

//         document.querySelector('.resume-list.active').classList.remove('active');
//         list.classList.add('active');

//         document.querySelector('.resume-box.active').classList.remove('active');
//         resumeBoxs[idx].classList.add('active');
//     });
// });

// // Portfolio tab switching
// PortfolioLists.forEach((list, idx) => {
//     list.addEventListener('click', () => {

//         document.querySelector('.portfolio-list.active').classList.remove('active');
//         list.classList.add('active');

//         document.querySelector('.portfolio-box.active').classList.remove('active');
//         portfolioBoxs[idx].classList.add('active');
//     });
// });

// // Contact section
// setTimeout(() => {
//     sections[4].classList.remove('active');
// }, 2000);

// // ============================================================
// // 2. CONTACT FORM - EMAILJS (FIXED)
// // ============================================================

// emailjs.init("AncCPv9c4B94ULauL");

// const contactForm = document.querySelector('.contact-form');

// if (contactForm) {

//     contactForm.addEventListener('submit', function(event) {

//         event.preventDefault();

//         const button = contactForm.querySelector('button[type="submit"]');
//         const originalText = button.innerText;

//         button.innerText = "Sending...";
//         button.disabled = true;

//         emailjs.sendForm(
//                 'service_z754x7p',
//                 'template_za16bnr', // ✅ "template_" LAGAYA
//                 contactForm
//             )
//             .then(function() {
//                 alert("✅ Message sent successfully!");
//                 contactForm.reset();
//                 button.innerText = originalText;
//                 button.disabled = false;
//             })
//             .catch(function(error) {
//                 console.error("EmailJS Error:", error);
//                 alert("❌ Message failed to send. Please try again.");
//                 button.innerText = originalText;
//                 button.disabled = false;
//             });

//     });

// }

// ============================================================
// 1. NAVBAR, CUBE ROTATION, SECTIONS (FIXED)
// ============================================================

const navs = document.querySelectorAll('.nav-list li');
const cube = document.querySelector('.box');
const sections = document.querySelectorAll('.section');

const resumeLists = document.querySelectorAll('.resume-list');
const resumeBoxs = document.querySelectorAll('.resume-box');

const PortfolioLists = document.querySelectorAll('.portfolio-list');
const portfolioBoxs = document.querySelectorAll('.portfolio-box');

// Navbar actions + cube rotation
navs.forEach((nav, idx) => {
    nav.addEventListener('click', () => {

        // ✅ FIX: Check karo ke active element exist karta hai ya nahi
        const activeNav = document.querySelector('.nav-list li.active');
        if (activeNav) {
            activeNav.classList.remove('active');
        }
        nav.classList.add('active');

        cube.style.transform = `rotateY(${idx * -90}deg)`;

        // ✅ FIX: Check karo ke active section exist karta hai ya nahi
        const activeSection = document.querySelector('.section.active');
        if (activeSection) {
            activeSection.classList.remove('active');
        }
        sections[idx].classList.add('active');

        const array = Array.from(sections);
        const arrSecs = array.slice(1, -1);

        arrSecs.forEach(arrSec => {
            if (arrSec.classList.contains('active')) {
                // ✅ Agar koi section (1,2,3) active hai toh contact section mein action-contact add karo
                sections[4].classList.add('action-contact');
            }
        });

        if (sections[0].classList.contains('active')) {
            sections[4].classList.remove('action-contact');
        }
    });
});

// Resume tab switching
resumeLists.forEach((list, idx) => {
    list.addEventListener('click', () => {

        const activeList = document.querySelector('.resume-list.active');
        if (activeList) {
            activeList.classList.remove('active');
        }
        list.classList.add('active');

        const activeBox = document.querySelector('.resume-box.active');
        if (activeBox) {
            activeBox.classList.remove('active');
        }
        resumeBoxs[idx].classList.add('active');
    });
});

// Portfolio tab switching
PortfolioLists.forEach((list, idx) => {
    list.addEventListener('click', () => {

        const activeList = document.querySelector('.portfolio-list.active');
        if (activeList) {
            activeList.classList.remove('active');
        }
        list.classList.add('active');

        const activeBox = document.querySelector('.portfolio-box.active');
        if (activeBox) {
            activeBox.classList.remove('active');
        }
        portfolioBoxs[idx].classList.add('active');
    });
});

// Contact section - default hide
setTimeout(() => {
    sections[4].classList.remove('active');
}, 2000);

// ============================================================
// 2. CONTACT FORM - EMAILJS (FIXED - WITH BETTER ERROR LOGGING)
// ============================================================

emailjs.init("AncCPv9c4B94ULauL");

const contactForm = document.querySelector('.contact-form');

if (contactForm) {

    contactForm.addEventListener('submit', function(event) {

        event.preventDefault();

        const button = contactForm.querySelector('button[type="submit"]');
        const originalText = button.innerText;

        button.innerText = "Sending...";
        button.disabled = true;

        emailjs.sendForm(
                'service_z754x7p', // ✅ Service ID
                'template_e7t9ddq', // ✅ Template ID
                contactForm
            )
            .then(function(response) {
                console.log("✅ Success:", response);
                alert("✅ Message sent successfully!");
                contactForm.reset();
                button.innerText = originalText;
                button.disabled = false;
            })
            .catch(function(error) {
                console.error("❌ EmailJS Error:", error);
                console.log("Status:", error.status);
                console.log("Text:", error.text);
                alert("❌ Message failed to send. Please try again.\nError: " + (error.text || "Unknown error"));
                button.innerText = originalText;
                button.disabled = false;
            });

    });

}