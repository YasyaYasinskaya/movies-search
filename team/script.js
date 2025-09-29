$('#find_film').click(function () {
  let filmName = $('#film_name').val();
  let requestUrl = `https://www.omdbapi.com/?apikey=d081ac95&t=${filmName}`;
  $.ajax({
    method: 'GET',
    url: requestUrl,
    dataType: "json"
  })
  .done(function(response) {
    if (response.Response === 'False') {
      $('#results').html(`
        <h2>Error</h2>
        <div class="film">
          <p>
            ${response.Error}
          </p>
        </div>
    `)
    }
    else {
      $('#results').html(`
        <h2>Result</h2>
        <div class="film">
          <img src=${response.Poster}>
          <p>
            <b>Name</b>: ${response.Title}<br><br>
            <b>Year</b>: ${response.Year}<br><br>
            <b>Actors</b>: ${response.Actors}<br><br>
            <b>Awards</b>: ${response.Awards}<br><br>
            <b>Plot</b>: ${response.Plot}<br><br>
            <b>Released</b>: ${response.Released}<br><br>
          </p>
        </div>
      `)
    }
  })
  .fail(function(response) {
    $('#results').html(`
      <h2>Error</h2>
      <div class="film">
        <p>
          Ops... Something went wrong. Response status is ${response.status}
        </p>
      </div>
  `)
  })
})
