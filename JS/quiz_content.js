// Canceling The Starting Container
startingContainer.style.opacity = "0";
startingContainer.setAttribute("inert", "");
getStartedBtn.style.cursor = "default";
document.querySelector('script[src="JS/selecting_lang.js"]').remove();

// Starting Quiz App
const lang = localStorage.language === "Arabic" ? "ar" : "en";

// Making languages
const text =
  lang === "ar"
    ? {
        selectTopics: "حدِّد مواضيع الاختبار",
        continue: "استمرار",
        errorSelectTopic: "من فضلك اختر موضوعًا واحدًا على الأقل ⚠️",
        selectFrom1To3: "اختر من 1 إلى 3 مواضيع",

        moveToQuiz: "هل تريد الانتقال إلى الاختبار؟",
        yesMove: "نعم، انتقل إلى الاختبار",
        noCancel: "الغاء",
        reselectTopics: "إعادة اختيار المواضيع",

        questionsNumber: "عدد الأسئلة:",
        quizDifficulty: "مستوى الصعوبة:",
        easy: "سهل",
        normal: "متوسط",
        hard: "صعب",

        yesReselect: "نعم، أعد اختيار المواضيع",
        discardTopics: "سيؤدي هذا إلى إلغاء المواضيع التي تم اختيارها.",
        continueToQuiz: "الاستمرار إلى الاختبار",
        topics: "المواضيع",
        arrow: "←",

        endExam: "إنهاء الاختبار",
        next: "التالي",
        previous: "السابق",

        returnBack: "العودة إلى النتائج",
        chooseAnswerFirst: "اختر الإجابة أولًا",

        endExamConfirmTitle: "هل أنت متأكد؟",
        endExamConfirmText:
          "سيؤدي هذا إلى إنهاء الاختبار ولن تتمكن من تغيير إجاباتك.",
        seeResults: "نعم، عرض النتائج",
        reviewAnswers: "مراجعة الإجابات",

        showResults: "عرض النتائج",
        reviewYourAnswers: "راجع إجاباتك",
        scorePercentage: "نسبة النجاح",
        youGot: "لقد حصلت على",
        answersOutOf: "إجابة من",
        yourAnswer: "أجابتك",
        rightAnswer: "الإجابة الصحيحة",
        startNewQuizText:
          "أنت على وشك بدء اختبار جديد، وسيتم تجاهل الاختبار الحالي!",
        yesStartNew: "نعم، ابدأ الاختبار الجديد",
        changeLang: "تغيير اللغة",
        startNewQuiz: "ابدأ اختبار جديد",
      }
    : {
        selectTopics: "Select Quiz topics",
        continue: "Continue",
        errorSelectTopic: "Please select at least one topic ⚠️!",
        selectFrom1To3: "Select From 1 to 3 topics",

        moveToQuiz: "Move to the quiz?",
        yesMove: "Yes, move to the quiz",
        noCancel: "Cancel",
        reselectTopics: "Reselect the topics",

        questionsNumber: "Questions number:",
        quizDifficulty: "Quiz difficulty:",
        easy: "Easy",
        normal: "Normal",
        hard: "Hard",

        yesReselect: "Yes, reselect topics",
        discardTopics: "This leads to discard the selected topics.",
        continueToQuiz: "Continue to the quiz",
        topics: "Topics",
        arrow: "→",
        endExam: "End Exam",
        next: "Next",
        previous: "Previous",

        returnBack: "Return back to results",
        chooseAnswerFirst: "Choose the answer first!",

        endExamConfirmTitle: "Are you sure?",
        endExamConfirmText:
          "This will end the exam. You won’t be able to change your answers.",
        seeResults: "Yes, see results",
        reviewAnswers: "Review answers",

        showResults: "Show Results",
        reviewYourAnswers: "Review your answers",
        scorePercentage: "Score Percentage",
        youGot: "You got",
        answersOutOf: "answers out of",

        yourAnswer: "Your answer",
        rightAnswer: "Right answer",

        startNewQuizText:
          "You're about to start a new quiz, that will discard the current one!",
        yesStartNew: "Yes, start a new quiz",

        changeLang: "Changing Language",
        startNewQuiz: "Start New Quiz",
      };

// Starting Quiz App

