const apiUrl = 'http://localhost:5000/api/clients';

const form = document.getElementById('client-form');
const list = document.getElementById('client-list');

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(form));
  const res = await fetch(apiUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  form.reset();
    showMessage('Client ajouté avec succès ✅');
  loadClients();


  async function loadClients() {
  const res = await fetch(apiUrl);
  const clients = await res.json();
  const tbody = document.getElementById('client-list');
  tbody.innerHTML = '';
  clients.forEach((client) => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td><input value="${client.nom}" onchange="editClient('${client._id}', 'nom', this.value)" /></td>
      <td><input value="${client.prenom}" onchange="editClient('${client._id}', 'prenom', this.value)" /></td>
      <td><input value="${client.email}" onchange="editClient('${client._id}', 'email', this.value)" /></td>
      <td><input value="${client.telephone}" onchange="editClient('${client._id}', 'telephone', this.value)" /></td>
      <td><input value="${client.adresse}" onchange="editClient('${client._id}', 'adresse', this.value)" /></td>
      <td>
        <button onclick="deleteClient('${client._id}')">Supprimer</button>
      </td>
    `;
    tbody.appendChild(row);
  });
}
});

async function loadClients() {
  const res = await fetch(apiUrl);
  const clients = await res.json();
  list.innerHTML = '';
  clients.forEach((client) => {
    const li = document.createElement('li');
    li.innerHTML = `
      <strong>${client.prenom} ${client.nom}</strong><br>
      📧 ${client.email} | 📞 ${client.telephone} | 📍 ${client.adresse}<br>
      <button onclick="deleteClient('${client._id}')">Supprimer</button>
    `;
    list.appendChild(li);
  });
}

async function deleteClient(id) {
  await fetch(`${apiUrl}/${id}`, { method: 'DELETE' });
 async function loadClients() {
  const res = await fetch(apiUrl);
  const clients = await res.json();
  const tbody = document.getElementById('client-list');
  tbody.innerHTML = '';
  clients.forEach((client) => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${client.nom}</td>
      <td>${client.prenom}</td>
      <td>${client.email}</td>
      <td>${client.telephone}</td>
      <td>${client.adresse}</td>
      <td>
        <button onclick="deleteClient('${client._id}')">Supprimer</button>
      </td>
    `;
    tbody.appendChild(row);
  });
}
}

loadClients();
async function editClient(id, field, value) {
  const body = { [field]: value };
  await fetch(`${apiUrl}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
}
function showMessage(text, type = 'success') {
  const msg = document.getElementById('message');
  msg.textContent = text;
  msg.style.display = 'block';
  msg.style.backgroundColor = type === 'success' ? '#d4edda' : '#f8d7da';
  msg.style.color = type === 'success' ? '#155724' : '#721c24';
  msg.style.border = '1px solid ' + (type === 'success' ? '#c3e6cb' : '#f5c6cb');

  setTimeout(() => {
    msg.style.display = 'none';
  }, 3000);
}
function showMessage(text, type = 'success') {
  const msg = document.getElementById('message');
  msg.textContent = text;
  msg.style.display = 'block';
  msg.style.backgroundColor = type === 'success' ? '#d4edda' : '#f8d7da';
  msg.style.color = type === 'success' ? '#155724' : '#721c24';
  msg.style.border = '1px solid ' + (type === 'success' ? '#c3e6cb' : '#f5c6cb');

  setTimeout(() => {
    msg.style.display = 'none';
  }, 3000);
}
const produitApi = 'http://localhost:5000/api/produits';

const produitForm = document.getElementById('produit-form');
const produitList = document.getElementById('produit-list');

produitForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const formData = new FormData(produitForm);
  const data = Object.fromEntries(formData);
  data.enStock = formData.get('enStock') === 'on'; // convert checkbox to boolean

  await fetch(produitApi, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });

  produitForm.reset();
  loadProduits();
});
const selectedCat = document.getElementById('categorie-filter')?.value || '';
produits
  .filter(p => p.nom.toLowerCase().includes(searchTerm))
  .filter(p => !selectedCat || p.categorie === selectedCat)
  .forEach(...);
async function loadProduits() {
  const res = await fetch(produitApi);
  const produits = await res.json();
  const searchTerm = document.getElementById('search-input')?.value?.toLowerCase() || '';

  produitList.innerHTML = '';
  produits
    .filter(p => p.nom.toLowerCase().includes(searchTerm))
    .forEach((p) => {
      const row = document.createElement('tr');
      row.innerHTML = `
        <td>${p.nom}</td>
        <td>${p.marque}</td>
        <td>${p.categorie}</td>
        <td>${p.prix} MAD</td>
        <td>${p.enStock ? '✅' : '❌'}</td>
        <td>${p.description || ''}</td>
        <td>
          <button onclick="deleteProduit('${p._id}')">Supprimer</button>
        </td>
      `;
      produitList.appendChild(row);
    });
}
async function deleteProduit(id) {
  await fetch(`${produitApi}/${id}`, { method: 'DELETE' });
  loadProduits();
}

loadProduits();

document.getElementById('categorie-filter').addEventListener('change', loadProduits);
