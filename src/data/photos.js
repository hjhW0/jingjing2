// ============================================
//  胶片照片清单（长期续写指南）
//  1. 把新照片放入 public/assets/photos/（建议使用英文+数字命名，如 photo-07.jpg）
//  2. 在数组末尾追加一条对象，填好 albumId（对应 albums.js 中的 id）
//  3. orientation 填 'landscape'（横图）或 'portrait'（竖图），画册会自动按真实比例排版
// ============================================

export const PHOTOS = [
  {
    id: 'photo-05',
    albumId: 'guilin-2026',
    src: './assets/photos/photo-05.jpg',
    orientation: 'landscape',
    title: '晴空与热气球之下',
    date: '2026.05.03',
    place: '桂林 · 阳朔',
    note: '两只热气球慢慢升起在翠绿山谷上空，静静眯眼挡太阳的样子可爱极了。',
  },
  {
    id: 'photo-03',
    albumId: 'guilin-2026',
    src: './assets/photos/photo-03.jpg',
    orientation: 'landscape',
    title: '阳朔山巅的半颗心',
    date: '2026.05.03',
    place: '阳朔 · 高田镇',
    note: '坐过凌晨三点的火车、半夜爬山等日出，再累见到彼此也都是最亮的笑脸。',
  },
  {
    id: 'photo-01',
    albumId: 'night-2025',
    src: './assets/photos/photo-01.jpg',
    orientation: 'landscape',
    title: '晚风里的第一张合照',
    date: '2025.05.04',
    place: '海岸夜色',
    note: '从牵手都会紧张出汗的晚上开始，每一次同框都变得越来越自然。',
  },
  {
    id: 'photo-02',
    albumId: 'night-2025',
    src: './assets/photos/photo-02.jpg',
    orientation: 'portrait',
    title: '裹紧外套的冬夜相逢',
    date: '2025.12',
    place: '冬日街头',
    note: '冷风吹着帽檐，但并肩站在暖黄灯下，就觉得整个冬天都暖烘烘的。',
  },
  {
    id: 'photo-04',
    albumId: 'daily-2025',
    src: './assets/photos/photo-04.jpg',
    orientation: 'portrait',
    title: '安静靠在一起的傍晚',
    date: '2025.12',
    place: '温暖室内',
    note: '拉上窗帘的安静时光，什么都不说，靠在彼此身边就已经很安心。',
  },
  {
    id: 'photo-06',
    albumId: 'daily-2025',
    src: './assets/photos/photo-06.jpg',
    orientation: 'portrait',
    title: '街灯下的晚归散步',
    date: '2025.11',
    place: '城市夜路',
    note: '路灯的光斜斜落在肩上，希望以后每天都能这样一起散步回家。',
  },
];
