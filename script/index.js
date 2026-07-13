// ---------- reveal on scroll ----------
const els = document.querySelectorAll(".reveal");
const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
        if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
        }
    });
}, { threshold: 0.12 });
els.forEach((el) => io.observe(el));

// ---------- contact form (EmailJS) ----------
const sendEmail = document.getElementById("send-email");

function sendMail(e) {
    e.preventDefault();

    let parms = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        message: document.getElementById("message").value
    }

    emailjs.send("service_omlj705", "template_n68ovfl", parms)
    .then(() => {
        console.log("Email just send !")
    })
    .catch((err) => console.log("Erreur : ", err))
}

sendEmail.addEventListener("click", sendMail);
