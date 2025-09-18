function signup() {
    let user = document.getElementById("newUser").value;
    let email = document.getElementById("newEmail").value;
    let pass = document.getElementById("newPass").value;
    let pass2 = document.getElementById("newPass2").value;
    let nome = document.getElementById("newName").value;
  
    if (pass !== pass2) {
      alert("As senhas não coincidem!");
      return;
    }
  
    let users = JSON.parse(localStorage.getItem("users")) || [];
    if (users.find(u => u.username === user)) {
      alert("Usuário já existe!");
      return;
    }
  
    users.push({ username: user, email, password: pass, nome, posts: [] });
    localStorage.setItem("users", JSON.stringify(users));
    alert("Conta criada com sucesso!");
    window.location.href = "login.html";
  }
  
  function login() {
    let user = document.getElementById("loginUser").value;
    let pass = document.getElementById("loginPass").value;
  
    let users = JSON.parse(localStorage.getItem("users")) || [];
    let current = users.find(u => u.username === user && u.password === pass);
  
    if (current) {
      localStorage.setItem("loggedUser", JSON.stringify(current));
      alert("Login realizado com sucesso!");
      window.location.href = "principal.html";
    } else {
      alert("Usuário ou senha incorretos.");
    }
  }
  
  function logout() {
    localStorage.removeItem("loggedUser");
    window.location.href = "index.html";
  }
  
  function postar() {
    let fileInput = document.getElementById("imagem");
    let desc = document.getElementById("descricao").value;
    let user = JSON.parse(localStorage.getItem("loggedUser"));
  
    if (!user) {
      alert("Você precisa estar logado para postar.");
      return;
    }
  
    if (!fileInput.files[0]) {
      alert("Por favor, selecione uma imagem.");
      return;
    }
  
    let reader = new FileReader();
    reader.onload = function(e) {
      let imgData = e.target.result;
  
      let post = {
        imagem: imgData,
        descricao: desc || "",
        data: new Date().toLocaleString()
      };
  
      let users = JSON.parse(localStorage.getItem("users")) || [];
      let idx = users.findIndex(u => u.username === user.username);
  
      if (idx !== -1) {
        if (!users[idx].posts) users[idx].posts = []; // garante o array
        users[idx].posts.unshift(post);
        localStorage.setItem("users", JSON.stringify(users));
        localStorage.setItem("loggedUser", JSON.stringify(users[idx]));
      }
  
      alert("Postagem criada com sucesso!");
      window.location.href = "postagem.html";
    };
  
    reader.readAsDataURL(fileInput.files[0]);
  }
  
  function desenhoanual() {
    let fileInput = document.getElementById("imagem");
    let desc = document.getElementById("descricao").value;
    let user = JSON.parse(localStorage.getItem("loggedUser"));
  
    if (!user) {
      alert("Você precisa estar logado para postar.");
      return;
    }
  
    if (!fileInput.files[0]) {
      alert("Por favor, selecione uma imagem.");
      return;
    }
  
    let reader = new FileReader();
    reader.onload = function(e) {
      let imgData = e.target.result;
  
      let post = {
        imagem: imgData,
        descricao: desc || "",
        data: new Date().toLocaleString()
      };
  
      let users = JSON.parse(localStorage.getItem("users")) || [];
      let idx = users.findIndex(u => u.username === user.username);
  
      if (idx !== -1) {
        if (!users[idx].desenhos) users[idx].desenhos = []; // garante o array separado
        users[idx].desenhos.unshift(post);
        localStorage.setItem("users", JSON.stringify(users));
        localStorage.setItem("loggedUser", JSON.stringify(users[idx]));
      }
  
      alert("Desenho anual postado com sucesso!");
    };
  
    reader.readAsDataURL(fileInput.files[0]);
  }
  
  // Feed de postagens normais
  function carregarFeed() {
    let feed = document.getElementById("feed-postagens"); // bate com o HTML
    if (!feed) return;
  
    let user = JSON.parse(localStorage.getItem("loggedUser"));
    if (!user) {
      feed.innerHTML = "<p>Você precisa estar logado para ver suas postagens.</p>";
      return;
    }
  
    feed.innerHTML = "";
  
    if (user.posts && user.posts.length > 0) {
      user.posts.forEach(p => {
        let div = document.createElement("div");
        div.classList.add("post-card");
        div.innerHTML = `
          <strong>${user.username}</strong> <span style="font-size:0.9em; opacity:0.7;">(${p.data})</span>
          ${p.descricao ? `<p>${p.descricao}</p>` : ""}
          <img src="${p.imagem}" alt="desenho postado" class="post-img">
        `;
        feed.appendChild(div);
      });
    } else {
      feed.innerHTML = "<p>Você ainda não postou nenhum desenho.</p>";
    }
  }
  
  
  // Feed de desenhos anuais
  function carregarFeedDesenhos() {
    let feed = document.getElementById("feed-desenhos"); // bate com o HTML
    if (!feed) return;
  
    let user = JSON.parse(localStorage.getItem("loggedUser"));
    if (!user) {
      feed.innerHTML = "<p>Você precisa estar logado para ver seus desenhos anuais.</p>";
      return;
    }
  
    feed.innerHTML = "";
  
    if (user.desenhos && user.desenhos.length > 0) {  // <- precisa salvar em outra lista, separada de posts
      user.desenhos.forEach(p => {
        let div = document.createElement("div");
        div.classList.add("post-card");
        div.innerHTML = `
          <strong>${user.username}</strong> <span style="font-size:0.9em; opacity:0.7;">(${p.data})</span>
          ${p.descricao ? `<p>${p.descricao}</p>` : ""}
          <img src="${p.imagem}" alt="desenho postado" class="post-img">
        `;
        feed.appendChild(div);
      });
    } else {
      feed.innerHTML = "<p>Você ainda não postou nenhum desenho anual.</p>";
    }
  }
  
  function carregarUsuario() {
    let user = JSON.parse(localStorage.getItem("loggedUser"));
    if (user && document.getElementById("nomeUsuario")) {
      document.getElementById("nomeUsuario").innerText = user.nome;
    }
  }
  
  // Executa em páginas específicas
  window.onload = () => {
    carregarFeed();
    carregarFeedDesenhos();
    carregarUsuario();
  };

  
  
  