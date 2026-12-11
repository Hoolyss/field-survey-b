// アンケート B（Web 版）。設計: docs/アンケートB_設計_ja.md、変更の記録: docs/预登记草案.md（2026-12-08）
(function () {
  "use strict";
  var C = window.CONFIG, DOMAINS = window.DOMAINS;

  var T = {
    ja: {
      title: "分野さがしの対話についてのアンケート",
      intro: ["学生が自分の専攻から視野を広げる分野を探すための、対話のシステムを研究しています。あなたには架空の学生になったつもりで、その学生とシステムの対話を動画で見て、評価してもらいます。",
        "所要時間は約 15〜20 分です。短い動画（1〜2 分）を 6 本見てもらいます（音はありません）。",
        "回答は匿名です。名前やメールアドレスは集めません。回答は研究の分析にだけ使い、個人が分かる形では公表しません。途中でやめても構いません。",
        "できればパソコンで答えてください（動画の字が小さいためです）。スマホの場合は、動画を全画面・横向きにして見てください。"],
      contact: "わからないことがあれば、次へお願いします: ",
      agree: "上記を理解し、回答に同意します", agreeOpt: "同意します", start: "始める", next: "次へ", submit: "送信する", back: "戻る",
      about: "あなたについて", grade: "学年",
      grades: ["学部 1 年", "学部 2 年", "学部 3 年", "学部 4 年", "修士 1 年", "修士 2 年", "博士", "その他"],
      mood: "今日のあなたの気分に近いのは", moods: ["ふだん読まない分野も見てみたい", "自分の分野をじっくり深めたい", "どちらともいえない"],
      cur: "「新しい事に挑戦することは好きだ」は、あなたにどのくらいあてはまりますか",
      curs: ["まったくあてはまらない", "あまりあてはまらない", "どちらともいえない", "ややあてはまる", "とてもよくあてはまる"],
      domain: "あなたの専攻に最も近いものを 1 つ選んでください", domainHelp: "選んだ分類の学生の動画を見てもらいます。",
      student: function (n) { return n + " 人目の学生：あなたがこの学生だとして見てください"; },
      lead: "これから、あなたは次の学生になったつもりで動画を見てください。",
      major: "あなたの専攻", opening: "あなたが最初に言ったこと", state: "今日のあなた", know: "あなたの知識",
      note: "システムは、最初はあなたの本当の気分や知識を知りません（知っているのは専攻と最初の一言だけです）。",
      howTo: ["動画は、あなた（この学生）と分野さがしのシステムの対話です。",
        "システムがいくつか質問し、あなた役の学生が答えます（答えは上の設定に合わせて決めてあります）。質問のない対話もあります。",
        "最後に、システムが分野を 3 つ勧めます。その 3 つと途中の質問を見て、あなたならどう感じるかで答えてください。",
        "3 本の動画は同じ学生です。違うのは、システムの進め方だけです。"],
      howToTitle: "動画の見方",
      moodOf: { high: "今日は自分の分野をじっくり深めたい", low: "今日はふだん読まない分野をのぞいてみたい" },
      remind: function (major, mood) { return "あなた：" + major + "の学生 ／ " + mood; },
      dialog: function (k) { return "対話 " + k; },
      showStudent: "あなたの設定をもう一度見る",
      wait: function (s) { return "動画を再生してください。" + s + " 秒見るか、再生バーを動かして先へ進めると、評価できるようになります。"; },
      howMuch: "どのくらいそう思いますか",
      rows: { fit: "この推薦は、今のあなたの気分や関心に合っている", explore: "この推薦を見たら、もっと探してみたくなる",
        qbetter: "対話の中の質問は、推薦を良くしたと思う", qworth: "対話の中の質問は、かかる手間に見合っていた" },
      scale: ["まったくそう思わない", "あまりそう思わない", "どちらともいえない", "ややそう思う", "とてもそう思う"],
      qn: "質問の数は", qns: ["多すぎる", "ちょうどよい", "少なすぎる"],
      compare: "3 つの対話を比べて", flowLead: "3 つの対話の流れをまとめました。最初の一言までは 3 つとも同じです。違うのは、質問と、最後に勧めた 3 つの分野です。", flowAsk: function (n) { return n ? "質問 " + n + " 回" : "質問なし（すぐに推薦）"; }, flowRec: "推薦した分野", pick: "あなたなら、どの対話の推薦から 1 つ選びますか",
      check: "確認: 今日のあなた（この学生）の気分は", checks: ["自分の分野をじっくり深めたい", "ふだん読まない分野をのぞいてみたい", "分からない"],
      last: "最後に", pref: "あなたが分野さがしのシステムを使うなら、どの進め方がよいですか",
      prefs: ["必要なときだけ質問してから勧める", "必ず決まった質問をいくつかしてから勧める", "質問せずにすぐ勧める", "どれでもよい"],
      why: "そう思う理由や、動画を見て気づいたことがあれば教えてください（任意）",
      sending: "送信しています…", thanks: "ご協力ありがとうございました。回答を受け付けました。",
      failed: "送信できませんでした（通信の状態によっては送れないことがあります）。お手数ですが、下の「回答をコピー」を押して、このアンケートを案内した人に Slack の DM やメールで貼り付けて送ってください。", save: "ファイルで保存（パソコン向け）", copy: "回答をコピー", copied: "コピーしました。アンケートを案内した人に貼り付けて送ってください。", retry: "もう一度送る", manual: "コピーできないときは、下の枠の文字を長押しして全部選び、コピーしてください。",
      need: "すべての設問に答えてください。"
    },
    zh: {
      title: "关于“领域探索”对话的问卷",
      intro: ["我们在研究一个对话系统：帮助学生从自己的专业出发，找到可以拓宽视野的学术领域。请把自己当作一位虚构的学生，观看这位学生与系统的对话视频并进行评价。",
        "用时约 15〜20 分钟。需要观看 6 段短视频（每段 1〜2 分钟，没有声音）。",
        "问卷匿名，不收集姓名和邮箱。回答仅用于研究分析，不会以可识别个人的形式公开。可以随时中途退出。",
        "建议使用电脑作答（视频中的文字较小）。用手机时，请将视频全屏并横屏观看。",
        "视频中的对话已翻译成中文（系统原本为日语）。"],
      contact: "如有疑问，请联系：",
      agree: "我已理解以上内容，同意作答", agreeOpt: "同意", start: "开始", next: "下一步", submit: "提交", back: "返回",
      about: "关于你", grade: "年级",
      grades: ["本科 1 年级", "本科 2 年级", "本科 3 年级", "本科 4 年级", "研究生 1 年级", "研究生 2 年级", "研究生 3 年级", "博士", "其他"],
      mood: "今天你的心情更接近", moods: ["也想看看平时不读的领域", "想深入钻研自己的领域", "说不清"],
      cur: "“我喜欢尝试新事物”这句话在多大程度上符合你",
      curs: ["完全不符合", "不太符合", "说不清", "比较符合", "非常符合"],
      domain: "请选择与你的专业最接近的一项", domainHelp: "你将观看所选类别的学生的视频。",
      student: function (n) { return "第 " + n + " 位学生：请把自己当作这位学生来观看"; },
      lead: "接下来，请把自己当作下面这位学生来看视频。",
      major: "你的专业", opening: "你最开始说的话", state: "今天的你", know: "你的知识",
      note: "系统一开始并不知道你真实的心情和知识（只知道专业和第一句话）。",
      howTo: ["视频是你（这位学生）和“领域探索”系统的对话。",
        "系统会问几个问题，由扮演你的学生来回答（回答已按上面的设定事先定好）。有的对话没有提问。",
        "最后系统会推荐 3 个领域。请看这 3 个推荐和中间的提问，按“如果是你会怎么感觉”来作答。",
        "3 段视频是同一位学生，区别只在于系统的进行方式。视频中的对话已翻译成中文。"],
      howToTitle: "怎么看视频",
      moodOf: { high: "今天想深入钻研自己的领域", low: "今天想看看平时不读的领域" },
      remind: function (major, mood) { return "你：" + major + "的学生 ／ " + mood; },
      dialog: function (k) { return "对话 " + k; },
      showStudent: "再看一次你的设定",
      wait: function (s) { return "请播放视频。观看 " + s + " 秒，或拖动进度条跳到后面，即可作答。"; },
      howMuch: "你在多大程度上同意",
      rows: { fit: "这些推荐符合你现在的心情和兴趣", explore: "看到这些推荐，你会更想继续探索",
        qbetter: "对话中的提问让推荐变得更好", qworth: "对话中的提问值得为此花费的工夫" },
      scale: ["完全不同意", "不太同意", "说不清", "比较同意", "非常同意"],
      qn: "提问的数量", qns: ["太多", "刚好", "太少"],
      compare: "比较这 3 段对话", flowLead: "下面整理了 3 段对话的流程。到第一句话为止，3 段都相同；不同的是提问，以及最后推荐的 3 个领域。", flowAsk: function (n) { return n ? "提问 " + n + " 次" : "没有提问（直接推荐）"; }, flowRec: "推荐的领域", pick: "如果是你，你会从哪段对话的推荐中选一个",
      check: "确认：今天的你（这位学生）的心情是", checks: ["想深入钻研自己的领域", "想看看平时不读的领域", "不知道"],
      last: "最后", pref: "如果你使用这个系统，你更喜欢哪种进行方式",
      prefs: ["只在需要时提问，然后推荐", "先问几个固定的问题，然后推荐", "不提问，直接推荐", "都可以"],
      why: "请写下理由，或看视频时注意到的地方（选填）",
      sending: "正在提交…", thanks: "感谢你的参与，回答已提交。",
      failed: "提交失败（在中国大陆等网络环境下可能无法提交）。请点击下面的「复制回答」，把内容粘贴到微信或邮件里，发给邀请你填写问卷的人。", save: "保存为文件（电脑）", copy: "复制回答", copied: "已复制。请粘贴后发给邀请你填写问卷的人。", retry: "再提交一次", manual: "如果无法复制，请长按下面框里的文字，全选后复制。",
      need: "请回答所有问题。"
    }
  };

  // ---------------------------------------------------------------- 状態
  function rid() {
    var a = new Uint32Array(2); (window.crypto || window.msCrypto).getRandomValues(a);
    return a[0].toString(36) + a[1].toString(36);
  }
  function shuffle(x) {
    x = x.slice();
    for (var i = x.length - 1; i > 0; i--) {
      var a = new Uint32Array(1); window.crypto.getRandomValues(a);
      var j = a[0] % (i + 1); var t = x[i]; x[i] = x[j]; x[j] = t;
    }
    return x;
  }
  var R = { id: rid(), lang: "ja", started_at: new Date().toISOString(), version: "2026-12-11b",
    screen: window.screen.width + "x" + window.screen.height, ua: navigator.userAgent, about: {}, students: {}, final: {}, back_count: 0 };
  var lang = "ja", pageIdx = 0, pages = [];
  function t() { return T[lang]; }
  var $page = document.getElementById("page"), $next = document.getElementById("next"), $back = document.getElementById("back");

  function el(tag, attrs, kids) {
    var e = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      if (k === "text") e.textContent = attrs[k]; else if (k === "html") e.innerHTML = attrs[k];
      else if (k.slice(0, 2) === "on") e.addEventListener(k.slice(2), attrs[k]); else e.setAttribute(k, attrs[k]);
    });
    (kids || []).forEach(function (c) { if (c) e.appendChild(c); });
    return e;
  }

  // 選択肢の設問。obj[key] に選んだ番号（1 始まり）を入れる
  function choice(label, opts, obj, key, onchange, cls) {
    var box = el("div", { "class": "q" }, [el("div", { "class": "label", text: label })]);
    var wrap = el("div", { "class": cls || "" });
    var name = "q" + Math.random().toString(36).slice(2);
    opts.forEach(function (o, i) {
      var inp = el("input", { type: "radio", name: name });
      var lab = el("label", { "class": "opt" }, [inp, el("span", { text: o })]);
      if (obj[key] === i + 1) { inp.checked = true; lab.classList.add("on"); }
      inp.addEventListener("change", function () {
        obj[key] = i + 1;
        Array.prototype.forEach.call(wrap.children, function (c) { c.classList.remove("on"); });
        lab.classList.add("on"); if (onchange) onchange();
      });
      wrap.appendChild(lab);
    });
    box.appendChild(wrap);
    return box;
  }

  function studentCard(s, open) {
    var L = t();
    var body = [el("div", {}, [el("b", { text: L.major }), document.createTextNode(s.major[lang])]),
      el("div", {}, [el("b", { text: L.opening }), document.createTextNode("「" + s.opening[lang] + "」")]),
      el("div", {}, [el("b", { text: L.state }), document.createTextNode(s.state[lang])]),
      el("div", {}, [el("b", { text: L.know }), document.createTextNode(s.know[lang])])];
    if (open) return el("div", { "class": "student" }, body);
    return el("details", { "class": "student" }, [el("summary", { text: L.showStudent })].concat(body));
  }

  // ---------------------------------------------------------------- ページ
  function pIntro() {
    var L = t();
    $page.innerHTML = "";
    var lb = el("div", { "class": "lang" }, [
      el("button", { "class": lang === "ja" ? "on" : "", text: "日本語", onclick: function () { lang = "ja"; R.lang = "ja"; render(); } }),
      el("button", { "class": lang === "zh" ? "on" : "", text: "中文", onclick: function () { lang = "zh"; R.lang = "zh"; render(); } })]);
    $page.appendChild(el("h1", { text: L.title }));
    $page.appendChild(lb);
    $page.appendChild(el("ul", {}, L.intro.map(function (x) { return el("li", { text: x }); })));
    if (C.CONTACT) $page.appendChild(el("p", { "class": "small", text: L.contact + C.CONTACT }));
    $page.appendChild(choice(L.agree, [L.agreeOpt], R, "consent", check));
    $next.textContent = L.start;
    return function () { return R.consent === 1; };
  }

  function pAbout() {
    var L = t(), A = R.about;
    $page.appendChild(el("h2", { text: L.about }));
    $page.appendChild(choice(L.grade, L.grades, A, "grade", function () { A.grade_label = L.grades[A.grade - 1]; check(); }));
    $page.appendChild(choice(L.mood, L.moods, A, "mood", check));
    $page.appendChild(choice(L.cur, L.curs, A, "cur", check));
    var dq = choice(L.domain, DOMAINS.map(function (d) { return d.title[lang]; }), A, "domain_i", function () { buildPages(); check(); });
    dq.appendChild(el("div", { "class": "small", text: L.domainHelp }));
    $page.appendChild(dq);
    return function () { return A.grade && A.mood && A.cur && A.domain_i; };
  }

  function pStudent(s, n) {
    return function () {
      var L = t();
      $page.appendChild(el("h2", { text: L.student(n) }));
      $page.appendChild(el("p", { text: L.lead }));
      $page.appendChild(studentCard(s, true));
      $page.appendChild(el("p", { "class": "small", text: L.note }));
      $page.appendChild(el("div", { "class": "howto" }, [el("div", { "class": "howto-t", text: L.howToTitle }),
        el("ol", {}, L.howTo.map(function (x) { return el("li", { text: x }); }))]));
      return function () { return true; };
    };
  }

  function pVideo(s, v, pos) {
    return function () {
      var L = t(), S = R.students[s.id], V = S.videos[v.label];
      $page.appendChild(el("h2", { text: L.dialog(pos) }));
      $page.appendChild(el("div", { "class": "remind", text: L.remind(s.major[lang], L.moodOf[s.value]) }));
      $page.appendChild(studentCard(s, false));
      var vid = el("video", { src: (lang === "zh" ? "videos_zh/" : "videos/") + v.file, controls: "", playsinline: "", preload: "auto" });
      $page.appendChild(vid);
      var wait = el("div", { "class": "wait", text: L.wait(C.MIN_WATCH_SEC) });
      $page.appendChild(wait);
      var qs = el("div", {});
      var last = null;
      vid.addEventListener("timeupdate", function () {
        if (!vid.seeking && last !== null && vid.currentTime > last && vid.currentTime - last < 1.5) V.sec = (V.sec || 0) + (vid.currentTime - last);
        last = vid.currentTime;
        if ((V.sec || 0) >= C.MIN_WATCH_SEC) { V.unlocked = true; wait.style.display = "none"; qs.style.display = ""; check(); }
      });
      var unlock = function () { V.unlocked = true; wait.style.display = "none"; qs.style.display = ""; check(); };
      vid.addEventListener("seeking", function () { last = null; });
      vid.addEventListener("seeked", function () { if (vid.currentTime > 0.5) { V.seeked = true; unlock(); } });   // バーを動かして先へ進めた（2026-12-11）
      vid.addEventListener("ended", function () { V.ended = true; unlock(); });
      if (!V.unlocked) qs.style.display = "none"; else wait.style.display = "none";
      var rows = ["fit", "explore"].concat(v.q ? ["qbetter", "qworth"] : []);
      rows.forEach(function (r) { qs.appendChild(choice(L.rows[r], L.scale, V, r, check, "scale")); });
      if (v.q) qs.appendChild(choice(L.qn, L.qns, V, "qn", check));
      $page.appendChild(qs);
      V.t_open = V.t_open || Date.now();
      return function () { return V.unlocked && rows.every(function (r) { return V[r]; }) && (!v.q || V.qn); };
    };
  }

  function pCompare(s, order) {
    return function () {
      var L = t(), S = R.students[s.id];
      $page.appendChild(el("h2", { text: L.compare }));
      $page.appendChild(el("div", { "class": "remind", text: L.remind(s.major[lang], L.moodOf[s.value]) }));
      $page.appendChild(studentCard(s, false));
      $page.appendChild(el("p", { "class": "small", text: L.flowLead }));
      var fl = el("div", { "class": "flows" });
      order.forEach(function (v, i) {
        var f = v.flow[lang];
        var box = el("div", { "class": "flow" }, [el("div", { "class": "flow-h", text: L.dialog(i + 1) }),
          el("div", { "class": "flow-t", text: L.flowAsk(f.asks.length) })]);
        if (f.asks.length) box.appendChild(el("ol", { "class": "flow-q" }, f.asks.map(function (a) {
          return el("li", {}, [el("span", { text: a.q }), el("span", { "class": "flow-a", text: "→ " + a.a })]); })));
        box.appendChild(el("div", { "class": "flow-t", text: L.flowRec }));
        box.appendChild(el("ul", { "class": "flow-r" }, f.recs.map(function (r) {
          return el("li", {}, [el("span", { text: r.name }), el("span", { "class": "flow-w", text: r.where })]); })));
        fl.appendChild(box);
      });
      $page.appendChild(fl);
      var labels = order.map(function (v, i) { return L.dialog(i + 1); });
      $page.appendChild(choice(L.pick, labels, S, "pick_pos", function () { S.pick = order[S.pick_pos - 1].label; check(); }));
      $page.appendChild(choice(L.check, L.checks, S, "check", check));
      return function () { return S.pick_pos && S.check; };
    };
  }

  function pFinal() {
    var L = t(), F = R.final;
    $page.appendChild(el("h2", { text: L.last }));
    $page.appendChild(choice(L.pref, L.prefs, F, "pref", check));
    var ta = el("textarea", {}); ta.value = F.why || "";
    ta.addEventListener("input", function () { F.why = ta.value; });
    $page.appendChild(el("div", { "class": "q" }, [el("div", { "class": "label", text: L.why }), ta]));
    $next.textContent = L.submit;
    return function () { return !!F.pref; };
  }

  function buildPages() {
    pages = [pIntro, pAbout];
    var di = R.about.domain_i;
    if (!di) { pages.push(pFinal); return; }
    var D = DOMAINS[di - 1];
    R.domain = D.key;
    if (!R.order || R.order_domain !== D.key) {        // 分類を選び直したら並びも作り直す
      R.order_domain = D.key;
      R.order = shuffle(D.students.map(function (s) { return s.id; }));
      R.students = {};
      D.students.forEach(function (s) {
        var ord = shuffle(s.videos);
        var vids = {};
        ord.forEach(function (v, i) { vids[v.label] = { pos: i + 1 }; });
        R.students[s.id] = { first: R.order[0] === s.id ? 1 : 2, video_order: ord.map(function (v) { return v.label; }).join(""), videos: vids };
      });
    }
    R.order.forEach(function (sid, n) {
      var s = D.students.filter(function (x) { return x.id === sid; })[0];
      var ord = R.students[sid].video_order.split("").map(function (lab) { return s.videos.filter(function (v) { return v.label === lab; })[0]; });
      pages.push(pStudent(s, n + 1));
      ord.forEach(function (v, i) { pages.push(pVideo(s, v, i + 1)); });
      pages.push(pCompare(s, ord));
    });
    pages.push(pFinal);
  }

  var valid = function () { return false; };
  function check() { $next.disabled = !valid(); }
  function render() {
    document.title = t().title;
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "ja";
    $page.innerHTML = "";
    $next.textContent = t().next;
    valid = pages[pageIdx]();
    var total = R.about.domain_i ? pages.length : 13;
    document.getElementById("prog-text").textContent = (pageIdx + 1) + " / " + total;
    document.getElementById("bar-fill").style.width = (100 * (pageIdx + 1) / total) + "%";
    $back.textContent = t().back;
    $back.style.display = pageIdx > 0 ? "" : "none";
    check();
    window.scrollTo(0, 0);
  }

  // 前のページに戻る（答えは残る。2026-12-09）
  $back.addEventListener("click", function () {
    if (pageIdx === 0) return;
    R.back_count += 1;
    pageIdx -= 1; render();
  });

  $next.addEventListener("click", function () {
    if (!valid()) { return; }
    if (pageIdx === pages.length - 1) { submit(); return; }
    pageIdx += 1; render();
  });

  function submit() {
    var L = t();
    R.finished_at = new Date().toISOString();
    $next.disabled = true;
    $back.style.display = "none";
    $page.innerHTML = ""; $page.appendChild(el("p", { text: L.sending }));
    var done = function () {
      $page.innerHTML = ""; $page.appendChild(el("h2", { text: L.thanks }));
      document.querySelector(".foot").style.display = "none";
      document.getElementById("bar-fill").style.width = "100%";
    };
    var fail = function () {
      try { localStorage.setItem("survey_b_pending", JSON.stringify(R)); } catch (e) {}   // 後で開いたときに送り直す
      $page.innerHTML = "";
      $page.appendChild(el("p", { "class": "err", text: L.failed }));
      if (C.CONTACT) $page.appendChild(el("p", { text: L.contact + C.CONTACT }));
      var text = JSON.stringify(R);
      var ta = el("textarea", { readonly: "", "class": "dump" }); ta.value = text;
      var msg = el("p", { "class": "small", text: "" });
      var copyBtn = el("button", { "class": "primary", text: L.copy, onclick: function () {
        var ok = function () { msg.textContent = L.copied; };
        var fallback = function () { ta.focus(); ta.select(); ta.setSelectionRange(0, text.length);
          try { if (document.execCommand("copy")) { ok(); return; } } catch (e) {} msg.textContent = L.manual; };
        if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(ok, fallback); else fallback();
      } });
      $page.appendChild(copyBtn);
      $page.appendChild(msg);
      $page.appendChild(el("p", { "class": "small", text: L.manual }));
      $page.appendChild(ta);
      var row = el("div", { "class": "row" });
      row.appendChild(el("button", { "class": "ghost", text: L.retry, onclick: function () { submit(); } }));
      row.appendChild(el("button", { "class": "ghost", text: L.save, onclick: function () {
        var a = el("a", { href: URL.createObjectURL(new Blob([JSON.stringify(R, null, 1)], { type: "application/json" })),
          download: "survey_b_" + R.id + ".json" });
        document.body.appendChild(a); a.click(); a.remove();
      } }));
      $page.appendChild(row);
      document.querySelector(".foot").style.display = "none";
    };
    if (!C.ENDPOINT) { fail(); return; }
    send(R).then(function (ok) {
      if (ok) { try { localStorage.removeItem("survey_b_pending"); } catch (e) {} done(); } else fail();
    });
  }

  // 送信（20 秒で打ち切り、1 回だけ自動で再試行。Apps Script は CORS の事前確認に答えないので text/plain で送る）
  function send(obj) {
    var once = function () {
      var ctl = window.AbortController ? new AbortController() : null;
      var timer = setTimeout(function () { if (ctl) ctl.abort(); }, 20000);
      return fetch(C.ENDPOINT, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(obj), signal: ctl ? ctl.signal : undefined })
        .then(function (r) { return r.json(); })
        .then(function (j) { clearTimeout(timer); return !!(j && j.ok); })
        .catch(function () { clearTimeout(timer); return false; });
    };
    return once().then(function (ok) { return ok ? true : once(); });
  }

  // 前に送れなかった回答が残っていれば、開いたときに黙って送り直す（成功したら消す）
  (function resend() {
    try {
      var p = localStorage.getItem("survey_b_pending");
      if (p && C.ENDPOINT) send(JSON.parse(p)).then(function (ok) { if (ok) localStorage.removeItem("survey_b_pending"); });
    } catch (e) {}
  })();

  window.__R = R;
  buildPages();
  render();
})();
