const plantPromise = await fetch("https://raw.githubusercontent.com/VijayashreeV1/json-filesapi/main/smallplants.json"); // Use raw.githubusercontent
const plants = await plantPromise.json();

const template = document.querySelector("#plant-card");
const wrapper = document.createElement("div");

plants.forEach(plant => {
    const clone = template.content.cloneNode(true);

    // Set plant common name
    clone.querySelector("h3").textContent = plant.name;

    // Set scientific name (it's a string, not an array)
    clone.querySelector(".sciname").textContent = plant.scientific_name || "Unknown";

    // Set description
    clone.querySelector(".description").textContent = plant.description;

    // Set image
    clone.querySelector("img").src = plant.image || "";
    clone.querySelector("img").alt = plant.name;

    wrapper.appendChild(clone);
});

document.querySelector(".vegitation").appendChild(wrapper);
