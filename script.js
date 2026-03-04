function toggleMenu() {
    document.getElementById("menu").classList.toggle("active");
}

function validateForm() {

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let message = document.getElementById("message").value;

    if(name === "" || email === "" || message === "") {
        document.getElementById("formMessage").innerText = 
        "Please fill all fields.";
        return false;
    }

    document.getElementById("formMessage").innerText = 
    "Message sent successfully!";

    return false; 
}