let users = [
  {
    Name: "Suraj Mali",
    Img: "https://avatars.githubusercontent.com/u/175920080?v=4",
    Dets: "Hello! I am Suraj Santosh Mali, currently studying in TY B.Tech at SVERI's College of Engineering, Pandharpur."
  },
  {
    Name: "Harsh Patil",
    Img: "https://randomuser.me/api/portraits/men/32.jpg",
    Dets: "Passionate about app development and loves exploring new technologies."
  },
  {
    Name: "Sneha Deshmukh",
    Img: "https://randomuser.me/api/portraits/women/44.jpg",
    Dets: "Final year engineering student with a strong interest in AI and ML."
  },
  {
    Name: "Rohan Shinde",
    Img: "https://randomuser.me/api/portraits/men/45.jpg",
    Dets: "Enjoys coding in Python and building automation tools."
  },
  {
    Name: "Priya Jadhav",
    Img: "https://randomuser.me/api/portraits/women/68.jpg",
    Dets: "Creative designer and frontend developer with a love for aesthetics."
  },
  {
    Name: "Amit Pawar",
    Img: "https://randomuser.me/api/portraits/men/85.jpg",
    Dets: "Backend developer focused on scalable server-side solutions."
  },
  {
    Name: "Nikita Bhosale",
    Img: "https://randomuser.me/api/portraits/women/33.jpg",
    Dets: "Cybersecurity enthusiast and Linux fan, currently learning ethical hacking."
  },
  {
    Name: "Akash Kale",
    Img: "https://randomuser.me/api/portraits/men/29.jpg",
    Dets: "Enjoys game development and exploring Unity and Unreal Engine."
  },
  {
    Name: "Komal More",
    Img: "https://randomuser.me/api/portraits/women/51.jpg",
    Dets: "Dedicated to building beautiful UIs and seamless UX designs."
  },
  {
    Name: "Sagar Khot",
    Img: "https://randomuser.me/api/portraits/men/58.jpg",
    Dets: "Full stack developer and open-source contributor."
  },
  {
    Name: "Pooja Chavan",
    Img: "https://randomuser.me/api/portraits/women/26.jpg",
    Dets: "Actively learning data science and loves working on real-time projects."
  }
];

// Get elements
const input = document.querySelector(".search-box");
const Main = document.querySelector(".Main-Div");

// Create and append container only once
let container = document.createElement("div");
container.classList.add("container");
Main.appendChild(container);

// Function to show users
function showUsers(arr) {
  container.innerHTML = ""; // Clear old cards
  if(arr.length == 0){
     const H1 = document.createElement("h2");
     H1.classList.add("H1");
     H1.textContent = "User do not found!!";
    container.appendChild(H1)
     return;
  }
  arr.forEach(user => {
    const card = document.createElement("div");
    card.classList.add("card");

    const img = document.createElement("img");
    img.classList.add("bg-img");
    img.src = user.Img;

    const content = document.createElement("div");
    content.classList.add("card-content");

    const name = document.createElement("h2");
    name.textContent = user.Name;

    const details = document.createElement("p");
    details.textContent = user.Dets;

    content.appendChild(name);
    content.appendChild(details);
    card.appendChild(img);
    card.appendChild(content);
    container.appendChild(card);
  });
}

// Initial display of all users


// Filter on input
input.addEventListener("input", function () {
  let newusers = users.filter((user) =>
    user.Name.toLowerCase().startsWith(input.value.toLowerCase())
  );

  showUsers(newusers);
});
