const APILink = 'https://api.themoviedb.org/3/discover/movie?sort_by=popularity.desc&api_key=811c6f9ff11c72fea32497f46bbc8110&page=1';
const imgPath = 'https://image.tmdb.org/t/p/w1280';
const searchAPI = 'https://api.themoviedb.org/3/search/movie?&api_key=811c6f9ff11c72fea32497f46bbc8110&query=';

const main = document.getElementById("section");
const form = document.getElementById("form");
const search = document.getElementById("query");

returnPelicula(APILink);

function returnPelicula(url) {
    fetch(url).then(res => res.json())
    .then(function(data){
        console.log(data.results);
        data.results.forEach(element => {
            const divCard = document.createElement('div');
            divCard.setAttribute('class', 'card');
            const divRow = document.createElement('div');
            divRow.setAttribute('class', 'row');
            const divColumn = document.createElement('div');
            divColumn.setAttribute('class', 'column');
            const img = document.createElement('img');
            img.setAttribute('class', 'thumbnail');
            img.setAttribute('id', 'image');
            const title = document.createElement('h3');
            title.setAttribute('id', 'title');
            const center = document.createElement('center');

            title.innerHTML = `${element.title}<br><a href="movie.html?id=${element.id}&title=${element.title}">Reseñas</a>`;
            img.src = imgPath + element.poster_path;

            center.appendChild(img);
            divCard.appendChild(center);
            divCard.appendChild(title);
            divColumn.appendChild(divCard);
            divRow.appendChild(divColumn);

            main.appendChild(divRow);
        });
    });
}

form.addEventListener("submit", (e) => {
    e.preventDefault();
    main.innerHTML = '';

    const searchPeli = search.value;
    if(searchPeli) {
        returnPelicula(searchAPI + searchPeli);
        search.value = "";
    }
});
