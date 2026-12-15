const items = [
  {
    image: "IMG_6454 (1).JPG",
    description: "A new kind of bird."
  },
  {
    image: "IMG_6678 (1).JPG",
    description: "They found God in a toothpick, they ate four apples and thought they knew the taste of them all. They found themselves repulsed by ideas. They banished all dentists. They invited the toothpick choir because they thought they could hear their voices. They rose at dawn and were asleep by noon. They rose at sunset and made a telephone call."
  },
  {
    image: "IMG_6644 (1).JPG",
    description: "A striking portrait of a seahorse."
  },
  {
    image: "IMG_7049 2 (1).JPG",
    description: "Lars wears his white shirt to work."
  },
  {
    image: "IMG_8225.JPG",
    description: "Chants from the altar, no– from the hypnotic mass on the wall. Gregorian Chant Chant Chant Chant Chant, breathe in and chant out, breathe in and chant out back at the mass."
  }
];

let currentIndex = 0;

const image = document.getElementById("image");
const description = document.getElementById("description");

function displayItem() {
  image.src = items[currentIndex].image;
  description.textContent = items[currentIndex].description;
}

image.addEventListener("click", function() {
  currentIndex = (currentIndex + 1) % items.length;
  displayItem();
});


displayItem();