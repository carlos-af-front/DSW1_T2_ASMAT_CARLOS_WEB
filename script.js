const API = "http://localhost:5217/api";

function cargarLibros() {
    fetch(`${API}/books`)
        .then(r => r.json())
        .then(data => {
            const ul = document.getElementById("listaLibros");
            ul.innerHTML = "";
            data.forEach(b => {
                ul.innerHTML += `<li>${b.id} - ${b.title} (${b.stock})</li>`;
            });
        });
}

function crearLibro() {
    fetch(`${API}/books`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            title: title.value,
            author: author.value,
            isbn: isbn.value,
            stock: parseInt(stock.value)
        })
    }).then(() => cargarLibros());
}

function crearPrestamo() {
    fetch(`${API}/loans`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            bookId: parseInt(bookId.value),
            studentName: studentName.value
        })
    }).then(() => alert("Préstamo registrado"));
}
