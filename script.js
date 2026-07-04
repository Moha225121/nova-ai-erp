const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));

const state = {
  activePage: "dashboard",
  theme: localStorage.getItem("nova-theme") || "dark",
  selectedCustomerId: "c-001",
  chartSeries: "sales",
  financePeriod: "month",
  invoiceLines: [],
  metrics: {
    revenue: 284650,
    profit: 64280,
    expenses: 119420,
    inventoryValue: 186300,
    todaySales: 18450,
    lowStock: 7,
    outstanding: 39700,
    cash: 114900,
    growth: 18.4
  }
};

const pageTitles = {
  dashboard: ["نظام تشغيل الأعمال بالذكاء الاصطناعي", "لوحة قيادة الأعمال الذكية"],
  assistant: ["رئيس الأعمال الذكي", "مركز قيادة الذكاء الاصطناعي"],
  sales: ["عمليات الإيرادات", "المبيعات والفوترة الذكية"],
  purchases: ["المشتريات الذاتية", "المشتريات والتوريد"],
  inventory: ["المخزون التنبؤي", "المخزون التنبؤي"],
  finance: ["الذكاء المالي", "المالية والتحكم النقدي"],
  customers: ["ذكاء العملاء", "إدارة العملاء الذكية"],
  suppliers: ["شبكة الموردين", "الموردون والمخاطر"],
  employees: ["عمليات الموظفين", "الموظفون والإنتاجية"],
  reports: ["استوديو التقارير الذكية", "التقارير الذكية"],
  analytics: ["تحليلات القرار", "تحليلات الأعمال"],
  automation: ["سير العمل الذاتي", "الأتمتة الذكية"],
  settings: ["تحكم النظام", "إعدادات النظام"]
};

const products = [
  { id: "p-001", name: "طابعة ليزر احترافية 420", sku: "PRN-420", barcode: "628104200154", stock: 46, reserved: 9, incoming: 120, cost: 620, price: 890, status: "healthy", supplier: "خط التقنية ليبيا", demand: 24, risk: "متوسط", margin: 30 },
  { id: "p-002", name: "ورق مقاس A4 فاخر", sku: "PAP-A4-80", barcode: "628104200247", stock: 18, reserved: 6, incoming: 200, cost: 18, price: 29, status: "low", supplier: "ورق النور", demand: 31, risk: "مرتفع", margin: 38 },
  { id: "p-003", name: "حبر طابعات 85A", sku: "INK-85A", barcode: "628104200309", stock: 11, reserved: 5, incoming: 60, cost: 105, price: 165, status: "low", supplier: "الإمداد الرقمي", demand: 17, risk: "مرتفع", margin: 36 },
  { id: "p-004", name: "حاسوب محمول للأعمال", sku: "LTP-I5-16", barcode: "628104200451", stock: 28, reserved: 7, incoming: 18, cost: 1850, price: 2490, status: "healthy", supplier: "خط التقنية ليبيا", demand: 8, risk: "منخفض", margin: 26 },
  { id: "p-005", name: "جهاز نقاط بيع", sku: "POS-X9", barcode: "628104200514", stock: 7, reserved: 3, incoming: 30, cost: 730, price: 1090, status: "low", supplier: "التجزئة الذكية", demand: 9, risk: "مرتفع", margin: 33 },
  { id: "p-006", name: "ماسح باركود لاسلكي", sku: "SCN-WL2", barcode: "628104200613", stock: 65, reserved: 11, incoming: 0, cost: 145, price: 235, status: "healthy", supplier: "التجزئة الذكية", demand: 10, risk: "منخفض", margin: 38 },
  { id: "p-007", name: "شاشة 24 بوصة", sku: "MON-24FHD", barcode: "628104200728", stock: 84, reserved: 13, incoming: 0, cost: 430, price: 620, status: "over", supplier: "خط التقنية ليبيا", demand: 5, risk: "منخفض", margin: 31 },
  { id: "p-008", name: "راوتر أعمال الجيل الخامس", sku: "RTR-5G-BIZ", barcode: "628104200812", stock: 23, reserved: 4, incoming: 25, cost: 390, price: 590, status: "healthy", supplier: "الشبكات المحترفة", demand: 12, risk: "متوسط", margin: 34 },
  { id: "p-009", name: "كاميرا مراقبة شبكية", sku: "CAM-IP4K", barcode: "628104200929", stock: 14, reserved: 6, incoming: 48, cost: 160, price: 255, status: "low", supplier: "تقنيات الأمان", demand: 19, risk: "مرتفع", margin: 37 },
  { id: "p-010", name: "كرسي مكتبي مريح", sku: "CHR-ERG", barcode: "628104201018", stock: 39, reserved: 5, incoming: 20, cost: 210, price: 340, status: "healthy", supplier: "مركز المكتب", demand: 7, risk: "منخفض", margin: 38 },
  { id: "p-011", name: "قرص تخزين سريع 1 تيرابايت", sku: "أقراص التخزين-1TB", barcode: "628104201124", stock: 16, reserved: 7, incoming: 80, cost: 210, price: 330, status: "low", supplier: "الإمداد الرقمي", demand: 22, risk: "مرتفع", margin: 36 },
  { id: "p-012", name: "باقة كابلات حديثة", sku: "CAB-USBC", barcode: "628104201231", stock: 240, reserved: 34, incoming: 0, cost: 8, price: 19, status: "over", supplier: "استيراد المدار", demand: 15, risk: "منخفض", margin: 58 }
];

const customers = [
  { id: "c-001", name: "شركة النور للتجارة", city: "طرابلس", ltv: 128400, risk: 22, loyalty: 91, overdue: 14700, behavior: "يدفع بعد 18 يوما غالبا", next: "حبر وطابعات خلال 9 أيام" },
  { id: "c-002", name: "مركز المدينة للتقنية", city: "مصراتة", ltv: 89400, risk: 38, loyalty: 77, overdue: 0, behavior: "دفع منتظم وتحويل مصرفي", next: "شاشات و أقراص التخزين خلال أسبوعين" },
  { id: "c-003", name: "مجموعة الواحة", city: "بنغازي", ltv: 213900, risk: 61, loyalty: 68, overdue: 25000, behavior: "تأخر آخر دفعتين", next: "قد يتوقف عن شراء الورق" },
  { id: "c-004", name: "مدارس الأفق", city: "سبها", ltv: 54700, risk: 18, loyalty: 84, overdue: 0, behavior: "طلبات موسمية قبل الدراسة", next: "ورق مقاس A4 وأجهزة نقاط البيع" },
  { id: "c-005", name: "عيادات الشفاء", city: "طرابلس", ltv: 76300, risk: 29, loyalty: 73, overdue: 0, behavior: "طلبات صغيرة متكررة", next: "طابعات وماسحات باركود" }
];

