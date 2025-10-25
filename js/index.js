
var siteNameInput = document.getElementById("sitename");
var siteUrlInput = document.getElementById("siteurl");
var tableBody = document.getElementById("tableBody");
var bookmarkForm = document.getElementById("bookmarkForm");


var bookmarks = JSON.parse(localStorage.getItem("bookmarks")) || [];


function displayBookmarks() {
  tableBody.innerHTML = "";
  bookmarks.forEach((bookmark, index) => {
    const row = `
      <tr>
        <td>${index + 1}</td>
        <td>${bookmark.name}</td>
        <td><a href="${bookmark.url}" target="_blank" class="btn btn-outline-success btn-sm">Visit</a></td>
        <td><button class="btn btn-outline-danger btn-sm" onclick="deleteBookmark(${index})">Delete</button></td>
      </tr>
    `;
    tableBody.innerHTML += row;
  });
}


function isValidName(name) {
  var nameRegex = /^.{3,}$/;
  return nameRegex.test(name);
}

function isValidURL(url) {
  var urlRegex = /^(https?:\/\/)?([a-zA-Z0-9.-]+)\.[a-zA-Z]{2,}(\/\S*)?$/;
  return urlRegex.test(url);
}


siteNameInput.addEventListener("input", function () {
  if (!isValidName(siteNameInput.value.trim())) {
    siteNameInput.classList.add("is-invalid");
    siteNameInput.classList.remove("is-valid");
  } else {
    siteNameInput.classList.remove("is-invalid");
    siteNameInput.classList.add("is-valid");
  }
});

siteUrlInput.addEventListener("input", function () {
  if (!isValidURL(siteUrlInput.value.trim())) {
    siteUrlInput.classList.add("is-invalid");
    siteUrlInput.classList.remove("is-valid");
  } else {
    siteUrlInput.classList.remove("is-invalid");
    siteUrlInput.classList.add("is-valid");
  }
});


bookmarkForm.addEventListener("submit", function (e) {
  e.preventDefault();

  var siteName = siteNameInput.value.trim();
  var siteUrl = siteUrlInput.value.trim();

  const validName = isValidName(siteName);
  const validUrl = isValidURL(siteUrl);
if (!validName || !validUrl) {
  Swal.fire({
    icon: "error",
    title: "Site Name or Url is not valid",
    html: `
      <p>Please follow the rules below:</p>
      <ul style="text-align:right; direction:rtl; margin:0; padding-left:18px;">
        <li>Site name must contain at least 3 characters</li>
        <li>Site URL must be a valid one</li>
      </ul>
    `,
    confirmButtonText: "OK"
  });
  return;
}



  var bookmark = { name: siteName, url: siteUrl };
  bookmarks.push(bookmark);
  localStorage.setItem("bookmarks", JSON.stringify(bookmarks));
  displayBookmarks();

 
  bookmarkForm.reset();
  siteNameInput.classList.remove("is-valid", "is-invalid");
  siteUrlInput.classList.remove("is-valid", "is-invalid");
});


function deleteBookmark(index) {
  bookmarks.splice(index, 1);
  localStorage.setItem("bookmarks", JSON.stringify(bookmarks));
  displayBookmarks();
}


displayBookmarks();




