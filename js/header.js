document.addEventListener("DOMContentLoaded", function () {
  fetch("./header.html")
    .then((res) => {
      if (!res.ok) {
        throw new Error("Network response was not ok");
      }
      return res.text();
    })
    .then((data) => {
      const headerElement = document.getElementById("headers");
      if (headerElement) {
        headerElement.innerHTML = data;
      } else {
        console.error("Element with id 'headers' not found in the DOM.");
      }
    })
    .catch((error) => {
      console.error("There was a problem with the fetch operation:", error);
    });
});