const suppliers = [
  { name: "خط التقنية ليبيا", category: "أجهزة وتقنية", reliability: 94, priceChange: 8, lead: "5 أيام", recommendation: "ثبته كمورد رئيسي للطابعات واللابتوبات." },
  { name: "ورق النور", category: "ورق ومستلزمات", reliability: 82, priceChange: 12, lead: "9 أيام", recommendation: "تفاوض على الورق مقاس A4 أو انقل 30% لمورد بديل." },
  { name: "الإمداد الرقمي", category: "أحبار وقطع", reliability: 88, priceChange: -3, lead: "6 أيام", recommendation: "فرصة شراء أقراص التخزين قبل عودة السعر للصعود." },
  { name: "تقنيات الأمان", category: "كاميرات وحماية", reliability: 76, priceChange: 15, lead: "12 يوم", recommendation: "راقب الهامش. السعر ارتفع 15% خلال شهر." }
];

const notifications = [
  { id: 1, type: "risk", title: "نفاد ورق مقاس A4 خلال 4 أيام", body: "الطلب اليومي ارتفع 31% والمخزون المتاح بعد الحجز 12 صندوقا فقط.", action: "إنشاء أمر شراء 200 صندوق" },
  { id: 2, type: "risk", title: "عميل متأخر في السداد", body: "مجموعة الواحة متأخرة 37 يوما بقيمة 25,000 د.ل مع ارتفاع خطر التعثر.", action: "إرسال تذكير دفع" },
  { id: 3, type: "warn", title: "خصم غير معتاد", body: "تم تسجيل خصم 18% على فاتورة طابعات، أعلى من متوسط خصم هذا المنتج.", action: "مراجعة الفاتورة" },
  { id: 4, type: "warn", title: "مورد رفع الأسعار", body: "ورق النور رفع أسعار الورق 12% مقارنة بآخر شهر.", action: "اقتراح مورد بديل" },
  { id: 5, type: "good", title: "رقم مبيعات قياسي", body: "مبيعات اليوم تجاوزت متوسط آخر 30 يوما بنسبة 18.4%.", action: "تحليل السبب" },
  { id: 6, type: "warn", title: "الربح يتراجع في أجهزة نقاط البيع", body: "هامش أجهزة نقاط البيع انخفض بسبب تكلفة الشحن الجديدة.", action: "تعديل السعر" }
];

const sales = [
  { id: "#2048", customer: "شركة النور للتجارة", amount: 14850, payment: "تحويل", status: "paid" },
  { id: "#2047", customer: "مجموعة الواحة", amount: 25000, payment: "آجل", status: "overdue" },
  { id: "#2046", customer: "مركز المدينة للتقنية", amount: 7930, payment: "بطاقة", status: "paid" },
  { id: "#2045", customer: "مدارس الأفق", amount: 4620, payment: "نقدي", status: "paid" },
  { id: "#2044", customer: "عيادات الشفاء", amount: 2860, payment: "آجل", status: "pending" }
];

const monthly = {
  sales: [142, 156, 148, 174, 189, 203, 220, 212, 236, 251, 263, 285],
  profit: [34, 41, 39, 45, 49, 52, 57, 54, 61, 58, 63, 68],
  expenses: [78, 81, 86, 84, 93, 98, 101, 104, 109, 116, 119, 122]
};

const automations = [
  { title: "إعادة الطلب التلقائية", desc: "ينشئ أمر شراء عندما يصل المخزون المتوقع إلى أقل من 7 أيام.", active: true, trigger: "7 منتجات مراقبة" },
  { title: "تذكير الفواتير", desc: "يرسل رسائل دفع عبر واتساب والبريد للعملاء المتأخرين.", active: true, trigger: "3 عملاء متأخرون" },
  { title: "التقرير اليومي", desc: "يولد تقرير يومي للمدير الساعة 8 مساء مع أهم القرارات.", active: true, trigger: "20:00 يوميا" },
  { title: "التحليلات الأسبوعية", desc: "يقارن الفروع والمنتجات ويقترح تحسين الهامش.", active: false, trigger: "كل سبت" },
  { title: "تنبيهات المخزون", desc: "ينبه فريق المبيعات قبل نفاد المنتجات السريعة.", active: true, trigger: "طلب مرتفع" },
  { title: "مراقبة الأسعار", desc: "يراقب تغير أسعار الموردين ويقترح بدائل.", active: false, trigger: "تغير أكبر من 8%" }
];

const employees = [
  { name: "سارة محمود", role: "مديرة مبيعات", score: 96, focus: "أغلقت 14 صفقة هذا الأسبوع", load: 78 },
  { name: "أحمد سالم", role: "محاسب", score: 88, focus: "قلل تأخر القيود بنسبة 21%", load: 62 },
  { name: "ليلى علي", role: "مشتريات", score: 91, focus: "وفرت 6,400 د.ل من التفاوض", load: 71 },
  { name: "خالد منصور", role: "مخازن", score: 84, focus: "دقة الجرد 98.2%", load: 83 },
  { name: "هند يوسف", role: "خدمة عملاء", score: 89, focus: "رفعت رضا العملاء إلى 92%", load: 58 },
  { name: "مروان ناصر", role: "مدير فرع", score: 93, focus: "نمو فرع مصراتة 17%", load: 67 }
];

const formatMoney = value => `${Number(value).toLocaleString("ar-LY")} د.ل`;
const timeNow = () => new Date().toLocaleTimeString("ar-LY", { hour: "2-digit", minute: "2-digit" });

function init() {
  document.body.classList.toggle("light", state.theme === "light");
  setupNavigation();
  setupEvents();
  seedInvoice();
  renderAll();
  tickClock();
  setInterval(tickClock, 1000);
  setInterval(cycleInsight, 7000);
  addMessage("ai", "صباح الخير. راقبت المبيعات والمخزون والنقدية، وأرى أن أسرع قرار الآن هو تأمين ورق مقاس A4 وحبر طابعات 85A قبل ارتفاع الطلب غدا.");
}

function setupNavigation() {
  $$(".nav-item").forEach(button => {
    button.addEventListener("click", () => openPage(button.dataset.page));
  });
  $$("[data-page-link]").forEach(button => {
    button.addEventListener("click", () => openPage(button.dataset.pageLink));
  });
}

