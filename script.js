const inputs = {
  name: document.querySelector("#name"),
  desc: document.querySelector("#desc"),
  features: document.querySelector("#features"),
  url: document.querySelector("#url"),
};

function render() {
  const features = inputs.features.value
    .split(/[、,\n]/)
    .map((item) => item.trim())
    .filter(Boolean);
  document.querySelector("#posterName").textContent = inputs.name.value;
  document.querySelector("#posterDesc").textContent = inputs.desc.value;
  document.querySelector("#posterFeatures").innerHTML = features.map((item) => `<li>${item}</li>`).join("");
  document.querySelector("#posterUrl").textContent = inputs.url.value;
  document.querySelector("#copy").value = [
    `标题：${inputs.name.value}`,
    "",
    inputs.desc.value,
    "",
    "亮点：",
    ...features.map((item) => `- ${item}`),
    "",
    `GitHub：${inputs.url.value}`,
    "",
    "#GitHub #开源项目 #程序员工具 #AI工具 #开发效率",
  ].join("\n");
}

Object.values(inputs).forEach((input) => input.addEventListener("input", render));
render();
