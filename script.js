(function () {
  const promptInput = document.getElementById("prompt");
  const labPrompt = document.getElementById("lab-prompt");
  const heroForm = document.getElementById("hero-form");
  const labForm = document.getElementById("lab-form");
  const signalText = document.getElementById("signal-text");
  const statusEl = document.getElementById("status");
  const cycleEl = document.getElementById("cycle");
  const seedEl = document.getElementById("seed");
  const idle = document.getElementById("concept-idle");
  const body = document.getElementById("concept-body");
  const scan = document.getElementById("concept-scan");
  const nameEl = document.getElementById("product-name");
  const problemEl = document.getElementById("user-problem");
  const solutionEl = document.getElementById("solution");
  const keywordsEl = document.getElementById("keywords");
  const sceneEl = document.getElementById("scene");
  const footEl = document.getElementById("concept-foot");

  let cycle = 0;

  const library = [
    {
      keys: ["老人", "独居", "安全", "跌倒", "看护", "养老"],
      concepts: [
        {
          name: "守护舱",
          problem: "独居老人发生突发情况时，家人无法及时发现。",
          solution: "通过环境感知、异常行为识别和远程提醒，为独居老人提供低打扰的安全守护。",
          keywords: "无感交互 / 极简 / 智能感知 / 人性化",
          scene: "独居住宅"
        },
        {
          name: "安栖灯",
          problem: "夜间起夜时光线突兀，既容易跌倒，也会打断睡眠节奏。",
          solution: "沿动线铺开柔和引导光，只在脚步出现时亮起，并把异常停留同步给家人。",
          keywords: "低照度 / 路径引导 / 远程安心 / 家居融合",
          scene: "卧室与走廊"
        }
      ]
    },
    {
      keys: ["厨房", "做饭", "小户型", "收纳", "烹饪"],
      concepts: [
        {
          name: "叠序台",
          problem: "小厨房里备餐、烹饪、收纳挤在同一平面，工具找不到固定位置。",
          solution: "用可折叠层级把洗切煮分成清晰仪式，热区与洁区自动归位。",
          keywords: "嵌套结构 / 热区逻辑 / 一体收纳 / 日常仪式",
          scene: "紧凑公寓厨房"
        },
        {
          name: "余温匣",
          problem: "做饭被打断后，食物迅速失温，二次加热又破坏口感。",
          solution: "以材料蓄热替代持续加热，让短暂停顿不再毁掉一餐。",
          keywords: "蓄热材料 / 静音 / 低能耗 / 桌面尺度",
          scene: "家庭餐桌旁"
        }
      ]
    },
    {
      keys: ["通勤", "地铁", "骑行", "出行", "背包"],
      concepts: [
        {
          name: "末公里夹",
          problem: "城市通勤最后十米：解锁、收纳、付款、赶路，双手永远不够用。",
          solution: "把高频物件收进一次磁吸动作，让雨天和拥挤中仍能单手完成切换。",
          keywords: "单手操作 / 城市灰调 / 防水结构 / 模块磁吸",
          scene: "地铁出站与共享单车点"
        }
      ]
    },
    {
      keys: ["护士", "医院", "夜班", "医护", "护理"],
      concepts: [
        {
          name: "夜航夹",
          problem: "夜班护理中，关键小物件在低光环境下不断失踪，打断无菌流程。",
          solution: "用一处固定归位和温暖边缘光，让工具在忙碌双手之间始终可被摸到。",
          keywords: "单手抓取 / 低光可读 / 抗菌表面 / 安静提示",
          scene: "夜间护理站与病房"
        }
      ]
    },
    {
      keys: ["睡眠", "灯光", "熬夜", "失眠", "书桌"],
      concepts: [
        {
          name: "薄暮面",
          problem: "台灯不是把房间照得过亮，就是在纸面上突然熄灭，眼睛没有过渡。",
          solution: "把光线做成可旋转的温度平面，让工作与入睡共用同一件器物。",
          keywords: "纸感扩散 / 色温旋转 / 隐匿光源 / 共享空间",
          scene: "书桌与床侧"
        }
      ]
    },
    {
      keys: ["儿童", "学习", "玩具", "亲子"],
      concepts: [
        {
          name: "初回路",
          problem: "玩具要么过度刺激，要么很快失去生命，很难陪伴孩子一起长大。",
          solution: "用可组装的诚实材料和磁力节点，让玩耍变成无需说明书的建造。",
          keywords: "可生长 / 诚实材料 / 无屏幕 / 家具级完成度",
          scene: "家庭客厅地面"
        }
      ]
    }
  ];

  const fallback = [
    {
      name: "余隙器",
      problem: "日常动作被拆成许多笨拙步骤，时间和注意力都在缝隙里漏掉。",
      solution: "把被忽略的临时方案收成一次从容手势，用更少零件完成更完整的仪式。",
      keywords: "减少步骤 / 静音反馈 / 材料老化 / 单一轮廓",
      scene: "居家与随身场景"
    },
    {
      name: "微焰匣",
      problem: "产品堆在桌上却没有被真正使用，因为它没有进入用户的生活节奏。",
      solution: "只在接触瞬间给出温度与光，其余时间隐入环境，成为可被忽略的陪伴。",
      keywords: "低存在感 / 接触唤醒 / 金属与雾面 / 实验室气质",
      scene: "桌面与床头"
    },
    {
      name: "回声环",
      problem: "提醒总在最不合适的时刻出现，打断正在进行的专注或休息。",
      solution: "用触觉与环境光代替声音警报，让信息贴着身体边缘到来。",
      keywords: "无声提示 / 可穿戴 / 克制界面 / 身体尺度",
      scene: "工作与通勤途中"
    }
  ];

  function hashString(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i += 1) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function mulberry32(a) {
    return function () {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function pick(rand, list) {
    return list[Math.floor(rand() * list.length)];
  }

  function matchGroup(text) {
    return library.find(function (group) {
      return group.keys.some(function (key) {
        return text.indexOf(key) !== -1;
      });
    });
  }

  function forgeConcept(raw) {
    const text = raw.trim() || "尚未命名的生活摩擦";
    cycle += 1;
    const seed = (hashString(text + ":" + Date.now()) % 9000) + 1000;
    const rand = mulberry32(seed);
    const group = matchGroup(text);
    const pool = group ? group.concepts : fallback;
    const item = pick(rand, pool);

    return {
      text: text,
      seed: seed,
      cycle: cycle,
      name: item.name,
      problem: item.problem,
      solution: item.solution,
      keywords: item.keywords,
      scene: item.scene
    };
  }

  function revealConcept(concept) {
    idle.classList.add("hidden");
    scan.classList.add("hidden");
    body.classList.remove("hidden");
    nameEl.textContent = concept.name;
    problemEl.textContent = concept.problem;
    solutionEl.textContent = concept.solution;
    keywordsEl.textContent = concept.keywords;
    sceneEl.textContent = concept.scene;
    footEl.textContent = "概念轮次 " + String(concept.cycle).padStart(3, "0") + "  ·  草案编号 " + concept.seed;
    signalText.textContent = concept.text;
    cycleEl.textContent = String(concept.cycle).padStart(3, "0");
    seedEl.textContent = String(concept.seed);
    statusEl.textContent = "已生成";
  }

  function runGenerate(raw) {
    const concept = forgeConcept(raw);
    promptInput.value = concept.text;
    labPrompt.value = concept.text;
    document.getElementById("generator").scrollIntoView({ behavior: "smooth", block: "start" });
    body.classList.add("hidden");
    idle.classList.add("hidden");
    scan.classList.remove("hidden");
    statusEl.textContent = "生成中";
    signalText.textContent = concept.text;
    cycleEl.textContent = String(concept.cycle).padStart(3, "0");
    seedEl.textContent = "····";

    window.setTimeout(function () {
      revealConcept(concept);
    }, 1100);
  }

  heroForm.addEventListener("submit", function (event) {
    event.preventDefault();
    runGenerate(promptInput.value);
  });

  labForm.addEventListener("submit", function (event) {
    event.preventDefault();
    runGenerate(labPrompt.value);
  });

  const reveals = document.querySelectorAll("[data-reveal]");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );
    reveals.forEach(function (el) {
      io.observe(el);
    });
  } else {
    reveals.forEach(function (el) {
      el.classList.add("in");
    });
  }

  const canvas = document.getElementById("field");
  const ctx = canvas.getContext("2d");
  const sparks = [];

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function spawnSpark() {
    return {
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.6 + 0.3,
      v: Math.random() * 0.25 + 0.05,
      a: Math.random() * 0.45 + 0.08,
      hue: Math.random() > 0.75 ? "255,176,112" : "196,160,122"
    };
  }

  function initSparks() {
    sparks.length = 0;
    for (let i = 0; i < 70; i += 1) sparks.push(spawnSpark());
  }

  function tick() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    sparks.forEach(function (s) {
      s.y -= s.v;
      if (s.y < -4) {
        s.y = canvas.height + 4;
        s.x = Math.random() * canvas.width;
      }
      ctx.beginPath();
      ctx.fillStyle = "rgba(" + s.hue + "," + s.a + ")";
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    });
    requestAnimationFrame(tick);
  }

  resize();
  initSparks();
  tick();
  window.addEventListener("resize", function () {
    resize();
    initSparks();
  });
})();