function setupEvents() {
  $("#sidebarToggle").addEventListener("click", toggleSidebar);
  $("#themeToggle").addEventListener("click", toggleTheme);
  $("#notificationButton").addEventListener("click", openNotifications);
  $("#showAllNotifications").addEventListener("click", openNotifications);
  $("#closeNotifications").addEventListener("click", () => $("#notificationCenter").classList.remove("open"));
  $("#closeDrawer").addEventListener("click", () => $("#productDrawer").classList.remove("open"));
  $("#fab").addEventListener("click", () => openPage("assistant"));
  $("#globalAskButton").addEventListener("click", () => handleGlobalAsk());
  $("#globalAiInput").addEventListener("keydown", event => event.key === "Enter" && handleGlobalAsk());
  $("#assistantSend").addEventListener("click", () => sendAssistantMessage());
  $("#assistantInput").addEventListener("keydown", event => event.key === "Enter" && sendAssistantMessage());
  $("#newChatButton").addEventListener("click", () => {
    $("#chatFeed").innerHTML = "";
    addMessage("ai", "بدأنا محادثة جديدة. أعطني هدفا تجاريا وسأحوله إلى تحليل أو إجراء.");
  });
  $("#uploadInvoiceButton").addEventListener("click", simulateOcr);
  $("#assistantVoice").addEventListener("click", voiceToast);
  $("#voiceButton").addEventListener("click", voiceToast);
  $("#addInvoiceProduct").addEventListener("click", addInvoiceLine);
  $("#discountInput").addEventListener("input", renderInvoice);
  $("#taxInput").addEventListener("input", renderInvoice);
  $("#invoiceCustomer").addEventListener("change", renderInvoice);
  $("#paymentType").addEventListener("change", renderInvoice);
  $("#completeSale").addEventListener("click", completeSale);
  $("#printInvoice").addEventListener("click", () => openModal(invoicePrintableHtml(), "معاينة فاتورة"));
  $("#inventorySearch").addEventListener("input", renderInventory);
  $("#stockFilter").addEventListener("change", renderInventory);
  $("#salesSearch").addEventListener("input", renderSalesTable);
  $("#customerSearch").addEventListener("input", renderCustomers);
  $("#generateReport").addEventListener("click", generateReport);
  $("#createSmartPO").addEventListener("click", createSmartPO);
  $("#runSimulation").addEventListener("click", runSimulation);
  $("#modalLayer").addEventListener("click", event => {
    if (event.target.id === "modalLayer") closeModal();
  });
  $$("[data-action='open-command']").forEach(button => button.addEventListener("click", openCommandPalette));
  $("#commandPalette").addEventListener("click", event => {
    if (event.target.id === "commandPalette") closeCommandPalette();
  });
  $("#commandSearch").addEventListener("input", renderCommandResults);
  document.addEventListener("keydown", handleShortcuts);
}

function renderAll() {
  renderMetrics();
  renderChart();
  renderInsights();
  renderNotifications();
  renderConversationHistory();
  renderPrompts();
  renderCustomersSelect();
  renderInvoice();
  renderSalesTable();
  renderInventory();
  renderPurchases();
  renderFinance();
  renderCustomers();
  renderSuppliers();
  renderEmployees();
  renderAnalytics();
  renderAutomations();
  renderSettings();
  renderCommandResults();
}

function openPage(page) {
  state.activePage = page;
  $$(".page").forEach(section => section.classList.toggle("active-page", section.id === page));
  $$(".nav-item").forEach(button => button.classList.toggle("active", button.dataset.page === page));
  $("#pageKicker").textContent = pageTitles[page][0];
  $("#pageTitle").textContent = pageTitles[page][1];
  $("#sidebar").classList.remove("open");
}

function toggleSidebar() {
  if (window.matchMedia("(max-width: 1180px)").matches) {
    $("#sidebar").classList.toggle("open");
  } else {
    $("#appShell").classList.toggle("collapsed");
  }
}

function toggleTheme() {
  state.theme = state.theme === "dark" ? "light" : "dark";
  localStorage.setItem("nova-theme", state.theme);
  document.body.classList.toggle("light", state.theme === "light");
  $("#themeToggle").textContent = state.theme === "light" ? "☀" : "☾";
  showToast(state.theme === "light" ? "تم تفعيل الوضع الفاتح." : "تم تفعيل الوضع الداكن.");
}

function tickClock() {
  $("#liveClock").textContent = timeNow();
}

function renderMetrics() {
  const cards = [
    { label: "الإيرادات", value: formatMoney(state.metrics.revenue), delta: "+18.4%", color: "var(--brand)", spark: monthly.sales },
    { label: "الربح", value: formatMoney(state.metrics.profit), delta: "+8.7%", color: "var(--green)", spark: monthly.profit },
    { label: "المصروفات", value: formatMoney(state.metrics.expenses), delta: "-3.1%", color: "var(--amber)", spark: monthly.expenses },
    { label: "قيمة المخزون", value: formatMoney(state.metrics.inventoryValue), delta: "186 صنفا", color: "var(--blue)", spark: [21, 25, 28, 24, 31, 33, 30] },
    { label: "مبيعات اليوم", value: formatMoney(state.metrics.todaySales), delta: "+24 فاتورة", color: "var(--green)", spark: [8, 12, 16, 15, 19, 22, 27] },
    { label: "مخزون منخفض", value: state.metrics.lowStock, delta: "تحتاج قرار", color: "var(--red)", spark: [4, 5, 5, 6, 6, 7, 7] },
    { label: "فواتير مستحقة", value: formatMoney(state.metrics.outstanding), delta: "3 عملاء", color: "var(--red)", spark: [22, 24, 25, 28, 31, 35, 39] },
    { label: "الرصيد النقدي", value: formatMoney(state.metrics.cash), delta: "آمن 42 يوم", color: "var(--brand)", spark: [64, 68, 70, 74, 79, 83, 88] }
  ];
  $("#metricsGrid").innerHTML = cards.map(card => `
    <article class="metric-card" style="color:${card.color}">
      <span>${card.label}</span>
      <strong data-counter>${card.value}</strong>
      <small>${card.delta}</small>
      <div class="mini-spark">${card.spark.slice(-7).map(v => `<i style="height:${Math.max(18, v / Math.max(...card.spark) * 100)}%"></i>`).join("")}</div>
    </article>
  `).join("");
  $("#forecastالإيرادات").textContent = formatMoney(338000);
  $("#forecastالربح").textContent = formatMoney(81500);
}

function renderChart() {
  const months = ["ينا", "فبر", "مار", "أبر", "ماي", "يون", "يول", "أغس", "سبت", "أكت", "نوف", "ديس"];
  const data = monthly[state.chartSeries];
  const max = Math.max(...data);
  $("#salesTrendChart").innerHTML = data.map((value, index) => `
    <div class="bar-column" title="${value}k">
      <span style="height:${(value / max) * 100}%"></span>
      <small>${months[index]}</small>
    </div>
  `).join("");
  $$("[data-chart-switch] button").forEach(button => {
    button.classList.toggle("active", button.dataset.series === state.chartSeries);
    button.onclick = () => {
      state.chartSeries = button.dataset.series;
      renderChart();
    };
  });
}

