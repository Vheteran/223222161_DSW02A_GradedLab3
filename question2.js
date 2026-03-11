let removedItems = 0;

document.getElementById("add").addEventListener("click", function() {
    let input = document.getElementById("item").value.trim();
    if(input === "") return;

    let words = input.split(" ");
    let list = document.getElementById("list");

    words.forEach(word => {
        let li = document.createElement("li");
        li.textContent = word;

        // Alternate background colors
        let count = list.children.length;
        li.style.backgroundColor = (count % 2 === 0) ? "white" : "yellow";

        list.appendChild(li);
    });

    document.getElementById("item").value = "";
});

document.getElementById("remove").addEventListener("click", function() {
    let input = document.getElementById("item").value.trim().toLowerCase();
    let list = document.getElementById("list");
    let items = list.getElementsByTagName("li");

    for(let i=0; i<items.length; i++) {
        if(items[i].textContent.toLowerCase() === input) {
            // Show removed item
            let removedDiv = document.getElementById("removed");
            removedDiv.innerHTML += `<div style="color:red; font-weight:bold;">${items[i].textContent}</div>`;

            list.removeChild(items[i]);
            removedItems++;
            document.getElementById("removed-count").innerHTML = `<div style="color:green;">(${removedItems}) items removed</div>`;
            break;
        }
    }
    document.getElementById("item").value = "";
});