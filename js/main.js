var imageInput = document.getElementById("avatarPath");
var fullNameInput = document.getElementById("fullNameInput");
var phoneNumberInput = document.getElementById("phoneNumberInput");
var emailInput = document.getElementById("emailAddress");
var addressInput = document.getElementById("addressInput");
var groupInput = document.getElementById("groupInput");
var notesInput = document.getElementById("notesInput");
var favoriteInput = document.getElementById("contactFavorite");
var emergencyInput = document.getElementById("contactEmergency");
var searchInput = document.getElementById("inputSearch");
var updatedIndex = null;
var allproduct = [];

if (localStorage.getItem("productContainer") !== null) {
  allproduct = JSON.parse(localStorage.getItem("productContainer"));

  displayProduct();
}

var imageInput = document.getElementById("avatarPath");
var fullNameInput = document.getElementById("fullNameInput");
var phoneNumberInput = document.getElementById("phoneNumberInput");
var emailInput = document.getElementById("emailAddress");
var addressInput = document.getElementById("addressInput");
var groupInput = document.getElementById("groupInput");
var notesInput = document.getElementById("notesInput");
var favoriteInput = document.getElementById("contactFavorite");
var emergencyInput = document.getElementById("contactEmergency");
var searchInput = document.getElementById("inputSearch");
var updatedIndex = null;
var allproduct = [];

if (localStorage.getItem("productContainer") !== null) {
  allproduct = JSON.parse(localStorage.getItem("productContainer"));

  displayProduct();
}

function saveProduct() {
  var name = fullNameInput.value.trim();
  var phone = phoneNumberInput.value.trim();
  var email = emailInput.value.trim();
  var isUpdate = updatedIndex !== null;
  var nameRegex = /^[A-Za-z\s]{2,50}$/;
  var phoneRegex = /^(010|011|012|015)\d{8}$/;
  var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!fullNameInput.value.trim() || fullNameInput.value.trim().length < 3) {
    Swal.fire({
      icon: "error",
      title: "Invalid Name",
      text: "Name should contain only letters and spaces (2-50 characters)",
      confirmButtonText: "OK",
      confirmButtonColor: "#635BFF",
    });
    return;
  }

  if (!phoneRegex.test(phone)) {
    Swal.fire({
      icon: "error",
      title: "Invalid Phone Number",
      text: "Please enter a valid Egyptian phone number (e.g., 01012345678 or +201012345678)",
      confirmButtonText: "OK",
      confirmButtonColor: "#635BFF",
    });
    return;
  }

  var duplicateContact = allproduct.find(function (item, index) {
    return item.phone === phone && index !== updatedIndex;
  });

  if (duplicateContact) {
    Swal.fire({
      icon: "error",
      title: "Duplicate Phone Number",
      html: `A contact with this phone number already exists:<br>${duplicateContact.name}`,
      confirmButtonText: "OK",
      confirmButtonColor: "#635BFF",
    });
    return;
  }
  if (email !== "" && !emailRegex.test(email)) {
    Swal.fire({
      icon: "error",
      title: "Invalid Email",
      text: "Please enter a valid email address",
      confirmButtonText: "OK",
      confirmButtonColor: "#635BFF",
    });
    return;
  }

  var product = {
    src: "images/avatar-4.jpg",
    name: fullNameInput.value.trim(),
    phone: phone,
    email: email,
    address: addressInput.value.trim(),
    group: groupInput.value,
    notes: notesInput.value.trim(),
    favorite: favoriteInput.checked,
    emergency: emergencyInput.checked,
  };

  if (isUpdate) {
    allproduct[updatedIndex] = product;
    updatedIndex = null;
  } else {
    allproduct.push(product);
  }

  localStorage.setItem("productContainer", JSON.stringify(allproduct));

  resetProduct();
  displayProduct();

  Swal.fire({
    title: isUpdate ? "Updated!" : "Added!",
    text: isUpdate
      ? "Contact updated successfully."
      : "New contact has been added.",
    icon: "success",
    timer: 2000,
    showConfirmButton: false,
  });
}

