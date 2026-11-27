function showPage(pageId) {
    document.querySelectorAll(".page").forEach(page => {
        page.hidden = true;
    });

    document.getElementById(pageId).hidden = false;

    window.scrollTo(0, 0);
}

function applyAdmission(event) {
    event.preventDefault();
    alert("Application submitted successfully!");
    event.target.reset();
}

function sendMessage(event) {
    event.preventDefault();
    alert("Message sent successfully!");
    event.target.reset();
}

function loginStudent(event) {
    event.preventDefault();
    alert("Demo login successful!");
}