function startNewQuiz() {
  let startNewQuiz = document.createElement("div");
  startNewQuiz.textContent = text.startNewQuiz;
  startNewQuiz.className = "start-new-quiz";
  document.body.append(startNewQuiz);
  startNewQuiz.style.zIndex = "1111";

  startNewQuiz.onclick = function () {
    Swal.fire({
      title: "Are you sure?",
      text: text.startNewQuizText,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: text.yesStartNew,
      cancelButtonText: text.noCancel,
    }).then((result) => {
      if (result.isConfirmed) {
        if (localStorage.getItem("appState")) {
          localStorage.appState = "selectTopics";
          localStorage.clear();
          localStorage.setItem("appState", "selectTopics");
          localStorage.setItem("language", "English");
          location.reload();
        }
      }
    });
  };
}
function changeLang() {
  let changeLang = document.createElement("button");
  changeLang.textContent = text.changeLang;
  changeLang.classList.add("change-current-lang");
  document.body.append(changeLang);

  changeLang.onclick = function () {
    let textLang;
    let lang;
    if (localStorage.language == "English") {
      textLang = `${text.changeLang} leads to restart the quiz! `;
      lang = "عربي";
    } else {
      lang = "English";
      textLang = `${text.changeLang} سيؤدي الى تغيير اللغة!`;
    }
    Swal.fire({
      title: text.endExamConfirmTitle,
      text: textLang,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#0081fa",
      confirmButtonText: lang,
      cancelButtonText: text.noCancel,
    }).then((result) => {
      if (result.isConfirmed) {
        if (localStorage.getItem("appState")) {
          let currentLang = localStorage.language;
          localStorage.clear();
          if (currentLang == "Arabic") {
            localStorage.setItem("language", "English");
          } else {
            localStorage.setItem("language", "Arabic");
          }
          location.reload();
          localStorage.setItem("appState", "selectTopics");
        }
      }
    });
  };
}