function resetProduct() {
  fullNameInput.value = null;
  phoneNumberInput.value = null;
  emailInput.value = null;
  addressInput.value = null;
  groupInput.selectedIndex = 0;
  notesInput.value = null;
  favoriteInput.checked = false;
  emergencyInput.checked = false;
}
function getAvatarGradient(letter) {
  var gradients = [
    "linear-gradient(135deg, #4f39f6 0%, #7f22fe 100%)",
    "linear-gradient(135deg, #11998e 0%, #38ef7d 100%)",
    "linear-gradient(135deg, #ff9966 0%, #ff5e62 100%)",
    "linear-gradient(135deg, #00c6ff 0%, #0072ff 100%)",
    "linear-gradient(135deg, #f12711 0%, #f5af19 100%)",
    "linear-gradient(135deg, #8a2be2 0%, #4a00e0 100%)",
    "linear-gradient(135deg, #00f2fe 0%, #4facfe 100%)",
    "linear-gradient(135deg, #ea00d9 0%, #711c91 100%)",
  ];

  var charCode = letter.charCodeAt(0) || 0;
  var index = charCode % gradients.length;
  return gradients[index];
}
function displayProduct() {
  var cartona = "";
  var favCartona = "";
  var emergCartona = "";

  var totalContacts = allproduct.length;
  var favCount = 0;
  var emergCount = 0;

  if (totalContacts > 0) {
    emptyState.classList.add("d-none");
    contactsContainer.classList.remove("d-none");

    for (var i = 0; i < allproduct.length; i++) {
      var currentContact = allproduct[i];
      var firstLetter = currentContact.name.charAt(0).toUpperCase();

      if (currentContact.favorite) favCount++;
      if (currentContact.emergency) emergCount++;
      var dynamicGradient = getAvatarGradient(firstLetter);

      var starBadge = currentContact.favorite
        ? `<div class="position-absolute badge1 bg-6 rounded-circle d-flex justify-content-center align-items-center fs-8 fw-normal"><i class="fa-solid fa-star"></i></div>`
        : "";

      var heartBadge = currentContact.emergency
        ? `<div class="position-absolute badge2 bg-7 rounded-circle d-flex justify-content-center align-items-center fs-8 fw-normal"><i class="fa-solid fa-heart-pulse"></i></div>`
        : "";

      var groupTag = currentContact.group
        ? `<span class="c-7 bg-15 py-1 px-2 rounded-2">${currentContact.group}</span>`
        : "";

      var emergencyTag = currentContact.emergency
        ? `<span class="c-5 bg-16 py-1 px-2 rounded-2"><i class="fa-solid fa-heart-pulse"></i> Emergency</span>`
        : "";

      cartona += `
        <div class="col-sm-6 mb-3">
          <div class="card border px-3 pt-3 pb-2 rounded-4 bg-white shadow-sm">
            <div class="d-flex gap-3">
              <div class="iconbox position-relative text-white">
                <div class="icon6 rounded-3 d-flex justify-content-center align-items-center" style="background: ${dynamicGradient};">
                 <span class="avatar-text">${firstLetter}</span>
                </div>
                ${starBadge}
                ${heartBadge}
              </div>
              <div>
                <div><h3 class="fs-16 fw-semibold m-0">${currentContact.name}</h3></div>
                <div class="d-flex gap-2 mt-1">
                  <div class="icon7 d-flex justify-content-center align-items-center bg-13 rounded-3 fs-9 c-6">
                    <i class="fa-solid fa-phone"></i>
                  </div>
                  <span class="fs-14">${currentContact.phone}</span>
                </div>
              </div>
            </div>

            <div class="mt-3">
              <div class="d-flex gap-2 mb-2">
                <div class="icon8 bg-14 c-2 d-flex justify-content-center align-items-center rounded-2 fs-10">
                  <i class="fa-solid fa-envelope"></i>
                </div>
                <span class="fs-14 c-1">${currentContact.email}</span>
              </div>
              <div class="d-flex gap-2">
                <div class="icon8 bg-15 c-7 d-flex justify-content-center align-items-center rounded-2 fs-10">
                  <i class="fa-solid fa-location-dot"></i>
                </div>
                <span class="fs-14 c-1">${currentContact.address}</span>
              </div>
            </div>

            <div class="d-flex gap-3 mt-3">
              ${groupTag}
              ${emergencyTag}
            </div>

            <div class="card-footer mt-3 d-flex align-items-center justify-content-between bg-transparent border-top pt-2">
              <div class="d-flex gap-2">
                <a href="tel:${currentContact.phone}">
                  <div class="myicon1 icon4 d-flex justify-content-center align-items-center bg-15 rounded-3 fs-14 c-7">
                    <i class="fa-solid fa-phone"></i>
                  </div>
                </a>
                <a href="mailto:${currentContact.email}">
                  <div class="myicon2 icon4 bg-18 d-flex justify-content-center align-items-center rounded-2 fs-14 c-2">
                    <i class="fa-solid fa-envelope"></i>
                  </div>
                </a>
              </div>
              <div class="d-flex gap-2">
            <button onclick="toggleFavorite(${i})"  class="bg-17 icon4 mybtns">
                <i class="${currentContact.favorite ? "fa-solid fa-star text-warning" : "fa-regular fa-star c-1"}"></i>
             </button>
           <button onclick="toggleEmergency(${i})" class="bg-17 icon4 mybtns">
               <i class="${currentContact.emergency ? "fa-solid fa-heart-pulse text-danger" : "fa-regular fa-heart c-1"}"></i>
          </button>    

<button onclick="setFormForUpdate(${i})"   data-bs-toggle="modal"
                  data-bs-target="#exampleModal" class="bg-17 icon4 mybtns"><i class="fa-solid fa-pen c-1"></i></button>
                

<button onclick="deleteProduct(${i})" class="bg-17 icon4 mybtns"><i class="fa-solid fa-trash c-1"></i></button>
              </div>
            </div>
          </div>
        </div>
      `;

      if (currentContact.favorite) {
        favCartona += `
          <div class="p-12">
            <div class="fav-detail d-flex align-items-center p-10 bg-8 rounded-4 gap-4">
              <div class="icon9 d-flex justify-content-center align-items-center rounded-3 text-white fw-bold" style="background: ${dynamicGradient};">
               <span class="avatar-text">${firstLetter}</span>
              </div>
              <div class="w-50">
                <h4 class="m-0 fs-14 text-truncate">${currentContact.name}</h4>
                <p class="fs-12 c-1">${currentContact.phone}</p>
              </div>
              <a href="tel:${currentContact.phone}">
                <div class="myicon1 icon4 d-flex justify-content-center align-items-center bg-19 rounded-3 fs-14 c-7">
                  <i class="fa-solid fa-phone"></i>
                </div>
              </a>
            </div>
          </div>
        `;
      }

      if (currentContact.emergency) {
        emergCartona += `
          <div class="p-12">
            <div class="emrg-detail d-flex align-items-center p-10 bg-8 rounded-4 gap-4">
              <div class="icon9 d-flex justify-content-center align-items-center rounded-3 text-white fw-bold" style="background: ${dynamicGradient};">
                <span class="avatar-text">${firstLetter}</span>
              </div>
              <div class="w-50">
                <h4 class="m-0 fs-14 text-truncate">${currentContact.name}</h4>
                <p class="fs-12 c-1">${currentContact.phone}</p>
              </div>
              <a href="tel:${currentContact.phone}">
                <div class="myicon1 icon4 d-flex justify-content-center align-items-center bg-20 rounded-3 fs-14 c-5">
                  <i class="fa-solid fa-phone"></i>
                </div>
              </a>
            </div>
          </div>
        `;
      }
    }

    document.getElementById("contactsContainer").innerHTML = cartona;

    if (favCount > 0) {
      emptyFav.classList.add("d-none");
      favStyle.classList.remove("d-none");
      favStyle.innerHTML = favCartona;
    } else {
      emptyFav.classList.remove("d-none");
      favStyle.classList.add("d-none");
    }

    if (emergCount > 0) {
      emptyEmerg.classList.add("d-none");
      emergStyle.classList.remove("d-none");
      emergStyle.innerHTML = emergCartona;
    } else {
      emptyEmerg.classList.remove("d-none");
      emergStyle.classList.add("d-none");
    }
  } else {
    emptyState.classList.remove("d-none");
    contactsContainer.classList.add("d-none");
    contactsContainer.innerHTML = "";

    emptyFav.classList.remove("d-none");
    favStyle.classList.add("d-none");
    favStyle.innerHTML = "";

    emptyEmerg.classList.remove("d-none");
    emergStyle.classList.add("d-none");
    emergStyle.innerHTML = "";
  }

  var quickStatsSection = document.getElementById("quick-stats");
  if (quickStatsSection) {
    var statsCards = quickStatsSection.querySelectorAll(".card .h4");
    if (statsCards.length >= 3) {
      statsCards[0].innerText = totalContacts;
      statsCards[1].innerText = favCount;
      statsCards[2].innerText = emergCount;
    }
  }

  var headerDescription = document.querySelector("#contacts-header p");
  if (headerDescription) {
    headerDescription.innerText = `Manage and organize your ${totalContacts} contacts`;
  }
}

