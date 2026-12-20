// Decision Simulator prototype engine. RULE-BASED for the mockup only.
// The real version: AI limited to official texts + approved DBH content, every line cited, legal review.
// All tool wording here is NEW and needs DBH + legal approval.
window.SIM = (function () {
  const K = {
    personal: ["متقدم","المتقدمين","متقدمين","مرشح","مرشحين","عميل","عملاء","مرضى","مريض","موظف","موظفين","بيانات","جوال","هوية","مستفيد","مستفيدين","applicant","candidate","customer","client","patient","employee","personal","user data","users"],
    health: ["مرضى","مريض","صحي","صحية","مستشفى","مستشفيات","طبي","طبية","عيادة","patient","health","hospital","medical","clinic"],
    finance: ["بنك","بنوك","مصرف","مصرفي","مدفوعات","تمويل","ائتمان","bank","banking","payment","credit","lending","fintech"],
    gov: ["حكومي","حكومية","وزارة","هيئة حكومية","بنية تحتية حساسة","بنى تحتية","government","ministry","public sector","critical infrastructure"],
    ai: ["ذكاء اصطناعي","الذكاء الاصطناعي","نموذج لغوي","روبوت محادثة","شات بوت","مساعد ذكي","مساعد","تعلم آلي","AI","artificial intelligence","chatbot","assistant","machine learning","model","LLM"],
    cloud: ["سحابة","سحابي","سحابية","مزود","مزوّد","خارجي","منصة خارجية","SaaS","cloud","vendor","provider","third party","third-party","hosted"],
    abroad: ["خارج المملكة","خارج السعودية","دولي","أوروبا","أمريكا","الخارج","abroad","outside the kingdom","outside saudi","international","overseas","EU","US-based"],
    inside: ["داخل المملكة","في السعودية","محلي","inside the kingdom","in saudi","local","in-kingdom"],
    integrate: ["ربط","نربط","تكامل","أنظمة","النظام","integrat","connect","core system","ERP","CRM"],
    decide: ["توظيف","تعيين","قبول","رفض","تقييم المتقدمين","تسعير","hiring","recruit","approve","reject","scoring","eligibility","pricing"],
    public: ["العملاء","يرد على","خدمة العملاء","الجمهور","customer service","customers","public","citizens","المواطنين"]
  };
  const has = (t, list) => list.some(w => t.includes(w.toLowerCase()));
  const months = t => { const m = t.match(/(\d+)\s*(شهر|أشهر|شهور|month)/); return m ? +m[1] : null; };


  // Citation texts: plain summaries for the mockup. The real site shows the official text.
  const P = "نظام حماية البيانات الشخصية";
  const REF = {
    a1: { ar: [P + " · المادة 1", "تعرّف البيانات الحساسة، ومنها البيانات الصحية."], en: ["PDPL · Art. 1", "Defines sensitive data, which includes health data."] },
    a5: { ar: [P + " · المادتان 5، 6", "لا يجوز استخدام البيانات الشخصية إلا بموافقة صاحبها، أو في حالات يحددها النظام."], en: ["PDPL · Arts. 5–6", "Personal data may be used only with the person's consent, or in cases the law sets out."] },
    a13: { ar: [P + " · المادة 13", "عند جمع البيانات يجب إخبار صاحبها بالغرض، والسبب النظامي، ومن يجمعها، ومن ستُشارك معه."], en: ["PDPL · Art. 13", "When collecting data, tell the person the purpose, the legal basis, who is collecting it and who it will be shared with."] },
    a8: { ar: [P + " · المادة 8، ولائحته التنفيذية · المادة 17", "عند الاستعانة بجهة تعالج البيانات نيابة عنك، يجب اختيار جهة تقدم ضمانات كافية، ومتابعة التزامها."], en: ["PDPL · Art. 8, and IR · Art. 17", "If another party processes data for you, choose one with adequate guarantees and monitor it."] },
    a29: { ar: [P + " · المادة 29 ولائحة النقل", "نقل البيانات إلى خارج المملكة له شروط وضمانات تحددها اللائحة."], en: ["PDPL · Art. 29 and Transfer Regulation", "Sending data outside the Kingdom has conditions and safeguards set by regulation."] },
    a22: { ar: [P + " · المادة 22", "قبل تقديم منتج أو خدمة للعموم تعالج بيانات شخصية، يجب تقويم آثار هذه المعالجة بحسب طبيعة النشاط."], en: ["PDPL · Art. 22", "Before offering a product or service to the public that processes personal data, assess the impact of that processing according to the nature of the activity."] },
    sdaia: { ar: ["إطار سدايا لإدارة مخاطر الذكاء الاصطناعي", "تُحسب المخاطرة بضرب احتمال حدوث الضرر (من 1 إلى 4) في حجم أثره (من 1 إلى 4)، فتكون النتيجة من 1 إلى 16. تُطابق المستويات مع النشرة الرسمية."], en: ["SDAIA AI Risk Management Framework", "Risk is the likelihood of harm (1 to 4) times its impact (1 to 4), giving 1 to 16. Levels to be matched to the official publication."] },
    ecc: { ar: ["الضوابط الأساسية للأمن السيبراني ECC-2:2024", "ضوابط من الهيئة الوطنية للأمن السيبراني، منها حماية الأنظمة، والتعامل مع الأطراف الخارجية والحوسبة السحابية."], en: ["NCA Essential Cybersecurity Controls ECC-2:2024", "National Cybersecurity Authority controls, including systems protection, third parties and cloud computing."] },
    ncnicc: { ar: ["ضوابط الأمن السيبراني لجهات القطاع الخاص NCNICC-1:2025", "ضوابط من الهيئة الوطنية للأمن السيبراني للشركات الخاصة التي لا تملك بنى تحتية حساسة، مقسمة إلى فئتين حسب حجم الشركة."], en: ["NCA Non-CNI Private Sector Cybersecurity Controls NCNICC-1:2025", "National Cybersecurity Authority controls for private companies that do not run critical infrastructure, in two categories by company size."] },
    sec: { ar: ["متطلبات الجهة المنظمة للقطاع", "متطلبات تصدرها الجهة المنظمة لكل قطاع، وتُراجع مع فريق ديجتال بزنس هاوس."], en: ["Sector regulator requirements", "Requirements set by each sector's regulator, reviewed with the Digital Business House team."] }
  };

  const S = {
    ar: {
      steps: ["قراءة القرار", "معرفة من سيتأثر بالقرار", "مراجعة الأنظمة السعودية ذات العلاقة", "تقدير مستوى المخاطرة", "تجهيز الخطوات المقترحة"],
      center: "قرارك",
      pdplT: "البيانات الشخصية", aiT: "الذكاء الاصطناعي", cyT: "الأمن السيبراني", secT: "متطلبات القطاع",
      L: {
        personal: "قرارك يستخدم معلومات تدل على أشخاص، مثل الاسم أو رقم الجوال. تحتاج سببًا يسمح به النظام لاستخدامها، ويجب أن تخبر أصحابها بذلك بوضوح.",
        health: "قرارك يستخدم معلومات صحية، وهي من البيانات الحساسة التي تحتاج حماية أعلى. ويجب أن تخبر أصحابها بطريقة استخدامها.",
        abroad: "ستُحفظ البيانات أو تُعالج خارج المملكة، وهذا يسمى نقل البيانات. وهو مسموح بشروط يجب التحقق منها قبل البدء.",
        unk: "لم يُحدَّد أين ستُحفظ البيانات. إذا كانت خارج المملكة فهذا نقل للبيانات له شروط.",
        inside: "ستبقى البيانات داخل المملكة، فلا تنطبق شروط نقلها إلى الخارج.",
        proc: "الشركة التي ستعالج البيانات نيابة عنك تسمى «جهة المعالجة»، وتحتاج عقدًا يحدد واجباتها وطريقة متابعتها.",
        decide: "سيقرر النظام في أمور تخص أشخاصًا، مثل القبول أو الرفض، وهذا يكبّر أثر أي خطأ.",
        pub: "سيتعامل مع العملاء مباشرة، فأي خطأ سيظهر لهم.",
        aiHigh: "قبل التشغيل، يحتاج ضوابط واضحة وموافقة من الإدارة.", aiLow: "يمكن البدء، مع مراجعة دورية لأدائه.",
        cyInt: "ربطه بأنظمتك يتطلب تحديد من يحق له الدخول، وحماية الأنظمة المرتبطة.",
        cyExt: "الاعتماد على مزوّد خارجي يتطلب التأكد من مستوى الحماية لديه.",
        cyGov: "هذه الضوابط إلزامية للجهات الحكومية والبنى التحتية الحساسة.",
        cyAll: "هذه الضوابط إلزامية للجهات الحكومية والبنى التحتية الحساسة. وصدرت في 2025 ضوابط للشركات الخاصة الأخرى، تلتزم بها الشركات التي تحددها الهيئة بحسب حجمها.",
        secH: "لأن القرار في القطاع الصحي، تُراجع أيضًا متطلبات الجهة المنظمة لهذا القطاع.",
        secF: "لأن القرار في القطاع المالي، تُراجع أيضًا متطلبات الجهة المنظمة لهذا القطاع.",
        secG: "لأن القرار في جهة حكومية، تُراجع أيضًا متطلبات الجهات المختصة بالتحول الرقمي الحكومي."
      },
      why: { decide: "يقرر في أمور تخص أشخاصًا", public: "يتعامل مع الجمهور مباشرة", personal: "يستخدم بيانات شخصية", sens: "يشمل بيانات حساسة", finance: "في القطاع المالي", none: "لا توجد عوامل ترفع المخاطرة" },
      bands: ["منخفض", "متوسط", "مرتفع", "كارثي"],
      head: n => `قبل تنفيذ قرارك، هناك ${n === 2 ? "خطوتان أساسيتان" : n + " خطوات أساسية"}.`,
      headSub: b => `مستوى المخاطرة ${b}، والخطوات مرتبة حسب الأولوية.`,
      target: m => `المدة التي حددتها: ${m} ${m > 10 ? "شهرًا" : "أشهر"}`,
      order: {
        dpia: ["ادرس أثر القرار على أصحاب البيانات، ووثّق النتيجة", "تقييم الأثر"],
        transfer: ["تحقق من شروط نقل البيانات إلى خارج المملكة", "تقييم نقل البيانات"],
        contract: ["وقّع عقدًا مع جهة المعالجة يحدد واجباتها", "عقد جهة المعالجة"],
        ai: ["سجّل الاستخدام في سجل مخاطر الذكاء الاصطناعي، وحدد مسؤولًا عنه", "سجل المخاطر"],
        cyber: ["راجع إجراءات الحماية لدى المزوّد أو في الأنظمة المرتبطة", "الأمن السيبراني"],
        notice: ["أخبر أصحاب البيانات بطريقة استخدامها قبل جمعها", "إشعار الخصوصية"],
        pilot: ["جرّب التنفيذ على نطاق صغير قبل التعميم", "تجربة محدودة"]
      },
      means: "ماذا يعني قرارك؟", meansSub: "كل نقطة مشروحة ببساطة. اضغط على الرقم لقراءة النص النظامي.",
      thTopic: "الموضوع", thMean: "ماذا يعني لك", thRef: "المرجع",
      todo: "ماذا تفعل قبل البدء؟", todoSub: "علّم ما أنجزته، ويُحفظ على جهازك فقط.",
      riskT: "مستوى المخاطرة", of16: "من 16", riskWhy: "السبب:", riskNoAi: "تقدير استرشادي",
      ways: "طرق التنفيذ", thW: "الطريقة", thR: "المخاطرة", thN: "ما تحتاجه قبل البدء",
      optsA: ["ابدأ بتجربة داخلية صغيرة", "استخدم مزوّدًا داخل المملكة", "استخدم مزوّدًا خارج المملكة بضمانات"],
      optsB: ["ابدأ بتجربة صغيرة", "نفّذ على مراحل", "نفّذ دفعة واحدة"],
      limited: "بيانات ونطاق محدودان", phase: "خطة مراحل", full: "جاهزية كاملة",
      lvl: ["منخفضة", "متوسطة", "مرتفعة"],
      reqs: n => `${n} ${n === 1 ? "خطوة" : n === 2 ? "خطوتان" : "خطوات"}`, reqsT: n => `${n} خطوات، والتحقق من شروط النقل`,
      basis: "النتيجة مبنية على الأنظمة السعودية الرسمية فقط. لا تكتب هنا أسماء أشخاص أو بياناتهم.",
      ask: "أرسل قرارك لمستشار من ديجتال بزنس هاوس", save: "احفظه على جهازي", print: "حمّل الملخص", sources: "المراجع النظامية",
      disc: "نتيجة استرشادية، وليست استشارة قانونية ولا شهادة امتثال، ولا تصدر عن أي جهة حكومية.",
      generic: "لم أجد في قرارك ما يتعلق بالبيانات الشخصية أو الذكاء الاصطناعي أو مزوّد خارجي. أضف تفاصيل مثل: من سيتأثر بالقرار؟ وأين ستُحفظ البيانات؟ وما المدة؟",
      saved: "حُفظ على جهازك", history: "قراراتك السابقة",
      clarQ: "سؤال واحد قبل النتيجة: أين ستُحفظ البيانات؟",
      clarO: ["داخل المملكة", "خارج المملكة", "لا أعرف بعد"],
      wi: "جرّب: ماذا لو تغيّر شيء؟", wiSub: "غيّر أي إجابة، وستتغير النتيجة فورًا.",
      wiLoc: "أين ستُحفظ البيانات؟", wiLocO: ["داخل المملكة", "خارج المملكة", "لم يُحدَّد"],
      wiSens: "هل تشمل بيانات صحية أو حساسة؟", wiDec: "هل سيقرر النظام في أمور تخص أشخاصًا؟", wiPub: "هل سيتعامل مع العملاء مباشرة؟", yes: "نعم", no: "لا"
    },
    en: {
      steps: ["Reading the decision", "Finding who it affects", "Checking the relevant Saudi laws", "Estimating the risk", "Preparing the next steps"],
      center: "Your decision",
      pdplT: "Personal data", aiT: "Artificial intelligence", cyT: "Cybersecurity", secT: "Sector requirements",
      L: {
        personal: "Your decision uses information that identifies people, such as names or phone numbers. You need a reason the law allows, and you must tell those people clearly.",
        health: "Your decision uses health information, which is sensitive data and needs stronger protection. You must tell people how it will be used.",
        abroad: "The data will be stored or processed outside the Kingdom. This is called a data transfer, and it is allowed under conditions you must check first.",
        unk: "It isn't set where the data will be stored. If it's outside the Kingdom, that's a data transfer with conditions.",
        inside: "The data stays inside the Kingdom, so the transfer conditions don't apply.",
        proc: "A company that processes data for you is called a “processor”, and it needs a contract that sets out its duties and how you check on it.",
        decide: "The system will decide things about people, such as accepting or rejecting them, so any mistake has a bigger impact.",
        pub: "It will deal with customers directly, so any mistake will be visible to them.",
        aiHigh: "Before going live, it needs clear controls and management approval.", aiLow: "You can start, with regular reviews of how it performs.",
        cyInt: "Connecting it to your systems means deciding who can access what, and protecting the connected systems.",
        cyExt: "Relying on an outside provider means checking how well it protects data.",
        cyGov: "These controls are mandatory for government bodies and critical infrastructure.",
        cyAll: "These controls are mandatory for government bodies and critical infrastructure. In 2025 the NCA issued controls for other private companies, binding on those it designates according to their size.",
        secH: "Because this is in healthcare, the health regulator's requirements are reviewed too.",
        secF: "Because this is in financial services, the financial regulator's requirements are reviewed too.",
        secG: "Because this is a government body, the digital government authorities' requirements are reviewed too."
      },
      why: { decide: "decides things about people", public: "deals with the public directly", personal: "uses personal data", sens: "includes sensitive data", finance: "is in financial services", none: "nothing raises the risk" },
      bands: ["Low", "Medium", "High", "Catastrophic"],
      head: n => `Before you go ahead, there are ${n} key steps.`,
      headSub: b => `The risk level is ${b.toLowerCase()}, and the steps are in priority order.`,
      target: m => `Your timeline: ${m} months`,
      order: {
        dpia: ["Study how the decision affects the people whose data you use, and record it", "Impact assessment"],
        transfer: ["Check the conditions for sending data outside the Kingdom", "Transfer assessment"],
        contract: ["Sign a contract with the processor that sets out its duties", "Processor contract"],
        ai: ["Add it to your AI risk register and name someone responsible", "Risk register"],
        cyber: ["Review the protection measures at the provider or in connected systems", "Cybersecurity"],
        notice: ["Tell people how their data will be used before collecting it", "Privacy notice"],
        pilot: ["Try it on a small scale before rolling it out", "Limited pilot"]
      },
      means: "What does your decision mean?", meansSub: "Each point in plain words. Tap the number to read the legal text.",
      thTopic: "Topic", thMean: "What it means for you", thRef: "Source",
      todo: "What to do before you start", todoSub: "Tick what you've done; it's saved on your device only.",
      riskT: "Risk level", of16: "of 16", riskWhy: "Why:", riskNoAi: "Guidance estimate",
      ways: "Ways to go ahead", thW: "Approach", thR: "Risk", thN: "What you need first",
      optsA: ["Start with a small internal pilot", "Use a provider inside the Kingdom", "Use a provider outside the Kingdom with safeguards"],
      optsB: ["Start with a small pilot", "Go ahead in phases", "Go ahead all at once"],
      limited: "Limited data and scope", phase: "A phase plan", full: "Full readiness",
      lvl: ["Low", "Medium", "High"],
      reqs: n => `${n} step${n === 1 ? "" : "s"}`, reqsT: n => `${n} steps, plus the transfer check`,
      basis: "Based only on official Saudi laws and frameworks. Don't type people's names or details here.",
      ask: "Send your decision to a Digital Business House consultant", save: "Save on my device", print: "Download the summary", sources: "Legal sources",
      disc: "For guidance only. Not legal advice or a compliance certificate, and not issued by any government body.",
      generic: "I didn't find anything about personal data, AI or an outside provider. Add details such as: who will it affect? Where will the data be stored? How long will it take?",
      saved: "Saved on your device", history: "Your earlier decisions",
      clarQ: "One question first: where will the data be stored?",
      clarO: ["Inside the Kingdom", "Outside the Kingdom", "Not sure yet"],
      wi: "Try it: what if something changes?", wiSub: "Change any answer and the result updates right away.",
      wiLoc: "Where will the data be stored?", wiLocO: ["Inside the Kingdom", "Outside the Kingdom", "Not set"],
      wiSens: "Does it include health or sensitive data?", wiDec: "Will the system decide things about people?", wiPub: "Will it deal with customers directly?", yes: "Yes", no: "No"
    }
  };

  function detect(text) {
    const t = " " + text.toLowerCase() + " ";
    const f = {
      personal: has(t, K.personal) || has(t, K.health), health: has(t, K.health), finance: has(t, K.finance), gov: has(t, K.gov),
      ai: has(t, K.ai), cloud: has(t, K.cloud) || has(t, K.abroad), integrate: has(t, K.integrate),
      decide: has(t, K.decide), public: has(t, K.public), m: months(t)
    };
    f.loc = has(t, K.abroad) ? "out" : has(t, K.inside) ? "in" : "unk";
    if (f.ai && f.loc !== "in") f.cloud = true;
    f.sens = f.health;
    return f;
  }

  function analyze(text, lang, ov) {
    const L = S[lang], T = L.L, f = Object.assign(detect(text), ov || {});
    if (f.sens) f.personal = true;
    if (ov && ov.loc && ov.loc !== "in") f.cloud = true;
    const needsAsk = f.cloud && f.personal && f.loc === "unk" && !(ov && "loc" in ov);
    let lik = 2, imp = 2;
    if (f.public) lik++; if (f.decide) lik++;
    if (f.personal) imp++; if (f.sens || f.finance || f.decide) imp++;
    lik = Math.min(lik, 4); imp = Math.min(imp, 4);
    const score = lik * imp, bandI = score <= 2 ? 0 : score <= 6 ? 1 : score <= 12 ? 2 : 3;
    const out = f.loc === "out", unk = f.loc === "unk";
    const rows = []; // {k, topic, items:[[text, refs]]}
    if (f.personal) {
      const items = [[f.sens ? T.health : T.personal, [f.sens ? "a1" : "a5", "a13"]]];
      if (f.cloud) items.push([out ? T.abroad : unk ? T.unk : T.inside, ["a29"]]);
      if (f.cloud) items.push([T.proc, ["a8"]]);
      rows.push({ k: "pdpl", topic: L.pdplT, items });
    }
    if (f.ai) {
      const items = [];
      if (f.decide) items.push([T.decide, ["sdaia"]]);
      if (f.public) items.push([T.pub, ["sdaia"]]);
      items.push([score >= 8 ? T.aiHigh : T.aiLow, ["sdaia"]]);
      rows.push({ k: "ai", topic: L.aiT, items, hot: score >= 8 });
    }
    if (f.cloud || f.integrate) rows.push({ k: "cy", topic: L.cyT, items: [[f.integrate ? T.cyInt : T.cyExt, ["ecc"]], [f.gov ? T.cyGov : T.cyAll, f.gov ? ["ecc"] : ["ecc", "ncnicc"]]] });
    if (f.health || f.finance || f.gov) rows.push({ k: "sec", topic: L.secT, items: [[f.health ? T.secH : f.finance ? T.secF : T.secG, ["sec"]]] });
    const O = L.order, steps = [];
    if (f.personal) steps.push(O.dpia);
    if (f.personal && f.cloud && f.loc !== "in") steps.push(O.transfer);
    if (f.cloud && f.personal) steps.push(O.contract);
    if (f.ai) steps.push(O.ai);
    if (f.cloud || f.integrate) steps.push(O.cyber);
    if (f.personal) steps.push(O.notice);
    steps.push(O.pilot);
    const reasons = ["decide", "public", "sens", "personal", "finance"].filter(k => f[k] && !(k === "personal" && f.sens)).map(k => L.why[k]);
    const risk = { score, bandI, band: L.bands[bandI], reasons: reasons.length ? reasons : [L.why.none], ai: !!f.ai };
    const base = bandI >= 2 ? 2 : bandI, reqs = steps.length - 1;
    const opts = (f.cloud || f.ai)
      ? [[L.optsA[0], Math.max(0, base - 1), L.limited], [L.optsA[1], base, L.reqs(Math.max(1, reqs - (out || unk ? 1 : 0)))], [L.optsA[2], Math.min(2, base + 1), L.reqsT(Math.max(1, reqs - 1))]]
      : [[L.optsB[0], Math.max(0, base - 1), L.limited], [L.optsB[1], base, L.phase], [L.optsB[2], Math.min(2, base + 1), L.full]];
    return { f, rows, steps, risk, opts, empty: !rows.length, needsAsk, head: L.head(steps.length), headSub: L.headSub(L.bands[bandI]), target: f.m ? L.target(f.m) : "" };
  }
  return { analyze, detect, S, REF };
})();
