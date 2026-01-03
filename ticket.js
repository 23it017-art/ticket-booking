
document.getElementById("tra").addEventListener("submit", function (e) {
  e.preventDefault();
  const inputs = document.querySelectorAll("input[type='text']");
  const bookingDetails = {
    from: inputs[0].value,
    to: inputs[1].value,
    outDate: inputs[2].value,
    returnDate: inputs[3].value,
    passengers: inputs[4].value
  };
  localStorage.setItem("bookingDetails", JSON.stringify(bookingDetails));
  const tableBody = document.querySelector("#patientTable tbody");
  tableBody.innerHTML = `
    <tr>
      <td>${bookingDetails.from}</td>
      <td>${bookingDetails.to}</td>
      <td>${bookingDetails.outDate}</td>
      <td>${bookingDetails.returnDate}</td>
      <td>${bookingDetails.passengers}</td>
    </tr>
  `;
  alert("Booking details saved and displayed!");
});
