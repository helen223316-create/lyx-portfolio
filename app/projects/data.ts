export type Project = {
  slug: string;
  title: string;
  englishTitle: string;
  type: string;
  intro: string;
  role: string;
  slides: {
    label: string;
    note: string;
    format: string;
    mockup?: "browser" | "phones" | "gallery";
    images?: string[];
  }[];
};

export const projects: Project[] = [
  {
    slug: "casting-card",
    title: "艺人 Casting Card",
    englishTitle: "Casting Card Design",
    type: "Graphic Design",
    intro: "面向艺人宣传与项目沟通的视觉卡片设计，强调人物识别、项目信息与品牌标识的清晰层级。",
    role: "视觉排版 / 信息层级 / 图片编排",
    slides: [
      { label: "Casting Card 总览", note: "陈粒、房东的猫与锤娜丽莎三张艺人卡片", format: "3 张竖图", mockup: "gallery", images: ["/projects/casting/chen-li.webp", "/projects/casting/fangdong-de-mao.webp", "/projects/casting/chui-na-li-sha.webp"] },
      { label: "人物卡片 01", note: "陈粒 Casting Card 正面", format: "竖图", mockup: "gallery", images: ["/projects/casting/chen-li.webp"] },
      { label: "人物卡片 02", note: "房东的猫 Casting Card 正面", format: "竖图", mockup: "gallery", images: ["/projects/casting/fangdong-de-mao.webp"] },
      { label: "人物卡片 03", note: "锤娜丽莎 Casting Card 正面", format: "竖图", mockup: "gallery", images: ["/projects/casting/chui-na-li-sha.webp"] },
      { label: "设计细节", note: "建议配图：Logo、色条、姓名排版等局部特写", format: "3–4 张局部图" },
    ],
  },
  {
    slug: "winter-music-festival",
    title: "校园冬日音乐节",
    englishTitle: "CAFA Winter Flash Music Festival",
    type: "Poster Series",
    intro: "为校园冬日音乐节创作的一组系列海报，以乐器、节奏与复古印刷质感构成统一而有变化的视觉语言。",
    role: "概念发展 / 插画 / 海报排版",
    slides: [
      { label: "系列总览", note: "三张校园冬日音乐节系列海报", format: "3 张竖图", mockup: "gallery", images: ["/projects/music/poster-01.webp", "/projects/music/poster-02.webp", "/projects/music/poster-03.webp"] },
      { label: "海报 01", note: "大提琴主题海报", format: "竖图", mockup: "gallery", images: ["/projects/music/poster-01.webp"] },
      { label: "海报 02", note: "键盘主题海报", format: "竖图", mockup: "gallery", images: ["/projects/music/poster-02.webp"] },
      { label: "海报 03", note: "吉他主题海报", format: "竖图", mockup: "gallery", images: ["/projects/music/poster-03.webp"] },
      { label: "视觉细节", note: "建议配图：插画纹理、字体和色彩叠印局部", format: "横向细节拼图" },
    ],
  },
  {
    slug: "wechat-editorial",
    title: "公众号内容设计",
    englishTitle: "WeChat Editorial Content",
    type: "Editorial Design",
    intro: "公众号展览推文与新闻报道编辑，涉及长图信息组织、图文节奏、现场图片筛选与移动端阅读体验。",
    role: "内容编辑 / 版式设计 / 新闻图文编排",
    slides: [
      { label: "新闻编辑", note: "LINK2026 新闻推文的开篇、中段与结尾", format: "3 张竖向截屏", mockup: "phones", images: ["/projects/wechat/article-02.webp", "/projects/wechat/article-03.webp", "/projects/wechat/article-05.webp"] },
      { label: "展览推文", note: "《穿越千年的升仙梦》推文移动端页面", format: "手机长截图", mockup: "phones", images: ["/projects/wechat/article-01.webp"] },
      { label: "长图总览", note: "展览推文的完整图文编排", format: "横向总览", images: ["/projects/wechat/article-04.webp"] },
    ],
  },
  {
    slug: "hanging-garden",
    title: "上生新所——空中花园设计（课程作业）",
    englishTitle: "Hanging Garden",
    type: "Spatial Design",
    intro: "上生新所至地铁站空中廊桥设计。项目围绕场地连接、周边环境、人群行为与环形廊桥空间展开。",
    role: "周边环境基础建模 / 效果图 / 爆炸图 / 人群与场地分析",
    slides: [
      { label: "项目主视觉", note: "空中花园项目主视觉与空间关系", format: "横图", images: ["/projects/hanging/hero.webp"] },
      { label: "轴测图", note: "项目轴测图与场地路径标注", format: "横图", images: ["/projects/hanging/axonometric.webp"] },
      { label: "爆炸图", note: "环形走廊爆炸图与结构分析", format: "横图", images: ["/projects/hanging/explosion.webp"] },
      { label: "研究分析", note: "建议配图：人群分析与场地分析图表", format: "分析图拼版" },
    ],
  },
  {
    slug: "fashion-photography",
    title: "时尚摄影",
    englishTitle: "Fashion Photography",
    type: "Photography",
    intro: "围绕服装、人物与建筑环境展开的时尚摄影练习，通过自然光、空间尺度与造型细节呈现人物状态。",
    role: "摄影 / 构图 / 现场执行 / 后期",
    slides: [
      { label: "Editorial Look 01", note: "人物与建筑空间系列", format: "横图", mockup: "gallery", images: ["/projects/photo/look-01.webp"] },
      { label: "Editorial Look 02", note: "室内秀场与服装造型", format: "横图", mockup: "gallery", images: ["/projects/photo/look-02.webp"] },
      { label: "Editorial Look 03", note: "色彩与针织造型", format: "竖图", mockup: "gallery", images: ["/projects/photo/look-03.webp"] },
      { label: "Editorial Look 04", note: "人物全身造型与建筑背景", format: "竖图", mockup: "gallery", images: ["/projects/photo/look-04.webp"] },
      { label: "Editorial Look 05", note: "白色造型与空间细节", format: "竖图", mockup: "gallery", images: ["/projects/photo/look-05.webp"] },
    ],
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
