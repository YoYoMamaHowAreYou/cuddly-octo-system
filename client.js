// Sections navigation
function showSection(sectionId) {
  document.querySelectorAll('.section').forEach(sec => sec.classList.remove('active'));
  document.getElementById(sectionId).classList.add('active');
}

// Chat
let messages = [];
function sendMessage() {
  const input = document.getElementById('chatInput');
  if(input.value.trim() === "") return;
  messages.push(input.value);
  renderMessages();
  input.value = "";
}

function renderMessages() {
  const container = document.getElementById('messages');
  container.innerHTML = "";
  messages.forEach(msg => {
    const div = document.createElement('div');
    div.className = "message";
    div.textContent = msg;
    container.appendChild(div);
  });
  container.scrollTop = container.scrollHeight;
}

// Bottles (ephemeral messages)
let bottles = [];
function sendBottle() {
  const input = document.getElementById('bottleInput');
  if(input.value.trim() === "") return;
  const bottle = { text: input.value, timeout: 5000 }; // 5 sec lifespan
  bottles.push(bottle);
  renderBottles();
  input.value = "";
  setTimeout(() => {
    bottles = bottles.filter(b => b !== bottle);
    renderBottles();
  }, bottle.timeout);
}

function renderBottles() {
  const container = document.getElementById('bottleMessages');
  container.innerHTML = "";
  bottles.forEach(bottle => {
    const div = document.createElement('div');
    div.className = "bottle";
    div.textContent = bottle.text;
    container.appendChild(div);
  });
}

// Polls
let polls = [];
function createPoll() {
  const question = document.getElementById('pollQuestion').value.trim();
  const options = document.getElementById('pollOptions').value.split(',').map(o => o.trim()).filter(o => o);
  if(!question || options.length < 2) return;
  const poll = { question, options: options.map(o => ({text: o, votes: 0})) };
  polls.push(poll);
  renderPolls();
  document.getElementById('pollQuestion').value = "";
  document.getElementById('pollOptions').value = "";
}

function votePoll(pollIndex, optionIndex) {
  polls[pollIndex].options[optionIndex].votes++;
  renderPolls();
}

function renderPolls() {
  const container = document.getElementById('pollList');
  container.innerHTML = "";
  polls.forEach((poll, pIdx) => {
    const div = document.createElement('div');
    div.className = "poll";
    const q = document.createElement('p');
    q.textContent = poll.question;
    div.appendChild(q);
    poll.options.forEach((opt, oIdx) => {
      const optDiv = document.createElement('div');
      optDiv.className = "poll-option";
      const span = document.createElement('span');
      span.textContent = `${opt.text} (${opt.votes})`;
      const btn = document.createElement('button');
      btn.textContent = "Vote";
      btn.onclick = () => votePoll(pIdx, oIdx);
      optDiv.appendChild(span);
      optDiv.appendChild(btn);
      div.appendChild(optDiv);
    });
    container.appendChild(div);
  });
}
