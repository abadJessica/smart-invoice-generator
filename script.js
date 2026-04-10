window.onload = pageReady;

document.getElementById("scrollBtn").onclick = function() {
    document.getElementById("invoice-generator-section").scrollIntoView({
        behavior: "smooth"
    });
};


function pageReady() {

    // ADD LINE
    var addBtn = document.getElementsByClassName("add-line-btn")[0];
    addBtn.addEventListener("click", addNewLine);

    // AUTO CALCULATE
    document.getElementById("items-container").addEventListener("input", calculateTotals);

    // UPLOAD LOGO
    var logoArea = document.getElementsByClassName("upload-placeholder")[0];
    var logoUpload = document.getElementById("logoUpload");
    logoArea.addEventListener("click", function () {
        logoUpload.click();
    });

    logoUpload.addEventListener("change", uploadLogo);

    // PRINT
    var printBtn = document.getElementsByClassName("tool-btn")[0];
    printBtn.addEventListener("click", function () {
        window.print();
    });

    // DOWNLOAD
    var downloadBtn = document.getElementsByClassName("tool-btn")[1];
    downloadBtn.addEventListener("click", function () {
        window.print();
    });
}

// ADD NEW LINE ITEM
function addNewLine() {
    var container = document.getElementById("items-container");

    var newRow = document.createElement("div");
    newRow.className = "item-row";

    newRow.innerHTML =
        '<input type="text" class="item-desc" placeholder="Description of product / service">' +
        '<input type="number" class="item-qty" value="1">' +
        '<input type="number" class="item-price" placeholder="$0.00">';

    container.appendChild(newRow);
}

// CALCULATE SUBTOTAL
function calculateTotals() {
    var qtyList = document.getElementsByClassName("item-qty");
    var priceList = document.getElementsByClassName("item-price");

    var subtotal = 0;

    for (var i = 0; i < qtyList.length; i++) {

        var qty = Number(qtyList[i].value);
        var price = Number(priceList[i].value);

        subtotal += qty * price;
    }

    // Subtotal
    var subtotalInput = document.querySelector('.totals-section .total-row input[readonly]');
    subtotalInput.value = "$" + subtotal.toFixed(2);

    // Tax
    var taxInput = document.querySelector('.totals-section .total-row:nth-child(2) input');
    var taxValue = Number(taxInput.value);

    // Amount Paid
    var paidInput = document.querySelector('.totals-section .total-row:nth-child(3) input');
    var amountPaid = Number(paidInput.value);

    // Balance Due
    var balance = subtotal + taxValue - amountPaid;

    var balanceInput = document.querySelector('.balance-due input');
    balanceInput.value = "$" + balance.toFixed(2);
}

// UPLOAD LOGO
function uploadLogo(event) {
    var file = event.target.files[0];
    if (!file) return;

    var reader = new FileReader();

    reader.onload = function (e) {
        var logoArea = document.getElementsByClassName("upload-placeholder")[0];
        logoArea.innerHTML = "<img src='" + e.target.result + "' class='logo-img-user'>";
    };

    reader.readAsDataURL(file);
}
