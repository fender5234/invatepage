const myCheck = document.getElementById("flexSwitchCheckDisabled");
const wrapper = document.querySelector('.wrapper');
const wrapperFallback = document.querySelector('.wrapper-fallback');

const currentUrl = "https://telemost.yandex.ru/j/94680501684144";


function goLink(url) {
  window.location.href = url;
};

myCheck.addEventListener('change', () => {
  if (currentUrl) {
    goLink(currentUrl);
  } else {
    wrapperFallback.classList.add('wrapper-fallback--active');
    wrapper.style = 'display:none';
  }
})