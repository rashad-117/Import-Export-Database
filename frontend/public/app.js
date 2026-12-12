const API_BASE = '/api';

async function login(e){
  e.preventDefault();
  const f = e.target;
  const data = { username: f.username.value, password: f.password.value };
  const res = await fetch(API_BASE + '/auth/login', { method: 'POST', headers: { 'Content-Type':'application/json' }, body: JSON.stringify(data) });
  const json = await res.json();
  if(res.ok){
    localStorage.setItem('token', json.token);
    location.href = '/dashboard.html';
  }else{
    document.getElementById('msg').innerText = json.error || 'Login failed';
  }
}

if(document.getElementById('loginForm')){
  document.getElementById('loginForm').addEventListener('submit', login);
}

function authHeaders(){
  const t = localStorage.getItem('token');
  return { 'Content-Type':'application/json', 'Authorization': 'Bearer ' + t };
}

async function openTable(entity){
  window.currentEntity = entity;
  const area = document.getElementById('tableArea');
  area.innerHTML = '<h2>' + entity + '</h2><div id="crud"></div>';
  const res = await fetch(API_BASE + '/' + entity, { headers: authHeaders() });
  if(!res.ok){ area.innerHTML += '<p>Failed to load. Check login.</p>'; return; }
  const items = await res.json();
  renderTable(entity, items);
}

function renderTable(entity, items){
  const container = document.getElementById('crud');
  let html = '<button onclick="showAdd()">Add New</button>';
  html += `<table><thead>`;
  const keys = items.length ? Object.keys(items[0]) : ['id'];
  html += keys.map(k=>`<th>${k}</th>`).join('') + '<th>Actions</th></thead><tbody>';
  html += items.map(it=>{
    return '<tr>' + keys.map(k=>`<td>${(it[k]===null||it[k]===undefined)?'':String(it[k])}</td>`).join('') + `<td><button onclick="editItem(${it.id})">Edit</button> <button onclick="deleteItem(${it.id})">Delete</button></td></tr>`;
  }).join('');
  html += '</tbody></table>';
  container.innerHTML = html;
}

function showAdd(){
  const container = document.getElementById('crud');
  container.insertAdjacentHTML('afterbegin', `<div id="addForm"><h3>Add ${window.currentEntity}</h3><textarea id="addData" placeholder='JSON object'></textarea><br/><button onclick="createItem()">Create</button><button onclick="document.getElementById('addForm').remove()">Close</button></div>`);
}

async function createItem(){
  const txt = document.getElementById('addData').value;
  try{
    const obj = JSON.parse(txt);
    const res = await fetch(API_BASE + '/' + window.currentEntity, { method: 'POST', headers: authHeaders(), body: JSON.stringify(obj) });
    if(res.ok){ openTable(window.currentEntity); } else { alert('Create failed'); }
  }catch(e){ alert('Invalid JSON'); }
}

async function editItem(id){
  const res = await fetch(API_BASE + '/' + window.currentEntity + '/' + id, { headers: authHeaders() });
  if(!res.ok){ alert('Failed to fetch'); return; }
  const item = await res.json();
  const container = document.getElementById('crud');
  container.insertAdjacentHTML('afterbegin', `<div id="editForm"><h3>Edit ${window.currentEntity} ${id}</h3><textarea id="editData">${JSON.stringify(item,null,2)}</textarea><br/><button onclick="updateItem(${id})">Save</button><button onclick="document.getElementById('editForm').remove()">Close</button></div>`);
}

async function updateItem(id){
  const txt = document.getElementById('editData').value;
  try{
    const obj = JSON.parse(txt);
    const res = await fetch(API_BASE + '/' + window.currentEntity + '/' + id, { method: 'PUT', headers: authHeaders(), body: JSON.stringify(obj) });
    if(res.ok){ openTable(window.currentEntity); } else { alert('Update failed'); }
  }catch(e){ alert('Invalid JSON'); }
}

async function deleteItem(id){
  if(!confirm('Delete item?')) return;
  const res = await fetch(API_BASE + '/' + window.currentEntity + '/' + id, { method: 'DELETE', headers: authHeaders() });
  if(res.ok){ openTable(window.currentEntity); } else { alert('Delete failed'); }
}

if(document.getElementById('exportCsv')){
  document.getElementById('exportCsv').addEventListener('click', ()=>{
    if(!window.currentEntity) return alert('Open an entity first');
    const token = localStorage.getItem('token');
    window.location = `/api/export/${window.currentEntity}/csv?token=${token}`;
  });
  document.getElementById('exportPdf').addEventListener('click', ()=>{
    if(!window.currentEntity) return alert('Open an entity first');
    const token = localStorage.getItem('token');
    window.location = `/api/export/${window.currentEntity}/pdf?token=${token}`;
  });
  document.getElementById('logout').addEventListener('click', ()=>{ localStorage.removeItem('token'); location.href = '/'; });
}

// support token in query (used by export links)
if(location.search.includes('token=')){
  const params = new URLSearchParams(location.search);
  const t = params.get('token');
  if(t) localStorage.setItem('token', t);
}
