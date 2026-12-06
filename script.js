
// Select the theme button
const themeBtn = document.querySelector("#theme-btn");

// Add click event to toggle theme
themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("light-mode");

    if (document.body.classList.contains("light-mode")) {
        themeBtn.textContent = "Dark Mode";
    } else {
        themeBtn.textContent = "Light Mode";
    }

});


// Select the heading
const heading = document.querySelector("#heading");

console.log(heading);


// Array of skills
const skills = [
    "C++",
    "DSA",
    "HTML",
    "CSS",
    "JavaScript"
];

// forEach example
skills.forEach((skill) => {
    console.log(skill);
});


// Array of project objects
const projects = [
    {
        name: "Personal Portfolio",
        technology: "HTML, CSS, JavaScript"
    },
    {
        name: "DSA Practice",
        technology: "C++"
    }
];

// Loop through project objects
projects.forEach((project) => {
    console.log(project.name);
    console.log(project.technology);
});


// Update copyright year
const year = document.querySelector("#year");

year.textContent = new Date().getFullYear();
