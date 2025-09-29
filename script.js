const cityNameShow = document.querySelector("#head");
const humadity = document.querySelector("#humadity");
const Pressure = document.querySelector("#Pressure");
const btn = document.querySelector("#button-addon2");

const apiKey = "bc3f7327a953a8f479002936990124aa";

btn.addEventListener("click", function () {
  async function Api() {
    const cityName = document.querySelector(".form-control").value;

    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${apiKey}&units=metric`
    );
    const data = await res.json();
    console.log(data.main.humidity);

    cityNameShow.innerHTML = `Current Temprature : ${data.main.temp}`;
    humadity.innerHTML = `Humadity  : ${data.main.humidity}`;
    Pressure.innerHTML = `Pressure  : ${data.main.pressure}`;
  }
  Api();
});
