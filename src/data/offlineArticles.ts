import type { Article } from '../types'

function countWords(paragraphs: { en: string }[]): number {
  return paragraphs.reduce((acc, p) => acc + p.en.trim().split(/\s+/).filter(Boolean).length, 0)
}

function buildArticle(
  base: Omit<Article, 'wordCount' | 'readMinutes'>
): Article {
  const wordCount = countWords(base.paragraphs)
  return {
    ...base,
    wordCount,
    readMinutes: Math.max(2, Math.round(wordCount / 180)),
  }
}

export const OFFLINE_ARTICLES: Article[] = [
  buildArticle({
    id: 'curated-tech-ethics',
    title: 'The Algorithmic Mirror: When Predictive Models Reshape Human Agency',
    subtitle: 'Why delegating institutional judgment to opaque software quietly narrows the scope of moral responsibility.',
    source: 'curated',
    sourceName: '外刊精编 · 科技伦理',
    category: '科技伦理',
    date: '2025-11-18',
    paragraphs: [
      {
        id: 'te-p1',
        en: 'Across hospitals, courtrooms, and corporate hiring offices, predictive algorithms have moved swiftly from experimental curiosities to quiet arbiters of everyday opportunity. Proponents hail these systems as impartial instruments capable of eliminating human prejudice and processing vast datasets at unprecedented speed. Yet a growing body of empirical evidence suggests that automated scoring rarely erases bias; rather, it tends to codify historical inequities under a veneer of mathematical neutrality.',
        zh: '在医院、法庭与企业招聘部门中，预测算法已迅速从实验性的新鲜事物，演变为日常机会的幕后裁决者。支持者将这些系统盛赞为公正的工具，认为它们能够消除人为偏见，以前所未有的速度处理海量数据。然而，越来越多的实证研究表明，自动化评分很少真正抹平偏见；相反，它往往披着数学中立的外衣，将历史遗留的不平等固化下来。',
      },
      {
        id: 'te-p2',
        en: 'The root of the dilemma does not stem from malicious engineering alone, nor can it be attributed to defective code. Predictive models are trained on archives of past decisions, and those archives inevitably mirror the blind spots of the institutions that produced them. In light of this dependency, a recruiting tool designed to identify promising candidates may inadvertently penalize applicants whose career trajectories diverge from an entrenched corporate norm, thereby reproducing the very exclusion it was meant to remedy.',
        zh: '这一困境的根源并不单纯来自恶意设计，也不能归咎于代码缺陷。预测模型是在过往决策的档案上训练出来的，而这些档案不可避免地折射出原机构的盲区。鉴于这种依赖性，一款原本用于发掘潜力候选人的招聘工具，可能会无意中惩罚那些职业轨迹偏离固有企业常态的申请者，从而复制了它本欲纠正的排斥现象。',
      },
      {
        id: 'te-p3',
        en: 'Even more troubling is what sociologists describe as the subtle erosion of human accountability. When a loan officer or a clinician defers routinely to a risk score, professional judgment gives way to procedural compliance. Overturning a machine recommendation demands time, documentation, and personal exposure; accepting it requires scarcely a single keystroke. Consequently, institutions become prone to "automation complacency," a state in which human oversight exists largely on paper while substantive authority migrates to proprietary software.',
        zh: '更令人担忧的是社会学家所称的“人类问责制的悄然侵蚀”。当信贷员或临床医生习惯性地听从风险评分时，专业判断便让位于程序合规。推翻机器的建议需要耗费时间、提交书面说明并承担个人风险；而采纳建议则几乎只需轻敲一下键盘。因此，机构很容易陷入“自动化自满”——人类的监督大多流于纸面，实质性的裁量权却已悄然转移至专有软件手中。',
      },
      {
        id: 'te-p4',
        en: 'Critics remain rightly skeptical of voluntary industry pledges to build "transparent" artificial intelligence. Proprietary models are fiercely guarded as commercial assets, and even their own architects sometimes struggle to account for why a deep neural network arrived at a particular verdict. Although technical audits can expose statistical disparities after the fact, they offer at best a partial safeguard unless affected citizens hold an enforceable right to contest automated decisions.',
        zh: '批评者对科技行业自愿打造“透明”人工智能的承诺保持审慎怀疑，这不无道理。专有模型被作为核心商业资产严密保护，甚至连开发者自身有时也难以解释深度神经网络为何得出某一特定结论。尽管技术审计能在事后揭露统计偏差，但除非受影响的公民拥有可依法行使的申诉权以质疑自动决策，否则这些审计充其量只是一种局部的保障。',
      },
      {
        id: 'te-p5',
        en: 'None of this warrants a wholesale retreat from computational tools, which have undeniably yielded breakthroughs in medical imaging and fraud detection. Nonetheless, technological efficiency should by no means be pursued at the expense of civic dignity. Preserving genuine human agency requires treating algorithms not as infallible oracles, but as fallible advisors whose verdicts must remain subject to public scrutiny, intelligible explanation, and meaningful revision.',
        zh: '上述忧虑并不意味着应当全面摒弃计算工具——它们在医学影像和欺诈检测领域无疑带来了重大突破。尽管如此，技术效率绝不应以牺牲公民尊严为代价去换取。要维系真正的人类自主权，就不能将算法奉为永不犯错的神谕，而应视其为同样可能出错的顾问：它的每一项判断，都必须始终接受公众审视、提供清晰可懂的解释，并保留切实纠偏的余地。',
      },
    ],
  }),

  buildArticle({
    id: 'curated-business-econ',
    title: 'The Fragility of Frictionless Markets',
    subtitle: 'Decades of relentless optimization trimmed corporate fat, yet left global supply chains vulnerable to cascading shocks.',
    source: 'curated',
    sourceName: '外刊精编 · 商业经济',
    category: '商业经济',
    date: '2025-11-12',
    paragraphs: [
      {
        id: 'be-p1',
        en: 'For nearly four decades, the reigning orthodoxy in global business was unmistakable: eliminate inventory, compress delivery windows, and consolidate suppliers into the leanest possible network. Under this "just-in-time" creed, idle warehouses and backup factories were dismissed as costly relics of an inefficient era. Investors rewarded executives who stripped out redundancy, driving up quarterly margins while steadily narrowing the margin for error.',
        zh: '在近四十年的时间里，全球商界奉行的主流信条清晰无误：压减库存、压缩交付周期、将供应商整合为尽可能精简的网络。在这种“准时制”信条之下，闲置仓库与备用工厂被斥为低效时代的昂贵遗物。投资者嘉奖那些削减冗余的高管，在推高季度利润率的同时，也不断收窄了体系的容错空间。',
      },
      {
        id: 'be-p2',
        en: 'Recent disruptions, however, have exposed a flaw embedded at the heart of hyper-optimization. When a single semiconductor plant halts production or a maritime chokepoint closes for a fortnight, the resulting paralysis ripples across continents within days. What looked like exemplary efficiency during calm seasons turns out to be acute fragility once external turbulence strikes. Efficiency and resilience, economists increasingly acknowledge, are rarely synonymous; in many industries, they stand directly at odds with one another.',
        zh: '然而，近年来的供应链中断暴露了过度优化核心处潜藏的缺陷。当一家半导体工厂停产，或某一海运咽喉要道关闭两周，由此引发的瘫痪便会在数日内波及各大洲。在风平浪静时期看似典范的高效率，一旦遭遇外部动荡，便显露出剧烈的脆弱性。经济学家日益承认，效率与韧性很少同义；在许多行业里，二者往往处于直接张力之中。',
      },
      {
        id: 'be-p3',
        en: 'In response, multinational corporations have begun experimenting with "just-in-case" strategies—diversifying sourcing regions, holding modest buffer stocks, and investing in domestic assembly capacity. Yet translating boardroom rhetoric into durable practice has proved far more arduous than anticipated. Replicating intricate supplier ecosystems takes years of capital commitment, and consumers accustomed to bargain prices are notoriously reluctant to absorb the higher retail costs that redundancy entails.',
        zh: '作为回应，跨国企业已开始试水“以防万一”策略——分散采购区域、保留适度缓冲库存，并投资本土组装产能。然而，将董事会的口号转化为持久实践，远比预想中艰难。复制错综复杂的供应商生态需要多年的资本投入，而早已习惯低廉价格的消费者，出了名地不愿承担冗余所带来的更高零售成本。',
      },
      {
        id: 'be-p4',
        en: 'Meanwhile, fierce capital-market pressure continues to undermine long-term caution. As soon as shipping lanes clear and component prices stabilize, activist shareholders routinely press management to cut inventory buffers and resume share buybacks. Because financial rewards accrue immediately while systemic crises strike only intermittently, corporate incentives remain heavily skewed toward short-term leanness rather than structural endurance.',
        zh: '与此同时，来自资本市场的猛烈压力仍在持续削弱企业的长期审慎。一旦航运通道恢复畅通、零部件价格趋于稳定，激进股东便会照例向管理层施压，要求削减库存缓冲并重启股票回购。由于财务回报立竿见影，而系统性危机只是间歇爆发，企业的激励机制依然严重偏向短期精简，而非结构性耐力。',
      },
      {
        id: 'be-p5',
        en: 'Rebuilding durable commerce will therefore hinge on redefining what counts as prudent management. Rather than treating slack solely as waste, regulators and investors alike must learn to value spare capacity as an essential form of collective insurance. In an era marked by geopolitical friction and climatic volatility, the most competitive enterprises may no longer be those that run fastest in fair weather, but those capable of weathering the storm without breaking stride.',
        zh: '因此，重塑稳健的商业体系，关键在于重新定义何为审慎经营。无论是监管者还是投资者，都不应再将余量单纯视为浪费，而应学会将富余产能珍视为一种不可或缺的集体保险。在一个地缘摩擦与气候波动交织的时代，最具竞争力的企业或许不再是顺风时跑得最快的那批，而是能够顶住风暴而不乱阵脚的先行者。',
      },
    ],
  }),

  buildArticle({
    id: 'curated-social-psych',
    title: 'The Quiet Erosion of Solitude in an Age of Perpetual Feedback',
    subtitle: 'Constant digital connectivity promises belonging, yet it may deprive the mind of the unstructured quiet needed for independent thought.',
    source: 'curated',
    sourceName: '外刊精编 · 社会心理',
    category: '社会心理',
    date: '2025-11-05',
    paragraphs: [
      {
        id: 'sp-p1',
        en: 'For much of human history, moments of unmediated solitude were neither a luxury nor a deliberate discipline; they were simply woven into the ordinary intervals of daily life. Waiting for a train, walking along a quiet street, or sitting beside a window naturally invited the mind to wander without an audience. Today, however, such pauses have virtually vanished, filled almost reflexively by the luminous screen in one’s pocket.',
        zh: '在人类历史的大部分时间里，不受打扰的独处既非奢侈品，也非刻意的修行，而是自然编织在日常生活的普通间隙之中。候车、漫步静街、临窗而坐，都会自然地引诱思绪在没有观众的状态下自由漫游。然而时至今日，这类留白几乎已销声匿迹，往往在近乎本能的反应中，被口袋里那块发亮的屏幕填满。',
      },
      {
        id: 'sp-p2',
        en: 'Psychologists draw a sharp distinction between loneliness—the painful sensation of unwanted isolation—and solitude, the restorative freedom of being alone with one’s own thoughts. Whereas chronic loneliness takes a measurable toll on physical and emotional health, voluntary solitude serves a vital cognitive function. Free from the subtle pressure to perform, react, or conform, the mind consolidates memory, reconciles conflicting emotions, and arrives at convictions that are genuinely its own.',
        zh: '心理学家严格区分了“孤独感”与“独处”：前者是被迫孤立带来的痛苦感受，后者则是与自我思绪相伴的修复性自由。长期孤独感会对身心健康造成可量化的损耗，而主动独处却承担着至关重要的认知功能。摆脱了表现、回应或从众的微妙压力后，大脑得以整合记忆、调和冲突的情绪，并沉淀出真正属于自己的信念。',
      },
      {
        id: 'sp-p3',
        en: 'Social platforms, by contrast, operate on an architecture of perpetual feedback. Every observation can be broadcast instantly and measured within seconds through likes, shares, and terse replies. Albeit seemingly benign, this continuous evaluative loop gradually alters how individuals relate to their inner lives. Ideas are seldom allowed to ripen privately; instead, they are prematurely shaped to attract swift approval or deflect online hostility, leaving little room for tentative curiosity or intellectual humility.',
        zh: '与之形成对照的是，社交平台建立在一套持续反馈的机制之上。每一句感悟都能瞬间广播出去，并在几秒内经由点赞、转发与简短回复接受度量。这种不间断的评价循环看似无害，却在潜移默化中改变了人们与内心世界相处的方式。想法很少有机会在私密中慢慢成熟，而是过早地被塑形以博取迅速认可或规避网络敌意，几乎不再为试探性的好奇心与智识上的谦逊留出空间。',
      },
      {
        id: 'sp-p4',
        en: 'Neuroscience research adds further weight to this concern. When attention is fractured by intermittent notifications, the brain’s executive network remains locked in a reactive mode, scanning perpetually for the next minor stimulus. Even when a smartphone lies silent on a desk, studies indicate that its mere presence can modestly diminish available working memory. Over time, a habit of fleeing mild boredom may weaken our tolerance for sustained reflection and complex reading.',
        zh: '神经科学的研究为这一担忧增添了新的分量。当注意力被间歇性的通知切碎时，大脑的执行网络便始终锁定在应激模式中，不停地搜寻下一个微小刺激。研究表明，即便智能手机静默地平放在书桌上，单是它的存在本身就会在一定程度上削弱可用的工作记忆。长此以往，一遇些许无聊便急于逃避的习惯，可能会削弱我们对持久反思与复杂阅读的耐受力。',
      },
      {
        id: 'sp-p5',
        en: 'Reclaiming quiet intervals does not entail renouncing digital life or retreating to a remote cabin. It begins with recognizing that attention is a finite resource worthy of deliberate stewardship. By carving out modest pockets of device-free time—whether during a morning walk or an unhurried evening—individuals can restore the mental breathing room on which empathy, creativity, and authentic self-knowledge quietly depend.',
        zh: '重拾宁静的间隙，并不意味着要割舍数字生活或隐居偏远木屋。它的起点在于认清：注意力是一种有限的资源，值得我们审慎守护。无论是晨间散步还是不疾不徐的夜晚，只要主动留出几段远离电子设备的时光，人们便能重新找回那份精神上的呼吸空间——而同理心、创造力与真正的自我认知，恰恰静静地依附于此。',
      },
    ],
  }),

  buildArticle({
    id: 'curated-env-science',
    title: 'Rewilding the Carbon Ledger: Beyond Simple Tree-Planting',
    subtitle: 'Ecologists warn that monoculture plantations often fall short of climate promises, whereas intact ecosystems store carbon with far greater stability.',
    source: 'curated',
    sourceName: '外刊精编 · 环境科学',
    category: '环境科学',
    date: '2025-10-29',
    paragraphs: [
      {
        id: 'es-p1',
        en: 'Few climate solutions have captured the public imagination as effortlessly as mass tree-planting. Governments pledge billions of saplings, airlines invite passengers to offset flights with a small surcharge, and corporations proudly advertise newly funded woodlands in annual sustainability reports. At first glance, the arithmetic appears reassuringly straightforward: trees absorb atmospheric carbon dioxide, so planting more of them ought to cool a warming planet.',
        zh: '很少有气候解决方案能像大规模植树那样，如此轻而易举地俘获公众的想象。各国政府承诺栽种数十亿棵树苗，航空公司邀请乘客支付少量附加费以抵消航班碳排放，企业则在年度可持续发展报告中自豪地宣传新近资助的林地。乍看之下，这笔账显得令人安心地直白：树木吸收大气中的二氧化碳，因此多种树理应能让变暖的地球降温。',
      },
      {
        id: 'es-p2',
        en: 'Field ecologists, however, caution that this appealing narrative overlooks critical biological realities. A vast share of commercial offset projects rely on monoculture plantations—uniform rows of fast-growing timber species such as eucalyptus or pine—rather than diverse native forests. Although monocultures accumulate biomass rapidly in their first decade, they harbor scant biodiversity and prove acutely vulnerable to drought, pests, and wildfire. When a single blight sweeps through a uniform stand, decades of stored carbon can return to the atmosphere in a matter of weeks.',
        zh: '然而，野外生态学家警告称，这一颇具吸引力的叙事忽视了关键的生物学现实。相当大比例的商业碳抵消项目依赖单一树种人工林——整齐划一的速生用材树种（如桉树或松树）——而非多样的本土森林。尽管单一人工林在最初十年能迅速积累生物量，但其生物多样性极其贫乏，在干旱、病虫害和野火面前显得格外脆弱。一旦某种病害席卷整齐的林分，数十年封存的碳便可能在短短数周内重返大气。',
      },
      {
        id: 'es-p3',
        en: 'Worse still, poorly sited plantations can actively undermine existing carbon sinks. Grasslands, savannas, and peatlands are frequently misclassified as "degraded" or empty land simply because they lack a dense canopy. Yet ancient soils beneath native prairies and peat bogs often lock away far more carbon per hectare than young forests, and they do so below ground where flames rarely reach. Draining a peatland or plowing a meadow to install rows of trees can thereby trigger a net release of greenhouse gases rather than a reduction.',
        zh: '更糟糕的是，选址不当的人工林还可能主动破坏现有的碳汇。草原、稀树草原和泥炭地往往仅仅因为缺乏茂密树冠，就被误判为“退化土地”或荒地。然而，本土草原与泥炭沼泽下的古老土壤，每公顷封存的碳量常常远超年轻森林，且深埋地下，不易受山火波及。为栽种成排树木而排干泥炭地或翻耕草甸，反而可能引发温室气体的净排放，而非净削减。',
      },
      {
        id: 'es-p4',
        en: 'In light of these findings, conservation biologists increasingly advocate shifting focus from sheer sapling counts to ecological restoration—a practice commonly termed rewilding. Allowing native woodland to regenerate naturally around remnant forest patches requires lower expenditure and yields far richer soil fungal networks, which stabilize carbon for centuries. Crucially, intact ecosystems also provide collateral benefits that narrow carbon accounting fails to capture: they regulate regional rainfall, filter freshwater, and shelter pollinators essential to agriculture.',
        zh: '鉴于这些发现，保护生物学家日益呼吁将重心从单纯的树苗数量转向生态修复——这一做法通常被称为“再野化”。让本土林地在残存森林斑块周边自然再生，不仅成本更低，还能孕育更为丰富的土壤真菌网络，将碳稳定封存数百年。尤为关键的是，完整的生态系统还能提供狭隘碳核算难以衡量的多重收益：调节区域降水、净化淡水，并为农业所必需的授粉生物提供栖息地。',
      },
      {
        id: 'es-p5',
        en: 'Ultimately, biological restoration can serve only as a complement to rapid decarbonization, never as a license to prolong fossil-fuel extraction. As long as corporate offsets allow emitters to claim "carbon neutrality" without curbing smokestack pollution, the ledger remains fundamentally flawed. Credible climate stewardship demands both phasing out emissions at the source and respecting the intricate living systems that have quietly buffered Earth’s climate for millennia.',
        zh: '归根结底，生物修复只能作为快速脱碳的补充，绝不能沦为延长化石燃料开采的通行证。只要企业碳抵消仍允许排放方在不削减烟囱污染的情况下宣称“碳中和”，这本碳账就存在根本缺陷。可信的气候治理需要双管齐下：既从源头逐步淘汰排放，又敬畏那些数千年来默默缓冲地球气候的精密生命系统。',
      },
    ],
  }),
]
