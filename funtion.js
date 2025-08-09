  const quizData = [
            {
                question: "What does HTML stand for?",
                options: [
                    "Hyper Text Markup Language",
                    "Home Tool Markup Language",
                    "Hyperlinks and Text Markup Language",
                    "Hyper Tool Multi Language"
                ],
                answer: 0
            },
            {
                question: "Which language is used for styling web pages?",
                options: ["HTML", "CSS", "JavaScript", "Python"],
                answer: 1
            },
            {
                question: "Which is the correct JavaScript syntax to print something?",
                options: [
                    'console.log("Hello")',
                    'print("Hello")',
                    'echo("Hello")',
                    'log.console("Hello")'
                ],
                answer: 0
            },
                 {
                question: "Which Java collection class implements a dynamic array that can grow or shrink in size?",
                options: [
                    'LinkedList',
                    'Vector',
                    'ArrayList',
                    'HashMap'
                ],
                answer: 2
            },
            
                 {
                question: "Which data structure follows the LIFO principle?",
                options: [
                    'Queue',
                    'Stack',
                    'Array',
                    'Linked List'
                ],
                answer: 0
            }
            
            
        ];

        const questionEl = document.getElementById("question");
        const optionsEl = document.getElementById("options");
        const nextBtn = document.getElementById("next-btn");
        const resultEl = document.getElementById("result");

        let currentQuestion = 0;
        let score = 0;

        function loadQuestion() {
            const currentQuiz = quizData[currentQuestion];
            questionEl.textContent = currentQuiz.question;
            optionsEl.innerHTML = "";

            currentQuiz.options.forEach((option, index) => {
                const optionBtn = document.createElement("div");
                optionBtn.textContent = option;
                optionBtn.classList.add("option");
                optionBtn.addEventListener("click", () => selectOption(index));
                optionsEl.appendChild(optionBtn);
            });
        }

        function selectOption(selectedIndex) {
            const correctAnswer = quizData[currentQuestion].answer;
            const optionButtons = document.querySelectorAll(".option");

            optionButtons.forEach((btn, idx) => {
                btn.style.pointerEvents = "none"; // Disable after selection
                if (idx === correctAnswer) {
                    btn.style.background = "#c8f7c5"; // Green
                } else if (idx === selectedIndex) {
                    btn.style.background = "#f7c5c5"; // Red
                }
            });

            if (selectedIndex === correctAnswer) {
                score++;
            }
        }

        nextBtn.addEventListener("click", () => {
            currentQuestion++;
            if (currentQuestion < quizData.length) {
                loadQuestion();
            } else {
                showResult();
            }
        });

        function showResult() {
            questionEl.textContent = "Quiz Completed!";
            optionsEl.innerHTML = "";
            nextBtn.style.display = "none";
            resultEl.textContent = `Your score: ${score} / ${quizData.length}`;
        }

        // Start quiz
        loadQuestion();