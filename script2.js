let data = {};

// Load JSON
fetch('data2.json')
.then(res => res.json())
.then(d => data = d)
.catch(() => {
    // fallback data
    data = {
        roles: [
            {name: "Frontend Developer", skills: ["html","css","javascript"]},
            {name: "Backend Developer", skills: ["node","java","python","database"]},
            {name: "Data Analyst", skills: ["python","excel","sql"]},
            {name: "AI Engineer", skills: ["python","machine learning","ai"]}
        ],
        suggestions: [
            "Add more projects to your resume.",
            "Include internships.",
            "Highlight achievements.",
            "Improve formatting.",
            "Add GitHub link."
        ]
    };
});

function sendMessage() {
    let inputField = document.getElementById("user-input");
    let input = inputField.value.toLowerCase().trim();
    let chatBox = document.getElementById("chat-box");

    if(input === "") return;

    chatBox.innerHTML += `<div class="message user">${input}</div>`;

    setTimeout(() => {
        let response = analyzeResume(input);
        chatBox.innerHTML += `<div class="message bot">${response}</div>`;
        chatBox.scrollTop = chatBox.scrollHeight;
    }, 500);

    inputField.value = "";
}

function analyzeResume(input) {

    if(input.includes("hi") || input.includes("hello")) {
        return "👋 Hello! Paste your skills or resume text for evaluation.";
    }

    let matchedRoles = [];

    data.roles.forEach(role => {
        let matchCount = 0;

        role.skills.forEach(skill => {
            if(input.includes(skill)) {
                matchCount++;
            }
        });

        if(matchCount >= 2) {
            matchedRoles.push(role.name);
        }
    });

    let response = "";

    if(matchedRoles.length > 0) {
        response += "🎯 Suitable Roles:<br>";
        matchedRoles.forEach(r => {
            response += "👉 " + r + "<br>";
        });
    } else {
        response += "⚠️ No strong role match found.<br>";
    }

    response += "<br>💡 Suggestions:<br>";
    data.suggestions.forEach(s => {
        response += "✔ " + s + "<br>";
    });

    return response;
}