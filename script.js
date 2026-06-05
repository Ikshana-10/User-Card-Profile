async function generateCard() {

  const data = {
    name: document.getElementById("name").value,
    bio: document.getElementById("bio").value,
    imageUrl: document.getElementById("imageUrl").value
  };

  const response = await fetch(
    "http://localhost:5000/profile",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(data)
    }
  );

  const result = await response.json();

  document.getElementById("card").innerHTML = `
    <div class="profile-card">
      <img src="${result.imageUrl}">
      <h2>${result.name}</h2>
      <p>${result.bio}</p>
    </div>
  `;
}