//лаб4 чвстина 1 зав 1
const systemInfo = {
    userAgent: navigator.userAgent,
    platform: navigator.platform,
    language: navigator.language,
    cookiesEnabled: navigator.cookieEnabled,
    online: navigator.onLine
};

// Збереження інформації в localStorage
localStorage.setItem("systemInfo", JSON.stringify(systemInfo));

// Отримання інформації з localStorage
const savedInfo = JSON.parse(localStorage.getItem("systemInfo"));

// Відобрження інформації у футері
const footer = document.querySelector("footer");

const infoBlock = document.createElement("div");
infoBlock.innerHTML = `
    <h3>Системна інформація</h3>
    <p>Браузер та ОС: ${savedInfo.userAgent}</p>
    <p>Платформа: ${savedInfo.platform}</p>
    <p>Мова браузера: ${savedInfo.language}</p>
    <p>Cookies: ${savedInfo.cookiesEnabled ? "Увімкнено" : "Вимкнено"}</p>
    <p>Підключення до інтернету: ${savedInfo.online ? "Є" : "Немає"}</p>
`;

footer.appendChild(infoBlock);




//лаб4 чвстина 1 зав 2
const reviewsContainer = document.getElementById("reviews");

fetch("https://jsonplaceholder.typicode.com/posts/15/comments")
    .then(response => {
        if (!response.ok) {
            throw new Error("Помилка отримання коментарів");
        }

        return response.json();
    })
    .then(comments => {
        comments.forEach(comment => {
            const review = document.createElement("div");
            review.classList.add("review_card");

            review.innerHTML = `
                <h3>${comment.name}</h3>
                <p>${comment.body}</p>
                <small>${comment.email}</small>
            `;

            reviewsContainer.appendChild(review);
        });
    })
    .catch(error => {
        console.error("Помилка:", error);
        reviewsContainer.textContent = "Не вдалося завантажити відгуки.";
    });

 
//лаб4 чвстина 1 зав 3
const contactModal = document.getElementById("contactModal");
const closeModal = document.getElementById("closeModal");


setTimeout(() => {
    contactModal.classList.add("show");
}, 60000);


closeModal.addEventListener("click", () => {
    contactModal.classList.remove("show");
});

//лаб4 чвстина 1 зав 4
// Отримуємо кнопку перемикання теми
const themeToggle = document.getElementById("themeToggle");

// Автоматичне визначення теми залежно від часу
const currentHour = new Date().getHours();

if (currentHour >= 7 && currentHour < 21) {
    document.body.classList.remove("dark-mode");
} else {
    document.body.classList.add("dark-mode");
}

// Змінюємо текст кнопки
function updateButtonText() {
    if (document.body.classList.contains("dark-mode")) {
        themeToggle.textContent = "Увімкнути денну тему";
    } else {
        themeToggle.textContent = "Увімкнути нічну тему";
    }
}

updateButtonText();

// Ручне перемикання теми
themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");

    updateButtonText();
});