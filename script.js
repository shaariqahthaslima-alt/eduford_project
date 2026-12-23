

// 1. Mobile Navigation
var navLinks = document.getElementById("navLinks");

function showMenu() {
    navLinks.style.right = "0";
}

function hideMenu() {
    navLinks.style.right = "-200px";
}


// 2. Contact Form Validation
var contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        var name = document.getElementById("name").value.trim();
        var email = document.getElementById("email").value.trim();
        var subject = document.getElementById("subject").value.trim();
        var message = document.getElementById("message").value.trim();

        if (name === "" || email === "" || subject === "" || message === "") {
            document.getElementById("formMessage").textContent =
                "Please fill all fields.";
        } else {

            var formMessage = document.getElementById("formMessage");

          formMessage.textContent =
          "Thank you! Your message has been received.";
            

            
        }
    });
}


// 3. Back to Top Button
var backToTop = document.getElementById("backToTop");

if (backToTop) {

    window.addEventListener("scroll", function() {

        if (window.scrollY > 300) {
            backToTop.style.display = "block";
        } else {
            backToTop.style.display = "none";
        }

    });

    backToTop.addEventListener("click", function() {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });
}

// 4. Active Navigation Highlighting

var sections = document.querySelectorAll("section[id]");
var navItems = document.querySelectorAll(".nav-links ul li a");

window.addEventListener("scroll", function() {

    var currentSection = "";

    sections.forEach(function(section) {

        var sectionTop = section.offsetTop - 150;
        var sectionHeight = section.offsetHeight;

        if (window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight) {

            currentSection = section.getAttribute("id");

        }

    });

    navItems.forEach(function(link) {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {
            link.classList.add("active");
        }

    });

});

// 5. Close Mobile Menu After Clicking a Link

var menuLinks = document.querySelectorAll(".nav-links ul li a");

menuLinks.forEach(function(link) {
    link.addEventListener("click", function() {
        hideMenu();
    });
});