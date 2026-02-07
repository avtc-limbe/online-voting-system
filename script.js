// Initialize votes
let votes = JSON.parse(localStorage.getItem("votes")) || {
    A: 0,
    B: 0,
    C: 0
};

// Display votes on load
updateDisplay();

function vote(candidate) {
    let hasVoted = localStorage.getItem("hasVoted"); // check every time

    if (hasVoted === "true") { // compare string
        document.getElementById("message").innerText =
            "You have already voted!";
        return;
    }

    votes[candidate]++;
    localStorage.setItem("votes", JSON.stringify(votes));
    localStorage.setItem("hasVoted", "true"); // store as string

    document.getElementById("message").innerText =
        "Thank you for voting!";
    updateDisplay();
}

function updateDisplay() {
    document.getElementById("countA").innerText = votes.A;
    document.getElementById("countB").innerText = votes.B;
    document.getElementById("countC").innerText = votes.C;
}
