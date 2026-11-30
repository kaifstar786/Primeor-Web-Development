
// Task 1: Interactive Color Changing Button
const colorButton = document.getElementById("colorButton");

colorButton.addEventListener("click", function () {
    colorButton.style.backgroundColor = "#16a34a";
    colorButton.style.color = "white";
    colorButton.textContent = "Color Changed!";
});


// Task 2: Greeting Based on Current Time
const greeting = document.getElementById("greeting");

const currentHour = new Date().getHours();

let message;

if (currentHour < 12) {
    message = "Good Morning!";
} else if (currentHour < 17) {
    message = "Good Afternoon!";
} else {
    message = "Good Evening!";
}

greeting.textContent = message;
alert(message);


// Task 3: Addition Calculator
const calculateButton = document.getElementById("calculateButton");

calculateButton.addEventListener("click", function () {

    const firstNumber = document.getElementById("number1").value;
    const secondNumber = document.getElementById("number2").value;

    const result = document.getElementById("result");

    if (firstNumber === "" || secondNumber === "") {
        result.textContent = "Please enter both numbers.";
        return;
    }

    const sum = Number(firstNumber) + Number(secondNumber);

    result.textContent = "Result: " + sum;
});// Contact Form Submission
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    formMessage.textContent =
        "Thank you! Your message has been submitted successfully.";

    formMessage.style.color = "green";

    contactForm.reset();
});

