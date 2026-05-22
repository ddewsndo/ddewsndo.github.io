// store reference to the h1 in a variable
//const myHeading = document.querySelector("h1");
//update the text content of h1
//myHeading.textContent = "GOT EM";

//////////////////////////////////////////////////

const myImage = document.querySelector("img");
const myHeading = document.querySelector("h1");

myImage.addEventListener("click", () => {
    const mySrc = myImage.getAttribute("src");
    if (mySrc === "images/hapeDru.jpg"){
        myImage.setAttribute("src", "images/heavy.jpg")
        myHeading.textContent = "GOT 'EM";
    } else {
        myImage.setAttribute("src", "images/hapeDru.jpg");
        myHeading.textContent = "Drew's Portfolio woohoo";
    }
});