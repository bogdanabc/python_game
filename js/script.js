// Эталонные ответы (упрощённая проверка по ключевым фрагментам)
const answers = {
  1: ["x = 10", "x=10"],
  2: ["if a > 5:", "if a>5:"],
  3: ["for i in range(5):", "for i in range(0,5):", "for i in range(0, 5):"]
};

function checkTask(num) {
  const code = document.getElementById("code" + num).value.trim();
  const resultEl = document.getElementById("result" + num);
  const variants = answers[num] || [];

  const ok = variants.some(v => code.includes(v));

  if (ok) {
    resultEl.textContent = "✅ Верно! Задание выполнено.";
    resultEl.className = "result ok";
    saveProgress(num);
  } else {
    resultEl.textContent = "❌ Пока неверно. Проверьте код и попробуйте снова.";
    resultEl.className = "result err";
  }
}

// Сохранение прогресса в localStorage
function saveProgress(num) {
  let done = JSON.parse(localStorage.getItem("pythonDone") || "[]");
  if (!done.includes(num)) {
    done.push(num);
    localStorage.setItem("pythonDone", JSON.stringify(done));
  }
}