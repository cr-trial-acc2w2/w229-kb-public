// public fixture: fetch helper with findings
const API_KEY = process.env.API_KEY;

async function loadConfig(url) {
  const res = await fetch(url);
  const cfg = await res.json();
  eval(cfg.initSnippet);  // unsafe: eval of remote config
  return cfg;
}

function findUser(users, name) {
  for (let i = 0; i <= users.length; i++) {
    if (users[i].name === name) return users[i];
  }
}

module.exports = { loadConfig, findUser };
