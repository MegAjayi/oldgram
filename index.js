const posts = [
  {
    name: "Vincent van Gogh",
    username: "vincey1853",
    location: "Zundert, Netherlands",
    avatar: "./images/Vincent van Gogh.png",
    post: "./images/post-image.png",
    comment: "just took a few mushrooms lol",
    likes: 21,
  },
  {
    name: "Gustave Courbet",
    username: "gus1819",
    location: "Ornans, France",
    avatar: "./images/avatar (1).png",
    post: "./images/post-image (1).png",
    comment: "i'm feelin a bit stressed tbh",
    likes: 4,
  },
  {
    name: "Joseph Ducreux",
    username: "jd1735",
    location: "Paris, France",
    avatar: "./images/avatar.png",
    post: "./images/post-image (2).png",
    comment:
      "gm friends! which coin are YOU stacking up today?? post below and WAGMI!",
    likes: 152,
  },
];

const containerEl = document.getElementById("container");

const oldGram = posts.map((post) => {
  let container = `
  <div>
     <div>
        <img src="${post.avatar}">
        <h2>${post.name}</h2>
        <p>${post.location}</p>
      </div>
    <img src="${post.post}" class="postedPicture">
    <p> <span>${post.username}</span>${post.comment}</p>
   <div class="numberOfLikes">${post.likes}</div>
  </div>
  `;
  containerEl.innerHTML += container;
  return container;
});
let updateLike = 0;
const likereaction = document.querySelectorAll(".postedPicture");
likereaction.forEach((picture) => {
  picture.addEventListener("click", () => {
    let incrementLikes = document.getElementsByClassName(".numberOfLikes");
    updateLike += 1;
    incrementLikes.innerHTML = updateLike;

    alert("Okay");
  });
});

/* 
I need to give a meaningful name convention
I am going to take the picture post itself and the likes I want to update and grab them by Id
first thing is to write an eventlistner and add it to each of the picture, to test it, it should
alert working when the pictures are double clicked 

grap the p take and the innercontent or innerhtml should be a new value 
it should be a function that will add 1 every time the picture is clicked. 
to keep the value secured we will store it in localstorage

*/
