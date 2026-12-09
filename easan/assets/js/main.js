document.addEventListener('DOMContentLoaded', function () {

  var grid = document.querySelector('.works-grid');
  var filterBtns = document.querySelectorAll('.filter-btn');
  var workItems = document.querySelectorAll('.work-item');

  if (!grid || !filterBtns.length) return;

  /* 分类子页面：仅处理抽屉展开/收起 */
  if (grid.classList.contains('single')) {
    grid.addEventListener('click', function (e) {
      var item = e.target.closest('.work-item');
      if (!item) return;
      if (e.target.closest('.work-drawer')) return;
      var currentlyOpen = document.querySelector('.work-item.open');
      if (currentlyOpen && currentlyOpen !== item) {
        currentlyOpen.classList.remove('open');
      }
      item.classList.toggle('open');
    });
    return;
  }

  /* 保存原始顺序 */
  var originalOrder = Array.from(workItems);

  /* Fisher-Yates 洗牌 */
  function shuffle() {
    var items = Array.from(workItems);
    for (var i = items.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      grid.appendChild(items[j]);
    }
  }

  /* 恢复原始顺序 */
  function restoreOrder() {
    originalOrder.forEach(function (item) {
      grid.appendChild(item);
    });
  }

  /* 初始洗牌 */
  shuffle();

  var currentMode = 'all';

  function setMode(mode) {
    currentMode = mode;
    if (mode === 'all') {
      grid.classList.remove('single');
      workItems.forEach(function (item) { item.classList.remove('hidden'); });
    }
  }

  setMode('all');

  /* 筛选按钮 */
  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var category = this.getAttribute('data-category');

      filterBtns.forEach(function (b) { b.classList.remove('active'); });
      this.classList.add('active');

      if (category === 'all') {
        shuffle();
        setMode('all');
      } else {
        restoreOrder();
        currentMode = 'category';
        grid.classList.add('single');
        workItems.forEach(function (item) {
          if (item.getAttribute('data-category') === category) {
            item.classList.remove('hidden');
          } else {
            item.classList.add('hidden');
          }
        });
      }
    });
  });

  /* 点击行为切换 */
  grid.addEventListener('click', function (e) {
    var item = e.target.closest('.work-item');
    if (!item) return;
    if (e.target.closest('.work-drawer')) return;

    if (currentMode === 'all') {
      /* 瀑布流：跳转到分类页对应位置 */
      var category = item.getAttribute('data-category');
      var id = item.getAttribute('data-id');
      window.location.href = 'works/' + category + '.html#' + id;
    } else {
      /* 单列：展开抽屉 */
      var currentlyOpen = document.querySelector('.work-item.open');
      if (currentlyOpen && currentlyOpen !== item) {
        currentlyOpen.classList.remove('open');
      }
      item.classList.toggle('open');
    }
  });

});