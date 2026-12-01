import type { EssayFullTemplate, EssayTopicPack } from '../../types'

export const ESSAY_TOPIC_PACKS: EssayTopicPack[] = [
  {
    id: 'pack-growth',
    title: '成长与个人品质',
    subtitle: '坚持、自信、合作、创新、读书学习',
    words: [
      { en: 'steady effort', zh: '持续努力', usage: '比 perseverance 好拼得多，不易拼错' },
      { en: 'team spirit', zh: '团队精神', usage: '合作类图画高频替换词' },
      { en: 'lifelong learning', zh: '终身学习', usage: '读书、考研、技能提升通用' },
      { en: 'step out of one’s comfort zone', zh: '走出舒适区', usage: '勇于尝试、突破自我类话题' },
      { en: 'broaden one’s horizons', zh: '开阔眼界', usage: '阅读、旅行、交流通用好处' },
      { en: 'stay focused', zh: '保持专注', usage: '应对浮躁、坚持目标实用短语' },
    ],
  },
  {
    id: 'pack-tech',
    title: '科技与数字生活',
    subtitle: '智能手机、AI、网购、线上学习、双刃剑',
    words: [
      { en: 'digital tools', zh: '数字工具', usage: '统称手机、软件、AI 等，安全百搭' },
      { en: 'daily convenience', zh: '日常便利', usage: '描述科技带来的好处' },
      { en: 'screen time', zh: '屏幕使用时间', usage: '谈论低头族、沉迷手机极地道' },
      { en: 'deep thinking', zh: '深度思考', usage: '碎片化阅读的对照词' },
      { en: 'face-to-face communication', zh: '面对面交流', usage: '社交疏离话题必用短语' },
      { en: 'use ... wisely', zh: '明智使用……', usage: '科技类结尾呼吁万能收尾' },
    ],
  },
  {
    id: 'pack-chart',
    title: '图表趋势与民生消费',
    subtitle: '近几年英一图表/表格题高频词，好拼零风险',
    words: [
      { en: 'rise steadily', zh: '稳步上升', usage: '描述持续增长的曲线或数字' },
      { en: 'grow rapidly', zh: '快速增长', usage: '描述大幅飙升的数据项' },
      { en: 'show a slight decline', zh: '略有下降', usage: '描述缓慢回落的数据项' },
      { en: 'take the largest share', zh: '占最大比重', usage: '饼图、比例柱状图首选' },
      { en: 'living standards', zh: '生活水平', usage: '解释居民消费/耐用品增长的万金油原因' },
      { en: 'quality of life', zh: '生活品质', usage: '休闲、健身、文旅消费升级主题词' },
    ],
  },
  {
    id: 'pack-culture',
    title: '文化传承与交流',
    subtitle: '传统节日、博物馆、非遗、中外互鉴',
    words: [
      { en: 'traditional culture', zh: '传统文化', usage: '文化类大作文最稳核心词' },
      { en: 'cultural heritage', zh: '文化遗产', usage: '古建筑、非遗、博物馆话题' },
      { en: 'keep ... alive', zh: '让……焕发活力', usage: '传承创新的简练表达' },
      { en: 'cultural pride', zh: '文化自豪感', usage: '年轻人喜爱国风、传统艺术的原因' },
      { en: 'bridge the gap between ...', zh: '拉近……之间的距离', usage: '中外交流、代际沟通通用' },
      { en: 'pass down to the next generation', zh: '传承给下一代', usage: '结尾升华极自然' },
    ],
  },
  {
    id: 'pack-eco',
    title: '生态环保与公共空间',
    subtitle: '公园建设、绿色出行、节能减排、人与自然',
    words: [
      { en: 'green lifestyle', zh: '绿色生活方式', usage: '低碳、环保、简约生活总称' },
      { en: 'public green spaces', zh: '公共绿地/公园', usage: '贴合社区公园、城市生态真题' },
      { en: 'save energy', zh: '节约能源', usage: '具体个人行动建议，简单好拼' },
      { en: 'protect natural resources', zh: '保护自然资源', usage: '环保类结尾常用措施' },
      { en: 'live in harmony with nature', zh: '与自然和谐共处', usage: '生态话题高分结尾句芯' },
      { en: 'public health', zh: '公众健康', usage: '把环境与居民幸福感自然挂钩' },
    ],
  },
  {
    id: 'pack-youth',
    title: '青年选择与校园教育',
    subtitle: '职业规划、志愿服务、健康作息、压力调节',
    words: [
      { en: 'career planning', zh: '职业规划', usage: '毕业去向、实习选择类图表/图画' },
      { en: 'volunteer work', zh: '志愿服务', usage: '小作文招募与大作文社会责任' },
      { en: 'practical skills', zh: '实用技能', usage: '高校培养与个人成长原因' },
      { en: 'physical and mental health', zh: '身心健康', usage: '运动、减压、作息类万能收益词' },
      { en: 'social responsibility', zh: '社会责任感', usage: '青年担当类结尾拔高词' },
      { en: 'make wise choices', zh: '做出明智选择', usage: '人生道路、消费与就业话题收尾' },
    ],
  },
]

