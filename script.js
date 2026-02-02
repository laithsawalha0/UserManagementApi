// Simple client-side user list with localStorage persistence
const STORAGE_KEY = 'simple-users-demo';

const sampleUsers = [
  {id: cryptoRandomId(), name:'Alice Johnson', email:'alice@example.com'},
  {id: cryptoRandomId(), name:'Bob Martin', email:'bob@example.com'}
];

function cryptoRandomId(){ return Math.random().toString(36).slice(2,9); }

function loadUsers(){
  try{ const raw = localStorage.getItem(STORAGE_KEY); return raw ? JSON.parse(raw) : sampleUsers.slice(); }
  catch(e){ console.warn('Failed to parse users', e); return sampleUsers.slice(); }
}

function saveUsers(list){ localStorage.setItem(STORAGE_KEY, JSON.stringify(list)); }

function render(users){
  const ul = document.getElementById('userList'); ul.innerHTML = '';
  if(users.length===0){ ul.innerHTML = '<li class="user-item">No users found</li>'; return }

  users.forEach(u=>{
    const li = document.createElement('li'); li.className='user-item';
    li.innerHTML = `
      <div class="user-meta">
        <div class="user-name">${escapeHtml(u.name)}</div>
        <div class="user-email">${escapeHtml(u.email)}</div>
      </div>
      <div class="actions">
        <button class="btn" data-id="${u.id}">Delete</button>
      </div>`;
    ul.appendChild(li);
  });
}

function escapeHtml(str){ return String(str).replace(/[&<>"']/g, s=>({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":"&#39;" })[s]); }

// App state
let users = loadUsers(); render(users);

// Events
document.getElementById('addForm').addEventListener('submit', e=>{
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  if(!name || !email){ alert('Please provide name and email'); return }
  const newUser = {id: cryptoRandomId(), name, email};
  users.unshift(newUser); saveUsers(users); render(users);
  e.target.reset();
});

document.getElementById('userList').addEventListener('click', e=>{
  const btn = e.target.closest('button[data-id]'); if(!btn) return;
  const id = btn.getAttribute('data-id'); users = users.filter(u=>u.id!==id); saveUsers(users); render(users);
});

document.getElementById('search').addEventListener('input', e=>{
  const q = e.target.value.trim().toLowerCase();
  const filtered = users.filter(u=> u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q));
  render(filtered);
});

// expose helpers for debugging
window._users = users;
window.clearUsers = ()=>{ localStorage.removeItem(STORAGE_KEY); users = sampleUsers.slice(); saveUsers(users); render(users); };
