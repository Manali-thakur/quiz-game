const quesJSON = [
  {
  correctAnswer: "three",
  options: ["two", "three", "four", "five"],
  question: "How many slices of pizza are in a whole pizza?",
},
{
  correctAnswer: "j.k rowling",
  options: ["j.k rowling", "stephen king", "george r.r martin", "agatha christie"],
  question: "Who is the author of the Harry Potter series?",
},
{
  correctAnswer: "pacific ocean",
  options: ["atlantic ocean", "indian ocean", "pacific ocean", "arctic ocean"],
  question: "What is the largest ocean on Earth?"
},
{
  correctAnswer: "mount everest",
  options: ["mount everest", "k2", "kangchenjunga", "lhotse"],
  question: "What is the highest mountain in the world?"
},
{
  correctAnswer: "blue whale",
  options: ["blue whale", "african elephant", "giraffe", "hippopotamus"],
  question: "What is the largest animal on Earth?"
}
];

function QuizGame() {
  let score = 0;
  let currentquestion = 0;

  // Accessing the questions
  const questionEl = document.querySelector("#question");

  // accessing the options
  const optionsEl = document.getElementById("options");
  optionsEl.innerHTML = ""; // Clear previous options

  // SCORE
  const scoreEl = document.getElementById("score");

  showquestion();

  // function to show the question and options
  function showquestion() {
    // destructing the object
    const { correctAnswer, options, question } = quesJSON[currentquestion];

    // seeting the text content for every question
    questionEl.textContent = question;

    // shuffling the options
    const OptionsButtons = shuffleoptions(options);

    // creating buttons for options
    OptionsButtons.forEach((option) => {
      const optionbutton = document.createElement("button");
      optionbutton.classList.add("optionbutton");
      optionbutton.textContent = option;
      optionsEl.appendChild(optionbutton);

      // adding event listener to the option button
      optionbutton.addEventListener("click", () => {
        if (option === correctAnswer) {
          score++;
        } else {
          score = score - 0.25;
        }

        console.log(score);
        // shows the updated score
        scoreEl.textContent = `Score: ${score}`;
        // disable all option buttons after an option is selected
        optionbutton.style.color = "white";
        optionbutton.style.backgroundColor = option === correctAnswer ? "green" : "red";
        const allOptionButtons = document.querySelectorAll(".optionbutton");
        allOptionButtons.forEach((button) => {
          button.disabled = true; 
        });

      });
    });
  }

  function nextquestion() {
    currentquestion++;
    optionsEl.innerHTML = ""; // Clear previous options
    if (currentquestion >= quesJSON.length) {
      questionEl.textContent = "Quiz Completed!";
      optionsEl.style.display = "none";
      nextbutton.style.display = "none";
    } else {
      showquestion();
    }
  }

  // Shuffling the Options
  function shuffleoptions(options) {
    for (let i = options.length - 1; i >= 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [options[i], options[j]] = [options[j], options[i]];
    }
    console.log(options);
    return options;
  }

  // for next button
  const nextbut = document.getElementById("nextbut");
  const nextbutton = document.createElement("button");
  nextbut.appendChild(nextbutton);
  nextbutton.classList.add("next");
  nextbutton.textContent = "Next...";

  nextbutton.addEventListener("click", () => {
      nextquestion();
  });
}


QuizGame();