function renderInsights() {
  const insights = [
    { title: "نفاد منتج خلال 4 أيام", body: "ورق مقاس A4 وحبر طابعات 85A يستهلكان أسرع من المخطط بسبب طلبات المدارس.", confidence: 92, action: "إنشاء أمر شراء" },
    { title: "فرصة رفع الربح 8%", body: "زيادة سعر جهاز أجهزة نقاط البيع بنسبة 4% لن تؤثر كثيرا على الطلب حسب الحساسية الحالية.", confidence: 84, action: "محاكاة السعر" },
    { title: "عميل معرض للتوقف", body: "مجموعة الواحة خفضت الطلبات 22% وتجاوزت مدة السداد الطبيعية.", confidence: 79, action: "خطة احتفاظ" }
  ];
  $("#dashboardInsights").innerHTML = insights.map(item => `
    <div class="insight-card">
      <div class="insight-top">
        <div><strong>${item.title}</strong><p>${item.body}</p></div>
        <div class="confidence" style="--value:${item.confidence}%">${item.confidence}%</div>
      </div>
      <button class="soft-button" data-ai-prompt="${item.title}">${item.action}</button>
    </div>
  `).join("");
  $$("[data-ai-prompt]").forEach(button => button.addEventListener("click", () => {
    openPage("assistant");
    askBusinessAI(button.dataset.aiPrompt);
  }));
}

function renderNotifications() {
  const render = list => list.map(item => `
    <button class="notification-card" data-notification="${item.id}">
      <div>
        <strong>${item.title}</strong>
        <p>${item.body}</p>
      </div>
      <span class="chip ${item.type === "good" ? "green" : item.type === "risk" ? "red" : "amber"}">${item.action}</span>
    </button>
  `).join("");
  $("#notificationPreview").innerHTML = render(notifications.slice(0, 3));
  $("#notificationList").innerHTML = render(notifications);
  $("#notificationCount").textContent = notifications.length;
  $$("[data-notification]").forEach(button => button.onclick = () => openNotification(Number(button.dataset.notification)));
}

function openNotification(id) {
  const item = notifications.find(n => n.id === id);
  openModal(`
    <span class="eyebrow">تفاصيل المخاطر الذكية</span>
    <h2>${item.title}</h2>
    <p>${item.body}</p>
    <div class="profile-metrics">
      <div class="profile-metric"><span>الثقة</span><strong>${item.type === "good" ? "94%" : "88%"}</strong></div>
      <div class="profile-metric"><span>الأثر المالي</span><strong>${item.type === "risk" ? "18,400" : "7,200"} د.ل</strong></div>
      <div class="profile-metric"><span>الأولوية</span><strong>${item.type === "risk" ? "عالية" : "متوسطة"}</strong></div>
    </div>
    <p>التوصية: ${item.action}. يمكن للنظام تنفيذ الإجراء، تتبع النتيجة، وإظهار أثره على النقدية والربح.</p>
    <button class="primary-button" data-close-modal>${item.action}</button>
  `, "تفاصيل التنبيه");
}

function openNotifications() {
  $("#notificationCenter").classList.add("open");
}

function renderConversationHistory() {
  const items = ["ملخص اليوم", "تحليل الربح", "المخزون الخطر", "ديون العملاء"];
  $("#conversationList").innerHTML = items.map((item, index) => `
    <button class="conversation-item ${index === 0 ? "active" : ""}">
      <strong>${item}</strong>
      <p>${index + 1} توصيات</p>
    </button>
  `).join("");
}

function renderPrompts() {
  const prompts = ["كيف كانت مبيعات اليوم؟", "لماذا انخفض الربح؟", "أنشئ أمر شراء.", "اعرض الفواتير غير المدفوعة."];
  $("#suggestedPrompts").innerHTML = prompts.map(prompt => `<button data-prompt="${prompt}">${prompt}</button>`).join("");
  $$("[data-prompt]").forEach(button => button.addEventListener("click", () => askBusinessAI(button.dataset.prompt)));
}

function addMessage(role, text) {
  const feed = $("#chatFeed");
  const message = document.createElement("div");
  message.className = `message ${role}`;
  message.innerHTML = `
    <div class="avatar ${role === "ai" ? "ai-avatar" : "user-avatar"}">${role === "ai" ? "ذك" : "أنت"}</div>
    <div class="bubble"><p>${text}</p><time>${timeNow()}</time></div>
  `;
  feed.appendChild(message);
  feed.scrollTop = feed.scrollHeight;
}

function addTyping() {
  const feed = $("#chatFeed");
  const typing = document.createElement("div");
  typing.className = "message ai typing-message";
  typing.innerHTML = `<div class="avatar ai-avatar">ذك</div><div class="bubble"><span class="typing"><i></i><i></i><i></i></span></div>`;
  feed.appendChild(typing);
  feed.scrollTop = feed.scrollHeight;
}

function sendAssistantMessage() {
  const input = $("#assistantInput");
  const text = input.value.trim();
  if (!text) return;
  input.value = "";
  askBusinessAI(text);
}

function handleGlobalAsk() {
  const input = $("#globalAiInput");
  const text = input.value.trim();
  if (!text) {
    openCommandPalette();
    return;
  }
  input.value = "";
  openPage("assistant");
  askBusinessAI(text);
}

function askBusinessAI(prompt) {
  openPage("assistant");
  addMessage("user", prompt);
  addTyping();
  setTimeout(() => {
    $(".typing-message")?.remove();
    const lower = prompt.toLowerCase();
    let answer;
    if (lower.includes("sales") || prompt.includes("مبيعات") || prompt.includes("today")) {
      state.metrics.todaySales += 850;
      state.metrics.revenue += 850;
      answer = `مبيعات اليوم ${formatMoney(state.metrics.todaySales)} عبر 24 فاتورة. النمو ${state.metrics.growth}%، والسبب الرئيسي ارتفاع مبيعات طابعة احترافية 420 بنسبة 24% مع طلبات من طرابلس ومصراتة.`;
    } else if (lower.includes("profit") || prompt.includes("ربح") || prompt.includes("profits")) {
      answer = "الربح لم ينخفض إجمالا، لكنه تراجع في فئة أجهزة نقاط البيع بسبب ارتفاع تكلفة المورد 12% وخصومات غير معتادة. أوصي بتعديل سعر أجهزة نقاط البيع بنسبة 4% ومراجعة صلاحيات الخصم.";
    } else if (lower.includes("purchase") || prompt.includes("شراء") || prompt.includes("order")) {
      createSmartPO(false);
      answer = "أنشأت مسودة أمر شراء ذكي لورق مقاس A4، حبر طابعات 85A، و أقراص التخزين 1TB. الكمية المقترحة مبنية على الطلب المتوقع، المخزون المحجوز، ومدة توريد المورد.";
    } else if (lower.includes("unpaid") || prompt.includes("غير مدفوعة") || prompt.includes("ديون")) {
      answer = `الفواتير غير المدفوعة ${formatMoney(state.metrics.outstanding)}. الأعلى خطورة: مجموعة الواحة بقيمة 25,000 د.ل متأخرة 37 يوما. أوصي برسالة دفع ودية اليوم مع إيقاف الائتمان مؤقتا.`;
    } else if (prompt.includes("فاتورة") || lower.includes("invoice")) {
      simulateOcr(false);
      answer = "بدأت محاكاة القراءة الذكية لفاتورة المورد. استخرجت المورد، الأصناف، الضريبة، واقترحت مطابقة المنتجات مع المخزون قبل الترحيل.";
    } else {
      answer = "فهمت طلبك. تحليلي السريع: القرار الأفضل الآن هو حماية المخزون السريع، تقليل الخصومات غير المصرح بها، وتحويل متابعة الديون إلى أتمتة يومية. أستطيع تنفيذ أي خطوة مباشرة من هنا.";
    }
    addMessage("ai", answer);
    renderMetrics();
    renderPurchases();
    showToast("تم تحديث مؤشرات الأعمال بناء على رد الذكاء.");
  }, 850);
}

