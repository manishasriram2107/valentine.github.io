const yes = document.getElementById("yes");
const no = document.getElementById("no");
const loveMessage = document.getElementById("loveMessage");
const floatingPhotos = document.getElementById("floatingPhotos");

const imageList = [
  "photos/1.jpg",
  "photos/2.png",
  "photos/3.png",
  "photos/4.png",
  "photos/5.png",
  "photos/6.png",
  "photos/7.png",
  "photos/8.png",
  "photos/9.png",
  "photos/10.png",
  "photos/11.png",
  "photos/12.png",
  "photos/13.jpeg",
  "photos/14.jpeg",
  "photos/15.jpeg",
  "photos/16.jpeg",
  "photos/17.jpeg",
  "photos/18.jpeg",
  "photos/19.jpeg",
  "photos/20.jpeg",
  "photos/21.jpeg",
  "photos/22.jpeg",
  "photos/23.jpeg",
  "photos/24.jpeg",
  "photos/25.jpeg",
  "photos/26.jpeg",
  "photos/27.jpeg",
  "photos/28.jpeg",
  "photos/29.jpeg",
  "photos/30.jpeg",
  "photos/31.jpeg",
  "photos/32.jpeg",
  "photos/33.jpeg",
];

let noTexts = [
  "Are you sure? 😭",
  "Think again 🥺",
  "I will cook & bake brownies daily 😭",
  "I know u wont hate me  💀",
  "Okay last chance hehe 😭",
];

let count = 0;

no.onclick = () => {
  no.innerText = noTexts[count % noTexts.length];
  count++;
  yes.style.fontSize = `${20 + count * 6}px`;
};

yes.onclick = () => {
  loveMessage.classList.remove("hidden");
  loveMessage.classList.add("show");

  startFloatingPhotos();
};

function startFloatingPhotos() {
  imageList.forEach((src, index) => {
    setTimeout(() => {
      const img = document.createElement("img");
      img.src = src;
      img.className = "floating-photo";

      img.style.left = Math.random() * 85 + "vw";
      img.style.top = Math.random() * 80 + "vh";
      img.style.animationDelay = Math.random() * 2 + "s";

      floatingPhotos.appendChild(img);
    }, index * 150);
  });
}
