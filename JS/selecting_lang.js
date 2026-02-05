// Set Variables
let startingContainer = document.querySelector(".starting-container");
let getStartedBtn = document.querySelector(".starting-container button");
let selectedLang = "";
document.body.style.backgroundColor = "white";
// Deciding to open with the second js file or not
function addingQuizJsFile() {
  let script = document.createElement("script");
  script.src = "JS/quiz_content.js";
  let lastBodyElement = Array.from(document.body.children).at(-1);
  if (lastBodyElement.textContent.includes("refreshCSS")) {
    lastBodyElement.before(script);
  } else {
    document.body.append(script);
  }
}
if (
  localStorage.getItem("appState") &&
  localStorage.appState !== "selectLang"
) {
  startingContainer.remove();
  addingQuizJsFile();
} else {
}
// Function of showing the starting container with or without select lang form
function showStartingContainer(languageSelect) {
  // Creating The My quiz logo
  let myQuizLogo = document.createElement("span");
  myQuizLogo.className = "my-quiz-app";
  myQuizLogo.innerHTML = `My Quizy <img src="Imgs/image-removebg-preview.png" alt="">`;
  let quizImg = document.createElement("img");
  quizImg.setAttribute("src", "imgs/image-removebg-preview.png");
  myQuizLogo.after(quizImg);
  startingContainer.prepend(myQuizLogo);

  // Creating The reselect bar
  let reselectLang = document.createElement("p");
  reselectLang.className = "selected-lang-paragraph";
  reselectLang.classList.add("tooltip");
  reselectLang.setAttribute("data-title", "Click to change language");
  reselectLang.innerHTML = `Selected Language 🡪 <span style="color: #007bff; font-weight: 600;">English</span><span class="fi fi-us"></span> `;
  myQuizLogo.after(reselectLang);

  // Showing content With the same chosen language
  if (languageSelect == "Arabic") {
    document.documentElement.lang = "ar";
    reselectLang.innerHTML = `لغتك 🡪 <span style="color: #007bff; font-weight: 600;">English</span><span class="fi fi-us"></span> `;
    reselectLang.innerHTML = ` </span><span class="fi fi-sa"></span>لغتك 🡨 <span style="color: #02c031; font-weight: 600;">العربية `;
    getStartedBtn.textContent = "ابدأ الان";
  } else if (languageSelect == "English") {
    document.documentElement.lang = "en";
  }
  reselectLang.onclick = function () {
    reselectLang.remove();
    myQuizLogo.remove();
    selectingLangForm(selectedLang);
    getStartedBtn.textContent = "Get Started";
  };
}

// Creating Select Lang Form
function selectingLangForm(autoSelectedLang) {
  startingContainer.remove();

  let layer = document.createElement("div");
  layer.className = "layer";
  layer.style.setProperty("opacity", "1", "important");

  let selectingLang = document.createElement("div");
  selectingLang.classList.add("select-lang", "container");

  let label = document.createElement("span");
  label.textContent = "Please select your language";

  // Creating Arabic lang selection
  let arLang = document.createElement("div");
  arLang.className = "ar-lang";
  let arFlag = document.createElement("span");
  arFlag.className = "fi fi-sa";
  arLang.className = "ar-lang";
  arLang.textContent = "Arabic";
  arLang.prepend(arFlag);

  // Creating English lang selection
  let enLang = document.createElement("div");
  enLang.className = "en-lang";
  let enFlag = document.createElement("span");
  enFlag.className = "fi fi-us";
  enLang.className = "en-lang";
  enLang.textContent = "English";
  enLang.prepend(enFlag);

  let allLanguages = document.createElement("div");
  allLanguages.className = "all-languages";

  // Creating Continue button
  let continueBtn = document.createElement("button");
  continueBtn.textContent = "Continue";
  continueBtn.className = "continue";
  continueBtn.classList.add("blocked-btn");

  // Appending

  document.body.prepend(layer);
  allLanguages.append(enLang, arLang);
  selectingLang.append(label, allLanguages, continueBtn);
  document.body.prepend(selectingLang);
  requestAnimationFrame(() => {
    selectingLang.classList.add("show-opa");
  });

  // Selecting Functionality

  // Selecting The Language
  let errorMsg = document.createElement("span");
  errorMsg.className = "error-msg";
  errorMsg.textContent = "Please select one language from the list ⚠️!";

  let languagesArr = Array.from(allLanguages.children);
  languagesArr.forEach((lang) => {
    if (lang.textContent === autoSelectedLang) {
      lang.classList.add("selected");
      continueBtn.classList.remove("blocked-btn");
    }
    lang.addEventListener("click", function () {
      selectedLang = lang.textContent;
      errorMsg.remove();
      languagesArr.forEach((nonSelected) => {
        nonSelected.classList.remove("selected");
      });
      lang.classList.add("selected");
      continueBtn.classList.remove("blocked-btn");
    });
  });

  // Some Css Styling For ContinueBtn
  continueBtn.onmouseenter = function () {
    if (continueBtn.classList.contains("blocked-btn")) {
      continueBtn.style.backgroundColor = "rgba(26, 186, 235, 0.856)";
      continueBtn.addEventListener("click", function () {
        if (localStorage.language == "Arabic") {
          document.documentElement.lang = "ar";
          document.documentElement.dir = "rtl";
        } else {
          document.documentElement.lang = "en";
          document.documentElement.dir = "ltr";
        }
        continueBtn.classList.add("vibration");
        setTimeout(() => {
          continueBtn.classList.remove("vibration");
        }, 400);
      });
    } else {
      continueBtn.style.backgroundColor = "rgb(26, 186, 235)";
      continueBtn.onmouseleave = function () {
        continueBtn.style.backgroundColor = "rgba(26, 186, 235, 0.856)";
      };
      continueBtn.addEventListener("mousedown", () => {
        continueBtn.style.backgroundColor = "rgb(20, 150, 200)";
        continueBtn.style.transform = "scale(0.97)";
      });
      continueBtn.addEventListener("mouseup", () => {
        continueBtn.style.backgroundColor = "rgba(26, 186, 235, 0.856)";
        continueBtn.style.transform = "scale(1)";
      });
    }
  };

  // When Clicking ContinueBtn in Case you Chose a lang
  continueBtn.addEventListener("click", function () {
    if (!selectedLang == "") {
      selectingLang.style.opacity = "0";
      selectingLang.style.transform = "translate(-50%, -100%)";
      setTimeout(() => {
        selectingLang.remove();
      }, 300);
      setTimeout(() => {
        layer.remove();
      }, 150);
      document.body.prepend(startingContainer);
      layer.style.opacity = "0";
      requestAnimationFrame(() => {
        startingContainer.style.opacity = "1";
      });
      localStorage.setItem("language", selectedLang);
      showStartingContainer(selectedLang);
      // When Clicking ContinueBtn in Case you didn't Choose a lang
    } else {
      errorMsg.remove();
      selectingLang.append(errorMsg);
    }
  });
  console.log(selectedLang);
}

// In case language in local storage
if (localStorage.language) {
  startingContainer.style.opacity = "1";
  showStartingContainer(localStorage.language);
} else {
  selectingLangForm();
}

// When clicking Get started
getStartedBtn.addEventListener("click", function () {
  localStorage.setItem("appState", "selectTopics");
  if (!document.querySelector('script[src="JS/quiz_content.js"]')) {
    setTimeout(() => {
      startingContainer.remove();
    }, 300);
    addingQuizJsFile();
  }
});
// }
