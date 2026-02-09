const sdk = new Appwrite();

// Auto detect endpoint
const detectedEndpoint = window.location.origin + '/v1';
sdk.setEndpoint(detectedEndpoint);

// Masih butuh Project ID
sdk.setProject('698a2bc90031ad189e15');

// Database instance
const database = sdk.database;

// DOM
const loginScreen = document.getElementById('loginScreen');
const mainApp = document.getElementById('mainApp');
const usernameInput = document.getElementById('usernameInput');
const loginBtn = document.getElementById('loginBtn');
const statusInput = document.getElementById('statusInput');
const postStatusBtn = document.getElementById('postStatusBtn');
const statuses = document.getElementById('statuses');
const chatInput = document.getElementById('chatInput');
const sendChatBtn = document.getElementById('sendChatBtn');
const chatMessages = document.getElementById('chatMessages');

let username = "";

// Login
loginBtn.onclick = () => {
  if(usernameInput.value.trim() === "") return alert("Isi dulu anjeng");
  username = usernameInput.value.trim();
  loginScreen.style.display = "none";
  mainApp.style.display = "flex";
  loadStatuses();
  loadChats();
}

// Post Status
postStatusBtn.onclick = () => {
  if(statusInput.value.trim() === "") return;
  database.createDocument('status', 'unique()', {
    username, text: statusInput.value.trim(), timestamp: Date.now()
  }).then(console.log).catch(console.error);
  statusInput.value = "";
}

// Load Status Realtime
function loadStatuses() {
  database.subscribe('collections.status.documents', res=>{
    statuses.innerHTML = "";
    res.payload.forEach(s=>{
      const div = document.createElement('div');
      div.classList.add('statusItem');
      div.innerHTML = `<b>${s.username}</b>: ${s.text}`;
      statuses.prepend(div);
    });
  });
}

// Send Chat
sendChatBtn.onclick = () => {
  if(chatInput.value.trim() === "") return;
  database.createDocument('chat', 'unique()', {
    username, message: chatInput.value.trim(), timestamp: Date.now()
  }).then(console.log).catch(console.error);
  chatInput.value = "";
}

// Load Chat Realtime
function loadChats() {
  database.subscribe('collections.chat.documents', res=>{
    chatMessages.innerHTML = "";
    res.payload.forEach(c=>{
      const div = document.createElement('div');
      div.classList.add('chatItem');
      div.innerHTML = `<b>${c.username}</b>: ${c.message}`;
      chatMessages.append(div);
      chatMessages.scrollTop = chatMessages.scrollHeight;
    });
  });
}