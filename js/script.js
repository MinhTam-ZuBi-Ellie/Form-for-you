const questions = [

  "1. Tên của iuuu là gì nhể?",

  "2. Cảm nhận của iuuu về mtam như thế nào?",

  "3. Nêu cái nhìn tiêu cực và tích cực của iuuu về mtam?",

  "4. Điều gì khiến iuuu thấy mtam rất đáng yêuu?",

  "5. Lời nhắn của iuuu muốn gửi gắm đến mtam.."

];

let current = 0;

const questionEl =
  document.getElementById("question");

const answerEl =
  document.getElementById("answer");

questionEl.innerText = questions[current];

async function nextQuestion(){

  const answer = answerEl.value.trim();

  if(answer === ""){
    alert("Trả lời đi màaa 🥺");
    return;
  }


    fetch(
  "https://script.google.com/macros/s/AKfycbx2YClrjPAWF1lGeAzjFQoTYU_U9lnKvr_XH5RPOF-K8v44l4DMglMsZKGIaHOkq1o9/exec",
  {

    method:"POST",

    mode:"no-cors",

    headers:{
      "Content-Type":"application/json"
    },

    body:JSON.stringify({

      question:questions[current],

      answer:answer

    })

  }

).catch(error=>{

  console.log(error);

});


  if(current === 3){

    document
      .getElementById("questionBox")
      .classList.add("hidden");

    document
      .getElementById("messageBox")
      .classList.remove("hidden");

    document
      .getElementById("specialMessage")
      .innerText =
      "🌷ỏoo mtam cũng thấy iuuu siêu cấp dễ thương luôn🎀";

    current++;

    return;
  }


  current++;


  if(current < questions.length){

    questionEl.innerText =
      questions[current];

    answerEl.value = "";

  }

 
  else{

    document
      .getElementById("questionBox")
      .classList.add("hidden");

    document
      .getElementById("letterBox")
      .classList.remove("hidden");

    createHearts();
  }
}

function showQuestion(){

  document
    .getElementById("messageBox")
    .classList.add("hidden");

  document
    .getElementById("questionBox")
    .classList.remove("hidden");

  questionEl.innerText =
    questions[current];

  answerEl.value = "";
}

function createHearts(){

  setInterval(()=>{

    const heart =
      document.createElement("div");

    heart.classList.add("heart");

    heart.innerHTML = "💖";

    heart.style.left =
      Math.random() * 100 + "vw";

    heart.style.fontSize =
      (Math.random() * 25 + 15) + "px";

    document.body.appendChild(heart);

    setTimeout(()=>{

      heart.remove();

    },5000);

  },200);
}


const music =
  document.getElementById("bgMusic");

const musicBtn =
  document.getElementById("musicBtn");

musicBtn.addEventListener("click", ()=>{

  music.play();

  musicBtn.innerText =
    "💖 Đang phát";

});