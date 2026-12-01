const cards = [
    {
        name: "EmberFox",
        type: "fire",
        price: "2"
    },
    {
        name: "Blazehorn",
        type: "fire",
        price: "40"
    },
    {
        name: "Tidepup",
        type: "water",
        price: "3"
    },
    {
       name: "Coralynx",
       type: "water",
       price: "12"
    },
    {
        name: "Sproutle",
        type: "grass",
        price: "1"
    },
    {
        name: "Thornback",
        type: "grass",
        price: "10"
    },
    {
        name: "Voltmouse",
        type: "electric",
        price: "4"
    },
    {
        name: "Stormwing",
        type: "electric",
        price: "50"
    }
];

document.querySelector("#cards").innerHTML = cards;

function renderItems(idx) {
    cards.innerHTML = '';
    cards.forEach((item) => {
        const ele = document.createElement("binder");
        const name = document.createElement("h1");
        const type = document.createElement("h3");
        const price = document.createElement("h3");
        const deleteEle = document.createElement("button");
        deleteEle.addEventListener("click", () => {
            cards.splice(idx,1);
            renderItems();
        })
        ele.style.color = "blue";
        name.style.color = "blue";
        deleteEle.innerHTML = "Clear Binder"
        name.innerHTML = item.name;
        type.innerHTML = item.type;
        price.innerHTML = item.price;
        ele.appendChild(name);
        ele.appendChild(type);
        ele.appendChild(price);
        cards.appendChild(cards);
    })
}

renderItems();