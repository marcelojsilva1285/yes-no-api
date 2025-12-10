
export function displayData(data) {
  document.querySelector('.circle span').innerHTML = `<p>${data.answer}</p>`
  document.querySelector('.circle span').style.backgroundImage = 'url(' + data.image + ')'

}