function simulateOcr(show = true) {
  const line = $(".progress-line", $("#ocrCard"));
  line.classList.remove("running");
  void line.offsetWidth;
  line.classList.add("running");
  if (show) showToast("جاري استخراج بيانات الفاتورة...");
  setTimeout(() => {
    openModal(`
      <span class="eyebrow">اكتملت القراءة الذكية</span>
      <h2>تم استخراج فاتورة مورد</h2>
      <div class="statement-list">
        <div class="statement-row"><span>المورد</span><strong>ورق النور</strong></div>
        <div class="statement-row"><span>الإجمالي</span><strong>8,740 د.ل</strong></div>
        <div class="statement-row"><span>الضريبة</span><strong>1,140 د.ل</strong></div>
        <div class="statement-row"><span>مطابقة الأصناف</span><strong>96%</strong></div>
      </div>
      <p>اكتشفت زيادة سعر الورق 12%. أوصي بالتفاوض قبل اعتماد الفاتورة.</p>
      <button class="primary-button" data-close-modal>اعتماد كمستند تجريبي</button>
    `, "محاكاة القراءة الذكية");
  }, 1400);
}

function voiceToast() {
  showToast("محاكاة الأمر الصوتي: قل مثلا، اعرض المنتجات منخفضة المخزون.");
}

function renderCustomersSelect() {
  $("#invoiceCustomer").innerHTML = customers.map(c => `<option value="${c.id}">${c.name}</option>`).join("");
}

function seedInvoice() {
  state.invoiceLines = [
    { productId: "p-001", qty: 2 },
    { productId: "p-003", qty: 4 }
  ];
}

function addInvoiceLine() {
  const lowProduct = products.find(p => p.status === "healthy") || products[0];
  state.invoiceLines.push({ productId: lowProduct.id, qty: 1 });
  renderInvoice();
}

function renderInvoice() {
  const lines = state.invoiceLines;
  $("#invoiceLines").innerHTML = lines.map((line, index) => {
    const product = products.find(p => p.id === line.productId);
    return `
      <div class="invoice-line">
        <select data-line-product="${index}">${products.map(p => `<option value="${p.id}" ${p.id === line.productId ? "selected" : ""}>${p.name}</option>`).join("")}</select>
        <input data-line-qty="${index}" type="number" min="1" max="99" value="${line.qty}">
        <strong>${formatMoney(product.price * line.qty)}</strong>
        <button class="icon-button remove-line" data-remove-line="${index}">×</button>
      </div>
    `;
  }).join("");
  $$("[data-line-product]").forEach(select => select.onchange = () => {
    state.invoiceLines[Number(select.dataset.lineProduct)].productId = select.value;
    renderInvoice();
  });
  $$("[data-line-qty]").forEach(input => input.oninput = () => {
    state.invoiceLines[Number(input.dataset.lineQty)].qty = Math.max(1, Number(input.value || 1));
    renderInvoice();
  });
  $$("[data-remove-line]").forEach(button => button.onclick = () => {
    state.invoiceLines.splice(Number(button.dataset.removeLine), 1);
    renderInvoice();
  });
  $("#invoicePreview").innerHTML = invoicePrintableHtml();
}

function invoiceTotals() {
  const subtotal = state.invoiceLines.reduce((sum, line) => {
    const product = products.find(p => p.id === line.productId);
    return sum + product.price * line.qty;
  }, 0);
  const discount = subtotal * (Number($("#discountInput").value || 0) / 100);
  const taxed = (subtotal - discount) * (Number($("#taxInput").value || 0) / 100);
  return { subtotal, discount, taxed, total: subtotal - discount + taxed };
}

function invoicePrintableHtml() {
  const customer = customers.find(c => c.id === $("#invoiceCustomer")?.value) || customers[0];
  const totals = invoiceTotals();
  const invoiceNo = `INV-${String(2051 + sales.length).padStart(5, "0")}`;
  const date = new Date().toLocaleDateString("ar-LY", { year: "numeric", month: "long", day: "numeric" });
  const paymentType = $("#paymentType")?.value || "نقدي";
  return `
    <div class="invoice-head">
      <div>
        <span class="invoice-kicker">فاتورة بيع</span>
        <h3>نوفا للأعمال</h3>
        <p>نظام تشغيل الأعمال بالذكاء الاصطناعي</p>
      </div>
      <div class="invoice-stamp">
        <strong>${invoiceNo}</strong>
        <span>AI verified</span>
      </div>
    </div>

    <div class="invoice-meta">
      <div><span>التاريخ</span><strong>${date}</strong></div>
      <div><span>طريقة الدفع</span><strong>${paymentType}</strong></div>
      <div><span>حالة الفاتورة</span><strong>${paymentType === "آجل" ? "بانتظار السداد" : "جاهزة للترحيل"}</strong></div>
    </div>

    <div class="invoice-customer-box">
      <span>فاتورة إلى</span>
      <strong>${customer.name}</strong>
      <p>${customer.city} · ${customer.behavior}</p>
    </div>

    <table class="invoice-table">
      <thead><tr><th>الصنف</th><th>الكمية</th><th>سعر الوحدة</th><th>الإجمالي</th></tr></thead>
      <tbody>${state.invoiceLines.map(line => {
        const product = products.find(p => p.id === line.productId);
        return `<tr><td><strong>${product.name}</strong><small>${product.sku}</small></td><td>${line.qty}</td><td>${formatMoney(product.price)}</td><td>${formatMoney(product.price * line.qty)}</td></tr>`;
      }).join("")}</tbody>
    </table>

    <div class="invoice-bottom">
      <div class="invoice-note">
        <strong>ملاحظة AI</strong>
        <p>سيتم تحديث المخزون والإيرادات تلقائيا عند إكمال البيع.</p>
      </div>
      <div class="invoice-summary">
        <div><span>الإجمالي قبل الخصم</span><strong>${formatMoney(totals.subtotal)}</strong></div>
        <div><span>الخصم</span><strong>${formatMoney(totals.discount)}</strong></div>
        <div><span>الضريبة</span><strong>${formatMoney(totals.taxed)}</strong></div>
        <div class="invoice-total"><span>الصافي</span><strong>${formatMoney(totals.total)}</strong></div>
      </div>
    </div>
  `;
}

