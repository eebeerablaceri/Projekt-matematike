const BACKEND = "https://EMRI-YT.up.railway.app";

// ================= FORM =================
const form = document.getElementById("form");

if(form){
  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    let q1 = document.querySelector('input[name="q1"]:checked');
    let q2 = document.querySelector('input[name="q2"]:checked');

    if(!q1 || !q2){
      alert("Plotëso të gjitha pyetjet!");
      return;
    }

    await fetch(BACKEND + "/add", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        q1: q1.value,
        q2: q2.value
      })
    });

    alert("U dërgua me sukses!");
    form.reset();
  });
}

// ================= STATISTIKA =================

let chart;

async function loadStats(){

  let res = await fetch(BACKEND + "/stats");
  let data = await res.json();

  renderChart(data);
}

function renderChart(data){

  let count = {Po:0, Ndoshta:0, Jo:0};

  data.forEach(d => {
    count[d.q1]++;
  });

  let labels = Object.keys(count);
  let values = Object.values(count);

  const ctx = document.getElementById("myChart");

  if(chart){
    chart.destroy();
  }

  chart = new Chart(ctx, {
    type: "bar",
    data: {
      labels: labels,
      datasets: [{
        label: "Përgjigjet",
        data: values,
        backgroundColor: ["#00a8cc","#0077b6","#90e0ef"]
      }]
    }
  });
}

// vetëm në faqen statistika
if(document.getElementById("myChart")){
  loadStats();
  setInterval(loadStats, 5000);
}