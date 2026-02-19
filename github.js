async function getProfile() {
    const username = document.getElementById("username").value.trim();
    const profileCard = document.getElementById("profile-card");

    if (username === "") {
        alert("Please enter a username");
        return;
    }

    profileCard.innerHTML = "Loading...";

    try {
        const userResponse = await fetch(`https://api.github.com/users/${username}`);
        const userData = await userResponse.json();

        if (userData.message === "Not Found") {
            profileCard.innerHTML = "<p>User not found ❌</p>";
            return;
        }

        const repoResponse = await fetch(userData.repos_url);
        const repos = await repoResponse.json();

        profileCard.innerHTML = `
            <div>
                <img src="${userData.avatar_url}">
                <h2>${userData.name || userData.login}</h2>
                <p>${userData.bio || ""}</p>
                <p>📍 ${userData.location || "Not specified"}</p>
                <p>👥 Followers: ${userData.followers}</p>
                <p>📦 Public Repos: ${userData.public_repos}</p>
                <h3>Repositories:</h3>
                ${repos.slice(0, 5).map(repo => 
                    `<div class="repo">
                        <a href="${repo.html_url}" target="_blank">${repo.name}</a>
                    </div>`
                ).join("")}
            </div>
        `;

    } catch (error) {
        profileCard.innerHTML = "<p>Error fetching data</p>";
    }
}
