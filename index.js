// Smooth scroll to Section 2
document.getElementById("bookNowBtn").addEventListener("click", () => {
    document.getElementById("servicesSection").scrollIntoView({ behavior: "smooth" });
});


// CART SYSTEM
let addButtons = document.querySelectorAll(".service-add-btn");
let cartBody = document.getElementById("cart-body");
let emptyState = document.getElementById("emptyState");
let totalAmount = document.getElementById("totalAmount");

let serial = 1;
let total = 0;

addButtons.forEach((btn) => {
    btn.addEventListener("click", () => {

        let row = btn.parentElement; // service-row
        let name = row.querySelector(".service-name").textContent;
        let price = parseInt(row.querySelector(".service-price").textContent);

        // ---------------- REMOVE ITEM ----------------
        if (btn.classList.contains("added")) {
            let rowId = btn.dataset.row;
            let oldPrice = parseInt(btn.dataset.price);

            document.getElementById(rowId).remove();

            total -= oldPrice;
            totalAmount.textContent = "₹ " + total;

            btn.textContent = "Add";
            btn.classList.remove("added");

            if (cartBody.children.length === 0) {
                emptyState.style.display = "block";
            }

            return;
        }

        // ---------------- ADD ITEM ----------------
        emptyState.style.display = "none";

        let tr = document.createElement("tr");
        let rowId = "row-" + serial;
        tr.id = rowId;

        tr.innerHTML = `
            <td>${serial}</td>
            <td>${name}</td>
            <td>₹${price}</td>
        `;

        cartBody.appendChild(tr);

        total += price;
        totalAmount.textContent = "₹ " + total;

        btn.classList.add("added");
        btn.textContent = "Remove";

        btn.dataset.row = rowId;
        btn.dataset.price = price;

        serial++;
    });
});



// ---------------- EMAILJS BOOKING SYSTEM ----------------
document.getElementById("finalBookBtn").addEventListener("click", function () {

    let name = document.getElementById("nameInput").value;
    let email = document.getElementById("emailInput").value;
    let phone = document.getElementById("phoneInput").value;

    if (cartBody.children.length === 0) {
        alert("Add at least one service before booking.");
        return;
    }

    if (!name || !email || !phone) {
        alert("Please fill all fields before booking.");
        return;
    }

    emailjs.send("service_3n5r41d", "template_4cki9wl", {
        user_name: name,
        user_email: email,
        user_phone: phone,
        total_amount: total
    }, "xx_hXLhvZk75Iir8-") 
    .then(function () {
        alert("Booking Successful! A confirmation email has been sent.");
    })
    .catch(function (err) {
        alert("Error sending email. Check console.");
        console.log(err);
    });

});
