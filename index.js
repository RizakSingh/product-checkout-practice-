// Scroll to section 2
const bookBtn = document.getElementById("bookNowBtn");
const section2 = document.getElementById("servicesSection");

bookBtn.addEventListener("click", () => {
    section2.scrollIntoView({ behavior: "smooth" });
});


// CART LOGIC
let addButtons = document.querySelectorAll(".service-add-btn");
let cartTable = document.querySelector(".cart-table");
let emptyBox = document.querySelector(".cart-empty");
let totalAmount = document.querySelector(".cart-total-price");

let serial = 1;
let total = 0;

addButtons.forEach((btn) => {
    btn.addEventListener("click", () => {

        // If already added → Remove it
        if (btn.classList.contains("added")) {

            let price = parseInt(btn.dataset.price);
            total -= price;
            totalAmount.textContent = "₹ " + total;

            // remove the row
            let rowId = btn.dataset.row;
            document.getElementById(rowId).remove();

            btn.textContent = "Add Item +";
            btn.classList.remove("added");

            // if cart empty → show empty message
            if (cartTable.querySelectorAll("tr").length === 1) {
                emptyBox.style.display = "block";
            }

            return;
        }

        // FIRST TIME ADDING ------------------------------

        let parent = btn.parentElement;
        let name = parent.querySelector(".service-name").textContent;
        let price = parseInt(parent.querySelector(".service-price").textContent.replace("₹",""));

        emptyBox.style.display = "none";

        // create row
        let row = document.createElement("tr");
        let rowId = "row-" + serial;
        row.id = rowId;

        row.innerHTML = `
            <td>${serial}</td>
            <td>${name}</td>
            <td>₹${price}</td>
        `;

        cartTable.appendChild(row);

        // update totals
        total += price;
        totalAmount.textContent = "₹ " + total;
        serial++;

        // turn Add → Remove
        btn.textContent = "Remove";
        btn.classList.add("added");

        // store row and price to button
        btn.dataset.row = rowId;
        btn.dataset.price = price;
    });
});
