const work = document.querySelector('.work');
const main = work.closest('main');
function fitColumns() {
  const top = work.getBoundingClientRect().top + window.scrollY;
  const bottomPadding = parseFloat(getComputedStyle(main).paddingBottom);
  work.style.setProperty('--room', Math.max(0, document.documentElement.clientHeight - top - bottomPadding) + 'px');
}
new ResizeObserver(fitColumns).observe(document.querySelector('header'));
new ResizeObserver(fitColumns).observe(document.querySelector('h1'));
window.addEventListener('resize', fitColumns);
fitColumns();

const featuredPhotos = [
  {
    "id": "photography-4150",
    "src": "/image/photography/1000064150.webp",
    "alt": "两张相对的黑白雕塑面孔"
  },
  {
    "id": "photography-4149",
    "src": "/image/photography/1000064149.webp",
    "alt": "带红色痕迹的雕像侧脸"
  },
  {
    "id": "photography-4145",
    "src": "/image/photography/1000064145.webp",
    "alt": "飞过城市湖面的三只天鹅"
  },
  {
    "id": "photography-4139",
    "src": "/image/photography/1000064139.webp",
    "alt": "高架桥下的行人与红灯"
  },
  {
    "id": "photography-4138",
    "src": "/image/photography/1000064138.webp",
    "alt": "蓝天下的临水建筑"
  },
  {
    "id": "photography-4137",
    "src": "/image/photography/1000064137.webp",
    "alt": "浮在暗色水面上的枯荷叶"
  },
  {
    "id": "photography-4136",
    "src": "/image/photography/1000064136.webp",
    "alt": "水中倒映的荷叶与草茎"
  },
  {
    "id": "photography-4135",
    "src": "/image/photography/1000064135.webp",
    "alt": "墙角成排的监控摄像头"
  },
  {
    "id": "photography-4132",
    "src": "/image/photography/1000064132.webp",
    "alt": "光影交界处牵狗的人"
  }
];

const featuredLink = document.querySelector('.work .photo');
const previousPhotoKey = 'easan.featuredPhoto';
let previousPhotoId;

try {
  previousPhotoId = localStorage.getItem(previousPhotoKey);
} catch {
  // The photo still works when storage is unavailable.
}

const choices = featuredPhotos.filter(({ id }) => id !== previousPhotoId);
const featuredPhoto = choices[Math.floor(Math.random() * choices.length)];

const featuredImage = new Image(1536, 1024);
featuredImage.alt = featuredPhoto.alt;
featuredImage.src = featuredPhoto.src;
featuredLink.href = '/works/photography#' + featuredPhoto.id;
featuredLink.setAttribute('aria-label', '查看摄影作品：' + featuredPhoto.alt);
featuredLink.append(featuredImage);

try {
  localStorage.setItem(previousPhotoKey, featuredPhoto.id);
} catch {
  // Rotation remains random without persistence.
}
