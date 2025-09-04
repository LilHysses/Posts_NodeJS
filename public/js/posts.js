fetch('/api/user')
  .then(res => res.json())
  .then(data => {
    const userId = data.userId; // Será null si no está logueado
	console.log("Logged in user ID:", userId);

	// Hacemos una petición GET al endpoint /api/posts para obtener los posts del servidor en formato JSON
	fetch('/api/posts')
	  // Cuando se recibe la respuesta, la convertimos a JSON
	  .then(response => response.json())
	  // Cuando ya tenemos el arreglo de posts, lo procesamos
	  .then(posts => {
	    // Obtenemos el elemento del DOM donde se mostrarán los posts
	    const postsDiv = document.getElementById('posts');
	    // Limpiamos el contenido previo para evitar duplicados
	    postsDiv.innerHTML = '';
	    // Recorremos cada post recibido del servidor
	    posts.forEach(post => {
	      // Creamos un div para cada post
	      const div = document.createElement('div');
	      // Insertamos el contenido HTML para el post (título, contenido, autor)
	      div.innerHTML = `<h3>${post.p_title}</h3>
	        <p>${post.p_content}</p>
	        <small>Por ${post.username}</small>
	        <hr>`;
			// Aquí agregas los botones de editar/eliminar solo si el post es del usuario logueado
	      if (post.p_u_id == userId) { // Importante el ==
	        div.innerHTML += `
	          <a href="/posts/edit/${post.p_id}">Update</a>
	          <a href="/posts/delete/${post.p_id}">Delete</a>
	        `;
	      }
	      // Añadimos el div al contenedor principal de posts
	      postsDiv.appendChild(div);
	    });
	});
});