function completeSale() {
  if (!state.invoiceLines.length) {
    showToast("أضف منتجا واحدا على الأقل.");
    return;
  }
  const totals = invoiceTotals();
  state.invoiceLines.forEach(line => {
    const product = products.find(p => p.id === line.productId);
    product.stock = Math.max(0, product.stock - line.qty);
  });
  const customer = customers.find(c => c.id === $("#invoiceCustomer").value);
  sales.unshift({ id: `#${2050 + sales.length}`, customer: customer.name, amount: Math.round(totals.total), payment: $("#paymentType").value, status: $("#paymentType").value === "آجل" ? "pending" : "paid" });
  state.metrics.revenue += totals.total;
  state.metrics.todaySales += totals.total;
  state.metrics.profit += totals.total * .28;
  state.metrics.cash += $("#paymentType").value === "آجل" ? 0 : totals.total;
  openModal(`
    <div class="success-burst">✓</div>
    <h2>تم إكمال البيع</h2>
    <p>تم تخفيض المخزون، تحديث الإيرادات، إضافة الفاتورة، وتوليد رؤية جديدة.</p>
    <div class="profile-metrics">
      <div class="profile-metric"><span>قيمة البيع</span><strong>${formatMoney(totals.total)}</strong></div>
      <div class="profile-metric"><span>أثر الربح</span><strong>${formatMoney(totals.total * .28)}</strong></div>
      <div class="profile-metric"><span>العميل</span><strong>${customer.name}</strong></div>
    </div>
    <button class="primary-button" data-close-modal>ممتاز</button>
  `, "اكتمل البيع");
  seedInvoice();
  renderAll();
}

function renderSalesTable() {
  const query = ($("#salesSearch")?.value || "").trim();
  const list = sales.filter(item => `${item.id} ${item.customer} ${item.payment}`.includes(query));
  $("#salesTable").innerHTML = list.map(item => `
    <tr>
      <td>${item.id}</td><td>${item.customer}</td><td>${formatMoney(item.amount)}</td><td>${item.payment}</td>
      <td><span class="chip ${item.status === "paid" ? "green" : item.status === "overdue" ? "red" : "amber"}">${item.status === "paid" ? "مدفوعة" : item.status === "overdue" ? "متأخرة" : "آجلة"}</span></td>
    </tr>
  `).join("");
}

function renderInventory() {
  const query = ($("#inventorySearch").value || "").toLowerCase();
  const filter = $("#stockFilter").value;
  const list = products.filter(product => {
    const matchesQuery = `${product.name} ${product.sku} ${product.barcode}`.toLowerCase().includes(query);
    const matchesFilter = filter === "all" || product.status === filter;
    return matchesQuery && matchesFilter;
  });
  $("#inventoryTable").innerHTML = list.map(product => `
    <tr data-product="${product.id}">
      <td><div class="product-cell"><div class="product-img">${product.name.slice(0, 1)}</div><strong>${product.name}</strong></div></td>
      <td>${product.barcode}</td>
      <td>${product.sku}</td>
      <td>${product.stock}</td>
      <td>${product.reserved}</td>
      <td>${product.incoming}</td>
      <td>${formatMoney(product.cost)}</td>
      <td>${formatMoney(product.price)}</td>
      <td><span class="status-chip status-${product.status}">${product.status === "low" ? "منخفض" : product.status === "over" ? "زائد" : "سليم"}</span></td>
    </tr>
  `).join("");
  $$("[data-product]").forEach(row => row.onclick = () => openProductDrawer(row.dataset.product));
}

function openProductDrawer(id) {
  const product = products.find(p => p.id === id);
  const days = Math.max(2, Math.round((product.stock - product.reserved) / Math.max(1, product.demand)));
  $("#productDrawerContent").innerHTML = `
    <div class="drawer-hero">
      <div class="product-img">${product.name.slice(0, 1)}</div>
      <div><span class="eyebrow">${product.sku}</span><h2>${product.name}</h2><p>${product.supplier}</p></div>
    </div>
    <div class="profile-metrics">
      <div class="profile-metric"><span>ينفد خلال</span><strong>${days} أيام</strong></div>
      <div class="profile-metric"><span>الهامش</span><strong>${product.margin}%</strong></div>
      <div class="profile-metric"><span>المخاطر</span><strong>${product.risk}</strong></div>
    </div>
    <div class="insight-list">
      <div class="insight-card"><strong>ذك analysis</strong><p>الطلب المتوقع ${product.demand} وحدة يوميا. الكمية المحجوزة تؤثر على توفر المنتج خلال الأسبوع القادم.</p></div>
      <div class="insight-card"><strong>كمية إعادة الطلب المقترحة</strong><p>أوصي بطلب ${Math.max(40, product.demand * 14)} وحدة للحفاظ على توفر 14 يوما.</p></div>
      <div class="insight-card"><strong>سجل المبيعات</strong><div class="mini-spark" style="position:relative;inset:auto;height:42px">${[8,12,10,15,18,17,22].map(v => `<i style="height:${v * 4}%"></i>`).join("")}</div></div>
      <div class="insight-card"><strong>الموسمية</strong><p>${product.status === "low" ? "طلب موسمي مرتفع خلال الأسبوعين القادمين." : "طلب مستقر مع فرص بيع إضافية."}</p></div>
      <div class="insight-card"><strong>توصية المورد</strong><p>${product.supplier} مناسب حاليا، لكن راقب السعر إذا تجاوز تغيره 8%.</p></div>
    </div>
    <button class="primary-button" data-drawer-po="${product.id}">إنشاء أمر شراء لهذا المنتج</button>
  `;
  $("#productDrawer").classList.add("open");
  $("[data-drawer-po]").onclick = () => {
    createSmartPO(false);
    showToast(`تمت إضافة ${product.name} إلى مسودة أمر الشراء.`);
  };
}

function renderPurchases() {
  const low = products.filter(p => p.status === "low").slice(0, 4);
  $("#purchaseOrders").innerHTML = low.map(product => `
    <div class="po-card">
      <div class="insight-top"><strong>${product.name}</strong><span class="chip red">حرج</span></div>
      <p>كمية مقترحة: ${Math.max(40, product.demand * 14)} وحدة من ${product.supplier}</p>
      <button class="soft-button">اعتماد مسودة أمر الشراء</button>
    </div>
  `).join("");
  $("#supplierWatch").innerHTML = suppliers.map(s => `
    <div class="watch-card">
      <div class="insight-top"><strong>${s.name}</strong><span class="chip ${s.priceChange > 10 ? "red" : s.priceChange > 0 ? "amber" : "green"}">${s.priceChange > 0 ? "+" : ""}${s.priceChange}%</span></div>
      <p>${s.recommendation}</p>
    </div>
  `).join("");
}

