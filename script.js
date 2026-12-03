const form = document.querySelector("#studentForm");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  document.querySelector("#cardSchool").textContent =
    document.querySelector("#school").value.trim() || "Your School";

  document.querySelector("#cardName").textContent =
    document.querySelector("#name").value.trim() || "Student Name";

  document.querySelector("#cardNumber").textContent =
    document.querySelector("#studentNumber").value.trim() || "SAMPLE-001";

  document.querySelector("#cardGrade").textContent =
    document.querySelector("#grade").value.trim() || "Grade or class";

  document.querySelector("#cardEmail").textContent =
    document.querySelector("#email").value.trim() || "—";
});

document.querySelector("#printButton").addEventListener("click", () => {
  window.print();
});