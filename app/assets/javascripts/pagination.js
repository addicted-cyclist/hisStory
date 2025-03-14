document.addEventListener("DOMContentLoaded", function () {
  const loadMoreButton = document.querySelector(".load-more__button");
  if (!loadMoreButton) return;

  loadMoreButton.addEventListener("click", function () {
    let page = this.getAttribute("data-page");

    fetch(`${window.location.pathname}/load_more?page=${page}`, {
      headers: { "X-Requested-With": "XMLHttpRequest" },
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Error with ${response.url} request`);
        }
        return response.json();
      })
      .then((data) => {
        if (data.posts) {
          document.querySelector(".posts-list__items").insertAdjacentHTML("beforeend", data.posts);
          this.setAttribute("data-page", data.next_page);
        }
        if (!data.has_next_page) {
          loadMoreButton.remove();
        }
      })
      .catch((error) => console.error("Ошибка загрузки постов:", error));
  });
});
