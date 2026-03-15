const apiKey = '113aa5aceb96fd191dfc47ee2c0ac498';

document.querySelector('#searchBtn').addEventListener('click', () => {
  const cityName = document.querySelector('#city_name').value;
  const apiurl = `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${apiKey}&lang=pt_br&units=metric`;

  fetch(apiurl)
    .then(response => {
      if (!response.ok) {
        throw new Error("Cidade não encontrada");
      }
      return response.json();
    })
    .then(dados => {
      
      document.querySelector('.tempo h1').textContent = `${Math.round(dados.main.temp)}°`;
      document.querySelector('.texto h2').textContent = dados.name;
      
      const agora = new Date();
      document.querySelector('.texto h3').textContent = agora.toLocaleString('pt-BR', {
        weekday: 'long',
        hour: '2-digit',
        minute: '2-digit',
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      });

      document.querySelectorAll('.info-linha')[0].children[1].textContent = `${Math.round(dados.main.temp_max)}° 🌡️`;
      document.querySelectorAll('.info-linha')[1].children[1].textContent = `${Math.round(dados.main.temp_min)}° ❄️`;
      document.querySelectorAll('.info-linha')[2].children[1].textContent = `${dados.main.humidity}% 💧`;
      document.querySelectorAll('.info-linha')[3].children[1].textContent = `${dados.clouds.all}% ☁️`;
      document.querySelectorAll('.info-linha')[4].children[1].textContent = `${dados.wind.speed}km/h 🌬️`;
    })
    .catch(error => {
      alert("Erro: " + error.message);
    });
});
