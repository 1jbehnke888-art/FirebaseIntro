// Task 1
let teams = [
  { name: "Real Madrid", city: "Madrid", country: "Spain", topScorers: ["Ronaldo", "Benzema", "Hazard"], fans: 798 },
  { name: "Barcelona", city: "Barcelona", country: "Spain", topScorers: ["Messi", "Suarez", "Puyol"], fans: 738 },
  { name: "Manchester United", city: "Manchester", country: "England", topScorers: ["Cantona", "Rooney", "Ronaldo"], fans: 755 },
  { name: "Manchester City", city: "Manchester", country: "England", topScorers: ["Sterling", "Aguero", "Haaland"], fans: 537 },
  { name: "Brazil National Team", city: "Not applicable", country: "Brazil", topScorers: ["Ronaldinho", "Cafu", "Bebeto"], fans: 950 },
  { name: "Argentina National Team", city: "Not applicable", country: "Argentina", topScorers: ["Messi", "Batistuta", "Maradona"], fans: 888 },
  { name: "Atletico Madrid", city: "Madrid", country: "Spain", topScorers: ["Aragonés", "Griezmann", "Torres"], fans: 400 }
];

// Use .doc(team.name).set() to avoid duplicates on refresh
teams.forEach(team => {
  db.collection("teams").doc(team.name).set(team)
    .then(() => console.log("Set:", team.name))
    .catch(error => console.log("Error:", error));
});


// Task 2

function displayResults(title, docs) {
  const container = document.getElementById("results");
  const section = document.createElement("div");
  section.innerHTML = `<h3>${title}</h3><ul>${docs.map(d => `<li>${d.data().name}</li>`).join("")}</ul>`;
  container.appendChild(section);
}

// 1. Teams in Spain
db.collection("teams").where("country", "==", "Spain").get()
  .then(data => displayResults("1. Teams in Spain", data.docs));

// 2. Teams in Madrid, Spain
db.collection("teams").where("country", "==", "Spain").where("city", "==", "Madrid").get()
  .then(data => displayResults("2. Teams in Madrid, Spain", data.docs));

// 3. National teams
db.collection("teams").get()
  .then(data => {
    const nationals = data.docs.filter(doc => doc.data().name.toLowerCase().includes("national team"));
    displayResults("3. National Teams", nationals);
  });

// 4. Teams not in Spain
db.collection("teams").where("country", "!=", "Spain").get()
  .then(data => displayResults("4. Teams not in Spain", data.docs));

// 5. Teams not in Spain or England
db.collection("teams").where("country", "not-in", ["Spain", "England"]).get()
  .then(data => displayResults("5. Teams not in Spain or England", data.docs));

// 6. Teams in Spain with more than 700M fans
db.collection("teams").where("country", "==", "Spain").where("fans", ">", 700).get()
  .then(data => displayResults("6. Teams in Spain with 700M+ fans", data.docs));

// 7. Teams with fans between 500M and 600M
db.collection("teams").where("fans", ">=", 500).where("fans", "<=", 600).get()
  .then(data => displayResults("7. Teams with fans 500M–600M", data.docs));

// 8. Teams where Ronaldo is a top scorer
db.collection("teams").where("topScorers", "array-contains", "Ronaldo").get()
  .then(data => displayResults("8. Teams where Ronaldo is a top scorer", data.docs));

// 9. Teams where Ronaldo, Maradona, or Messi is a top scorer
db.collection("teams").where("topScorers", "array-contains-any", ["Ronaldo", "Maradona", "Messi"]).get()
  .then(data => displayResults("9. Teams where Ronaldo, Maradona, or Messi scores", data.docs));


// Task 3

// --- Update primitive fields (fans count + name rename) ---
db.collection("teams").doc("Real Madrid").update({ fans: 811, name: "Real Madrid FC" })
  .then(() => console.log("Real Madrid updated"));

db.collection("teams").doc("Barcelona").update({ fans: 747, name: "FC Barcelona" })
  .then(() => console.log("Barcelona updated"));

// --- Update arrays (remove/add top scorers) ---
db.collection("teams").doc("Real Madrid").update({
  topScorers: firebase.firestore.FieldValue.arrayRemove("Hazard")
}).then(() =>
  db.collection("teams").doc("Real Madrid").update({
    topScorers: firebase.firestore.FieldValue.arrayUnion("Crispo")
  })
).then(() => console.log("Real Madrid scorers updated"));

db.collection("teams").doc("Barcelona").update({
  topScorers: firebase.firestore.FieldValue.arrayRemove("Puyol")
}).then(() =>
  db.collection("teams").doc("Barcelona").update({
    topScorers: firebase.firestore.FieldValue.arrayUnion("Deco")
  })
).then(() => console.log("Barcelona scorers updated"));

// --- Add new jersey color fields (nested object) ---
let realMadridColors = { color: { home: "White", away: "Black" } };
let barcelonaColors  = { color: { home: "Red",   away: "Gold"  } };

db.collection("teams").doc("Real Madrid").update(realMadridColors)
  .then(() => console.log("Real Madrid colors added"));

db.collection("teams").doc("Barcelona").update(barcelonaColors)
  .then(() => console.log("Barcelona colors added"));

// --- Update away jersey colors ---
db.collection("teams").doc("Real Madrid").update({ "color.away": "Purple" })
  .then(() => console.log("Real Madrid away color updated"));

db.collection("teams").doc("Barcelona").update({ "color.away": "Pink" })
  .then(() => console.log("Barcelona away color updated"));