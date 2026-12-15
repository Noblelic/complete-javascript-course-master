'use strict';

const btn = document.querySelector('.btn-country');
const countriesContainer = document.querySelector('.countries');

// NEW COUNTRIES API URL (use instead of the URL shown in videos):
// https://restcountries.com/v2/name/portugal

// NEW REVERSE GEOCODING API URL (use instead of the URL shown in videos):
// https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lng}

///////////////////////////////////////

const renderhtml = function(data){
  const html = `
    <article class="country">
      <img class="country__img" src="${data.flag.url_png}" />

      <div class="country__data">
        <h3 class="country__name">${data.names.common}</h3>

        <h4 class="country__region">${data.region}</h4>

        <p class="country__row">
          <span>👫</span>${data.population} people
        </p>

        <p class="country__row">
          <span>🗣️</span>${data.languages[0].name}
        </p>

        <p class="country__row">
          <span>💰</span>${data.currencies[0].name}
        </p>
         <p class="country__row">
          <span>🪙</span>${data.currencies[0].symbol}
        </p>
         <p class="country__row">
          <span>🫂</span>${data.borders?.[1] ? data.borders[1] : 'No Neighbour'}
        </p>
      </div>
    </article>
  `;

  countriesContainer.insertAdjacentHTML('beforeend', html);

  countriesContainer.style.opacity = 1;
}

// const rendercountry = function(country) {


// const request = new XMLHttpRequest();

// request.open(
//   'GET',
//   `https://api.restcountries.com/countries/v5?q=${country}&pretty=1`
// );

// request.setRequestHeader(
//   'Authorization',
//   'Bearer rc_live_8b371c81167c4c1fa41121df8dd8a030'
// );

// request.send();

// request.addEventListener('load', function () {
//   console.log(this.status);

//   const response = JSON.parse(this.response);

//   const [data] = response.data.objects
//   console.log(data);
  

//   const neighbour = data.borders?.[0];

//   renderhtml(data);
 

// });
// }
// rendercountry('portugal');
// rendercountry('nigeria');
// rendercountry('united states of america');














// const accept = new XMLHttpRequest()

// accept.open('GET', 'https://api.restcountries.com/countries/v5?q=nigeria&pretty=1')

// accept.setRequestHeader(
//   'Authorization',
//   'Bearer rc_live_8b371c81167c4c1fa41121df8dd8a030'
// );
// accept.send()

// accept.addEventListener('load', function(){
// const datas = JSON.parse(this.response)
// console.log(this.status)
// console.log(datas)


const rendercountry = function(country) {
const accept = fetch(`https://api.restcountries.com/countries/v5?q=${country}&pretty=1`, {
  method: 'GET',
  headers: {
    'Authorization': 'Bearer rc_live_8b371c81167c4c1fa41121df8dd8a030'
  }
}).then( response =>  response.json())
.then( data => {
  console.log(data)
  renderhtml(data.data.objects[0])
})
};

rendercountry('nigeria');
rendercountry('united states of america');
