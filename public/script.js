let username = "";

function login() {
    username = document.getElementById("name").value;

    fetch("/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: username })
    }).then(() => {
        document.getElementById("quiz").style.display = "block";
        loadQuestion();
    });
}

function loadQuestion() {
    fetch(`/question/${username}`)
        .then(res => res.json())
        .then(data => {
            if (!data) {
                document.getElementById("question").innerText = "Quiz finished";
                return;
            }
            document.getElementById("question").innerText = data.text;
        });
}

function submitAnswer() {
    const answer = document.getElementById("answer").value;

    fetch("/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: username, answer })
    }).then(() => {
        document.getElementById("answer").value = "";
        loadQuestion();
    });
}
