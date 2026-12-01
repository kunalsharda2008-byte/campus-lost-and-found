// get all items from localStorage, if nothing is saved then empty array
let items = JSON.parse(localStorage.getItem("items")) || [];

const form = document.getElementById("itemForm");
const itemList = document.getElementById("itemList");
const search = document.getElementById("search");
const filterType = document.getElementById("filterType");
const count = document.getElementById("count");

// save items array in localStorage
function saveItems() {
    localStorage.setItem("items", JSON.stringify(items));
}

// when form is submitted
form.addEventListener("submit", function (e) {
    e.preventDefault(); // stop page from reloading

    let newItem = {
        id: Date.now(),
        type: document.getElementById("type").value,
        name: document.getElementById("itemName").value,
        category: document.getElementById("category").value,
        place: document.getElementById("place").value,
        date: document.getElementById("date").value,
        desc: document.getElementById("desc").value,
        person: document.getElementById("personName").value,
        contact: document.getElementById("contact").value,
        returned: false
    };

    items.unshift(newItem); // add at top
    saveItems();
    showItems();
    form.reset();
    alert("Item posted successfully!");
});

// show items on page
function showItems() {
    let searchText = search.value.toLowerCase();
    let selectedType = filterType.value;

    itemList.innerHTML = "";

    let filtered = items.filter(function (item) {
        let matchSearch = item.name.toLowerCase().includes(searchText) ||
                          item.place.toLowerCase().includes(searchText);
        let matchType = selectedType == "All" || item.type == selectedType;
        return matchSearch && matchType;
    });

    count.innerText = "Showing " + filtered.length + " item(s)";

    if (filtered.length == 0) {
        itemList.innerHTML = "<p>No items found.</p>";
        return;
    }

    for (let i = 0; i < filtered.length; i++) {
        let item = filtered[i];
        let cardClass = "card";
        if (item.type == "Found") cardClass += " found";
        if (item.returned) cardClass += " returned";

        let tagClass = item.type == "Found" ? "tag found" : "tag";

        let status = item.returned ? "<p><b>Status:</b> Returned to owner</p>" : "";
        let returnBtn = item.returned ? "" :
            `<button onclick="markReturned(${item.id})">Mark as Returned</button>`;

        itemList.innerHTML += `
            <div class="${cardClass}">
                <span class="${tagClass}">${item.type}</span>
                <h3>${item.name}</h3>
                <p><b>Category:</b> ${item.category}</p>
                <p><b>Place:</b> ${item.place}</p>
                <p><b>Date:</b> ${item.date}</p>
                <p><b>Details:</b> ${item.desc || "-"}</p>
                <p><b>Posted by:</b> ${item.person} (${item.contact})</p>
                ${status}
                ${returnBtn}
                <button class="delete-btn" onclick="deleteItem(${item.id})">Delete</button>
            </div>
        `;
    }
}

function markReturned(id) {
    for (let i = 0; i < items.length; i++) {
        if (items[i].id == id) {
            items[i].returned = true;
        }
    }
    saveItems();
    showItems();
}

function deleteItem(id) {
    if (confirm("Are you sure you want to delete this post?")) {
        items = items.filter(item => item.id != id);
        saveItems();
        showItems();
    }
}

// search and filter
search.addEventListener("input", showItems);
filterType.addEventListener("change", showItems);

// show items when page loads
showItems();
