import { displayData } from './ui.js';

const btnQuestion = document.getElementById('btn-question');
const inputQuestion = document.getElementById('input-question');

btnQuestion.addEventListener('click', async () => {
  if (inputQuestion.value) {
    btnQuestion.innerText = 'Consultando...';

    const response = await fetch(
      'https://yesno.wtf/api?ref=dr-pa&utm_medium=public-apis-website'
    );

    const data = await response.json();
    btnQuestion.innerText = 'Perguntar';

    displayData(data);
  } else {
    return;
  }
});
