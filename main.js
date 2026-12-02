// 1. DARK & LIGHT MODE
const darkBtn = document.getElementById("darkmode");
const lightBtn = document.getElementById("lightmode");
const modeText = document.getElementById("DarkModetext");
const modeImage = document.getElementById("mode-image");

if (darkBtn) {
  darkBtn.onclick = function () {
    document.body.className = "dark-mode";
    modeText.innerText = "Dark Mode is ON";
    // modeImage.src = "https://upload.wikimedia.org/wikipedia/commons/e/e1/FullMoon2010.jpg";
  };
}

if (lightBtn) {
  lightBtn.onclick = function () {
    document.body.className = "light-mode";
    modeText.innerText = "Dark Mode is OFF";
    // modeImage.src = "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b4/The_Sun_by_the_Atmospheric_Imaging_Assembly_of_NASA%27s_Solar_Dynamics_Observatory_-_20100819.jpg/480px-The_Sun_by_the_Atmospheric_Imaging_Assembly_of_NASA%27s_Solar_Dynamics_Observatory_-_20100819.jpg";
  };
}

// 2. PHOTO UPLOAD & COMMENTS
const uploadForm = document.getElementById("photo-upload-form");
const photoInput = document.getElementById("photo-input");
const fileName = document.getElementById("file-name");
const gallery = document.getElementById("photo-gallery");

// Update file name text when user picks a file
if (photoInput) {
  photoInput.onchange = function () {
    fileName.innerText = photoInput.files[0].name;
  };
}

// Handle photo upload
if (uploadForm) {
  uploadForm.onsubmit = function (event) {
    event.preventDefault(); // Stop the page from refreshing

    const file = photoInput.files[0];
    const caption = document.getElementById("photo-caption").value;

    // Create a temporary URL for the uploaded image
    const imageUrl = URL.createObjectURL(file);

    // Create the photo card HTML
    const card = document.createElement("article");
    card.className = "glass-panel photo-card";
    card.innerHTML = `
      <img src="${imageUrl}" alt="Uploaded trail photo" />
      <div class="photo-body">
        <p class="photo-caption">${caption}</p>
        <div class="comments-box">
          <ul class="comments-list"></ul>
          <form class="comment-form">
            <input type="text" placeholder="Write a comment..." required />
            <button type="submit" class="btn primary-btn">Post</button>
          </form>
        </div>
      </div>
    `;

    // Make the comment form inside this new card work
    const commentForm = card.querySelector(".comment-form");
    const commentList = card.querySelector(".comments-list");

    commentForm.onsubmit = function (e) {
      e.preventDefault();
      const input = commentForm.querySelector("input");

      const li = document.createElement("li");
      li.innerText = input.value;
      commentList.appendChild(li);

      input.value = ""; // Clear comment input
    };

    // Add the new card to the top of the gallery
    gallery.prepend(card);

    // Reset the upload form
    uploadForm.reset();
    fileName.innerText = "No file selected";
  };
}

function validateForm() {
 event.preventDefault();   // Stop page reload
  let x = document.forms["myForm"]["fname"].value;
  let y = document.forms["myForm"]["email"].value;
  let z = document.forms["myForm"]["message"].value;
  let a = document.forms["myForm"]["phone"].value;

  if (x === "") {
    alert("Name must be filled out");
    return;
  }

  if (y === "") {
    alert("Email must be filled out");
    return;
  }

  if (z === "") {
    alert("Message must be filled out");
    return;
  } 

  if (a === "") {
    alert("Phone number must be filled out");
    return;
  } 

  console.log(x);
}