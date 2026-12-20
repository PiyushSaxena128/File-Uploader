let btn = document.querySelector("#btn");
btn.addEventListener("click", function () {
    fileinp.click();
});

fileinp.addEventListener("change", function (details) {
    btn.textContent = details.target.files[0].name;
});