function toggleFavorite(index) {
  allproduct[index].favorite = !allproduct[index].favorite;
  displayProduct();
}

function toggleEmergency(index) {
  allproduct[index].emergency = !allproduct[index].emergency;

  displayProduct();
}

function deleteProduct(index) {
  // --- CONFIRMATION ALERT BEFORE DELETING ---
  Swal.fire({
    title: "Are you sure?",
    text: `You are about to delete "${allproduct[index].name}". This action cannot be undone!`,
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#d33",
    cancelButtonColor: "#3085d6",
    confirmButtonText: "Yes, delete it!",
    cancelButtonText: "Cancel",
  }).then((result) => {
    //  then لانتظار رد المستخدم على التأكيد
    if (result.isConfirmed) {
      // Execute the deletion code if confirmed
      allproduct.splice(index, 1);
      localStorage.setItem("productContainer", JSON.stringify(allproduct));
      displayProduct();

      // Show success message after deleting
      Swal.fire({
        title: "Deleted!",
        text: "The contact has been deleted.",
        icon: "success",
        timer: 1500,
        showConfirmButton: false,
      });
    }
  });
}

function searchProduct() {
  var cartona = "";
  var term = searchInput.value.toLowerCase().trim();

  for (var i = 0; i < allproduct.length; i++) {
    var currentContact = allproduct[i];

    if (
      currentContact.name.toLowerCase().includes(term) ||
      currentContact.phone.includes(term) ||
      currentContact.email.toLowerCase().includes(term)
    ) {
      var firstLetter = currentContact.name
        ? currentContact.name.charAt(0).toUpperCase()
        : "";
      var dynamicGradient = getAvatarGradient(firstLetter);

      var starBadge = currentContact.favorite
        ? `<div class="position-absolute badge1 bg-6 rounded-circle d-flex justify-content-center align-items-center fs-8 fw-normal"><i class="fa-solid fa-star"></i></div>`
        : "";

      var heartBadge = currentContact.emergency
        ? `<div class="position-absolute badge2 bg-7 rounded-circle d-flex justify-content-center align-items-center fs-8 fw-normal"><i class="fa-solid fa-heart-pulse"></i></div>`
        : "";

      var groupTag = currentContact.group
        ? `<span class="c-7 bg-15 py-1 px-2 rounded-2">${currentContact.group}</span>`
        : "";

      var emergencyTag = currentContact.emergency
        ? `<span class="c-5 bg-16 py-1 px-2 rounded-2"><i class="fa-solid fa-heart-pulse"></i> Emergency</span>`
        : "";

      cartona += `
        <div class="col-sm-6 mb-3">
          <div class="card border px-3 pt-3 pb-2 rounded-4 bg-white shadow-sm">
            <div class="d-flex gap-3">
              <div class="iconbox position-relative text-white">
                <div class="icon6 rounded-3 d-flex justify-content-center align-items-center" style="background: ${dynamicGradient};">
                 <span class="avatar-text">${firstLetter}</span>
                </div>
                ${starBadge}
                ${heartBadge}
              </div>
              <div>
                <div><h3 class="fs-16 fw-semibold m-0">${currentContact.name}</h3></div>
                <div class="d-flex gap-2 mt-1">
                  <div class="icon7 d-flex justify-content-center align-items-center bg-13 rounded-3 fs-9 c-6">
                    <i class="fa-solid fa-phone"></i>
                  </div>
                  <span class="fs-14">${currentContact.phone}</span>
                </div>
              </div>
            </div>

            <div class="mt-3">
              <div class="d-flex gap-2 mb-2">
                <div class="icon8 bg-14 c-2 d-flex justify-content-center align-items-center rounded-2 fs-10">
                  <i class="fa-solid fa-envelope"></i>
                </div>
                <span class="fs-14 c-1">${currentContact.email}</span>
              </div>
              <div class="d-flex gap-2">
                <div class="icon8 bg-15 c-7 d-flex justify-content-center align-items-center rounded-2 fs-10">
                  <i class="fa-solid fa-location-dot"></i>
                </div>
                <span class="fs-14 c-1">${currentContact.address}</span>
              </div>
            </div>

            <div class="d-flex gap-3 mt-3">
              ${groupTag}
              ${emergencyTag}
            </div>

            <div class="card-footer mt-3 d-flex align-items-center justify-content-between bg-transparent border-top pt-2">
              <div class="d-flex gap-2">
                <a href="tel:${currentContact.phone}">
                  <div class="myicon1 icon4 d-flex justify-content-center align-items-center bg-15 rounded-3 fs-14 c-7">
                    <i class="fa-solid fa-phone"></i>
                  </div>
                </a>
                <a href="mailto:${currentContact.email}">
                  <div class="myicon2 icon4 bg-18 d-flex justify-content-center align-items-center rounded-2 fs-14 c-2">
                    <i class="fa-solid fa-envelope"></i>
                  </div>
                </a>
              </div>
              <div class="d-flex gap-2">
                <button onclick="toggleFavorite(${i})" class="bg-17 icon4 mybtns">
                    <i class="${currentContact.favorite ? "fa-solid fa-star text-warning" : "fa-regular fa-star c-1"}"></i>
                </button>
                <button onclick="toggleEmergency(${i})" class="bg-17 icon4 mybtns">
                    <i class="${currentContact.emergency ? "fa-solid fa-heart-pulse text-danger" : "fa-regular fa-heart c-1"}"></i>
                </button>    
                <button onclick="setFormForUpdate(${i})" class="bg-17 icon4 mybtns"><i class="fa-solid fa-pen c-1"></i></button>
                <button onclick="deleteProduct(${i})" class="bg-17 icon4 mybtns"><i class="fa-solid fa-trash c-1"></i></button>
              </div>
            </div>
          </div>
        </div>
      `;
    }
  }

  document.getElementById("contactsContainer").innerHTML = cartona;
}

