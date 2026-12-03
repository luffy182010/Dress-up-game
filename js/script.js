const grid = document.getElementById("itemsGrid");

const shoes = document.getElementById("shoes");
const clothes = document.getElementById("clothes");
const eyes = document.getElementById("eyes");
const hair = document.getElementById("hair");

// files name
const folders = {
    shoes: "shoes",
    clothes: "Clothes",
    eyes: "eyes",
    hair: "hair/back"
};

// download items
function loadItems(category) {

    grid.innerHTML = "";

    data[category].forEach(image => {

        const item = document.createElement("div");

        item.className = "item";

        item.innerHTML = `
            <img src="Img/${folders[category]}/${image}">
        `;

        item.onclick = () => {

            switch(category){

                    case "shoes":
                    shoes.src = `Img/shoes/${image}`;
                    break;

                case "clothes":
                    clothes.src = `Img/Clothes/${image}`;
                    break;

                    case "eyes":
                    eyes.src = `Img/eyes/${image}`;
                    break;
                    
                case "hair":
                    hair.src = `Img/hair/back/${image}`;
                    break;

                

            }

            selectItem(item);

        };

        grid.appendChild(item);

    });

}

// selecting the selected pieces 
function selectItem(selected){

    document.querySelectorAll(".item").forEach(item=>{

        item.style.border = "2px solid transparent";

    });

    selected.style.border = "3px solid hotpink";

}

// change tabs
document.querySelectorAll(".tab").forEach(tab=>{

    tab.addEventListener("click",()=>{

        document.querySelector(".tab.active").classList.remove("active");

        tab.classList.add("active");

        loadItems(tab.dataset.category);

    });

});

// first run
loadItems("clothes");
