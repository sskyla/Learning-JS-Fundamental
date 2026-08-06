let movieList = [];
let nextMovie = 1;

let movieGenre = {
    action      : "Action",
    comedy      :"Comedy",
    drama       :"Drama",
    fantasy     :"Fantasy",
    horror      :"Horror",
    sci_fi      :"Sci-Fi",
    thriller    :"Thriller",
    animation   :"Animation"
}

function creatMovie(title,genre,year,rating) {
    return {
        id : nextMovie++,
        title,
        genre,
        year,
        rating,
        wacthed : false
    }
}


function addMovie(title,genre,year,rating) {
    const newMovie = creatMovie(title,genre,year,rating)
    return movieList.push(newMovie)
}

function editMovie(id,newTitle,newGenre,newYear,newRating) {
    const movie = movieList.find(movie => movie.id === id);
    if (!movie){
        console.log("Movie not Found")
        return;
    };

    movie.title = newTitle ?? movie.title;
    movie.genre = newGenre ?? movie.genre;
    movie.year = newYear ?? movie.year;
    movie.rating = newRating ?? movie.rating;
}

function toggleWacthed(id) {
    const movie = movieList.find(movie => movie.id === id)
    if(!movie){
        console.log("Movie Not Found.")
        return;
    }
    movie.wacthed =!movie.wacthed;
    return movie.wacthed;
}

function removeMovie(id) {
    movieList = movieList.filter(movie => movie.id !== id)
    //Menggunakan Splice

    // const movieIndex = movieList.findIndex(movie => movie.id === id)

    // if(movieIndex !== -1){
    //     movieList.splice(movieIndex,1)
    // }
}

function findMovie(name){
    const movie = movieList.find(movie => movie.title.toLowerCase() === name.toLowerCase());
    if (!movie) {
        console.log("Movie Not Found.")
    }
    printMovieDetails(movie);
    return movie;
}

function viewAllmovies(filter = "all",sortKey = "title") {
    const filterMovies = filterMovies(filter)
    const sortMovies = sortMovies(filterMovies,sortKey)
    if (movieList.length === 0){
        console.log("The watchlist is empty.")
        return;
    }
    console.log(`${filter} moves, sorted by ${sortKey}:`)
    for (let movie of movieList)
        printMovieDetails(movie)
}

function printMovieDetails(movie){
    if (!movie) {
        console.log("No movie data.")
        return;
    }
}

function filterMovies(filter) {
    switch (filter) {
        case "all": return movieList;
        case "watched" : return movieList.filter(movie => movie.wacthed)
        case "unwatched" : return movieList.filter(movie => !movie.wacthed)
        default: return[]
    }
}
function displayFilterMovies(filter = "all") {
    const filterMovies = filterMovies(filter);
    if(filterMovies.length === 0){
        console.log("No movies found for this filter.")
        return;
    }
    console.log(`${filter} Movies: `)
    filterMovies.forEach(movie =>printMovieDetails(movie))
}

function sortMovies(movies,key) {
    switch (key) {
        case "title":
        case "genre":
            return [...movies].sort((a,b) =>[key].localeCompare(b[key]))
            case 'year':
                return [...movies].sort((a,b)=> a.year - b.year)
            case 'rating':
                return[...movies].sort((a,b)=> b.rating - a.rating);
    
        default:
            return[];
    }
}

addMovie("Meguri",movieGenre.fantasy,2026,6)
addMovie("Alice nanase",movieGenre.fantasy,2026,9)
editMovie(1,"Ibuki Aoi",movieGenre.action)

console.log(toggleWacthed(1))
console.log(toggleWacthed(1))
console.log(toggleWacthed(1))

// removeMovie(2)
console.log(movieList[0])
console.log(movieList[1])

viewAllmovies("wacthed","genre")
viewAllmovies();