const url = new URL(location.href);
const movieId = url.searchParams.get("id");
const movieTitle = url.searchParams.get("title");

const APILink = 'http://localhost:3000/api/v1/reviews';

const main = document.getElementById("section");
const title = document.getElementById("title");

title.innerText = movieTitle;

const divNew = document.createElement('div');
divNew.innerHTML = `
    <div class="row">
        <div class="column">
            <div class="card">
                Nueva Reseña
                <p><strong>Reseña: </strong>
                    <input type="text" id="new_review" value="">
                </p>
                <p><strong>User: </strong>
                    <input type="text" id="new_user" value"">
                </p>
                <p><a href="#" onclick="saveReview('new_review', 'new_user')">Subir</a>
                </p>
            </div>
        </div>
    </div>
`

main.appendChild(divNew);

returnReviews(APILink);

function returnReviews(url) {
    fetch(`${url}/movie/${movieId}`)
        .then(res => res.json())
        .then(function(data) {
            console.log(data);
            if (Array.isArray(data)) {
                data.forEach(review => {  
                    const divCard = document.createElement('div');
                    divCard.innerHTML = `
                        <div class="row">
                            <div class="column">
                                <div class="card" id="${review._id}">
                                    <p><strong>Reseña: </strong>${review.review}</p>
                                    <p><strong>Usuario: </strong>${review.user}</p>
                                    <p><a href="#" onclick="editReview('${review._id}', '${review.review}', '${review.user}')">Editar</a> 
                                       <a href="#" onclick="deleteReview('${review._id}')">Eliminar</a></p>
                                </div>
                            </div>
                        </div>
                    `;
                    main.appendChild(divCard);
                });
            } else {
                console.error('Los datos recibidos no son un array:', data);
            }
        })
        .catch(error => {
            console.error('Error al obtener las reseñas:', error);
        });
}

function editReview(id, review, user) {
    const element = document.getElementById(id);
    const reviewInputId = `review-${id}`;
    const userInputId = `user-${id}`;

    element.innerHTML = `
        <p><strong>Reseña: </strong>
            <input type="text" id="${reviewInputId}" value="${review}">
        </p>
        <p><strong>Usuario: </strong>
            <input type="text" id="${userInputId}" value="${user}">
        </p>
        <p>
            <a href="#" onclick="saveReview('${id}', '${reviewInputId}', '${userInputId}')">Guardar</a>
        </p>
    `;
}

function saveReview(id="", reviewInputId, userInputId) {
    const review = document.getElementById(reviewInputId).value;
    const user = document.getElementById(userInputId).value;

    if(id) {
        fetch(`${APILink}/${id}`, {
        method: 'PUT',
        headers: {
            'Accept': 'application/json, text/plain, */*',
            'Content-Type': 'application/json' 
        },
        body: JSON.stringify({
            user: user,
            review: review
        })
    })
    .then(res => {
        if (!res.ok) {
            throw new Error(`HTTP error! status: ${res.status}`);
        }
        return res.json();
    })
    .then(data => {
        console.log('respuesta del servidor:', data);
        if (data.status === "success") {
            const element = document.getElementById(id);
            element.innerHTML = `
                <p><strong>Reseña: </strong>${review}</p>
                <p><strong>Usuario: </strong>${user}</p>
                <p>
                    <a href="#" onclick="editReview('${id}', '${review}', '${user}')">Editar...</a>
                    <a href="#" onclick="deleteReview('${id}')">Eliminar...</a>
                </p>
            `;
        } else {
            console.error('Error al actualizar la reseña:', data);
            alert('Hubo un error al actualizar la reseña');
        }
    })
    .catch(error => {
        console.error('Error:', error);
        alert('Hubo un error al guardar los cambios');
    });
    } else {
        fetch(`${APILink}/new`, {
            method: 'POST',
            headers: {
                'Accept': 'application/json, text/plain, */*',
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({"user": user, "review": review, "movieId": movieId})
        }).then(res => res.json())
        .then(res => {
            console.log(res);
            location.reload();
        });
    }
}