function createSmartPO(show = true) {
  products.filter(p => p.status === "low").forEach(p => p.incoming += Math.max(20, p.demand * 7));
  renderInventory();
  renderPurchases();
  if (show) showToast("تم إنشاء مسودة أمر شراء ذكي للمنتجات الحرجة.");
}

function renderFinance() {
  const multiplier = state.financePeriod === "year" ? 12 : state.financePeriod === "quarter" ? 3 : 1;
  const cash = [32, 38, 41, 39, 47, 55, 58, 61, 69, 74, 78, 86].map(v => v * multiplier);
  $("#cashFlowTotal").textContent = formatMoney(state.metrics.cash * multiplier);
  $("#cashFlowChart").innerHTML = cash.map(v => `<span style="height:${v / Math.max(...cash) * 100}%"></span>`).join("");
  $("#incomeTotal").textContent = formatMoney(state.metrics.profit * multiplier);
  $("#incomeStatement").innerHTML = [
    ["الإيرادات", state.metrics.revenue * multiplier],
    ["تكلفة البضاعة", 101800 * multiplier],
    ["المصروفات التشغيلية", state.metrics.expenses * multiplier],
    ["صافي الربح", state.metrics.profit * multiplier]
  ].map(([label, value]) => `<div class="statement-row"><span>${label}</span><strong>${formatMoney(value)}</strong></div>`).join("");
  $("#arValue").textContent = formatMoney(state.metrics.outstanding);
  $("#apValue").textContent = formatMoney(28400);
  $("#budgetProgress").innerHTML = [
    ["التسويق", 68], ["التشغيل", 74], ["الرواتب", 82], ["اللوجستيات", 91]
  ].map(([label, value]) => `<div class="budget-row"><span>${label}</span><strong>${value}%</strong></div><div class="progress-line"><span style="width:${value}%"></span></div>`).join("");
  $$("#financeFilters button").forEach(button => {
    button.classList.toggle("active", button.dataset.period === state.financePeriod);
    button.onclick = () => {
      state.financePeriod = button.dataset.period;
      renderFinance();
    };
  });
}

function renderCustomers() {
  const query = ($("#customerSearch").value || "").trim();
  const list = customers.filter(c => `${c.name} ${c.city}`.includes(query));
  $("#customerList").innerHTML = list.map(c => `
    <button class="customer-item ${c.id === state.selectedCustomerId ? "active" : ""}" data-customer="${c.id}">
      <strong>${c.name}</strong>
      <p>${c.city} · القيمة العمرية ${formatMoney(c.ltv)}</p>
    </button>
  `).join("");
  $$("[data-customer]").forEach(button => button.onclick = () => {
    state.selectedCustomerId = button.dataset.customer;
    renderCustomers();
  });
  const customer = customers.find(c => c.id === state.selectedCustomerId) || customers[0];
  $("#customerProfile").innerHTML = `
    <span class="eyebrow">ملف العميل الشامل</span>
    <h2>${customer.name}</h2>
    <p>${customer.city} · ${customer.behavior}</p>
    <div class="profile-metrics">
      <div class="profile-metric"><span>القيمة العمرية</span><strong>${formatMoney(customer.ltv)}</strong></div>
      <div class="profile-metric"><span>درجة المخاطر</span><strong>${customer.risk}%</strong></div>
      <div class="profile-metric"><span>درجة الولاء</span><strong>${customer.loyalty}%</strong></div>
    </div>
    <div class="insight-list">
      <div class="insight-card"><strong>سجل الشراء</strong><p>أكثر المنتجات شراء: طابعات، أحبار، ورق مقاس A4، وأجهزة نقاط بيع.</p></div>
      <div class="insight-card"><strong>ذك recommendation</strong><p>${customer.overdue ? "أرسل تذكير دفع ثم قدم خطة تقسيط قصيرة لحماية العلاقة." : "اعرض باقة صيانة مع الطلب القادم لزيادة قيمة العميل."}</p></div>
      <div class="insight-card"><strong>الشراء المتوقع</strong><p>${customer.next}</p></div>
    </div>
  `;
}

function renderSuppliers() {
  $("#supplierCards").innerHTML = suppliers.map(s => `
    <article class="panel supplier-card">
      <div class="panel-head"><div><span class="eyebrow">${s.category}</span><h3>${s.name}</h3></div><span class="chip ${s.priceChange > 10 ? "red" : "green"}">${s.priceChange > 0 ? "+" : ""}${s.priceChange}%</span></div>
      <div class="profile-metrics">
        <div class="profile-metric"><span>الاعتمادية</span><strong>${s.reliability}%</strong></div>
        <div class="profile-metric"><span>مدة التوريد</span><strong>${s.lead}</strong></div>
        <div class="profile-metric"><span>المخاطر</span><strong>${s.priceChange > 10 ? "مرتفع" : "منخفض"}</strong></div>
      </div>
      <p>${s.recommendation}</p>
    </article>
  `).join("");
}

function renderEmployees() {
  $("#employeeCards").innerHTML = employees.map(e => `
    <article class="panel employee-card">
      <div class="panel-head"><div><span class="eyebrow">${e.role}</span><h3>${e.name}</h3></div><div class="confidence" style="--value:${e.score}%">${e.score}%</div></div>
      <p>${e.focus}</p>
      <div class="progress-line"><span style="width:${e.load}%"></span></div>
      <span class="chip blue">عبء العمل ${e.load}%</span>
    </article>
  `).join("");
}

function renderAnalytics() {
  $("#demandHeatmap").innerHTML = Array.from({ length: 28 }, (_, i) => {
    const heat = .18 + ((i * 17) % 80) / 100;
    return `<div class="heat-cell" style="--heat:${heat.toFixed(2)}">${(i % 7) + 1}</div>`;
  }).join("");
  $("#profitDrivers").innerHTML = [
    ["طابعة احترافية 420", "+24% مبيعات", "green"],
    ["تكلفة الورق", "+12% تكلفة", "red"],
    ["خصومات أجهزة نقاط البيع", "-4.8% هامش", "amber"],
    ["مصراتة", "+17% نمو فرع", "green"]
  ].map(([title, value, color]) => `<div class="driver-row"><strong>${title}</strong><span class="chip ${color}">${value}</span></div>`).join("");
  $("#simulationOutput").innerHTML = "ارفع سعر أجهزة نقاط البيع بنسبة 4%، وسترى أثر القرار على الطلب والربح هنا.";
}

