function buscarLibros() {
    const query = document.getElementById('bookInput').value;
    const resultsContainer = document.getElementById('results');
    if (!query) return;
    resultsContainer.innerHTML = "Cargando...";

    fetch(`https://openlibrary.org/search.json?title=${query}`)
        .then(response => response.json())
        .then(data => {
            mostrarTarjetas(data.docs);
        })
        .catch(error => console.error('Error:', error));
}


function filtrarPorTema(tema) {
    const resultsContainer = document.getElementById('results');
    resultsContainer.innerHTML = `Cargando libros de ${tema}...`;

    fetch(`https://openlibrary.org/subjects/${tema.toLowerCase()}.json`)
        .then(response => response.json())
        .then(data => {
           
            mostrarTarjetas(data.works);
        });
}


function mostrarTarjetas(libros) {
    const resultsContainer = document.getElementById('results');
    resultsContainer.innerHTML = ""; 
    libros.slice(0, 12).forEach(book => {
        const div = document.createElement('div');
        div.classList.add('card');
        const autor = book.author_name ? book.author_name[0] : (book.authors ? book.authors[0].name : 'Desconocido');
        div.innerHTML = `
            <h3>${book.title}</h3>
            <p>Autor: ${autor}</p>
            <button onclick="verDetalle('${book.key}')">Ver Detalles</button>
        `;
        resultsContainer.appendChild(div);
    });
}


function verDetalle(bookKey) {
    const detailsContainer = document.getElementById('details');
    detailsContainer.innerHTML = "Cargando detalles...";

    fetch(`https://openlibrary.org${bookKey}.json`)
        .then(response => response.json())
        .then(data => {
            const coverId = data.covers ? data.covers[0] : null;
            const authorKey = data.authors ? data.authors[0].author.key : null;

            detailsContainer.innerHTML = `
                <h2>${data.title}</h2>
                ${coverId ? `<img src="https://covers.openlibrary.org/b/id/${coverId}-L.jpg" alt="Portada">` : '<p>Sin portada disponible</p>'}
                <p><strong>Descripción:</strong> ${data.description?.value || data.description || "No hay descripción disponible."}</p>
                <div id="author-info"></div> <button onclick="cerrarDetalle()">Cerrar</button>
            `;
            detailsContainer.style.display = "block";

        
            if (authorKey) {
                fetch(`https://openlibrary.org${authorKey}.json`)
                    .then(res => res.json())
                    .then(authorData => {
                        document.getElementById('author-info').innerHTML = `
                            <hr>
                            <p><strong>Sobre el autor:</strong> ${authorData.bio?.value || authorData.bio || "Biografía no disponible."}</p>
                        `;
                    });
            }
        });
}

function cerrarDetalle() {
    document.getElementById('details').style.display = "none";
}