function setFormForUpdate(index) {
  updatedIndex = index;
  fullNameInput.value = allproduct[index].name;
  phoneNumberInput.value = allproduct[index].phone;
  emailInput.value = allproduct[index].email;
  addressInput.value = allproduct[index].address;
  groupInput.value = allproduct[index].group;
  notesInput.value = allproduct[index].notes;
  favoriteInput.checked = allproduct[index].favorite;
  emergencyInput.checked = allproduct[index].emergency;
}

function validateName() {
  var name = fullNameInput.value.trim();
  var namePattern = /^[A-Za-z\s]{2,50}$/;
  var nameAlertError = document.getElementById("nameAlertError");
  if (namePattern.test(name)) {
    fullNameInput.classList.add("is-valid");
    fullNameInput.classList.remove("is-invalid");
    nameAlertError.classList.replace("d-block", "d-none");
  } else {
    fullNameInput.classList.add("is-invalid");
    fullNameInput.classList.remove("is-valid");
    nameAlertError.classList.replace("d-none", "d-block");
  }
}

function validatePhone() {
  var phone = phoneNumberInput.value.trim();
  var phonePattern = /^01[0125][0-9]{8}$/;
  var phoneAlertError = document.getElementById("phoneAlertError");
  if (phonePattern.test(phone)) {
    phoneNumberInput.classList.add("is-valid");
    phoneNumberInput.classList.remove("is-invalid");
    phoneAlertError.classList.replace("d-block", "d-none");
  } else {
    phoneNumberInput.classList.add("is-invalid");
    phoneNumberInput.classList.remove("is-valid");
    phoneAlertError.classList.replace("d-none", "d-block");
  }
}

function validateEmail() {
  var email = emailInput.value.trim();
  var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  var emailAlertError = document.getElementById("emailAlertError");
  if (emailPattern.test(email)) {
    emailInput.classList.add("is-valid");
    emailInput.classList.remove("is-invalid");
    emailAlertError.classList.replace("d-block", "d-none");
  } else {
    emailInput.classList.add("is-invalid");
    emailInput.classList.remove("is-valid");
    emailAlertError.classList.replace("d-none", "d-block");
  }
}
