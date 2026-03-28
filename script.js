const spamSound = new Audio("https://www.soundjay.com/buttons/beep-07.wav");

// 🌙 Dark Mode Toggle
document.getElementById("toggleMode").onclick = () => {
  document.body.classList.toggle("dark");
};

// 📁 File Upload
document.getElementById("fileInput").addEventListener("change", function(){
  const file = this.files[0];
  if(file){
    const reader = new FileReader();
    reader.onload = function(e){
      document.getElementById("text").value = e.target.result;
    };
    reader.readAsText(file);
  }
});

// 🔍 Spam Detection
function detectSpam(){

  let text = document.getElementById("text").value.toLowerCase();

  let spamWords = [
    "free","win","winner","money","cash",
    "prize","click here","urgent","offer",
    "credit","loan","lottery","limited",
    "buy now","guarantee","risk free"
  ];

  let score = 0;
  let foundWords = [];

  spamWords.forEach(word=>{
    if(text.includes(word)){
      score++;
      foundWords.push(word);
    }
  });

  let percentage = Math.round((score / spamWords.length) * 100);

  let resultBox = document.getElementById("resultBox");
  let bar = document.getElementById("bar");
  let highlight = document.getElementById("highlight");
  let percentText = document.getElementById("percent");

  bar.style.width = percentage + "%";
  percentText.innerHTML = "Spam Probability: " + percentage + "%";

  if(score === 0){
    resultBox.innerHTML = "✅ Safe Email";
    resultBox.className = "result safe";
  }
  else if(score <= 3){
    resultBox.innerHTML = "⚠️ Suspicious Email";
    resultBox.className = "result warn";
  }
  else{
    resultBox.innerHTML = "🚫 Spam Detected!";
    resultBox.className = "result spam";
    spamSound.play(); // 🔊 sound alert
  }

  highlight.innerHTML = foundWords.length > 0 
    ? "⚡ Detected words: " + foundWords.join(", ")
    : "";
}