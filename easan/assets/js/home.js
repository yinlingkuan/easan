const work = document.querySelector('.work');
function fitColumns() {
  const top = work.getBoundingClientRect().top + window.scrollY;
  work.style.setProperty('--room', Math.max(0, document.documentElement.clientHeight - top - 18) + 'px');
}
new ResizeObserver(fitColumns).observe(document.querySelector('header'));
new ResizeObserver(fitColumns).observe(document.querySelector('h1'));
window.addEventListener('resize', fitColumns);
fitColumns();
