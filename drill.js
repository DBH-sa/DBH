// Crisis drill prototype: a short solo tabletop exercise with branching events.
// Guidance only; all wording is NEW and needs DBH + legal review. Dimensions: contain, comply, comms, continuity.
window.DRILL = {
  dims: { ar: ["إيقاف الضرر", "الالتزام بالأنظمة", "التواصل", "استمرار العمل"], en: ["Stopping the damage", "Following the law", "Communication", "Keeping the business running"] },
  ui: {
    ar: { tab: "محاكاة أزمة", h: "لو تعرّضت شركتك لهجوم إلكتروني، ماذا ستفعل؟", sub: "قصة افتراضية من 4 خطوات. في كل خطوة تختار قرارًا، وكل قرار يغيّر ما بعده. في النهاية ترى ما فعلته جيدًا، وما يحتاج إلى تحسين.", start: "ابدأ المحاكاة", timer: "مع وقت لكل قرار", off: "بدون وقت", sec: "ث", next: "القرار التالي", result: "نتيجتك", gaps: "ما يحتاج إلى تحسين", noGap: "تصرفت بشكل جيد، ولم تظهر نقاط تحتاج إلى تحسين كبير.", again: "أعد المحاكاة", ask: "احجز جلسة مع مستشار من ديجتال بزنس هاوس", timeout: "انتهى الوقت قبل أن تختار. في الأزمات الحقيقية، التأخير له أثر أيضًا.", step: "القرار", of: "من", disc: "قصة افتراضية للتعلّم، وليست تقييمًا رسميًا ولا استشارة قانونية.", readiness: "مدى جاهزيتك" },
    en: { tab: "Crisis simulation", h: "If your company were hit by a cyberattack, what would you do?", sub: "A fictional story in 4 steps. At each step you pick a decision, and each one changes what comes next. At the end you see what you did well and what to improve.", start: "Start the simulation", timer: "Time per decision", off: "No time limit", sec: "s", next: "Next decision", result: "Your result", gaps: "What to improve", noGap: "You handled it well, and nothing major needs improving.", again: "Run it again", ask: "Book a session with a Digital Business House consultant", timeout: "Time ran out before you chose. In a real crisis, delay has an impact too.", step: "Decision", of: "of", disc: "A fictional story for learning; not an official assessment or legal advice.", readiness: "How ready you are" }
  },
  // each round: time label, event (with optional variant if a flag is set by an earlier choice), options [text, deltas[4], consequence, flag, gap]
  rounds: [
    {
      at: "09:05",
      ar: { e: "صباح الأحد. عدد من الموظفين لا يستطيعون فتح ملفاتهم، وتظهر على الشاشات رسالة تطلب مالًا مقابل فتحها. هذا هجوم فدية.", o: [
        ["فصل الأجهزة المتأثرة عن الشبكة فورًا", [3, 0, 0, 1], "أوقفت انتشار الهجوم مبكرًا، وبقيت الأدلة محفوظة.", null, null],
        ["إعادة تشغيل الأجهزة لمعرفة ما يحدث", [-2, 0, 0, -1], "إعادة التشغيل لم توقف الهجوم، وقد تمسح أدلة يحتاجها التحقيق.", "spread", "لا يوجد إجراء واضح لعزل الأجهزة المصابة في أول دقائق."],
        ["انتظار تقرير مكتوب من الفريق التقني", [-1, 0, 0, -1], "أثناء الانتظار انتقل الهجوم إلى أجهزة أخرى.", "spread", "الفريق ينتظر الإذن بدل أن تكون لديه صلاحية واضحة لإيقاف الضرر فورًا."]] },
      en: { e: "Sunday morning. Several staff can't open their files, and the screens show a message demanding money to unlock them. This is a ransomware attack.", o: [
        ["Disconnect the affected devices from the network now", "You stopped the attack from spreading early, and the evidence is preserved."],
        ["Restart the devices to see what's going on", "Restarting didn't stop the attack and may destroy evidence the investigation needs."],
        ["Wait for a written report from the IT team", "While you waited, the attack spread to more devices."]] }
    },
    {
      at: "09:40",
      ar: { e: "تبيّن أن الخادم الذي يحفظ بيانات العملاء من ضمن الأجهزة المتأثرة.", ev: { spread: "تبيّن أن الهجوم وصل إلى الخادم الذي يحفظ بيانات العملاء، وإلى أجهزة أخرى." }, o: [
        ["تشغيل خطة الطوارئ، وتعيين شخص واحد يقود التعامل مع الحادثة", [1, 1, 1, 2], "أصبح لكل قرار مسؤول، وبدأ تسجيل ما يحدث من أول لحظة.", null, null],
        ["إبلاغ العملاء فورًا قبل معرفة ما حدث", [0, -1, -1, 0], "الرسالة السريعة بلا معلومات أربكت العملاء، وأثارت أسئلة لا إجابة لها.", null, "لا توجد رسائل جاهزة مسبقًا للتواصل وقت الأزمات."],
        ["عدم إخبار أحد حتى تتضح الصورة", [0, -2, -2, 0], "التأخير بلا تسجيل لما يحدث يصعّب الالتزام بالأنظمة لاحقًا.", "silent", "لا يوجد شخص محدد يقود الحوادث، ولا طريقة معتمدة لرفعها للإدارة."]] },
      en: { e: "The server that holds customer data turns out to be one of the affected devices.", ev: { spread: "The attack has reached the server that holds customer data, and more devices." }, o: [
        ["Start the emergency plan and name one person to lead the response", "Every decision now has an owner, and you started recording what happens from the first moment."],
        ["Notify customers right away before knowing what happened", "The fast message with no facts confused customers and raised questions with no answers."],
        ["Tell no one until the picture is clear", "Delaying without documentation makes it harder to meet obligations later."]] }
    },
    {
      at: "11:00",
      ar: { e: "المهاجمون يطلبون المال، ويهددون بنشر البيانات خلال 48 ساعة.", o: [
        ["استشارة مختصين في القانون والأمن قبل أي قرار", [1, 2, 1, 1], "أصبح القرار مبنيًا على رأي مختصين، وليس على ضغط الوقت.", null, null],
        ["الدفع فورًا لإنهاء الأزمة", [-1, -1, 0, 0], "الدفع لا يضمن استرجاع البيانات، ولا يضمن عدم نشرها.", null, "لا توجد سياسة مكتوبة مسبقًا للتعامل مع طلبات الفدية."],
        ["تجاهل التهديد والتركيز على الاستعادة فقط", [0, -1, -1, 1], "تقدمت استعادة الأنظمة، لكن خطر نشر البيانات لم يُدرس.", null, "خطة الطوارئ لا تشمل دراسة أثر تسرب البيانات."]] },
      en: { e: "The attackers demand a ransom and threaten to publish the data within 48 hours.", o: [
        ["Bring in legal and security specialists before any decision", "The decision now rests on a specialist assessment, not on time pressure."],
        ["Pay right away to end the crisis", "Paying guarantees neither getting the data back nor keeping it unpublished."],
        ["Ignore the threat and focus on recovery only", "Recovery moved forward, but the risk of publication wasn't assessed."]] }
    },
    {
      at: "اليوم التالي",
      atEn: "Next day",
      ar: { e: "تأكد تسرب بيانات شخصية لعملاء.", ev: { silent: "تأكد تسرب بيانات شخصية لعملاء، ولم يُسجَّل شيء منذ بداية الحادثة." }, o: [
        ["إبلاغ الجهة المختصة خلال 72 ساعة لأن التسرب قد يضر العملاء، وإبلاغ العملاء المتأثرين، وتسجيل ما حدث", [0, 3, 2, 1], "التزمت بالمدة التي تحددها اللائحة عندما يكون التسرب قد يضر أصحاب البيانات، وكل خطوة مسجّلة.", null, null],
        ["الانتظار حتى انتهاء التحقيق بالكامل", [0, -3, -1, 0], "التحقيق قد يستغرق أكثر من المدة التي يحددها النظام للإبلاغ.", null, "لا يوجد إجراء مكتوب لتقييم أثر التسرب والإبلاغ عنه خلال 72 ساعة."],
        ["نشر بيان عام فقط", [0, -1, 1, 0], "البيان العام لا يغني عن إبلاغ الجهة المختصة كما يطلب النظام.", null, "الفريق لا يميّز بين البيان العام والإبلاغ الذي يطلبه النظام."]] },
      en: { e: "A leak of customers' personal data is confirmed.", ev: { silent: "A leak of customers' personal data is confirmed, and nothing has been documented since the incident began." }, o: [
        ["Notify the competent authority within 72 hours because the leak may harm customers, inform affected customers, and record what happened", "You met the deadline the regulation sets when a breach may harm data subjects, and every step is documented."],
        ["Wait until the investigation is fully finished", "The investigation may run past the legal notification deadline."],
        ["Publish a public statement only", "A public statement doesn't replace the legal notification to the authority."]] },
      ref: { ar: ["نظام حماية البيانات الشخصية · المادة 20، ولائحته التنفيذية · المادة 24", "إذا كان التسرب قد يضر البيانات أو أصحابها، يجب إبلاغ الجهة المختصة خلال 72 ساعة من العلم به، وإبلاغ أصحاب البيانات دون تأخير. وهذا لا يغني عن أي إبلاغ تطلبه الهيئة الوطنية للأمن السيبراني."], en: ["PDPL · Art. 20, and IR · Art. 24", "If a breach may harm the data or the people it belongs to, notify the competent authority within 72 hours of learning of it, and inform those people without undue delay. This doesn't replace any notification the National Cybersecurity Authority requires."] }
    }
  ],
  gapsEn: {
    "لا يوجد إجراء واضح لعزل الأجهزة المصابة في أول دقائق.": "No clear procedure for isolating infected devices in the first minutes.",
    "الفريق ينتظر الإذن بدل أن تكون لديه صلاحية واضحة لإيقاف الضرر فورًا.": "The team waits for permission instead of having clear authority to stop the damage at once.",
    "لا توجد رسائل جاهزة مسبقًا للتواصل وقت الأزمات.": "No crisis messages prepared in advance.",
    "لا يوجد شخص محدد يقود الحوادث، ولا طريقة معتمدة لرفعها للإدارة.": "No named person leads incidents, and there's no approved way to raise them to management.",
    "لا توجد سياسة مكتوبة مسبقًا للتعامل مع طلبات الفدية.": "No policy in advance for handling ransom demands.",
    "خطة الطوارئ لا تشمل دراسة أثر تسرب البيانات.": "The emergency plan doesn't cover studying the impact of a data leak.",
    "لا يوجد إجراء مكتوب لتقييم أثر التسرب والإبلاغ عنه خلال 72 ساعة.": "No written procedure for assessing a breach and notifying it within 72 hours.",
    "الفريق لا يميّز بين البيان العام والإبلاغ الذي يطلبه النظام.": "The team can't tell a public statement apart from the notification the law requires."
  }
};
