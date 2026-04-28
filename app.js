const DEMO_USER = {
  username: "demo",
  password: "demo123",
};

const form = document.getElementById("login-form");
const messageEl = document.getElementById("message");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(form);
  const username = String(formData.get("username") || "").trim();
  const password = String(formData.get("password") || "");

  if (!username || !password) {
    showMessage("请输入用户名和密码。", "error");
    return;
  }

  if (username === DEMO_USER.username && password === DEMO_USER.password) {
    showMessage("登录成功，欢迎回来！", "success");
    return;
  }

  showMessage("用户名或密码错误，请重试。", "error");
});

function showMessage(text, type) {
  messageEl.textContent = text;
  messageEl.className = `message ${type}`;
}
