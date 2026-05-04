let tableBody = document.querySelector("#logTable tbody");

document.querySelector("#logForm").onsubmit = function (event) {
  event.preventDefault();

  let date = document.querySelector("#date").value;
  let distance = document.querySelector("#distance").value;
  let terrain = document.querySelector("#terrain").value;

  let row = tableBody.insertRow();
  row.insertCell().textContent = date;
  row.insertCell().textContent = distance;
  row.insertCell().textContent = terrain;

  this.reset();
};