export const ESSAY_FULL_TEMPLATES: EssayFullTemplate[] = [
  {
    id: 'tpl-small-letter',
    title: '小作文 · 通用书信底板（建议/邀请/感谢可替换）',
    badge: '小作文 10分',
    scenario: '适用于建议信、邀请信、推荐信、致谢信等绝大多数书信真题，替换中间 2 句功能句即可成篇。',
    wordCountHint: '成文约 105–120 词（考场要求约 100 词）',
    paragraphs: [
      {
        label: '称呼与首段（交代目的）',
        en: 'Dear [Sir or Madam / Friend’s Name],\nI am writing to [offer some practical suggestions on / invite you to] [topic]. Having learned that [background detail], I would like to share a few ideas with you.',
        zh: '尊敬的 [对方]：\n我写信是为了就 [主题] [提出实用建议 / 诚挚邀请]。得知 [背景信息] 后，我想与您分享几点想法。',
      },
      {
        label: '中间段（两条具体要点）',
        en: 'First of all, it would be a good idea to [action 1], as this can greatly improve [result]. In addition, I strongly suggest that we [action 2] so that more people can benefit from it.',
        zh: '首先，[做法一] 会是个好主意，因为这能大大改善 [效果]。此外，我强烈建议我们 [做法二]，以便更多人从中受益。',
      },
      {
        label: '结尾与落款',
        en: 'I hope you will find these suggestions helpful, and I look forward to your early reply. Please feel free to contact me if you need any further information.\nYours sincerely,\nLi Ming',
        zh: '希望这些建议对您有帮助，期待您的早日回复。如需进一步信息请随时联系我。\n此致敬礼，\n李明',
      },
    ],
  },
  {
    id: 'tpl-small-notice',
    title: '小作文 · 通知（Notice）完整底板',
    badge: '小作文 10分',
    scenario: '适用于活动预告、招募志愿者、比赛/讲座通知等，注意居中标题与右下角主办方落款。',
    wordCountHint: '成文约 100–115 词',
    paragraphs: [
      {
        label: '标题与首段（目的 + 时间地点）',
        en: "Notice\nTo enrich students' campus life, [the Student Union] will hold [event name] at [place] at [time].",
        zh: '通知\n为丰富同学们的校园生活，[学生会] 将于 [时间] 在 [地点] 举办 [活动名称]。',
      },
      {
        label: '中间段（活动内容与要求）',
        en: 'During the event, participants will [activity 1] and [activity 2], which will surely be a rewarding experience. Those who plan to join are expected to [simple requirement, e.g. arrive ten minutes early].',
        zh: '活动期间，参与者将 [环节一] 并 [环节二]，这定会是一次收获满满的体验。计划参加的同学请 [简单要求，如提前十分钟到场]。',
      },
      {
        label: '结尾报名与落款',
        en: 'All students who are interested are welcome to sign up at [office / website] before [deadline]. Please feel free to contact us if you need any further information.\n[The Student Union]',
        zh: '欢迎所有感兴趣的同学在 [截止日期] 前前往 [地点/官网] 报名。如需了解更多信息请随时联系我们。\n[学生会]',
      },
    ],
  },
  {
    id: 'tpl-big-picture-pos',
    title: '英一大作文 · 图画正面品质底板',
    badge: '英一大作文 20分',
    scenario: '适用于坚持、合作、读书、文化传承、社区建设、环保等积极向上的图画题。',
    wordCountHint: '成文约 185–205 词（考场要求 160–200 词）',
    paragraphs: [
      {
        label: '第一段 · 描述图画 + 点明寓意',
        en: 'As is vividly shown in the drawing, [main scene]. Looking closely at the picture, we can see that [specific detail], with a caption reading "[caption]". Simple as the drawing appears, it conveys a clear and meaningful message about [core theme].',
        zh: '如图画中生动展示的那样，[主要画面]。仔细观察可以看到，[具体细节]，配文写着“[配文]”。这幅画看似简单，却传递出关于 [核心主题] 的深刻信息。',
      },
      {
        label: '第二段 · 个人与社会双视角 + 充实小句落地',
        en: 'Several main reasons can explain why [core theme] has gained such wide attention. First and foremost, on a personal level, it helps people build confidence and achieve long-term goals. Take [common example] as a case in point: [concrete result]. Furthermore, from a broader perspective, it meets the real needs of modern society and brings lasting benefits to the public. Without [key quality], even the brightest plans can easily fail when real challenges appear.',
        zh: '有几个主要原因可以解释为何 [核心主题] 备受关注。首先在个人层面，它帮助人们建立自信并实现长期目标。以 [常见例子] 为例：[具体结果]。此外从更广视角看，它满足现代社会需求并造福公众。缺少 [核心品质]，再好的计划遇到挑战也易落空。',
      },
      {
        label: '第三段 · 总结 + 个人与社会行动 + 展望',
        en: 'In conclusion, [core theme] plays a vital role in shaping both our personal growth and social progress. As individuals, especially young people, we should take practical steps to [good action] in our daily routine. Meanwhile, schools and communities ought to provide better guidance and create a healthy environment for [goal]. Only by working together in this way can we look forward to a brighter and more balanced future.',
        zh: '总之，[核心主题] 对个人成长与社会进步都至关重要。作为个人尤其是年轻人，我们应在日常采取切实行动去 [积极做法]。同时学校与社区应提供更好引导并营造健康环境。唯有携手努力，我们才能迎来更光明均衡的未来。',
      },
    ],
  },
  {
    id: 'tpl-big-picture-warn',
    title: '英一大作文 · 图画社会现象/问题警示底板',
    badge: '英一大作文 20分',
    scenario: '适用于手机依赖、浮躁焦虑、忽视传统、过度消费等带有警示或反思意味的图画题。',
    wordCountHint: '成文约 185–205 词',
    paragraphs: [
      {
        label: '第一段 · 描图 + 指出引人深思的现象',
        en: 'As is vividly shown in the drawing, [main scene]. Looking closely at the picture, we can see that [contrast or problem detail], with a caption reading "[caption]". Simple as the drawing appears, it reminds us of a widespread issue in modern life that deserves our close attention.',
        zh: '如图画生动所示，[主要画面]。细看可见 [问题细节]，配文写着“[配文]”。画面虽简，却提醒着我们当代生活中一个值得高度关注的普遍现象。',
      },
      {
        label: '第二段 · 原因与危害并重 + 辩证提醒',
        en: "Behind this striking trend lie two major factors that we cannot afford to ignore. On the one hand, the rapid pace of modern life and easy access to [technology / convenience] have greatly changed people's daily habits. A clear example of this can be seen in [daily life / campus], where [concrete scene]. On the other hand, if we rely too heavily on [behavior], it may quietly weaken our [ability / health / focus]. Therefore, while enjoying the convenience it brings, we should stay alert to the hidden risks behind it.",
        zh: '这一显著趋势背后有两个不容忽视的因素。一方面，快节奏生活与 [科技/便利] 唾手可得大大改变了日常习惯，在 [日常/校园] 中就有明显例子：[具体场景]。另一方面，若过度依赖 [行为]，会悄然削弱我们的 [能力/健康/专注]。因此享受便利时也须警惕隐忧。',
      },
      {
        label: '第三段 · 理性应对 + 行动呼吁',
        en: 'In conclusion, dealing with this issue wisely plays a vital role in shaping both our personal growth and social progress. As individuals, especially young people, we should take practical steps to [better habit] in our daily routine. Meanwhile, schools and communities ought to provide better guidance and create a healthy environment for [healthy goal]. Only by working together in this way can we look forward to a brighter and more balanced future.',
        zh: '总之，明智应对这一问题对个人成长与社会进步都至关重要。作为个人尤其是年轻人，应在日常采取切实行动养成 [好习惯]；同时学校与社区应加强引导、营造健康环境。唯有合力而为，方能迈向更均衡的未来。',
      },
    ],
  },
  {
    id: 'tpl-big-chart',
    title: '英一大作文 · 图表与数据趋势底板（近年新趋势必背）',
    badge: '英一大作文 20分',
    scenario: '专攻近几年考研英语一出现的表格、柱状图、折线图或图文结合题；如遇比例饼图，把第一段第 2 句换成 s5-3 即可。',
    wordCountHint: '成文约 185–210 词',
    paragraphs: [
      {
        label: '第一段 · 总述图表 + 核心数据趋势 + 点明含义',
        en: 'As is clearly shown in the [chart / table], there have been marked changes in [topic] from [year A] to [year B]. Specifically, the number of [item A] rose steadily from [data 1] to [data 2], whereas [item B] showed a slight decline. The data above clearly reflect a growing trend in modern society that deserves our close attention.',
        zh: '如图表 / 表格清晰所示，从 [年份A] 到 [年份B]，[主题] 发生了显著变化。具体而言，[项目A] 从 [数据1] 稳步升至 [数据2]，而 [项目B] 略有下降。上述数据反映出当代社会一个值得密切关注的趋势。',
      },
      {
        label: '第二段 · 拔高现象 + 原因展开 + 对比/充实小句',
        en: "This shift is not a passing fashion; instead, it reflects a deeper change in people's values. Several main reasons can explain why this trend has gained such wide attention. First and foremost, compared with [old way], [new way] is far more practical and better suited to our daily needs. Furthermore, from a broader perspective, rising living standards and easy access to [modern services / technology] have made [trend] much easier to embrace. As a result, people not only enjoy greater convenience, but also gain a stronger sense of satisfaction in daily life.",
        zh: '这一转变并非一时风尚，而是反映了人们观念的深层变化。多个主因可以解释这一趋势为何广受关注。首先与 [旧方式] 相比，[新方式] 更实用也更贴合日常需求；其次从更广视角看，生活水平提升与 [现代服务/科技] 的普及让这一趋势更易融入生活。结果人们不仅享受了便利，也获得了更强的日常满足感。',
      },
      {
        label: '第三段 · 总结趋势 + 理性引导与展望',
        en: 'In conclusion, this positive trend plays a vital role in shaping both our personal life and social progress. While enjoying the benefits it brings, we should also stay thoughtful and make wise choices in our daily routine. Meanwhile, schools and communities ought to provide better guidance and create a healthy environment to support [healthy development]. Only by working together in this way can we look forward to a brighter and more balanced future.',
        zh: '总之，这一积极趋势对个人生活与社会进步都发挥着重要作用。在享受其益处的同时，我们也应在日常保持理性并做出明智选择；同时学校和社区应提供更好引导、营造健康环境以支持良性发展。唯有共同努力，方能迎来更光明均衡的未来。',
      },
    ],
  },
]
