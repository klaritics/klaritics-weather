window.onload = function () {
  document.addEventListener("click", function (event) {
    if (
      !event.target.closest("#navbar") &&
      document.getElementById("navbarNav").classList.contains("show")
    ) {
      document.getElementById("menu_button").click();
    }
  });
};

const options = {
  method: "GET",
  headers: {
    "x-rapidapi-key": "3fb41b12demshd8db14f6574f198p124ff4jsn3f96f21bcc52",
    "x-rapidapi-host": "open-weather13.p.rapidapi.com",
  },
};

const getWeather = (city) => {
  // cityName.innerHTML = city;
  // fetch(
  //   `https://open-weather13.p.rapidapi.com/city?city=${city}&lang=EN`,
  //   options,
  // )
  //   .then((response) => {
  //     console.log(response.ok, response.status);
  //     return response.json();
  //   })
  //   .then((response) => {
  //     if (!response.ok) {
  //       console.log(response);
  //       console.log("undefined data");
  //       var modal = document.querySelector("#myModal");
  //       modal.style.display = "block";
  //     } else {
  //       temp.innerHTML = response.main.temp;
  //       feels_like.innerHTML = response.main.feels_like;
  //       humidity.innerHTML = response.main.humidity;
  //       min_temp.innerHTML = response.main.temp_min;
  //       max_temp.innerHTML = response.main.temp_max;
  //       wind_speed.innerHTML = response.wind.speed;
  //       wind_degrees.innerHTML = response.wind.deg;
  //       sunrise.innerHTML = response.sys.sunrise;
  //       sunset.innerHTML = response.sys.sunset;
  //     }
  //   })
  //   .catch((err) => console.error(err));
};

// var modal = document.querySelector("#myModal");
// var closeBtn = document.querySelector(".close");

// // Add event listeners to the close button and modal container
// closeBtn.addEventListener("click", closeModal);
// window.addEventListener("click", outsideClick);

// Function to close the modal
// function closeModal() {
//   modal.style.display = "none";
// }

// Function to close the modal if user clicks outside of it
// function outsideClick(e) {
//   if (e.target == modal) {
//     closeModal();
//   }
// }

// submit.addEventListener("click", (e) => {
//   e.preventDefault();
//   getWeather(city.value);
// });

getWeather("Hyderabad");
