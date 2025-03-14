document.addEventListener("DOMContentLoaded", function () {
  const loadMoreButton = document.querySelector("#load-more");
  if (!loadMoreButton) return;

  loadMoreButton.addEventListener("click", function () {
    let page = this.getAttribute("data-page");

    fetch(`${window.location.pathname}/load_more?page=${page}`, {
      headers: { "X-Requested-With": "XMLHttpRequest" },
    })
      .then((response) => response.text())
      .then((html) => {
        document.querySelector("#posts").insertAdjacentHTML("beforeend", html);

        let newPage = parseInt(page) + 1;
        this.setAttribute("data-page", newPage);

        // Убираем кнопку, если больше страниц нет
        if (!document.querySelector("#load-more")) {
          this.remove();
        }
      })
      .catch((error) => console.error("Ошибка загрузки постов:", error));
  });
});
