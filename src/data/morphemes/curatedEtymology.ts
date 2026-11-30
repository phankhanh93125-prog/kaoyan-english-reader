import type { EtymologyResult } from '../../types'

// Curated Oxford-style etymology breakdowns for hallmark Kaoyan & periodical words
// Ensures crystal-clear imagery for irregular, Greek-compound, or multi-affix words
export const CURATED_ETYMOLOGY: Record<string, EtymologyResult> = {
  ubiquitous: {
    word: 'ubiquitous',
    isCurated: true,
    blocks: [
      { type: 'root', text: 'ubique', label: '拉丁语词根', detail: '到处、处处（ubi 何处 + -que 任何）', origin: '拉丁语' },
      { type: 'suffix', text: '-ous', label: '性质形容词', detail: '表“充满……属性的”' },
    ],
    evolution: '拉丁语 ubique 原指“无论何处皆在”→ 加上性质词尾 → 形容某事物像空气一样无处不在、随处可见。',
    family: [
      { word: 'ubiquity', pos: 'n.', zh: '无处不在；普遍存在' },
      { word: 'pervasive', pos: 'adj.', zh: '弥漫的；无孔不入的' },
      { word: 'omnipresent', pos: 'adj.', zh: '无所不在的' },
    ],
  },
  algorithm: {
    word: 'algorithm',
    isCurated: true,
    blocks: [
      { type: 'root', text: 'al-Khwarizmi', label: '阿拉伯语人名源', detail: '9世纪波斯数学家花拉子米之名拉丁化', origin: '拉丁语' },
      { type: 'suffix', text: '-thm', label: '音变融合', detail: '受希腊语 arithmos（数字）影响定型' },
    ],
    evolution: '原指花拉子米传入欧洲的“十进制演算规则”，后演变为按步骤求解问题的“算法”。',
    family: [
      { word: 'algorithmic', pos: 'adj.', zh: '算法的；由算法驱动的' },
      { word: 'arithmetic', pos: 'n.', zh: '算术' },
      { word: 'logarithm', pos: 'n.', zh: '对数' },
    ],
  },
  unprecedented: {
    word: 'unprecedented',
    isCurated: true,
    blocks: [
      { type: 'prefix', text: 'un-', label: '否定前缀', detail: '不、未曾' },
      { type: 'prefix', text: 'pre-', label: '时间前缀', detail: '在……之前' },
      { type: 'root', text: 'ced', label: '拉丁语词根', detail: '迈步、行进', origin: '拉丁语' },
      { type: 'suffix', text: '-ented', label: '性质词尾', detail: '转为“带有先例状态的”' },
    ],
    evolution: '未曾(un-) + 在先(pre-) + 走过(ced) → 前面从未有人走过的路 → 史无前例的、前所未有的。',
    family: [
      { word: 'precede', pos: 'v.', zh: '先于；在……之前' },
      { word: 'precedent', pos: 'n.', zh: '先例；惯例' },
      { word: 'recede', pos: 'v.', zh: '退去；减弱' },
      { word: 'concede', pos: 'v.', zh: '让步；承认' },
    ],
  },
  inadvertently: {
    word: 'inadvertently',
    isCurated: true,
    blocks: [
      { type: 'prefix', text: 'in-', label: '否定前缀', detail: '不、未' },
      { type: 'prefix', text: 'ad-', label: '方向前缀', detail: '朝向' },
      { type: 'root', text: 'vert', label: '拉丁语词根', detail: '转向、转头', origin: '拉丁语' },
      { type: 'suffix', text: '-ent + -ly', label: '方式词尾', detail: '转为描述动作方式' },
    ],
    evolution: '没有(in-) + 朝目标(ad-) + 转过注意力(vert) → 未留心之际 → 无意中、不经意地。',
    family: [
      { word: 'inadvertent', pos: 'adj.', zh: '无意的；疏忽的' },
      { word: 'divert', pos: 'v.', zh: '转移；使转向' },
      { word: 'revert', pos: 'v.', zh: '恢复原状；重提' },
      { word: 'adverse', pos: 'adj.', zh: '不利的；逆向的' },
    ],
  },
  complacency: {
    word: 'complacency',
    isCurated: true,
    blocks: [
      { type: 'prefix', text: 'com-', label: '加强前缀', detail: '完全、充分' },
      { type: 'root', text: 'plac', label: '拉丁语词根', detail: '抚平水面、使欣慰满足', origin: '拉丁语' },
      { type: 'suffix', text: '-ency', label: '抽象名词', detail: '表持续的状态或倾向' },
    ],
    evolution: '完全(com-) + 感到安稳惬意(plac) → 过度自我满足而放松警惕 → 自满、掉以轻心。',
    family: [
      { word: 'complacent', pos: 'adj.', zh: '自满的；得过且过的' },
      { word: 'placate', pos: 'v.', zh: '安抚；平息' },
      { word: 'placid', pos: 'adj.', zh: '平静的；温和的' },
    ],
  },
  proprietary: {
    word: 'proprietary',
    isCurated: true,
    blocks: [
      { type: 'root', text: 'propri', label: '拉丁语词根', detail: '专属于己的、固有的', origin: '拉丁语' },
      { type: 'suffix', text: '-etary', label: '属性词尾', detail: '表“属于某种权属的”' },
    ],
    evolution: '拉丁语 proprius 意为“唯独归自己所有”→ 引申为受专利或商业机密保护的“专有的、独家的”。',
    family: [
      { word: 'property', pos: 'n.', zh: '财产；特性' },
      { word: 'appropriate', pos: 'adj./v.', zh: '恰当的；拨出占用' },
      { word: 'proprietor', pos: 'n.', zh: '所有者；业主' },
    ],
  },
  accountability: {
    word: 'accountability',
    isCurated: true,
    blocks: [
      { type: 'prefix', text: 'ac-', label: '方向前缀', detail: '朝向、归向' },
      { type: 'root', text: 'count (put)', label: '拉丁语词根', detail: '清算核账（computare）', origin: '拉丁语' },
      { type: 'suffix', text: '-ability', label: '抽象名词', detail: '表“能够承担……的属性”' },
    ],
    evolution: '能够(able) + 交出清晰账目与交代(account) → 需对后果作出解释并担责 → 问责制、责任归属。',
    family: [
      { word: 'accountable', pos: 'adj.', zh: '负有责任的；须作出交代的' },
      { word: 'account', pos: 'n./v.', zh: '账目；解释；占比' },
      { word: 'unaccountable', pos: 'adj.', zh: '难以解释的；不负责任的' },
    ],
  },
  orthodoxy: {
    word: 'orthodoxy',
    isCurated: true,
    blocks: [
      { type: 'prefix', text: 'ortho-', label: '程度前缀', detail: '笔直的、正统的' },
      { type: 'root', text: 'dox', label: '希腊语词根', detail: '观点、信念、评价', origin: '希腊语' },
      { type: 'suffix', text: '-y', label: '抽象名词', detail: '凝练为体系或状态' },
    ],
    evolution: '端正笔直的(ortho-) + 信念观念(dox) → 被公认为唯一正确的教义 → 正统观念、主流信条。',
    family: [
      { word: 'orthodox', pos: 'adj.', zh: '正统的；传统的' },
      { word: 'paradox', pos: 'n.', zh: '悖论；反常之理' },
      { word: 'unorthodox', pos: 'adj.', zh: '非正统的；另类的' },
    ],
  },
  redundancy: {
    word: 'redundancy',
    isCurated: true,
    blocks: [
      { type: 'prefix', text: 'red- (re-)', label: '方向前缀', detail: '向回、反复' },
      { type: 'root', text: 'und', label: '拉丁语词根', detail: '波浪翻涌（unda）', origin: '拉丁语' },
      { type: 'suffix', text: '-ancy', label: '抽象名词', detail: '表状态或现象' },
    ],
    evolution: '波浪(und) + 一次次漫过堤岸溢出(red-) → 超过常规所需而多出来的余量 → 冗余、富余备份（工程中可作缓冲保障）。',
    family: [
      { word: 'redundant', pos: 'adj.', zh: '多余的；被裁员的' },
      { word: 'abundant', pos: 'adj.', zh: '丰沛的；充裕的' },
      { word: 'inundate', pos: 'v.', zh: '淹没；使应接不暇' },
    ],
  },
  resilience: {
    word: 'resilience',
    isCurated: true,
    blocks: [
      { type: 'prefix', text: 're-', label: '方向前缀', detail: '向回、反弹' },
      { type: 'root', text: 'sil (sal)', label: '拉丁语词根', detail: '跃起、弹跳', origin: '拉丁语' },
      { type: 'suffix', text: '-ience', label: '抽象名词', detail: '表稳定特质或能力' },
    ],
    evolution: '受压后向回(re-) + 弹跳归位(sil) → 原指材料受压恢复原形 → 韧性、抗冲击与快速恢复力。',
    family: [
      { word: 'resilient', pos: 'adj.', zh: '有韧性的；能迅速恢复的' },
      { word: 'salient', pos: 'adj.', zh: '跳入眼帘的；显著的' },
      { word: 'result', pos: 'n.', zh: '跳出之果；结果' },
    ],
  },
  resilient: {
    word: 'resilient',
    isCurated: true,
    blocks: [
      { type: 'prefix', text: 're-', label: '方向前缀', detail: '向回、反弹' },
      { type: 'root', text: 'sil (sal)', label: '拉丁语词根', detail: '跃起、弹跳', origin: '拉丁语' },
      { type: 'suffix', text: '-ient', label: '性质形容词', detail: '表呈现某种特质的' },
    ],
    evolution: '受挤压后迅速回弹(re- + sil) → 有韧性的、经得起打击并能迅速复原的。',
    family: [
      { word: 'resilience', pos: 'n.', zh: '韧性；复原力' },
      { word: 'salient', pos: 'adj.', zh: '显著突出的' },
      { word: 'result', pos: 'n.', zh: '结果' },
    ],
  },
  undermine: {
    word: 'undermine',
    isCurated: true,
    blocks: [
      { type: 'prefix', text: 'under-', label: '空间前缀', detail: '在下方、暗中' },
      { type: 'root', text: 'mine', label: '古法语/拉丁语', detail: '挖地道、掘矿坑', origin: '古法语/拉丁语' },
    ],
    evolution: '原指攻城时在城墙下方(under-)偷偷挖掘地道(mine)使墙基坍塌 → 暗中削弱、从根基上动摇。',
    family: [
      { word: 'underlying', pos: 'adj.', zh: '潜在的；深层的' },
      { word: 'underpin', pos: 'v.', zh: '从下方支撑；巩固' },
      { word: 'underestimate', pos: 'v.', zh: '低估' },
    ],
  },
  overlook: {
    word: 'overlook',
    isCurated: true,
    blocks: [
      { type: 'prefix', text: 'over-', label: '方向前缀', detail: '从上方掠过、越过' },
      { type: 'root', text: 'look', label: '古英语词根', detail: '注视、观看', origin: '古法语/拉丁语' },
    ],
    evolution: '目光从高处掠过(over- + look) → 一面指“俯瞰”，另一面指视线滑过而未察觉 → 忽视、忽略；宽容不计。',
    family: [
      { word: 'oversight', pos: 'n.', zh: '监督；疏漏（一词两面）' },
      { word: 'overstate', pos: 'v.', zh: '夸大其词' },
      { word: 'overwhelm', pos: 'v.', zh: '淹没；压倒' },
    ],
  },
  skeptical: {
    word: 'skeptical',
    isCurated: true,
    blocks: [
      { type: 'root', text: 'skept (scop)', label: '希腊语词根', detail: '登高细察、审视思索', origin: '希腊语' },
      { type: 'suffix', text: '-ical', label: '属性形容词', detail: '表“带有某种态度的”' },
    ],
    evolution: '希腊语 skeptesthai 原意并非盲目否定，而是“停下来仔细审视”→ 引申为不轻信的、持审慎怀疑态度的。',
    family: [
      { word: 'skepticism', pos: 'n.', zh: '怀疑态度；审慎质疑' },
      { word: 'scope', pos: 'n.', zh: '视野；范围' },
      { word: 'microscope', pos: 'n.', zh: '显微镜' },
    ],
  },
  empirical: {
    word: 'empirical',
    isCurated: true,
    blocks: [
      { type: 'prefix', text: 'em- (en-)', label: '方向前缀', detail: '置于其中' },
      { type: 'root', text: 'pir (per)', label: '希腊语词根', detail: '尝试、亲身经历', origin: '希腊语' },
      { type: 'suffix', text: '-ical', label: '属性形容词', detail: '表“基于……的”' },
    ],
    evolution: '置身亲身试验之中(em- + pir) → 与纯理论推演相对 → 以观察和实验为依据的、实证的。',
    family: [
      { word: 'experience', pos: 'n.', zh: '亲身经历；经验' },
      { word: 'experiment', pos: 'n.', zh: '实验' },
      { word: 'expert', pos: 'n.', zh: '久经试炼者；专家' },
    ],
  },
  impartial: {
    word: 'impartial',
    isCurated: true,
    blocks: [
      { type: 'prefix', text: 'im-', label: '否定前缀', detail: '不、非' },
      { type: 'root', text: 'part', label: '拉丁语词根', detail: '份额、一方阵营', origin: '拉丁语' },
      { type: 'suffix', text: '-ial', label: '属性形容词', detail: '表“偏向某方的”' },
    ],
    evolution: '不(im-) + 站队某一方(part) → 不偏袒任何一方 → 公正的、不偏不倚的。',
    family: [
      { word: 'partial', pos: 'adj.', zh: '局部的；偏袒的' },
      { word: 'impartiality', pos: 'n.', zh: '公正；中立' },
      { word: 'partisan', pos: 'adj./n.', zh: '党派偏见的；死忠拥护者' },
    ],
  },
  prejudice: {
    word: 'prejudice',
    isCurated: true,
    blocks: [
      { type: 'prefix', text: 'pre-', label: '时间前缀', detail: '预先、尚未查明之前' },
      { type: 'root', text: 'jud (jur)', label: '拉丁语词根', detail: '法度裁断', origin: '拉丁语' },
      { type: 'suffix', text: '-ice', label: '抽象名词', detail: '表行为或心理状态' },
    ],
    evolution: '事实尚未呈现之前(pre-) + 就已定案裁决(jud) → 先入为主的成见 → 偏见、损害。',
    family: [
      { word: 'judgment', pos: 'n.', zh: '判断力；裁决' },
      { word: 'judicial', pos: 'adj.', zh: '司法的；公正审慎的' },
      { word: 'justify', pos: 'v.', zh: '证明合理' },
    ],
  },
  inequity: {
    word: 'inequity',
    isCurated: true,
    blocks: [
      { type: 'prefix', text: 'in-', label: '否定前缀', detail: '不、失衡' },
      { type: 'root', text: 'equ', label: '拉丁语词根', detail: '天平拉平、均等', origin: '拉丁语' },
      { type: 'suffix', text: '-ity', label: '抽象名词', detail: '表抽象属性或状态' },
    ],
    evolution: '天平不再水平(in- + equ) → 结构性的不公与失衡 → 不平等、不公正。',
    family: [
      { word: 'equity', pos: 'n.', zh: '公平；股权' },
      { word: 'adequate', pos: 'adj.', zh: '充足的' },
      { word: 'equilibrium', pos: 'n.', zh: '均衡状态' },
    ],
  },
  trajectory: {
    word: 'trajectory',
    isCurated: true,
    blocks: [
      { type: 'prefix', text: 'tra- (trans-)', label: '方向前缀', detail: '跨越、横穿空间' },
      { type: 'root', text: 'ject', label: '拉丁语词根', detail: '抛掷、投射', origin: '拉丁语' },
      { type: 'suffix', text: '-ory', label: '抽象名词', detail: '表路径或场所' },
    ],
    evolution: '物体被抛掷出去(ject) + 划过空中跨越空间(tra-) → 抛物线弹道 → 引申为人生或趋势的“发展轨迹”。',
    family: [
      { word: 'project', pos: 'v./n.', zh: '投射；预测；项目' },
      { word: 'subject', pos: 'adj./n.', zh: '受制于；主题' },
      { word: 'reject', pos: 'v.', zh: '抛回；拒绝' },
    ],
  },
  infallible: {
    word: 'infallible',
    isCurated: true,
    blocks: [
      { type: 'prefix', text: 'in-', label: '否定前缀', detail: '绝不' },
      { type: 'root', text: 'fall', label: '拉丁语词根', detail: '绊倒、出错、欺瞒', origin: '拉丁语' },
      { type: 'suffix', text: '-ible', label: '性质形容词', detail: '表“可能……的”' },
    ],
    evolution: '绝不(in-) + 可能绊倒失误(fall-ible) → 永不犯错的、绝对可靠的。',
    family: [
      { word: 'fallible', pos: 'adj.', zh: '会犯错的；难免失误的' },
      { word: 'fallacy', pos: 'n.', zh: '谬误' },
      { word: 'false', pos: 'adj.', zh: '虚假的' },
    ],
  },
  scrutiny: {
    word: 'scrutiny',
    isCurated: true,
    blocks: [
      { type: 'root', text: 'scrut', label: '拉丁语词根', detail: '在废墟碎布中逐一翻检（scruta）', origin: '拉丁语' },
      { type: 'suffix', text: '-iny', label: '抽象名词', detail: '表行为过程' },
    ],
    evolution: '拉丁语 scrutari 原指“翻捡碎物不放过任何细节”→ 演变为极其细致严格的审查与公众审视。',
    family: [
      { word: 'scrutinize', pos: 'v.', zh: '仔细审查；细查' },
      { word: 'inscrutable', pos: 'adj.', zh: '难以捉摸的；高深莫测的' },
    ],
  },
  synonymous: {
    word: 'synonymous',
    isCurated: true,
    blocks: [
      { type: 'prefix', text: 'syn-', label: '关系前缀', detail: '共同、同一' },
      { type: 'root', text: 'onym (nom)', label: '希腊语词根', detail: '名字、称呼', origin: '希腊语' },
      { type: 'suffix', text: '-ous', label: '性质形容词', detail: '表具有该属性的' },
    ],
    evolution: '共用同一个名字(syn- + onym) → 含义相通或密不可分 → 同义的、等同于……的。',
    family: [
      { word: 'synonym', pos: 'n.', zh: '近义词' },
      { word: 'anonymous', pos: 'adj.', zh: '匿名的（无名）' },
      { word: 'autonomy', pos: 'n.', zh: '自主权（自我立法）' },
    ],
  },
  monoculture: {
    word: 'monoculture',
    isCurated: true,
    blocks: [
      { type: 'prefix', text: 'mono-', label: '数量前缀', detail: '单一、唯一' },
      { type: 'root', text: 'cult', label: '拉丁语词根', detail: '翻土耕作、培育', origin: '拉丁语' },
      { type: 'suffix', text: '-ure', label: '抽象名词', detail: '表耕作方式或体系' },
    ],
    evolution: '只耕种单一品种(mono- + cult) → 生态学中指单一树种/单一作物种植，常因缺乏多样性而脆弱。',
    family: [
      { word: 'cultivate', pos: 'v.', zh: '耕作；培养' },
      { word: 'agriculture', pos: 'n.', zh: '农业' },
      { word: 'monopoly', pos: 'n.', zh: '垄断（单一售卖）' },
    ],
  },
  biodiversity: {
    word: 'biodiversity',
    isCurated: true,
    blocks: [
      { type: 'prefix', text: 'bio-', label: '关系前缀', detail: '生命、生物' },
      { type: 'prefix', text: 'di-', label: '方向前缀', detail: '分开、朝向不同方向' },
      { type: 'root', text: 'vers (vert)', label: '拉丁语词根', detail: '转向、演化方向', origin: '拉丁语' },
      { type: 'suffix', text: '-ity', label: '抽象名词', detail: '表抽象属性' },
    ],
    evolution: '生命体(bio-) + 朝不同方向分化演化(di- + vers) → 生物多样性。',
    family: [
      { word: 'diverse', pos: 'adj.', zh: '多样的' },
      { word: 'diversify', pos: 'v.', zh: '使多元化' },
      { word: 'biomass', pos: 'n.', zh: '生物量' },
    ],
  },
  decarbonization: {
    word: 'decarbonization',
    isCurated: true,
    blocks: [
      { type: 'prefix', text: 'de-', label: '方向前缀', detail: '去除、剥离' },
      { type: 'root', text: 'carbon', label: '拉丁语词根', detail: '木炭、碳元素（carbo）', origin: '拉丁语' },
      { type: 'suffix', text: '-ization', label: '抽象名词', detail: '表“系统推进……的过程”' },
    ],
    evolution: '剥离去除(de-) + 碳排放(carbon) + 进程(-ization) → 能源与产业体系的全面脱碳。',
    family: [
      { word: 'carbon', pos: 'n.', zh: '碳；碳排放' },
      { word: 'degrade', pos: 'v.', zh: '退化；降级' },
      { word: 'deplete', pos: 'v.', zh: '耗尽' },
    ],
  },
  solitude: {
    word: 'solitude',
    isCurated: true,
    blocks: [
      { type: 'root', text: 'sol', label: '拉丁语词根', detail: '独自一人、唯一', origin: '拉丁语' },
      { type: 'suffix', text: '-itude', label: '抽象名词', detail: '表心境或持续状态' },
    ],
    evolution: '独自一人(sol) + 心境状态(-itude) → 不同于痛苦的孤独(loneliness)，常指主动、修复性的“独处”。',
    family: [
      { word: 'solely', pos: 'adv.', zh: '仅仅；单纯地' },
      { word: 'isolated', pos: 'adj.', zh: '孤立的' },
      { word: 'consolidate', pos: 'v.', zh: '整合；巩固' },
    ],
  },
  reconcile: {
    word: 'reconcile',
    isCurated: true,
    blocks: [
      { type: 'prefix', text: 're-', label: '方向前缀', detail: '再次、向回' },
      { type: 'prefix', text: 'con-', label: '关系前缀', detail: '共同、汇合' },
      { type: 'root', text: 'cil (cal)', label: '拉丁语词根', detail: '呼唤聚集', origin: '拉丁语' },
    ],
    evolution: '再次(re-) + 唤回聚到一处(con- + cal) → 化解裂痕重归于好 → 调和、使一致、接受现实。',
    family: [
      { word: 'reconciliation', pos: 'n.', zh: '和解；调和' },
      { word: 'council', pos: 'n.', zh: '议会；委员会' },
      { word: 'conciliatory', pos: 'adj.', zh: '安抚性的；调解的' },
    ],
  },
  perpetual: {
    word: 'perpetual',
    isCurated: true,
    blocks: [
      { type: 'prefix', text: 'per-', label: '方向前缀', detail: '穿透、自始至终' },
      { type: 'root', text: 'pet', label: '拉丁语词根', detail: '冲向、追寻前行', origin: '拉丁语' },
      { type: 'suffix', text: '-ual', label: '属性形容词', detail: '表持续性质的' },
    ],
    evolution: '从头到尾(per-) + 不停向前奔赴(pet) → 永不中断 → 持续不断的、永恒的。',
    family: [
      { word: 'perpetuate', pos: 'v.', zh: '使长期延续' },
      { word: 'compete', pos: 'v.', zh: '共同追逐；竞争' },
      { word: 'impetus', pos: 'n.', zh: '推动力' },
    ],
  },
  intermittent: {
    word: 'intermittent',
    isCurated: true,
    blocks: [
      { type: 'prefix', text: 'inter-', label: '空间前缀', detail: '在……之间、间隔' },
      { type: 'root', text: 'mit', label: '拉丁语词根', detail: '送出、放开', origin: '拉丁语' },
      { type: 'suffix', text: '-ent', label: '性质形容词', detail: '表呈现某种状态的' },
    ],
    evolution: '在中间(inter-) + 时而放开停顿(mit) → 停停走走、断断续续 → 间歇性的。',
    family: [
      { word: 'intermittently', pos: 'adv.', zh: '间歇性地' },
      { word: 'emit', pos: 'v.', zh: '排放；发出' },
      { word: 'transmit', pos: 'v.', zh: '传输' },
    ],
  },
  stewardship: {
    word: 'stewardship',
    isCurated: true,
    blocks: [
      { type: 'root', text: 'steward', label: '古英语合成源', detail: '家宅看守人（stig 厅堂 + weard 看护）', origin: '古法语/拉丁语' },
      { type: 'suffix', text: '-ship', label: '抽象名词', detail: '表职责、身份或管理技艺' },
    ],
    evolution: '原指替主人尽心照看庄园的大管家 → 现代外刊高频用于生态、注意力和资源的“审慎守护与治理”。',
    family: [
      { word: 'steward', pos: 'n.', zh: '管理者；守护者' },
      { word: 'ward', pos: 'n.', zh: '看护；选区' },
      { word: 'safeguard', pos: 'n./v.', zh: '保障措施；保护' },
    ],
  },
  collateral: {
    word: 'collateral',
    isCurated: true,
    blocks: [
      { type: 'prefix', text: 'col- (com-)', label: '关系前缀', detail: '共同、并行' },
      { type: 'root', text: 'later', label: '拉丁语词根', detail: '侧面、一侧（latus）', origin: '拉丁语' },
      { type: 'suffix', text: '-al', label: '属性形容词', detail: '表“处于并列关系的”' },
    ],
    evolution: '并排在侧翼同行(col- + later) → 顺带伴随产生的 → 附带的、间接的；金融中指并列担保的“抵押品”。',
    family: [
      { word: 'bilateral', pos: 'adj.', zh: '双边的' },
      { word: 'unilateral', pos: 'adj.', zh: '单方面的' },
      { word: 'multilateral', pos: 'adj.', zh: '多边的' },
    ],
  },
  prudent: {
    word: 'prudent',
    isCurated: true,
    blocks: [
      { type: 'prefix', text: 'pro-', label: '时间前缀', detail: '提前、向前' },
      { type: 'root', text: 'vid (ud)', label: '拉丁语词根', detail: '看见（providens 缩合）', origin: '拉丁语' },
      { type: 'suffix', text: '-ent', label: '性质形容词', detail: '表具备该品格的' },
    ],
    evolution: '由拉丁语 providens（提前看见未来风险）缩合而来 → 深谋远虑、审慎稳健的。',
    family: [
      { word: 'prudence', pos: 'n.', zh: '审慎；远见' },
      { word: 'provide', pos: 'v.', zh: '预先准备；提供' },
      { word: 'evidence', pos: 'n.', zh: '清晰可见之物；证据' },
    ],
  },
  verdict: {
    word: 'verdict',
    isCurated: true,
    blocks: [
      { type: 'root', text: 'ver', label: '拉丁语词根', detail: '真实无伪（verus）', origin: '拉丁语' },
      { type: 'root', text: 'dict', label: '拉丁语词根', detail: '宣说、判定', origin: '拉丁语' },
    ],
    evolution: '道出(dict) + 真相(ver) → 原指陪审团宣布的真实裁断 → 裁决、最终定论。',
    family: [
      { word: 'verify', pos: 'v.', zh: '核实；查证' },
      { word: 'predict', pos: 'v.', zh: '预先说出；预测' },
      { word: 'contradict', pos: 'v.', zh: '反驳；矛盾' },
    ],
  },
  consolidate: {
    word: 'consolidate',
    isCurated: true,
    blocks: [
      { type: 'prefix', text: 'con-', label: '关系前缀', detail: '共同、聚拢' },
      { type: 'root', text: 'solid', label: '拉丁语词根', detail: '坚实整块（solidus）', origin: '拉丁语' },
      { type: 'suffix', text: '-ate', label: '动作词', detail: '表“使成为……”' },
    ],
    evolution: '把分散各处聚拢(con-) + 铸成坚实一整块(solid) → 整合（供应链/记忆）、巩固（地位）。',
    family: [
      { word: 'solidarity', pos: 'n.', zh: '团结一致' },
      { word: 'solid', pos: 'adj.', zh: '坚实的；可靠的' },
      { word: 'consolidation', pos: 'n.', zh: '整合；巩固' },
    ],
  },
  warrant: {
    word: 'warrant',
    isCurated: true,
    blocks: [
      { type: 'root', text: 'war (guar)', label: '古法语/拉丁语', detail: '守护、担保（与 guarantee 同源）', origin: '古法语/拉丁语' },
      { type: 'suffix', text: '-ant', label: '名词/动作源', detail: '担保者、正当凭证' },
    ],
    evolution: '原指充当保护与担保的凭证 → 考研高频作动作词：提供充分理由证明合理 → 使……正当、值得。',
    family: [
      { word: 'unwarranted', pos: 'adj.', zh: '缺乏依据的；不必要的' },
      { word: 'warranty', pos: 'n.', zh: '保修；担保' },
      { word: 'guarantee', pos: 'n./v.', zh: '保证；担保' },
    ],
  },
  dubious: {
    word: 'dubious',
    isCurated: true,
    blocks: [
      { type: 'root', text: 'du (bi)', label: '拉丁语词根', detail: '二、两头摇摆（与 doubt 同源）', origin: '拉丁语' },
      { type: 'suffix', text: '-ious', label: '性质形容词', detail: '表充满该状态的' },
    ],
    evolution: '站在岔路口在两种可能(du)之间摇摆不定 → 令人存疑的、靠不住的。',
    family: [
      { word: 'doubt', pos: 'n./v.', zh: '怀疑' },
      { word: 'dual', pos: 'adj.', zh: '双重的' },
      { word: 'undoubtedly', pos: 'adv.', zh: '毫无疑问地' },
    ],
  },
}