function runSimulation() {
  $("#simulationOutput").innerHTML = `
    <div class="insight-card"><strong>النتيجة المتوقعة</strong><p>رفع سعر أجهزة نقاط البيع بنسبة 4% يزيد الربح الشهري بنحو ${formatMoney(5200)} مع انخفاض طلب محتمل 1.6% فقط.</p></div>
    <div class="insight-card"><strong>قرار ذك</strong><p>نفذ الزيادة على العملاء الجدد فقط، وأبق السعر القديم للعملاء عالي الولاء.</p></div>
  `;
  showToast("اكتملت محاكاة القرار.");
}

function renderAutomations() {
  $("#automationGrid").innerHTML = automations.map((item, index) => `
    <article class="automation-card">
      <div class="panel-head">
        <div><span class="eyebrow">${item.trigger}</span><h3>${item.title}</h3></div>
        <label class="switch"><input type="checkbox" data-automation="${index}" ${item.active ? "checked" : ""}><span class="slider"></span></label>
      </div>
      <p>${item.desc}</p>
      <span class="chip ${item.active ? "green" : "amber"}">${item.active ? "مفعلة" : "متوقفة"}</span>
      <button class="soft-button">عرض سجل التنفيذ</button>
    </article>
  `).join("");
  $$("[data-automation]").forEach(input => input.onchange = () => {
    const automation = automations[Number(input.dataset.automation)];
    automation.active = input.checked;
    showToast(`${automation.title} ${automation.active ? "مفعل" : "متوقف"}.`);
    renderAutomations();
  });
}

function renderSettings() {
  $("#roleList").innerHTML = [
    ["المدير العام", "كل الصلاحيات"],
    ["مدير المبيعات", "مبيعات وعملاء"],
    ["المحاسب", "مالية وتقارير"],
    ["المخزن", "مخزون فقط"]
  ].map(([role, access]) => `<div class="role-row"><strong>${role}</strong><span>${access}</span></div>`).join("");
}

function generateReport() {
  const preview = $("#reportPreview");
  preview.innerHTML = `
    <div class="report-empty">
      <div>
        <span class="typing"><i></i><i></i><i></i></span>
        <p>يتم تحليل المبيعات حسب المدينة، المنتج، والهامش...</p>
      </div>
    </div>
  `;
  setTimeout(() => {
    preview.innerHTML = `
      <div class="report-page">
        <span class="eyebrow">AI Generated Report</span>
        <h2>تقرير المبيعات حسب المدينة - آخر 3 أشهر</h2>
        <p>حققت طرابلس أعلى إيراد بنسبة 46% من إجمالي المبيعات، بينما سجلت مصراتة أسرع نمو بنسبة 17%. المنتج الأكثر تأثيرا على النمو هو طابعة احترافية 420.</p>
        <h3>أهم النتائج</h3>
        <ul>
          <li>زيادة إجمالي الإيرادات 18.4% مقارنة بالفترة السابقة.</li>
          <li>انخفاض هامش أجهزة نقاط البيع بسبب ارتفاع تكلفة المورد.</li>
          <li>فرصة ربح إضافية بقيمة 8% عبر تعديل الأسعار ومراقبة الخصومات.</li>
        </ul>
        <h3>التوصيات</h3>
        <p>ارفع مخزون الورق والحبر، راقب مجموعة الواحة، وفعّل أتمتة تذكير الدفع اليومي.</p>
        <div class="export-row">
          <button class="primary-button" data-export="PDF">تصدير PDF</button>
          <button class="ghost-button" data-export="إكسل">تصدير إكسل</button>
          <button class="soft-button" data-ai-prompt="اشرح تقرير المبيعات">اسأل AI عن التقرير</button>
        </div>
      </div>
    `;
    $$("[data-export]").forEach(button => button.onclick = () => showToast(`تمت محاكاة تصدير ${button.dataset.export}.`));
    $$("[data-ai-prompt]").forEach(button => button.onclick = () => askBusinessAI(button.dataset.aiPrompt));
  }, 1500);
}

function openModal(html, title = "") {
  $("#modalContent").innerHTML = `${title ? `<span class="eyebrow">${title}</span>` : ""}${html}`;
  $("#modalLayer").classList.add("open");
  $("#modalLayer").setAttribute("aria-hidden", "false");
  $$("[data-close-modal]").forEach(button => button.onclick = closeModal);
}

function closeModal() {
  $("#modalLayer").classList.remove("open");
  $("#modalLayer").setAttribute("aria-hidden", "true");
}

function openCommandPalette() {
  $("#commandPalette").classList.add("open");
  $("#commandPalette").setAttribute("aria-hidden", "false");
  $("#commandSearch").focus();
  renderCommandResults();
}

function closeCommandPalette() {
  $("#commandPalette").classList.remove("open");
  $("#commandPalette").setAttribute("aria-hidden", "true");
  $("#commandSearch").value = "";
}

function renderCommandResults() {
  const query = ($("#commandSearch")?.value || "").toLowerCase();
  const commands = [
    ["لوحة القيادة", "dashboard", "انتقال إلى ملخص الأعمال"],
    ["افتح مساعد الذكاء", "assistant", "اسأل النظام أو نفذ عملية"],
    ["إنشاء فاتورة", "sales", "افتح فاتورة بيع ذكية"],
    ["فحص المخزون", "inventory", "اعرض المنتجات والتنبؤات"],
    ["تقرير ذكي", "reports", "ابدأ إنشاء تقرير ذك"],
    ["الأتمتة", "automation", "إدارة سير العمل"]
  ].filter(command => command.join(" ").toLowerCase().includes(query));
  $("#commandResults").innerHTML = commands.map(([title, page, desc]) => `
    <div class="command-result" data-command-page="${page}">
      <strong>${title}</strong>
      <p>${desc}</p>
    </div>
  `).join("");
  $$("[data-command-page]").forEach(item => item.onclick = () => {
    openPage(item.dataset.commandPage);
    closeCommandPalette();
  });
}

function handleShortcuts(event) {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    openCommandPalette();
  }
  if (event.key === "Escape") {
    closeModal();
    closeCommandPalette();
    $("#notificationCenter").classList.remove("open");
    $("#productDrawer").classList.remove("open");
  }
}

function cycleInsight() {
  const insights = [
    "أوصي بطلب 120 وحدة من الطابعات قبل نهاية اليوم.",
    "الخصومات فوق 15% تكررت مرتين اليوم، راجع صلاحية فريق المبيعات.",
    "مجموعة الواحة معرضة للتوقف عن الشراء، تواصل معها خلال 24 ساعة.",
    "يمكن زيادة الربح الشهري 8% بتعديل سعر أجهزة نقاط البيع ومراقبة الورق."
  ];
  $("#proactiveInsight").textContent = insights[Math.floor(Math.random() * insights.length)];
}

function showToast(text) {
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = text;
  $("#toastStack").appendChild(toast);
  setTimeout(() => toast.remove(), 3600);
}

init();


