const wrappers = document.querySelectorAll(".questions-wrapper");

const closeAll = () => {
    wrappers.forEach((question) => {
        question.classList.remove("is-open");
        question.querySelector("button").setAttribute("aria-expanded", "false");;
        question.querySelector(".question-header img").src = "./assets/images/icon-plus.svg";
    });
};

wrappers.forEach((question) => {
    const button = question.querySelector("button");
    const icon = question.querySelector(".question-header img");

    button.addEventListener("click", () => {
        const isOpenedBefore = question.classList.contains("is-open");

        closeAll();

        if (!isOpenedBefore) {
            question.classList.add("is-open");
            button.setAttribute("aria-expanded", "true");
            icon.src = "./assets/images/icon-minus.svg"
        }
    });
});