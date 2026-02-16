// call login id
const nameInput = document.getElementById("username");
const passwordInput = document.getElementById("userpassword");
const loginBtn = document.getElementById("login-btn");
const loginContainer = document.getElementById("login-container");

//call quiz id
const quizContainer = document.getElementById("quiz-container");
const quizForm = document.getElementById("quiz-form");
const submitBtn = document.getElementById("submit-btn");

//call result 
const resultContainer = document.getElementById("result-container");
const score = document.getElementById("score");
const correct = document.getElementById("correct");
const wrong = document.getElementById("wrong");



loginBtn.addEventListener("click", () => {
  if (
    nameInput.value === "champs" &&
    passwordInput.value === "champs123"
  ) {
    loginContainer.classList.add("hidden");
    quizContainer.classList.remove("hidden");
    loadQuiz();
  } else {
    swal.fire({
      icon: 'error',
      title: 'Warning❗',
      text: '❌ Invalid you username or password'
    })
  }
});

const questions = [
  {
    q: "1. What does CSS stand for?",
    options: [
      "Computer Style Sheets",
      "Cascading Style Sheets",
      "Creative Style System",
      "Colorful Style Sheets"
    ],
    ans: 1
  },
  {
    q: "2. Which tag is used for internal CSS?",
    options: [
      "css",
      "style",
      "script",
      "link"
    ],
    ans: 1
  },
  {
    q: "3. Which attribute is used for inline CSS?",
    options: [
      "class",
      "id",
      "style",
      "css"
    ],
    ans: 2
  },
  {
    q: "4. Which property changes text color?",
    options: [
      "font-color",
      "text-color",
      "color",
      "background-color"
    ],
    ans: 2
  },
  {
    q: "5. Which property changes background color?",
    options: [
      "color",
      "bgcolor",
      "background-color",
      "background"
    ],
    ans: 2
  },
  {
    q: "6. Which property controls font size?",
    options: [
      "text-size",
      "font-size",
      "size",
      "font-style"
    ],
    ans: 1
  },
  {
    q: "7. How do you select an element with id 'main'?",
    options: [
      ".main",
      "#main",
      "main",
      "*main"
    ],
    ans: 1
  },
  {
    q: "8. How do you select a class 'box'?",
    options: [
      "#box",
      ".box",
      "box",
      "*box"
    ],
    ans: 1
  },
  {
    q: "9. Which symbol is used for class selector?",
    options: [
      "#",
      ".",
      "*",
      "%"
    ],
    ans: 1
  },
  {
    q: "10. Which symbol is used for id selector?",
    options: [
      ".",
      "*",
      "#",
      "@"
    ],
    ans: 2
  },
  {
    q: "11. Which property makes text bold?",
    options: [
      "font-style",
      "font-weight",
      "text-bold",
      "bold"
    ],
    ans: 1
  },
  {
    q: "12. Which property makes text italic?",
    options: [
      "font-weight",
      "font-style",
      "text-style",
      "italic"
    ],
    ans: 1
  },
  {
    q: "13. Which property aligns text?",
    options: [
      "align",
      "text-align",
      "position",
      "float"
    ],
    ans: 1
  },
  {
    q: "14. Which value centers text?",
    options: [
      "left",
      "right",
      "center",
      "middle"
    ],
    ans: 2
  },
  {
    q: "15. Which property adds space inside an element?",
    options: [
      "margin",
      "padding",
      "border",
      "spacing"
    ],
    ans: 1
  },
  {
    q: "16. Which property adds space outside an element?",
    options: [
      "padding",
      "margin",
      "border",
      "spacing"
    ],
    ans: 1
  },
  {
    q: "17. Which property adds border?",
    options: [
      "outline",
      "frame",
      "border",
      "box"
    ],
    ans: 2
  },
  {
    q: "18. Which property sets width?",
    options: [
      "size",
      "width",
      "length",
      "w"
    ],
    ans: 1
  },
  {
    q: "19. Which property sets height?",
    options: [
      "height",
      "size",
      "length",
      "h"
    ],
    ans: 0
  },
  {
    q: "20. Which property removes underline from links?",
    options: [
      "text-decoration",
      "underline",
      "decoration",
      "link-style"
    ],
    ans: 0
  },
  {
    q: "21. Which property sets background image?",
    options: [
      "background",
      "image",
      "background-image",
      "bg-image"
    ],
    ans: 2
  },
  {
    q: "22. Which property stops background repeat?",
    options: [
      "background-repeat",
      "repeat",
      "image-repeat",
      "stop-repeat"
    ],
    ans: 0
  },
  {
    q: "23. Which value prevents background repetition?",
    options: [
      "repeat",
      "no-repeat",
      "none",
      "stop"
    ],
    ans: 1
  },
  {
    q: "24. Which property controls display?",
    options: [
      "position",
      "display",
      "layout",
      "visibility"
    ],
    ans: 1
  },
  {
    q: "25. Which value hides element but keeps space?",
    options: [
      "display:none",
      "visibility:hidden",
      "opacity:0",
      "remove"
    ],
    ans: 1
  },
  {
    q: "26. Which value removes element completely?",
    options: [
      "visibility:hidden",
      "display:none",
      "opacity:0",
      "hidden"
    ],
    ans: 1
  },
  {
    q: "27. Which property controls position?",
    options: [
      "float",
      "position",
      "align",
      "layout"
    ],
    ans: 1
  },
  {
    q: "28. Which is default position value?",
    options: [
      "relative",
      "absolute",
      "static",
      "fixed"
    ],
    ans: 2
  },
  {
    q: "29. Which property floats element?",
    options: [
      "align",
      "float",
      "position",
      "display"
    ],
    ans: 1
  },
  {
    q: "30. Which value floats element right?",
    options: [
      "left",
      "right",
      "center",
      "none"
    ],
    ans: 1
  },
  {
    q: "31. Which property clears float?",
    options: [
      "float",
      "clear",
      "remove",
      "stop"
    ],
    ans: 1
  },
  {
    q: "32. Which property controls transparency?",
    options: [
      "visibility",
      "opacity",
      "transparent",
      "alpha"
    ],
    ans: 1
  },
  {
    q: "33. Which value makes element fully transparent?",
    options: [
      "1",
      "0.5",
      "0",
      "none"
    ],
    ans: 2
  },
  {
    q: "34. Which unit is relative?",
    options: [
      "px",
      "cm",
      "em",
      "mm"
    ],
    ans: 2
  },
  {
    q: "35. Which unit is absolute?",
    options: [
      "em",
      "rem",
      "%",
      "px"
    ],
    ans: 3
  },
  {
    q: "36. Which property rounds corners?",
    options: [
      "border",
      "border-radius",
      "corner",
      "round"
    ],
    ans: 1
  },
  {
    q: "37. Which property adds box shadow?",
    options: [
      "text-shadow",
      "box-shadow",
      "shadow",
      "border-shadow"
    ],
    ans: 1
  },
  {
    q: "38. Which selector selects all elements?",
    options: [
      ".",
      "#",
      "*",
      "%"
    ],
    ans: 2
  },
  {
    q: "39. Which property changes cursor style?",
    options: [
      "mouse",
      "cursor",
      "pointer",
      "hover"
    ],
    ans: 1
  },
  {
    q: "40. Which value shows hand cursor?",
    options: [
      "hand",
      "arrow",
      "pointer",
      "click"
    ],
    ans: 2
  },
  {
    q: "41. Which pseudo-class is used on hover?",
    options: [
      ":active",
      ":hover",
      ":focus",
      ":visited"
    ],
    ans: 1
  },
  {
    q: "42. Which property handles overflow?",
    options: [
      "wrap",
      "overflow",
      "content",
      "scroll"
    ],
    ans: 1
  },
  {
    q: "43. Which value adds scrollbar?",
    options: [
      "hidden",
      "auto",
      "visible",
      "none"
    ],
    ans: 1
  },
  {
    q: "44. Which CSS is best for large websites?",
    options: [
      "Inline",
      "Internal",
      "External",
      "Embedded"
    ],
    ans: 2
  },
  {
    q: "45. Which file extension is used for CSS?",
    options: [
      ".html",
      ".css",
      ".js",
      ".style"
    ],
    ans: 1
  },
  {
    q: "46. Which pseudo-class selects the first child element?",
    options: [
      ":first",
      ":first-child",
      ":child-first",
      ":start"
    ],
    ans: 1
  },
  {
    q: "47. Which pseudo-class selects visited links?",
    options: [
      ":hover",
      ":active",
      ":visited",
      ":focus"
    ],
    ans: 2
  },
  {
    q: "48. Which property controls line spacing?",
    options: [
      "text-spacing",
      "line-height",
      "letter-spacing",
      "word-spacing"
    ],
    ans: 1
  },
  {
    q: "49. Which property increases space between letters?",
    options: [
      "word-spacing",
      "text-space",
      "letter-spacing",
      "line-height"
    ],
    ans: 2
  },
  {
    q: "50. Which property increases space between words?",
    options: [
      "letter-spacing",
      "word-spacing",
      "text-spacing",
      "line-spacing"
    ],
    ans: 1
  },
  {
    q: "51. Which value makes an element a block-level element?",
    options: [
      "inline",
      "inline-block",
      "block",
      "none"
    ],
    ans: 2
  },
  {
    q: "52. Which value places elements in a row using Flexbox?",
    options: [
      "flex-direction: column",
      "display: grid",
      "display: flex",
      "position: flex"
    ],
    ans: 2
  },
  {
    q: "53. Which property aligns flex items horizontally?",
    options: [
      "align-items",
      "justify-content",
      "flex-align",
      "text-align"
    ],
    ans: 1
  },
  {
    q: "54. Which property aligns flex items vertically?",
    options: [
      "justify-content",
      "flex-align",
      "align-items",
      "vertical-align"
    ],
    ans: 2
  },
  {
    q: "55. Which property is used to change list bullet style?",
    options: [
      "list",
      "list-style",
      "bullet-style",
      "list-type"
    ],
    ans: 1
  }
];



function loadQuiz() {
  questions.forEach((q, index) => {
    const div = document.createElement("div");
    div.classList.add("question");
    div.innerHTML = `
      <h3>${q.q}</h3>
      ${q.options
        .map(
          (opt, i) =>
            `<label><input type="radio" name="q${index}" value="${i}"> ${opt}</label>`
        )
        .join("")}
    `;
    quizForm.appendChild(div);
  });
  submitBtn.classList.remove("hidden");
}

submitBtn.addEventListener("click", (e) => {
  e.preventDefault();
  let correct = 0;
  questions.forEach((q, i) => {
    const selected = document.querySelector(`input[name="q${i}"]:checked`);
    if (selected && parseInt(selected.value) === q.ans) correct++;
  });

  const wrong = questions.length - correct;
  const marks = (correct / questions.length) * 100;

  quizContainer.classList.add("hidden");
  resultContainer.classList.remove("hidden");
  document.getElementById("score").textContent = `Your Score: ${marks.toFixed(2)}%`;
  document.getElementById("correct").textContent = `✅ Correct Answers: ${correct}`;
  document.getElementById("wrong").textContent = `❌ Wrong Answers: ${wrong}`;
});