if (localStorage.language == "English") {
  document.documentElement.lang = "en";
  document.documentElement.dir = "ltr";
} else {
  document.documentElement.lang = "ar";
  document.documentElement.dir = "rtl";
}
let topicsArray = [
  "Animals",
  "Daily life facts",
  "Football",
  "General Knowledge",
  "General history",
  "Human body",
  "Languages",
  "Movies",
  "Physics",
  "Space astronomy",
  "Sports",
  "Tv series",
  "Video games",
  "World capitals",
  "World history",
];
let topicsArrayAr = [
  "الحيوانات",
  "حقائق الحياة اليومية",
  "كرة القدم",
  "المعلومات العامة",
  "التاريخ العام",
  "جسم الإنسان",
  "اللغات",
  "الأفلام",
  "الفيزياء",
  "فلك الفضاء",
  "الرياضة",
  "المسلسلات التلفزيونية",
  "ألعاب الفيديو",
  "عواصم العالم",
  "تاريخ العالم",
];
function chooseTopics() {
  changeLang();
  // ChooseTopic container and its content
  let layer = document.createElement("div");
  layer.className = "layer";

  let selectTopicContainer = document.createElement("div");
  selectTopicContainer.className = "select-topic-container";
  selectTopicContainer.classList.add("container");

  let label = document.createElement("span");
  label.className = "label";
  label.textContent = text.selectTopics;

  let topics = document.createElement("div");
  topics.className = "topics";

  let continueBtn = document.createElement("button");
  continueBtn.className = "continue-btn";
  continueBtn.textContent = text.continue;

  let errorMsg = document.createElement("span");
  errorMsg.className = "error-msg";
  errorMsg.textContent = "Please select at least one topic ⚠️!";

  // Topics counter and showing it
  let topicsCounter = 0;
  let topicsCounterShow = document.createElement("span");
  topicsCounterShow.textContent = `${topicsCounter} / 3`;
  topicsCounterShow.className = "topics-count";
  topicsCounterShow.classList.add("tooltip");
  topicsCounterShow.setAttribute("data-title", text.selectFrom1To3);

  // Creating 15 Topic
  for (let i = 0; i < 15; i++) {
    // Creating Topic
    let topic = document.createElement("topic");
    topic.className = "topic";
    if (localStorage.language == "Arabic") {
      topic.textContent = topicsArrayAr[i];
    } else {
      topic.textContent = topicsArray[i];
    }
    let topicImage = document.createElement("img");
    topicImage.src = `Imgs/topics_images/${i + 1}.jpg`;
    topic.append(topicImage);
    topics.append(topic);

    // When clicking the topic
    topic.addEventListener("click", function () {
      // Topics counter value setting
      topicsCounter = Array.from(topics.children).filter((e) =>
        e.classList.contains("selected"),
      ).length;

      topic.classList.toggle("selected");

      if (this.classList.contains("selected")) {
        errorMsg.remove();
        topicsCounter++;
      } else {
        topicsCounter--;
      }
      if (topicsCounter > 3) {
        topic.classList.remove("selected");
        topicsCounter = 3;
        topicsCounterShow.classList.add("vibration");
        setTimeout(() => {
          topicsCounterShow.classList.remove("vibration");
        }, 400);
      } else if (topicsCounter == 3) {
        topicsCounterShow.style.color = "rgb(7 133 255 / 65%)";
      } else {
        topicsCounterShow.style.color = "#000000ab";
      }
      if (topicsCounter == 0) {
        continueBtn.style.opacity = 0.5;
        continueBtn.style.cursor = "no-drop";
      } else {
        continueBtn.style.opacity = 1;
        continueBtn.style.cursor = "pointer";
      }
      topicsCounterShow.textContent = `${topicsCounter} / 3`;
    });
  }
  selectTopicContainer.prepend(topicsCounterShow);

  // When clicking the continue button
  continueBtn.addEventListener("click", function () {
    let selectedTopicsArr = [];
    Array.from(topics.children)
      .filter((e) => e.classList.contains("selected"))
      .forEach((t) => {
        selectedTopicsArr.push(t.textContent);
      });

    if (topicsCounter == 0) {
      continueBtn.classList.add("vibration");
      setTimeout(() => {
        continueBtn.classList.remove("vibration");
      }, 400);
      errorMsg.remove();
      selectTopicContainer.append(errorMsg);
    }

    // Show Sweet alert if user selected topics
    else {
      Swal.fire({
        title: text.moveToQuiz,
        text: ` ${text.topics} ${text.arrow} (${selectedTopicsArr.join(", ")})`,
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        cancelButtonText: text.reselectTopics,
        confirmButtonText: text.yesMove,
      }).then((result) => {
        selectedTopicsArr = selectedTopicsArr.map((topic) =>
          topic.replaceAll(" ", "_").toLowerCase(),
        );
        if (result.isConfirmed) {
          selectTopicContainer.style.opacity = 0;
          // preparing for quizQuestions
          localStorage.setItem("selectedTopics", selectedTopicsArr);
          localStorage.appState = "selectStats";
          selectStats();
          setTimeout(() => {
            layer.remove();
            selectTopicContainer.remove();
          }, 150);
          layer.style.opacity = "0";
        } else {
          topicsCounter = 0;

          Array.from(topics.children).forEach((topic) => {
            topic.classList.remove("selected");
          });
          topicsCounterShow.style.color = "#000000ab";
          topicsCounterShow.textContent = `${topicsCounter} / 3`;
        }
      });
    }
  });

  setTimeout(() => {
    selectTopicContainer.append(label, topics, continueBtn);
    selectTopicContainer.style.opacity = 1;
  }, 260);
  document.body.prepend(selectTopicContainer);
  document.body.append(layer);
  requestAnimationFrame(() => {
    layer.style.opacity = "1";
  });
}
function selectStats() {
  startNewQuiz();
  changeLang();
  document.body.style.backgroundColor = "rgb(0 0 0 / 24%)";
  let selectedTopicsFromLS = localStorage.selectedTopics.split(",");
  // Topic stats
  let topicsStats = document.createElement("span");
  topicsStats.textContent = `● ${selectedTopicsFromLS.join().replaceAll(",", " ● ").replaceAll("_", " ")}`;
  if (localStorage.language == "English") {
    topicsStats.className = "topics-stats-en";
  } else {
    topicsStats.className = "topics-stats-ar";
  }
  topicsStats.classList.add("tooltip");
  topicsStats.setAttribute("data-title", "Click to change the topics");

  // stats container and its content
  let statsContainer = document.createElement("div");

  // Loop 3 function for the questions quantity and quiz difficulty
  function selectOneOfThree(labelText, selectContent) {
    let chooseQuestionsCharacteristics = document.createElement("div");
    let label = document.createElement("span");

    requestAnimationFrame(() => {
      [...chooseQuestionsCharacteristics.children][2].classList.add("selected");
    });
    for (let k = 0; k < 3; k++) {
      let characteristicSelect = document.createElement("span");
      characteristicSelect.className = "stats-questions-select";
      statsContainer.className = "stats-container";
      chooseQuestionsCharacteristics.className =
        "choose-questions-characteristics";
      characteristicSelect.textContent = selectContent[k];
      label.textContent = labelText;
      label.className = "characteristic-label";
      chooseQuestionsCharacteristics.append(characteristicSelect);
      chooseQuestionsCharacteristics.prepend(label);

      characteristicSelect.addEventListener("click", function () {
        // Add selected class and some css styles
        if (this.classList.contains("selected")) {
          this.classList.remove("selected");
          Array.from(chooseQuestionsCharacteristics.children)
            .slice(1)
            .forEach((e) => {
              e.style.opacity = 0.75;
            });
        } else {
          Array.from(chooseQuestionsCharacteristics.children)
            .slice(1)
            .forEach((e) => {
              e.classList.remove("selected");
              e.style.opacity = 0.4;
            });
          this.style.opacity = 1;
          this.classList.add("selected");
        }
      });
    }

    statsContainer.append(chooseQuestionsCharacteristics);
    chooseQuestionsCharacteristics.after(topicsStats);
    document.body.prepend(statsContainer);

    return chooseQuestionsCharacteristics;
    // return characteristicSelect;
  }
  selectOneOfThree(text.questionsNumber, ["10", "15", "20"]);
  selectOneOfThree(text.quizDifficulty, [text.easy, text.normal, text.hard]);

  // Continue button
  let continueBtn = document.createElement("button");
  continueBtn.className = "continue";
  continueBtn.textContent = text.continueToQuiz;
  statsContainer.append(continueBtn);
  continueBtn.addEventListener("click", function () {
    let selectedQuestionsNumber =
      document.querySelectorAll(".selected")[0].textContent;
    let selectedQuizDifficulty =
      document.querySelectorAll(".selected")[1].textContent;
    localStorage.setItem("questionsQuantity", selectedQuestionsNumber);
    localStorage.setItem("quizDifficulty", selectedQuizDifficulty);

    if (localStorage.questionsQuantity && localStorage.quizDifficulty) {
      let diffColorQuestions;
      let diffColorDifficulty;
      if (localStorage.questionsQuantity == "10") {
        diffColorQuestions = "#00bf00";
      } else if (localStorage.questionsQuantity == "15") {
        diffColorQuestions = "#ffb800";
      } else if (localStorage.questionsQuantity == "20") {
        diffColorQuestions = "#ff4200";
      }

      if (localStorage.quizDifficulty == text.easy) {
        diffColorDifficulty = "#00bf00";
      } else if (localStorage.quizDifficulty == text.normal) {
        diffColorDifficulty = "#ffb800";
      } else if (localStorage.quizDifficulty == text.hard) {
        diffColorDifficulty = "#ff4200";
      }
      Swal.fire({
        title: text.moveToQuiz,
        html: `
   ${text.questionsNumber} → <b style="color:${diffColorQuestions};">${selectedQuestionsNumber}</b><br>
   ${text.quizDifficulty} → <b style="color:${diffColorDifficulty};">${selectedQuizDifficulty}</b>
  `,
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: text.yesMove,
        cancelButtonText: text.noCancel,
      }).then((result) => {
        // Timer Functionality
        if (!localStorage.getItem("ansBtn")) {
          localStorage.setItem("timer", "1000");
          if (!localStorage.getItem("timer")) {
          }
        }
        if (result.isConfirmed) {
          statsContainer.style.opacity = 0;
          localStorage.appState = "quizQuestions";
          setTimeout(() => {
            statsContainer.remove();
            quizQuestions();
          }, 360);
        }
      });
    }
  });

  topicsStats.addEventListener("click", function () {
    Swal.fire({
      title: text.endExamConfirmTitle,
      text: text.discardTopics,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: text.yesReselect,
      cancelButtonText: text.noCancel,
    }).then((result) => {
      if (result.isConfirmed) {
        localStorage.appState = "selectTopics";
        localStorage.removeItem("selectedTopics");
        location.reload();
      }
    });
  });
}
async function quizQuestions() {
  startNewQuiz();
  changeLang();
  // timer function
  requestAnimationFrame(() => {
    if (!localStorage.getItem("ansBtn")) {
      if (localStorage.getItem("timer")) {
        setInterval(() => {
          localStorage.timer = +localStorage.timer - 1;
        }, 1000);
      }
    }
  });
  document.body.style.backgroundColor = "rgb(0 0 0 / 24%)";
  let outerQuizContainer = document.createElement("div");
  outerQuizContainer.classList.add("outer-quiz-container", "container");
  let selectedTopicsFromLS = localStorage.selectedTopics.split(",");
  let allQuestionsArray = [];
  let allQuestionsArraySeparated = [];
  let allQuestionsArrayShuffled = [];
  let currentIndex = 0;

  if (!localStorage.getItem("currentQuestionIndex")) {
    localStorage.setItem("currentQuestionIndex", currentIndex);
  }
  // Fetching questions data from json files
  for (let i = 0; i < selectedTopicsFromLS.length; i++) {
    await fetch(
      `JSON/${localStorage.getItem("language")} Quiz Topics/${selectedTopicsFromLS[i]}.json`,
    )
      // If request was fulfilled
      .then((result) => {
        let questions = result.json();
        return questions;
      })
      .then((questions) => {
        allQuestionsArray.push(...questions);
        allQuestionsArraySeparated.push(questions);
      });
  }
  // Shuffle array
  function fisherYatesShuffle(firstArr) {
    let array = [];
    array.push(...firstArr);
    let i = array.length - 1;
    for (; i > 0; i--) {
      let j = Math.floor(Math.random() * (i + 1));
      [array[i], array[j]] = [array[j], array[i]];
    }
    allQuestionsArrayShuffled = array.slice(0, localStorage.questionsQuantity);
  }
  fisherYatesShuffle(allQuestionsArray);

  // Adding local storage item for the questions
  if (!localStorage.getItem("quizQuestions")) {
    localStorage.setItem(
      "quizQuestions",
      JSON.stringify(allQuestionsArrayShuffled),
    );
  }

  // Starting the question based on local storage currentQuestionIndex or ansBtn
  function showQuestionFromLs() {
    if (
      localStorage.getItem("ansBtn") &&
      localStorage.getItem("currentQuestionIndex")
    ) {
      localStorage.currentQuestionIndex = localStorage.ansBtn;
    }

    requestAnimationFrame(() => {
      Array.from(outerQuizContainer.children)
        .slice(0, localStorage.currentQuestionIndex)
        .forEach((quizCont) => {
          quizCont.style.opacity = 0;
          quizCont.style.display = "none";
        });
    });
  }
  showQuestionFromLs();

  // adding select to answers based on local storage
  requestAnimationFrame(() => {
    if (localStorage.getItem("answersArray")) {
      let selectedAnswersLength = JSON.parse(localStorage.answersArray).length;
      for (let i = 0; i < selectedAnswersLength; i++) {
        let selectedAnswersFromLS = Array.from(
          outerQuizContainer.children,
        ).slice(0, selectedAnswersLength)[i].children[1].children[1].children[
          [JSON.parse(localStorage.answersArray)[i]]
        ];
        selectedAnswersFromLS.classList.add("selected");
        if (localStorage.getItem("ansBtn")) {
          if (localStorage.getItem("rightAndFalse").split(",")[i] == "true") {
            selectedAnswersFromLS.style.backgroundColor = "rgb(0, 192, 80)";
            if (localStorage.language == "Arabic") {
              selectedAnswersFromLS.innerHTML = `<span style="background-color:#01CD40 !important ;right: 79px; box-shadow: 10px 2px 9px 2px #0000001a;">${text.yourAnswer} </span>${selectedAnswersFromLS.textContent}`;
            } else {
              selectedAnswersFromLS.innerHTML = `<span style="background-color:#01CD40 !important ;left: 79px; box-shadow: 10px 2px 9px 2px #0000001a;">${text.yourAnswer} </span>${selectedAnswersFromLS.textContent}`;
            }
          } else {
            let rightAnswers =
              outerQuizContainer.children[i].querySelector(".question-answers")
                .children[localStorage.rightAnswersArray.split(",")[i]];
            rightAnswers.classList.add("selected");
            rightAnswers.style.backgroundColor = "#00c2c2";
            selectedAnswersFromLS.style.backgroundColor = "red";
            if (localStorage.language == "Arabic") {
              selectedAnswersFromLS.innerHTML = `<span style="background-color:#c20303 !important ;right: 79px; box-shadow: 10px 2px 9px 2px #0000001a;">${text.yourAnswer} </span>${selectedAnswersFromLS.textContent}`;
              rightAnswers.innerHTML = `<span style = "right:79px;">${text.rightAnswer} </span>${rightAnswers.textContent}`;
            } else {
              selectedAnswersFromLS.innerHTML = `<span style="background-color:#c20303 !important ;left: 79px; box-shadow: 10px 2px 9px 2px #0000001a;">${text.yourAnswer} </span>${selectedAnswersFromLS.textContent}`;
              rightAnswers.innerHTML = `<span style = "left:79px;">${text.rightAnswer} </span>${rightAnswers.textContent}`;
            }
          }
        }
        selectedAnswersFromLS.style.cursor = "default";
        let closestNextBtn = selectedAnswersFromLS
          .closest(".quiz-container")
          .querySelector(".next-btn");
        closestNextBtn.classList.remove("next-previous-btn-blocked", "tooltip");
        closestNextBtn.classList.add("next-btn-allowed");
        closestNextBtn.previousSibling.previousSibling.classList.add(
          "previous-btn-allowed",
        );
        closestNextBtn.style.cursor = "pointer";
      }
    }
  });

  // Specializing Last next question button function and name
  requestAnimationFrame(() => {
    let lastQuestionNextBtn = Array.from(outerQuizContainer.children)
      .at(-1)
      .querySelector(".next-btn");
    lastQuestionNextBtn.textContent = text.endExam;
    if (localStorage.getItem("ansBtn")) {
      lastQuestionNextBtn.textContent = text.next;
      lastQuestionNextBtn.classList.remove("next-btn-allowed");
      lastQuestionNextBtn.classList.add("next-previous-btn-blocked");
      lastQuestionNextBtn.style.cursor = "no-drop";
    }
  });

  // Creating Quiz Container and its content
  for (let i = 0; i < localStorage.questionsQuantity; i++) {
    let quizContainer = document.createElement("div");
    quizContainer.classList.add("quiz-container", "container");
    let questionsContainer = document.createElement("div");
    questionsContainer.className = "question-container";
    let questionTitle = document.createElement("span");
    questionTitle.className = "question-title";
    questionTitle.textContent = JSON.parse(localStorage.quizQuestions)[i].title;

    // Question Title Text based on topic
    let questionTitleText = [];
    for (let k = 0; k < selectedTopicsFromLS.length; k++) {
      questionTitleText.push(
        JSON.stringify(allQuestionsArraySeparated[k]).includes(
          questionTitle.textContent,
        ),
      );
    }

    // function of returning back to the results
    function returnBackToResults() {
      localStorage.appState = "quizResults";
      requestAnimationFrame(() => {
        outerQuizContainer.style.transition = ".5s";
        outerQuizContainer.style.opacity = 0;
      });
      setTimeout(() => {
        outerQuizContainer.remove();
      }, 500);
      if (document.querySelector(".results-container")) {
        document.querySelector(".results-container").remove();
      }
      quizResults();
      document.querySelector(".show-results").click();
    }

    // Quiz Top Info
    let quizInfoTop = document.createElement("div");
    quizInfoTop.className = "quiz-info-top";
    let topicInfoName = document.createElement("span");
    topicInfoName.className = "topic-info-name";
    if (localStorage.language == "Arabic") {
      topicInfoName.style.margin = "0 20px 0 0";
    }
    topicInfoName.textContent = localStorage.selectedTopics
      .split(",")
      [questionTitleText.indexOf(true)].replaceAll("_", " ");
    let questionInfoNumber = document.createElement("span");
    questionInfoNumber.className = "question-info-number";
    if (localStorage.language == "Arabic") {
      questionInfoNumber.style.margin = "0 0 0 20px";
    }
    questionInfoNumber.textContent = `${i + 1} / ${localStorage.questionsQuantity}`;
    if (localStorage.getItem("ansBtn")) {
      let returnBack = document.createElement("span");
      let returnIcon = document.createElement("i");
      returnIcon.classList.add("fa-solid", "fa-rotate-left");
      returnBack.append(returnIcon);
      returnBack.className = "tooltip";
      returnBack.addEventListener("click", () => {
        returnBackToResults();
      });
      quizInfoTop.append(returnBack, topicInfoName, questionInfoNumber);
      returnBack.setAttribute("data-title", text.returnBack);
      topicInfoName.style.margin = 0;
    } else {
      quizInfoTop.append(topicInfoName, questionInfoNumber);
    }

    // Quiz Bottom Info (previous, timer, next)
    let quizInfoBottom = document.createElement("div");
    quizInfoBottom.className = "quiz-info-bottom";
    let previousBtn = document.createElement("button");
    previousBtn.classList.add("previous-btn");
    previousBtn.textContent = text.previous;
    let timerOrReturnBack = document.createElement("span");
    timerOrReturnBack.className = "timer";
    if (localStorage.getItem("ansBtn")) {
      timerOrReturnBack.textContent = text.returnBack;
      timerOrReturnBack.className = "return-back";
      timerOrReturnBack.style.backgroundColor =
        localStorage.quizPercentage < 30
          ? "#ff4400"
          : localStorage.quizPercentage < 70
            ? "#ffb800"
            : "#00bf00";
      timerOrReturnBack.addEventListener("click", () => {
        returnBackToResults();
      });
    } else {
      setInterval(() => {
        timerOrReturnBack.textContent = `${localStorage.timer}s to end`;
      }, 1000);
    }
    let nextBtn = document.createElement("button");
    nextBtn.classList.add("next-btn", "next-previous-btn-blocked", "tooltip");
    nextBtn.setAttribute("data-title", text.chooseAnswerFirst);
    nextBtn.textContent = text.next;
    quizInfoBottom.append(previousBtn, timerOrReturnBack, nextBtn);
    let jsonAnswers = [];
    jsonAnswers.push(
      JSON.parse(localStorage.quizQuestions)[i].answer_1,
      JSON.parse(localStorage.quizQuestions)[i].answer_2,
      JSON.parse(localStorage.quizQuestions)[i].answer_3,
      JSON.parse(localStorage.quizQuestions)[i].answer_4,
    );

    // Creating answers array
    let answersArray = [];
    if (localStorage.getItem("answersArray")) {
      answersArray = JSON.parse(localStorage.answersArray);
    } else {
      answersArray = [];
    }

    // Question answers Creating
    let questionAnswers = document.createElement("div");
    questionAnswers.className = "question-answers";
    for (let k = 0; k < 4; k++) {
      let answer = document.createElement("button");
      if (localStorage.getItem("ansBtn")) {
        answer.classList.add("answer-blocked");
        answer.style.cursor = "default";
      } else {
        answer.classList.add("answer");
      }
      answer.textContent = jsonAnswers[k];
      questionAnswers.append(answer);

      // When Clicking the answer button
      if (!localStorage.getItem("ansBtn")) {
        answer.addEventListener("click", function () {
          // Css ing the next button
          let selectedAnswer;
          requestAnimationFrame(() => {
            selectedAnswer = Array.from(questionAnswers.children).filter(
              (answer) => {
                return answer.classList.contains("selected");
              },
            );
            if (selectedAnswer) {
              nextBtn.classList.remove("next-previous-btn-blocked", "tooltip");
              nextBtn.classList.add("next-btn-allowed");
            }
            // local storing the answers
            let selectedAnswerIndex = Array.from(
              questionAnswers.children,
            ).indexOf(this);
            !localStorage.getItem("answersArray")
              ? (answersArray = [])
              : (answersArray = JSON.parse(
                  localStorage.getItem("answersArray"),
                ));
            answersArray[localStorage.currentQuestionIndex] =
              selectedAnswerIndex;

            // Adding selected and Some css answer styles
            Array.from(questionAnswers.children).forEach((answer) => {
              answer.classList.remove("selected");
              answer.style.cssText =
                "opacity: .7; cursor:pointer ; border-color:#00000036;";
            });

            this.classList.add("selected");
            this.style.cursor = "default";
            this.style.opacity = 1;
          });
        });
      }
    }

    requestAnimationFrame(() => {
      outerQuizContainer.firstChild.lastChild.firstChild.classList.add(
        "next-previous-btn-blocked",
      );
      // making zIndex for the questions to show correctly
      Array.from(outerQuizContainer.children).reverse()[i].style.zIndex = i + 1;
    });

    // When Clicking the next or previous button
    function changeQuestionsBtns(btn) {
      btn.addEventListener("click", function () {
        let thisQuizContainer = this.parentElement.parentElement;
        if (this.classList.contains(`next-previous-btn-blocked`)) {
          btn.classList.add("vibration");
          setTimeout(() => {
            btn.classList.remove("vibration");
          }, 400);
        } else {
          // When clicking next
          if (btn === nextBtn) {
            let lastQuestionNextBtn = Array.from(outerQuizContainer.children)
              .at(-1)
              .querySelector(".next-btn");
            if (btn !== lastQuestionNextBtn) {
              if (localStorage.getItem("ansBtn")) {
                localStorage.ansBtn = +localStorage.ansBtn + 1;
              }
              localStorage.currentQuestionIndex
                ? (currentIndex = +localStorage.currentQuestionIndex + 1)
                : currentIndex++;

              thisQuizContainer.style.opacity = 0;
              thisQuizContainer.style.display = "none";
              nextBtn.classList.add(`next-previous-btn-blocked`);
              localStorage.setItem("currentQuestionIndex", currentIndex);
            } else {
              // When Clicking the last question next button
              if (localStorage.getItem("ansBtn")) {
              } else {
                Swal.fire({
                  title: text.endExamConfirmTitle,
                  text: text.endExamConfirmText,
                  icon: "warning",
                  showCancelButton: true,
                  confirmButtonColor: "#3085d6",
                  cancelButtonColor: "#d33",
                  confirmButtonText: text.seeResults,
                  cancelButtonText: text.reviewAnswers,
                }).then((result) => {
                  if (result.isConfirmed) {
                    // Show results
                    outerQuizContainer.remove();
                    quizResults();
                    localStorage.appState = "quizResults";
                  }
                });
              }
            }

            // Updating local storage answersArray When clicking next
            localStorage.setItem("answersArray", JSON.stringify(answersArray));

            // When clicking previous
          } else if (btn === previousBtn) {
            if (localStorage.getItem("ansBtn")) {
              localStorage.ansBtn = +localStorage.ansBtn - 1;
            }
            localStorage.currentQuestionIndex
              ? (currentIndex = +localStorage.currentQuestionIndex - 1)
              : currentIndex--;
            let previousQuizContainer = thisQuizContainer.previousSibling;
            previousQuizContainer.style.display = "block";
            requestAnimationFrame(() => {
              previousQuizContainer.style.opacity = 1;
            });
            previousQuizContainer.children[2].children[2].classList.remove(
              `next-previous-btn-blocked`,
            );
            localStorage.setItem("currentQuestionIndex", currentIndex);
          }
        }
      });
    }
    changeQuestionsBtns(nextBtn);
    changeQuestionsBtns(previousBtn);

    // Appending
    questionsContainer.append(questionTitle, questionAnswers);
    quizContainer.append(quizInfoTop, questionsContainer, quizInfoBottom);
    outerQuizContainer.append(quizContainer);
    if (!localStorage.getItem("ansBtn")) {
      document.body.append(outerQuizContainer);
    } else {
      outerQuizContainer.style.opacity = "0";
      document.body.append(outerQuizContainer);

      requestAnimationFrame(() => {
        outerQuizContainer.style.opacity = "1";
      });
    }
  }
}
function quizResults() {
  startNewQuiz();
  changeLang();
  // Starting Quiz App
  document.body.style.backgroundColor = "rgb(0 0 0 / 24%)";
  let rightAnswersArray = [];
  let rightAnswersIndexesArray = [];
  let selectedAnswerIndexesArray = [];
  let allAnswersArr = [];
  let answersResults = [];
  let trueAnswers = [];
  let falseAnswers = [];

  // Selected Answers and right ones, and Differentiation between them and their arrays
  for (let i = 0; i < localStorage.questionsQuantity; i++) {
    let answersFromLs = JSON.parse(localStorage.getItem("quizQuestions"))[i];
    rightAnswersArray.push(answersFromLs.right_answer);
    let answersKeys = Object.keys(answersFromLs).filter((key) =>
      key.startsWith("answer"),
    );
    let arrOfAnswers = [];
    for (let k = 0; k < 4; k++) {
      arrOfAnswers.push(answersFromLs[answersKeys[k]]);
    }
    allAnswersArr.push(arrOfAnswers);
    rightAnswersIndexesArray.push(
      allAnswersArr[i].indexOf(rightAnswersArray[i]),
    );
    localStorage.setItem("rightAnswersArray", rightAnswersIndexesArray);
    selectedAnswerIndexesArray = localStorage
      .getItem("answersArray")
      .replace("[", "")
      .replace("]", "")
      .split(",");

    if (rightAnswersIndexesArray[i] == selectedAnswerIndexesArray[i]) {
      answersResults.push(true);
      trueAnswers.push(true);
    } else {
      answersResults.push(false);
      falseAnswers.push(false);
    }
    localStorage.setItem("rightAndFalse", answersResults);
  }

  let resultsContainer = document.createElement("div");
  resultsContainer.classList.add("results-container", "container");
  let showResultsBtn = document.createElement("button");
  showResultsBtn.textContent = text.showResults;
  showResultsBtn.className = "show-results";
  document.body.style.backgroundColor = "white";
  // When Clicking show results
  showResultsBtn.addEventListener("click", function () {
    document.body.style.backgroundColor = "rgb(0 0 0 / 24%)";
    showResultsBtn.remove();

    // Adding results to the page
    let resultsShown = document.createElement("div");
    resultsShown.className = "results-shown";
    let yourResult = document.createElement("span");
    yourResult.className = "your-result";
    let result = document.createElement("span");
    result.className = "result";
    result.innerHTML = `${text.youGot} <span class="percentage-color">${trueAnswers.length}</span> ${text.answersOutOf} <span class="percentage-color">${localStorage.questionsQuantity}!</span>`;
    let quizPercentage =
      (trueAnswers.length / +localStorage.questionsQuantity) * 100;
    localStorage.setItem("quizPercentage", quizPercentage);
    let percentage = document.createElement("span");
    percentage.className = "percentage";
    percentage.innerHTML = `${text.scorePercentage}: <span class="percentage-color">${quizPercentage.toFixed(0)}%</span>`;

    // Review Answers button
    let reviewAnswers = document.createElement("button");
    reviewAnswers.className = "review-answers";
    reviewAnswers.textContent = text.reviewYourAnswers;
    reviewAnswers.addEventListener("click", () => {
      localStorage.appState = "reviewingAnswers";
      localStorage.setItem("ansBtn", 0);
      resultsContainer.style.opacity = 0;
      quizQuestions();
    });
    // Adding true or false images
    let barContainer = document.createElement("div");
    barContainer.className = "true-false-bar";
    for (let i = 0; i < +localStorage.questionsQuantity; i++) {
      let resultDiv = document.createElement("div");
      resultDiv.classList.add("true-or-false-results", "tooltip");
      let trueOrFalseImage = document.createElement("img");

      // if answer was true
      if (answersResults[i]) {
        trueOrFalseImage.src = "Imgs/true.png";
        resultDiv.setAttribute("data-title", `${i + 1}- True`);
        resultDiv.classList.add("true");
        // if answer was false
      } else {
        trueOrFalseImage.src = "Imgs/false.png";
        resultDiv.classList.add("false");
        resultDiv.setAttribute("data-title", `${i + 1}- False`);
      }
      resultDiv.addEventListener("click", () => {
        localStorage.appState = "reviewingAnswers";
        localStorage.setItem("ansBtn", i);
        resultsContainer.style.opacity = 0;
        quizQuestions();
      });

      // Appending
      resultDiv.append(trueOrFalseImage);
      barContainer.append(resultDiv);
    }

    // Appending
    yourResult.append(result, percentage);
    resultsShown.append(yourResult, reviewAnswers, barContainer);
    // resultsContainer.style.backgroundColor = "transparent";
    resultsContainer.append(resultsShown);

    requestAnimationFrame(() => {
      resultsContainer.style.backgroundColor = "white";
    });

    // Color based on percentage
    let percentageElements = document.querySelectorAll(".percentage-color");
    percentageElements.forEach((element) => {
      if (quizPercentage < 30) {
        element.style.color = "#ff4200";
      } else if (quizPercentage >= 30 && quizPercentage < 70) {
        element.style.color = "#ffb800";
      } else if (quizPercentage >= 70) {
        element.style.color = "#00bf00";
      }
    });
  });
  resultsContainer.append(showResultsBtn);
  document.body.append(resultsContainer);
}
// Choose Function based on the local storage app state
if (localStorage.appState == "selectStats") {
  selectStats();
} else if (localStorage.appState == "selectTopics") {
  chooseTopics();
} else if (localStorage.appState == "quizQuestions") {
  quizQuestions();
} else if (localStorage.appState == "quizResults") {
  quizResults();
} else if (localStorage.appState == "reviewingAnswers") {
  quizQuestions();
}
