const hamsterCategoryIconBase = "assets/category-icons/hamster-world/512/";
const mascotExpressionAssets = {
  normal: "assets/hamster-mascot/app/soft-toy-hamster-ui.png",
  happy: "assets/hamster-mascot/app/soft-toy-hamster-happy.png",
};

const hamsterCategoryIconAssets = {
  food: `${hamsterCategoryIconBase}food.png`,
  foodMeal: `${hamsterCategoryIconBase}food-meal.png`,
  travel: `${hamsterCategoryIconBase}transport.png`,
  fun: `${hamsterCategoryIconBase}entertainment.png`,
  shopping: `${hamsterCategoryIconBase}shopping.png`,
  home: `${hamsterCategoryIconBase}housing.png`,
  bills: `${hamsterCategoryIconBase}bills.png`,
  salary: `${hamsterCategoryIconBase}salary.png`,
  saving: `${hamsterCategoryIconBase}savings.png`,
  medical: `${hamsterCategoryIconBase}medical.png`,
  learning: `${hamsterCategoryIconBase}learning.png`,
  communication: `${hamsterCategoryIconBase}communication.png`,
  clothes: `${hamsterCategoryIconBase}clothes.png`,
  utilities: `${hamsterCategoryIconBase}utilities.png`,
  transfer: `${hamsterCategoryIconBase}transfer.png`,
  creditCard: `${hamsterCategoryIconBase}credit-card-v2.png`,
  cash: `${hamsterCategoryIconBase}cash.png`,
  gift: `${hamsterCategoryIconBase}gift.png`,
  other: `${hamsterCategoryIconBase}other.png`,
  social: `${hamsterCategoryIconBase}social.png`,
  daily: `${hamsterCategoryIconBase}daily.png`,
  bank: `${hamsterCategoryIconBase}bank.png`,
  insurance: `${hamsterCategoryIconBase}insurance.png`,
  tax: `${hamsterCategoryIconBase}tax.png`,
  pet: `${hamsterCategoryIconBase}pet.png`,
  investment: `${hamsterCategoryIconBase}investment.png`,
  trip: `${hamsterCategoryIconBase}trip.png`,
  financialPlanning: `${hamsterCategoryIconBase}financial-planning.png`,
  partTime: `${hamsterCategoryIconBase}part-time.png`,
  giftMoney: `${hamsterCategoryIconBase}gift-money.png`,
  sideBusiness: `${hamsterCategoryIconBase}side-business.png`,
  stockProfit: `${hamsterCategoryIconBase}stock-profit.png`,
  delivery: `${hamsterCategoryIconBase}delivery.png`,
  subscription: `${hamsterCategoryIconBase}subscription.png`,
  beauty: `${hamsterCategoryIconBase}beauty.png`,
  fitness: `${hamsterCategoryIconBase}fitness.png`,
  coffee: `${hamsterCategoryIconBase}coffee.png`,
};

const hamsterCategoryIconByLabel = {
  飲食: hamsterCategoryIconAssets.food,
  交通: hamsterCategoryIconAssets.travel,
  娛樂: hamsterCategoryIconAssets.fun,
  購物: hamsterCategoryIconAssets.shopping,
  住屋: hamsterCategoryIconAssets.home,
  帳單: hamsterCategoryIconAssets.bills,
  薪金: hamsterCategoryIconAssets.salary,
  儲蓄: hamsterCategoryIconAssets.saving,
  醫療: hamsterCategoryIconAssets.medical,
  學習: hamsterCategoryIconAssets.learning,
  通訊: hamsterCategoryIconAssets.communication,
  飲食餐盤: hamsterCategoryIconAssets.foodMeal,
  衣服: hamsterCategoryIconAssets.clothes,
  水電: hamsterCategoryIconAssets.utilities,
  轉帳: hamsterCategoryIconAssets.transfer,
  信用卡: hamsterCategoryIconAssets.creditCard,
  現金: hamsterCategoryIconAssets.cash,
  禮物: hamsterCategoryIconAssets.gift,
  其他: hamsterCategoryIconAssets.other,
  社交: hamsterCategoryIconAssets.social,
  日用: hamsterCategoryIconAssets.daily,
  銀行: hamsterCategoryIconAssets.bank,
  保險: hamsterCategoryIconAssets.insurance,
  稅務: hamsterCategoryIconAssets.tax,
  寵物: hamsterCategoryIconAssets.pet,
  投資: hamsterCategoryIconAssets.investment,
  旅行: hamsterCategoryIconAssets.trip,
  理財: hamsterCategoryIconAssets.financialPlanning,
  兼職: hamsterCategoryIconAssets.partTime,
  禮金: hamsterCategoryIconAssets.giftMoney,
  副業: hamsterCategoryIconAssets.sideBusiness,
  股票獲利: hamsterCategoryIconAssets.stockProfit,
  外送: hamsterCategoryIconAssets.delivery,
  訂閱服務: hamsterCategoryIconAssets.subscription,
  美容: hamsterCategoryIconAssets.beauty,
  健身: hamsterCategoryIconAssets.fitness,
  咖啡飲品: hamsterCategoryIconAssets.coffee,
};

const hamsterCategoryIconChoices = [
  { id: "food", label: "飲食", icon: "🍜", src: hamsterCategoryIconAssets.food },
  { id: "travel", label: "交通", icon: "🚇", src: hamsterCategoryIconAssets.travel },
  { id: "fun", label: "娛樂", icon: "🎮", src: hamsterCategoryIconAssets.fun },
  { id: "shopping", label: "購物", icon: "🛒", src: hamsterCategoryIconAssets.shopping },
  { id: "home", label: "住屋", icon: "🏠", src: hamsterCategoryIconAssets.home },
  { id: "bills", label: "帳單", icon: "🧾", src: hamsterCategoryIconAssets.bills },
  { id: "salary", label: "薪金", icon: "💼", src: hamsterCategoryIconAssets.salary },
  { id: "saving", label: "儲蓄", icon: "🏦", src: hamsterCategoryIconAssets.saving },
  { id: "medical", label: "醫療", icon: "💊", src: hamsterCategoryIconAssets.medical },
  { id: "learning", label: "學習", icon: "📚", src: hamsterCategoryIconAssets.learning },
  { id: "communication", label: "通訊", icon: "📱", src: hamsterCategoryIconAssets.communication },
  { id: "food-meal", label: "飲食餐盤", icon: "🍱", src: hamsterCategoryIconAssets.foodMeal },
  { id: "clothes", label: "衣服", icon: "👕", src: hamsterCategoryIconAssets.clothes },
  { id: "utilities", label: "水電", icon: "💡", src: hamsterCategoryIconAssets.utilities },
  { id: "transfer", label: "轉帳", icon: "🔁", src: hamsterCategoryIconAssets.transfer },
  { id: "credit-card", label: "信用卡", icon: "💳", src: hamsterCategoryIconAssets.creditCard },
  { id: "cash", label: "現金", icon: "💵", src: hamsterCategoryIconAssets.cash },
  { id: "gift", label: "禮物", icon: "🎁", src: hamsterCategoryIconAssets.gift },
  { id: "other", label: "其他", icon: "✨", src: hamsterCategoryIconAssets.other },
  { id: "social", label: "社交", icon: "👥", src: hamsterCategoryIconAssets.social },
  { id: "daily", label: "日用", icon: "🧴", src: hamsterCategoryIconAssets.daily },
  { id: "bank", label: "銀行", icon: "🏦", src: hamsterCategoryIconAssets.bank },
  { id: "insurance", label: "保險", icon: "🛡️", src: hamsterCategoryIconAssets.insurance },
  { id: "tax", label: "稅務", icon: "🧾", src: hamsterCategoryIconAssets.tax },
  { id: "pet", label: "寵物", icon: "🐾", src: hamsterCategoryIconAssets.pet },
  { id: "investment", label: "投資", icon: "📈", src: hamsterCategoryIconAssets.investment },
  { id: "trip", label: "旅行", icon: "🧳", src: hamsterCategoryIconAssets.trip },
  { id: "financial-planning", label: "理財", icon: "📊", src: hamsterCategoryIconAssets.financialPlanning },
  { id: "part-time", label: "兼職", icon: "⏱️", src: hamsterCategoryIconAssets.partTime },
  { id: "gift-money", label: "禮金", icon: "🧧", src: hamsterCategoryIconAssets.giftMoney },
  { id: "side-business", label: "副業", icon: "🛍️", src: hamsterCategoryIconAssets.sideBusiness },
  { id: "stock-profit", label: "股票獲利", icon: "📈", src: hamsterCategoryIconAssets.stockProfit },
  { id: "delivery", label: "外送", icon: "🥡", src: hamsterCategoryIconAssets.delivery },
  { id: "subscription", label: "訂閱服務", icon: "▶️", src: hamsterCategoryIconAssets.subscription },
  { id: "beauty", label: "美容", icon: "💄", src: hamsterCategoryIconAssets.beauty },
  { id: "fitness", label: "健身", icon: "🏋️", src: hamsterCategoryIconAssets.fitness },
  { id: "coffee", label: "咖啡飲品", icon: "☕", src: hamsterCategoryIconAssets.coffee },
];

const defaultExpenseCategories = [
  { id: "travel", label: "交通", icon: "🚇", iconImage: hamsterCategoryIconAssets.travel },
  { id: "food", label: "飲食", icon: "🍜", iconImage: hamsterCategoryIconAssets.food },
  { id: "shopping", label: "購物", icon: "🛒", iconImage: hamsterCategoryIconAssets.shopping },
  { id: "fun", label: "娛樂", icon: "🎮", iconImage: hamsterCategoryIconAssets.fun },
  { id: "home", label: "住屋", icon: "🏠", iconImage: hamsterCategoryIconAssets.home },
  { id: "bills", label: "帳單", icon: "🧾", iconImage: hamsterCategoryIconAssets.bills },
  { id: "medical", label: "醫療", icon: "💊", iconImage: hamsterCategoryIconAssets.medical },
  { id: "mobile", label: "通訊", icon: "📱", iconImage: hamsterCategoryIconAssets.communication },
  { id: "gift", label: "禮物", icon: "🎁", iconImage: hamsterCategoryIconAssets.gift },
  { id: "social", label: "社交", icon: "👥", iconImage: hamsterCategoryIconAssets.social },
  { id: "daily", label: "日用", icon: "🧴", iconImage: hamsterCategoryIconAssets.daily },
  { id: "beauty", label: "美容", icon: "💄", iconImage: hamsterCategoryIconAssets.beauty },
  { id: "other", label: "其他", icon: "✨", iconImage: hamsterCategoryIconAssets.other },
];

const defaultIncomeCategories = [
  { id: "other", label: "其他", icon: "✨", iconImage: hamsterCategoryIconAssets.other },
  { id: "salary", label: "薪金", icon: "💼", iconImage: hamsterCategoryIconAssets.salary },
  { id: "investment", label: "投資", icon: "📈", iconImage: hamsterCategoryIconAssets.investment },
  { id: "transfer", label: "轉帳", icon: "🔁", iconImage: hamsterCategoryIconAssets.transfer },
  { id: "cash", label: "現金", icon: "💵", iconImage: hamsterCategoryIconAssets.cash },
  { id: "saving", label: "儲蓄", icon: "🏦", iconImage: hamsterCategoryIconAssets.saving },
];

const defaultBudgets = {
  food: 3000,
  travel: 800,
  fun: 1000,
  shopping: 1500,
  home: 6500,
  bills: 1000,
  medical: 0,
  mobile: 0,
  gift: 0,
  social: 0,
  daily: 0,
  beauty: 0,
  other: 0,
};

const defaultAccountOpeningBalances = {
  cash: 0,
  bank: 0,
  credit: 0,
};

const defaultAccounts = [
  { id: "cash", label: "現金", icon: "現", hidden: false, protected: true },
  { id: "bank", label: "銀行", icon: "銀", hidden: false, protected: true },
  { id: "credit", label: "信用卡", icon: "卡", hidden: false, protected: true },
];
const legacyMainAccount = { id: "main", label: "主要帳戶", icon: "主", hidden: true, protected: true };

const defaultFavoriteCategories = {
  expense: ["travel", "food", "shopping"],
  income: ["other", "salary", "investment"],
};
const maxFavoriteCategories = 5;
const expenseDonutColors = [
  "#f1c86a",
  "#e98586",
  "#8fd7c6",
  "#c7b4e4",
  "#f3a86f",
  "#9fc7eb",
  "#e7cf96",
  "#d9a2bb",
  "#b7d99a",
  "#d3c6b8",
];

const defaultSavingsGoals = [
  { id: "travel", label: "旅行基金", target: 5000 },
  { id: "phone", label: "買電話", target: 8000 },
  { id: "emergency", label: "緊急備用金", target: 30000 },
];
const maxSavingsGoals = 6;
const numberKeys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", ".", "0", "backspace"];
const languageStorageKey = "hamster-language-v1";
const languageGateStorageKey = "hamster-language-gate-seen-v1";

const i18nMessages = {
  "zh-Hant": {
    "app.title": "守財倉鼠記帳",
    "common.account": "帳戶",
    "common.add": "新增",
    "common.all": "全部",
    "common.cancel": "取消",
    "common.category": "分類",
    "common.collapse": "收起",
    "common.expand": "展開",
    "common.delete": "刪除",
    "common.done": "完成",
    "common.edit": "修改",
    "common.noNote": "未填",
    "common.note": "備註",
    "common.ok": "知道",
    "common.close": "關閉",
    "common.disable": "停用",
    "common.enable": "啟用",
    "common.save": "儲存",
    "common.skip": "跳過",
    "common.today": "今天",
    "common.update": "更新",
    "accounts.available": "可用帳戶",
    "accounts.balance.total": "總結餘",
    "accounts.disabled": "已停用",
    "accounts.disabledMenu": "已停用，不會出現在記帳選單",
    "accounts.initial": "初始",
    "accounts.lastUsed": "最近使用",
    "accounts.manage.name": "帳戶名稱",
    "accounts.manage.openingBalance": "初始結餘",
    "accounts.manage.subtitle": "新增 / 改名 / 停用 / 刪除",
    "accounts.manage.title": "自訂帳戶",
    "accounts.opening.title": "期初結餘",
    "accounts.records": "筆記錄",
    "accounts.title": "帳戶",
    "accounts.transfer.action": "轉帳",
    "accounts.transfer.title": "帳戶轉帳",
    "accounts.used": "筆使用",
    "home.drag.action": "按住拖動 · 輕點選分類",
    "home.drag.buttonAria": "按住倉鼠拖動記帳",
    "home.drag.expenseHint": "↑ 上拖支出",
    "home.drag.expenseItems": "支出項目",
    "home.drag.incomeHint": "↓ 下拖收入",
    "home.drag.incomeItems": "收入項目",
    "home.goal.badge": "達標徽章",
    "home.goal.eta": "預計完成",
    "home.goal.limit": "最多 6 個目標",
    "home.goal.remaining": "還差",
    "home.goal.title": "儲錢目標",
    "home.mood.aria": "聽倉鼠講一句鼓勵",
    "home.onboarding.copy": "按住倉鼠，向上拖是支出，向下拖是收入；拖到分類項目後放手就可以輸入金額。",
    "home.onboarding.tipAccount": "記帳時可選現金 / 銀行 / 信用卡",
    "home.onboarding.tipDrag": "拖到分類項目才放手",
    "home.onboarding.tipStats": "統計月曆可點日期看明細",
    "home.onboarding.title": "快速記帳玩法",
    "home.recent.empty": "未有記錄，輕點或拖動倉鼠開始。",
    "home.recent.title": "最近記錄",
    "home.upcoming.empty": "未有即將扣款。",
    "home.upcoming.manage": "設定",
    "home.upcoming.subtitle": "未來 30 日",
    "home.upcoming.title": "即將扣款",
    "home.upcoming.total": "預計扣款",
    "home.wallet.monthExpense": "本月支出",
    "home.wallet.monthIncome": "本月收入",
    "home.wallet.monthNet": "本月淨額",
    "home.wallet.monthRecords": "本月記錄",
    "home.wallet.monthTab": "本月",
    "home.wallet.todayExpense": "今日支出",
    "home.wallet.todayIncome": "今日收入",
    "home.wallet.todayNet": "今日淨額",
    "home.wallet.todayRecords": "今日記錄",
    "home.wallet.todayTab": "今日",
    "nav.accounts": "帳戶",
    "nav.records": "記錄",
    "nav.settings": "設定",
    "nav.stats": "統計",
    "quick.allCategories": "全部分類",
    "quick.chooseCategory": "先選分類",
    "quick.copy": "想更快？按住倉鼠上拖支出，下拖收入。",
    "quick.emptyRecent": "未有最近分類",
    "quick.recent": "最近分類",
    "quick.title": "快速記帳",
    "records.allAccounts": "全部帳戶",
    "records.empty": "未有符合的記錄，拖一拖倉鼠開始。",
    "records.net": "淨額",
    "records.scope.all": "全部",
    "records.scope.day": "日期",
    "records.scope.month": "本月",
    "records.searchAria": "搜尋記錄",
    "records.searchPlaceholder": "搜尋分類 / 備註 / 帳戶",
    "records.title": "記錄",
    "records.today": "今日",
    "records.transfer": "帳戶轉帳",
    "stats.budget.addExpenseCategory": "先到設定新增支出分類。",
    "stats.budget.notSet": "未設定預算",
    "stats.budget.title": "本月預算",
    "stats.calendar.currentMonth": "回到本月",
    "stats.calendar.nextMonth": "下一個月",
    "stats.calendar.noRatio": "未有支出比例。",
    "stats.calendar.prevMonth": "上一個月",
    "stats.calendar.selectMonth": "選擇月份",
    "stats.calendar.selectYear": "選擇年份",
    "stats.calendar.title": "收支月曆",
    "stats.calendar.weekdays": ["日", "一", "二", "三", "四", "五", "六"],
    "stats.daily.activeDays": "日有支出",
    "stats.daily.noExpense": "最近7日未有支出",
    "stats.noDataInsight": "未有記錄，小倉鼠等緊你第一筆。",
    "stats.noExpense": "未有支出",
    "stats.insight.balanced": "收支剛好打和。",
    "stats.insight.netNegative": "暫時超支，小倉鼠提醒你慢慢調整。",
    "stats.insight.netPositive": "有淨收入，小倉鼠心情不錯。",
    "stats.insight.topExpense": "佔最多，小倉鼠幫你望實。",
    "stats.ratio.largest": "最大",
    "stats.ratio.monthExpense": "本月支出",
    "stats.ratio.title": "月度支出比例",
    "stats.review.compare": "比上月",
    "stats.review.less": "比上月少花",
    "stats.review.more": "比上月多花",
    "stats.review.same": "比上月持平",
    "stats.review.savingsRate": "儲蓄率",
    "stats.review.title": "月度回顧",
    "stats.review.topExpense": "最大支出",
    "stats.title": "月度統計",
    "stats.topExpenseSuffix": "最多",
    "stats.trend.title": "每日支出趨勢",
    "stats.budget.overCount": "項超出預算",
    "settings.backup.backupNow": "立即備份",
    "settings.backup.connectDrive": "連接 Google Drive",
    "settings.backup.disconnect": "解除連接",
    "settings.backup.driveTitle": "Google Drive 備份",
    "settings.backup.export": "匯出備份",
    "settings.backup.exportCsv": "匯出 CSV",
    "settings.backup.import": "匯入還原",
    "settings.backup.localCopy": "資料仍然先存在這部裝置，需要時可以手動匯出或還原。",
    "settings.backup.localTitle": "本機備份",
    "settings.backup.restoreCloud": "從雲端還原",
    "settings.backup.title": "資料備份",
    "backup.cloud.conflictCopy": "本機和雲端都有資料，請選擇要點處理。",
    "backup.cloud.disconnected": "未連接。你可以繼續只用本機記帳。",
    "backup.conflict.merge": "合併資料",
    "backup.conflict.restoreCloud": "使用雲端還原",
    "backup.conflict.title": "選擇備份方式",
    "backup.conflict.uploadLocal": "保留本機並上傳",
    "backup.summary.recordUnit": "筆記錄",
    "backup.summary.unknownTime": "未知時間",
    "settings.category.expenseMode": "支出分類",
    "settings.category.icon": "圖示",
    "settings.category.incomeMode": "收入分類",
    "settings.category.monthBudget": "月預算",
    "settings.category.name": "名稱",
    "settings.category.namePlaceholder": "分類名稱",
    "settings.category.title": "分類管理",
    "settings.data.clearAll": "清除所有資料",
    "settings.data.copy": "重看使用教學會回到首頁播放拖動示範；重新首次設定會保留現有資料；清除所有資料會移除記帳記錄、帳戶、分類、預算、儲錢目標和每月固定項目。",
    "settings.data.replayGuide": "重看使用教學",
    "settings.data.restartSetup": "重新首次設定",
    "settings.data.subtitle": "教學 / 設定 / 清除",
    "settings.data.title": "資料管理",
    "settings.language.copy": "選擇 App 顯示語言",
    "settings.language.title": "語言",
    "settings.favorite.expenseShortcut": "上拖快捷",
    "settings.favorite.incomeShortcut": "下拖快捷",
    "settings.recurring.frequency": "頻率",
    "settings.recurring.helper": "例如月租、電話費、薪金，先設定好，之後提醒自己記低。",
    "settings.recurring.monthly": "每月",
    "settings.recurring.nextDate": "下次日期",
    "settings.recurring.notePlaceholder": "薪金、月租、訂閱",
    "settings.recurring.subtitle": "自動記錄",
    "settings.recurring.title": "每月固定項目",
    "settings.recurring.type": "類型",
    "settings.recurring.weekly": "每週",
    "settings.sound.copy": "按操作需要選擇安靜或完整回饋",
    "settings.sound.full": "完整",
    "settings.sound.light": "輕量",
    "settings.sound.off": "關",
    "settings.sound.title": "音效",
    "type.expense": "支出",
    "type.income": "收入",
    "welcome.copy": "輕鬆記低每日使費，唔使一開始填好多資料。",
    "welcome.eyebrow": "歡迎使用",
    "welcome.gesture.title": "按住倉鼠",
    "welcome.language.title": "選擇 App 顯示語言",
    "welcome.point.laterSettings": "帳戶、預算、儲錢目標都可稍後設定",
    "welcome.point.lightStart": "想記先記，之後慢慢整理",
    "welcome.point.noForms": "不用填表格",
    "welcome.start": "直接開始",
    "welcome.title": "守財倉鼠記帳",
    "welcome.tutorial": "看倉鼠示範",
    "amount.changeTypeCategory": "更改收支和分類",
    "amount.date.today": "今天",
    "amount.dialogSettings": "記帳設定",
    "amount.label": "金額",
    "amount.meta.accountTitle": "選擇帳戶",
    "amount.meta.date": "日期",
    "amount.meta.dateTitle": "修改日期",
    "amount.meta.defaultTitle": "修改設定",
    "amount.meta.noteTitle": "加入備註",
    "amount.meta.time": "時間",
    "amount.notePlaceholder": "例如：咖啡、地鐵、午餐",
    "amount.numberPad": "數字鍵盤",
    "amount.backspace": "刪",
    "clearData.ack": "我明白清除後不能復原",
    "clearData.confirmButton": "確認清除",
    "clearData.confirmLabel": "確認",
    "clearData.copy": "這會清除記帳記錄、帳戶、分類、預算、儲錢目標和每月固定項目，並重新開啟首次設定。",
    "clearData.title": "清除所有資料",
    "dayDetail.empty": "當日未有記錄。",
    "dayDetail.label": "明細",
    "dayDetail.net": "淨額",
    "dayDetail.upcoming": "預計扣款",
    "dayDetail.transferTitle": "帳戶轉帳",
    "tutorial.label": "教學",
    "tutorial.next": "下一步",
    "tutorial.prev": "上一步",
    "tutorial.done": "完成",
    "tutorial.steps": [
      { title: "首頁", text: "按住倉鼠，向上是支出，向下是收入；輕點倉鼠可先選支出、收入和分類。" },
      { title: "記錄", text: "可看指定日期、本月或全部記錄，也可以搜尋分類、帳戶和備註。" },
      { title: "帳戶", text: "記帳時選現金、銀行或信用卡，帳戶頁可設定期初結餘和做帳戶轉帳。" },
      { title: "統計", text: "看月度收入、支出和淨額；月曆可切月份，點日期可看當日明細。" },
      { title: "設定", text: "可自訂分類、設定預算、建立每月固定項目、匯出備份或 CSV。" },
    ],
    "toast.backupExported": "備份已匯出",
    "toast.backupImported": "備份已匯入",
    "toast.categoryAdded": "分類已加入",
    "toast.categoryDeleted": "分類已刪除",
    "toast.categoryUpdated": "分類已更新",
    "toast.clearAllDone": "所有資料已清除",
    "toast.dragNeedCategory": "拖到分類後再放手",
    "toast.expenseAdded": "支出已加入",
    "toast.incomeAdded": "收入已加入",
    "toast.invalidBackup": "備份格式不正確",
    "toast.recordUpdated": "記錄已更新",
    "toast.transferAdded": "轉帳已加入",
    "toast.undone": "已復原",
  },
  en: {
    "app.title": "Hamster Money Log",
    "common.account": "Account",
    "common.add": "Add",
    "common.all": "All",
    "common.cancel": "Cancel",
    "common.category": "Category",
    "common.collapse": "Collapse",
    "common.expand": "Expand",
    "common.delete": "Delete",
    "common.done": "Done",
    "common.edit": "Edit",
    "common.noNote": "None",
    "common.note": "Note",
    "common.ok": "Got it",
    "common.close": "Close",
    "common.disable": "Disable",
    "common.enable": "Enable",
    "common.save": "Save",
    "common.skip": "Skip",
    "common.today": "Today",
    "common.update": "Update",
    "accounts.available": "Available accounts",
    "accounts.balance.total": "Total balance",
    "accounts.disabled": "Disabled",
    "accounts.disabledMenu": "Disabled, hidden from record menus",
    "accounts.initial": "Opening",
    "accounts.lastUsed": "Last used",
    "accounts.manage.name": "Account name",
    "accounts.manage.openingBalance": "Opening balance",
    "accounts.manage.subtitle": "Add / Rename / Disable / Delete",
    "accounts.manage.title": "Custom accounts",
    "accounts.opening.title": "Opening balance",
    "accounts.records": "records",
    "accounts.title": "Accounts",
    "accounts.transfer.action": "Transfer",
    "accounts.transfer.title": "Account transfer",
    "accounts.used": "used",
    "home.drag.action": "Hold to drag · Tap to choose",
    "home.drag.buttonAria": "Hold the hamster to add a record",
    "home.drag.expenseHint": "↑ Drag up for expense",
    "home.drag.expenseItems": "Expense items",
    "home.drag.incomeHint": "↓ Drag down for income",
    "home.drag.incomeItems": "Income items",
    "home.goal.badge": "Goal badge",
    "home.goal.eta": "ETA",
    "home.goal.limit": "Up to 6 goals",
    "home.goal.remaining": "Left",
    "home.goal.title": "Saving goal",
    "home.mood.aria": "Hear a gentle hamster note",
    "home.onboarding.copy": "Hold the hamster, drag up for expense or down for income, then release on a category to enter the amount.",
    "home.onboarding.tipAccount": "Choose Cash / Bank / Credit Card when logging",
    "home.onboarding.tipDrag": "Release only after reaching a category",
    "home.onboarding.tipStats": "Tap calendar dates in Stats for details",
    "home.onboarding.title": "Quick logging",
    "home.recent.empty": "No records yet. Tap or drag the hamster to start.",
    "home.recent.title": "Recent records",
    "home.upcoming.empty": "No upcoming payments.",
    "home.upcoming.manage": "Set",
    "home.upcoming.subtitle": "Next 30 days",
    "home.upcoming.title": "Upcoming",
    "home.upcoming.total": "Expected",
    "home.wallet.monthExpense": "Monthly expense",
    "home.wallet.monthIncome": "Monthly income",
    "home.wallet.monthNet": "Monthly net",
    "home.wallet.monthRecords": "Monthly records",
    "home.wallet.monthTab": "Month",
    "home.wallet.todayExpense": "Today expense",
    "home.wallet.todayIncome": "Today income",
    "home.wallet.todayNet": "Today net",
    "home.wallet.todayRecords": "Today records",
    "home.wallet.todayTab": "Today",
    "nav.accounts": "Wallet",
    "nav.records": "Log",
    "nav.settings": "More",
    "nav.stats": "Stats",
    "quick.allCategories": "All categories",
    "quick.chooseCategory": "Choose category",
    "quick.copy": "Want faster logging? Hold the hamster: up for expense, down for income.",
    "quick.emptyRecent": "No recent categories",
    "quick.recent": "Recent categories",
    "quick.title": "Quick add",
    "records.allAccounts": "All accounts",
    "records.empty": "No matching records. Drag the hamster to start.",
    "records.net": "Net",
    "records.scope.all": "All",
    "records.scope.day": "Date",
    "records.scope.month": "This month",
    "records.searchAria": "Search records",
    "records.searchPlaceholder": "Search category / note / account",
    "records.title": "Records",
    "records.today": "Today",
    "records.transfer": "Account transfer",
    "stats.budget.addExpenseCategory": "Add expense categories in Settings first.",
    "stats.budget.notSet": "No budget set",
    "stats.budget.title": "Monthly budget",
    "stats.calendar.currentMonth": "This month",
    "stats.calendar.nextMonth": "Next month",
    "stats.calendar.noRatio": "has no expense ratio yet.",
    "stats.calendar.prevMonth": "Previous month",
    "stats.calendar.selectMonth": "Select month",
    "stats.calendar.selectYear": "Select year",
    "stats.calendar.title": "Income / expense calendar",
    "stats.calendar.weekdays": ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
    "stats.daily.activeDays": "days with expenses",
    "stats.daily.noExpense": "No expenses in the last 7 days",
    "stats.noDataInsight": "has no records yet. Hamster is waiting for the first one.",
    "stats.noExpense": "No expenses",
    "stats.insight.balanced": "income and expense are balanced.",
    "stats.insight.netNegative": "is over budget for now. Hamster says to adjust gently.",
    "stats.insight.netPositive": "has positive net income. Hamster feels good.",
    "stats.insight.topExpense": "is the largest category. Hamster is keeping an eye on it.",
    "stats.ratio.largest": "Largest",
    "stats.ratio.monthExpense": "Monthly expense",
    "stats.ratio.title": "Monthly expense ratio",
    "stats.review.compare": "Vs last month",
    "stats.review.less": "Spent less than last month",
    "stats.review.more": "Spent more than last month",
    "stats.review.same": "Same as last month",
    "stats.review.savingsRate": "Savings rate",
    "stats.review.title": "Monthly review",
    "stats.review.topExpense": "Top expense",
    "stats.title": "Monthly stats",
    "stats.topExpenseSuffix": "is highest",
    "stats.trend.title": "Daily expense trend",
    "stats.budget.overCount": "categories over budget",
    "settings.backup.backupNow": "Back up now",
    "settings.backup.connectDrive": "Connect Google Drive",
    "settings.backup.disconnect": "Disconnect",
    "settings.backup.driveTitle": "Google Drive backup",
    "settings.backup.export": "Export backup",
    "settings.backup.exportCsv": "Export CSV",
    "settings.backup.import": "Import restore",
    "settings.backup.localCopy": "Data stays on this device first. Export or restore manually when needed.",
    "settings.backup.localTitle": "Local backup",
    "settings.backup.restoreCloud": "Restore from cloud",
    "settings.backup.title": "Data backup",
    "backup.cloud.conflictCopy": "Both local and cloud data exist. Choose how to continue.",
    "backup.cloud.disconnected": "Not connected. You can keep using local-only records.",
    "backup.conflict.merge": "Merge data",
    "backup.conflict.restoreCloud": "Restore cloud data",
    "backup.conflict.title": "Choose backup method",
    "backup.conflict.uploadLocal": "Keep local and upload",
    "backup.summary.recordUnit": "records",
    "backup.summary.unknownTime": "Unknown time",
    "settings.category.expenseMode": "Expense categories",
    "settings.category.icon": "Icon",
    "settings.category.incomeMode": "Income categories",
    "settings.category.monthBudget": "Monthly budget",
    "settings.category.name": "Name",
    "settings.category.namePlaceholder": "Category name",
    "settings.category.title": "Categories",
    "settings.data.clearAll": "Clear all data",
    "settings.data.copy": "Replay guide returns to Home and shows the drag demo. Restart setup keeps existing data. Clear all data removes records, accounts, categories, budgets, saving goals, and recurring items.",
    "settings.data.replayGuide": "Replay guide",
    "settings.data.restartSetup": "Restart setup",
    "settings.data.subtitle": "Guide / Setup / Clear",
    "settings.data.title": "Data management",
    "settings.language.copy": "Choose the display language",
    "settings.language.title": "Language",
    "settings.favorite.expenseShortcut": "Drag-up shortcuts",
    "settings.favorite.incomeShortcut": "Drag-down shortcuts",
    "settings.recurring.frequency": "Frequency",
    "settings.recurring.helper": "Set up rent, phone bills, salary, or other monthly items as reminders to log.",
    "settings.recurring.monthly": "Monthly",
    "settings.recurring.nextDate": "Next date",
    "settings.recurring.notePlaceholder": "Salary, rent, subscription",
    "settings.recurring.subtitle": "Auto reminders",
    "settings.recurring.title": "Monthly fixed items",
    "settings.recurring.type": "Type",
    "settings.recurring.weekly": "Weekly",
    "settings.sound.copy": "Choose quiet or fuller feedback",
    "settings.sound.full": "Full",
    "settings.sound.light": "Light",
    "settings.sound.off": "Off",
    "settings.sound.title": "Sound",
    "type.expense": "Expense",
    "type.income": "Income",
    "welcome.copy": "Log daily spending lightly. No need to fill in sensitive details first.",
    "welcome.eyebrow": "Welcome",
    "welcome.gesture.title": "Hold the hamster",
    "welcome.language.title": "Choose app language",
    "welcome.point.laterSettings": "Accounts, budgets, and goals can be set later",
    "welcome.point.lightStart": "Log first, organize later",
    "welcome.point.noForms": "No forms to fill",
    "welcome.start": "Start now",
    "welcome.title": "Hamster Money Log",
    "welcome.tutorial": "Watch demo",
    "amount.changeTypeCategory": "Change type and category",
    "amount.date.today": "Today",
    "amount.dialogSettings": "Record settings",
    "amount.label": "Amount",
    "amount.meta.accountTitle": "Choose account",
    "amount.meta.date": "Date",
    "amount.meta.dateTitle": "Edit date",
    "amount.meta.defaultTitle": "Edit settings",
    "amount.meta.noteTitle": "Add note",
    "amount.meta.time": "Time",
    "amount.notePlaceholder": "e.g. coffee, metro, lunch",
    "amount.numberPad": "Number pad",
    "amount.backspace": "Del",
    "clearData.ack": "I understand this cannot be undone",
    "clearData.confirmButton": "Clear data",
    "clearData.confirmLabel": "Confirm",
    "clearData.copy": "This will remove records, accounts, categories, budgets, saving goals, and monthly fixed items, then reopen first setup.",
    "clearData.title": "Clear all data",
    "dayDetail.empty": "No records for this day.",
    "dayDetail.label": "Details",
    "dayDetail.net": "Net",
    "dayDetail.upcoming": "Upcoming",
    "dayDetail.transferTitle": "Account transfer",
    "tutorial.label": "Guide",
    "tutorial.next": "Next",
    "tutorial.prev": "Back",
    "tutorial.done": "Done",
    "tutorial.steps": [
      { title: "Home", text: "Hold the hamster: drag up for expense, down for income. Tap it to choose type and category first." },
      { title: "Records", text: "View a date, this month, or all records. Search by category, account, or note." },
      { title: "Accounts", text: "Choose cash, bank, or credit card when logging. Set opening balances and transfer between accounts." },
      { title: "Stats", text: "See monthly income, expenses, and net. Switch months and tap calendar dates for details." },
      { title: "Settings", text: "Edit categories, budgets, monthly fixed items, and export backups or CSV files." },
    ],
    "toast.backupExported": "Backup exported",
    "toast.backupImported": "Backup imported",
    "toast.categoryAdded": "Category added",
    "toast.categoryDeleted": "Category deleted",
    "toast.categoryUpdated": "Category updated",
    "toast.clearAllDone": "All data cleared",
    "toast.dragNeedCategory": "Release on a category first",
    "toast.expenseAdded": "Expense added",
    "toast.incomeAdded": "Income added",
    "toast.invalidBackup": "Backup file is not valid",
    "toast.recordUpdated": "Record updated",
    "toast.transferAdded": "Transfer added",
    "toast.undone": "Undone",
  },
};

function normalizeLanguage(value) {
  return i18nMessages[value] ? value : "zh-Hant";
}

function t(key, fallback = key) {
  const language = normalizeLanguage(state?.language || localStorage.getItem(languageStorageKey) || "zh-Hant");
  return i18nMessages[language]?.[key] || i18nMessages["zh-Hant"]?.[key] || fallback;
}
const categoryEmojiOptions = [
  "🍜", "☕", "🍱", "🛒", "🚇", "🚕", "🏠", "💡",
  "👕", "🎮", "🎬", "🎁", "💊", "📚", "🧾", "💳",
  "💼", "💵", "🔁", "🏦", "✨", "📈", "💰", "🪙",
  "📱", "👥", "🧴", "💄",
];
function getTutorialSteps() {
  return t("tutorial.steps", i18nMessages["zh-Hant"]["tutorial.steps"]);
}

const hamsterLinesByLanguage = {
  "zh-Hant": {
    opening: {
    morning: [
      "早晨～今日又係慳錢嘅好日子 ☀️",
      "早晨，我已經準備好幫你守住錢袋。",
      "今日都一齊慢慢儲，唔使急。",
    ],
    noon: [
      "食飯記得記一筆呀，唔好淨係識食 😋",
      "中午啦，倉鼠陪你輕輕記低使費。",
      "午餐時間到，荷包都要有人照顧。",
    ],
    night: [
      "夜喇，今日嘅帳記齊未呀？",
      "辛苦晒，記低今日收支就可以休息。",
      "今晚整理一下今日用錢，倉鼠陪你。",
    ],
    lateNight: [
      "咁夜未瞓…係咪偷偷諗緊買嘢 👀",
      "深夜模式開啟，倉鼠細細聲陪你記。",
      "夜深啦，買嘢之前俾倉鼠睇一眼先。",
    ],
    random: [
      "我個頰袋仲有位，繼續入錢啦！",
      "吱吱～有冇嘢想記低呀？",
      "我喺度睇住你個荷包，放心啦",
      "倉鼠準備好，今日先記一筆都夠。",
    ],
    yesterday: [
      "昨日有記帳，倉鼠覺得你做得好好。",
      "昨日有好好記低，今日繼續輕鬆來。",
    ],
    inactive: [
      "幾日冇見啦，要唔要補返一筆記錄？",
      "好耐冇見～你個荷包我幫你睇住咗 🥰",
      "我一直守住錢袋，等你返來記一筆。",
    ],
    progress: [
      "錢袋有進度，倉鼠今日特別精神。",
      "目標又近咗少少，我哋繼續慢慢儲。",
    ],
  },
  transaction: {
    income: [
      "金幣入袋！吱吱吱～我最鍾意呢個聲 🪙",
      "有錢入帳！等我幫你收好佢 😊",
      "今日有進帳，距離目標近一步。",
    ],
    incomeLarge: [
      "發達喇！等我跳隻舞慶祝下 💃",
      "大筆收入入袋，倉鼠開心到彈起。",
      "呢筆收入好厚實，我個頰袋都精神晒。",
    ],
    saving: [
      "儲蓄又加厚少少，倉鼠幫你守好。",
      "呢筆儲蓄好重要，錢袋會慢慢長大。",
    ],
    expenseSmall: [
      "小數目啫，倉鼠收到 ✏️",
      "細細筆記低咗，荷包仲穩陣。",
      "呢筆唔重，倉鼠幫你收好記錄。",
    ],
    expenseMedium: [
      "呢筆…我幫你記低咗，唔好太頻密呀 😅",
      "中等支出收到，倉鼠幫你望實。",
      "記低咗，知道錢去咗邊就已經好叻。",
    ],
    expenseLarge: [
      "嘩！咁大手筆？我個頰袋都緊張埋一份 😰",
      "大筆支出記低咗，之後慢慢調整就得。",
      "呢筆有啲份量，倉鼠幫你記住先。",
    ],
    food: [
      "又食嘢…分我一啖好冇 🥺",
      "餐飲記低咗，下次倉鼠想試一口。",
      "食得開心都要記低，倉鼠明白。",
    ],
    overBudget: [
      "呢個月用得有少少多喎…不過我唔鬧你 😌",
      "超出預算啦，倉鼠有少少擔心。",
      "這個分類已超出預算，我哋之後慢慢守住。",
    ],
    budgetWarning: [
      "快接近預算啦，倉鼠幫你留意住。",
      "這個分類用得比較快，我哋慢慢調整。",
    ],
  },
  goal: {
    start: [
      "開咗喇，慢慢嚟，我陪你 🌱",
      "起步成功，倉鼠幫你守住。",
    ],
    half: [
      "已經一半喇！我個頰袋脹咗唔少 😋",
      "差不多一半，錢袋有重量啦。",
    ],
    near: [
      "就快夠喇！我都忍唔住興奮 🤩",
      "已經好近啦，倉鼠開始興奮。",
    ],
    complete: [
      "目標達成！！！我哋成功喇 🎉✨",
      "目標達成啦，倉鼠灑花慶祝。",
    ],
  },
  care: {
    streak: [
      "你連續記咗 7 日喇，叻仔！🏆",
      "連續記帳好穩定，倉鼠好佩服。",
    ],
    return: [
      "好耐冇見～你個荷包我幫你睇住咗 🥰",
      "返嚟就好，今日慢慢補一筆都得。",
    ],
    overBudget: [
      "呢個月用得有少少多喎…不過我唔鬧你 😌",
      "超預算唔代表失敗，我哋下筆再守好。",
    ],
  },
  },
  en: {
    opening: {
      morning: [
        "Morning. A small money win can start today.",
        "I am ready to guard the pouch with you.",
        "No rush today. We can save slowly.",
      ],
      noon: [
        "Lunch time. Log one if you feel like it.",
        "A quick note now keeps the pouch calm.",
        "Eat well. I will help keep track.",
      ],
      night: [
        "Evening check-in. Any records to add?",
        "You did enough today. A quick log is plenty.",
        "Let us tidy up today’s money before rest.",
      ],
      lateNight: [
        "Still awake? Thinking about buying something?",
        "Late-night mode. I will keep this quiet.",
        "Before you spend, let the hamster peek once.",
      ],
      random: [
        "My pouch still has room for good habits.",
        "Anything you want to note down?",
        "I am watching the wallet. You are fine.",
        "One small record is enough to start.",
      ],
      yesterday: [
        "You logged yesterday. Hamster is proud.",
        "Yesterday was tracked nicely. Today can stay light.",
      ],
      inactive: [
        "Long time no see. Want to add one record?",
        "I kept an eye on the pouch while you were away.",
        "Welcome back. One gentle record is enough.",
      ],
      progress: [
        "The pouch has progress. Hamster feels bright today.",
        "You are a little closer to the goal.",
      ],
    },
    transaction: {
      income: [
        "Coins in the pouch. That is my favorite sound.",
        "Income received. I will keep it safe.",
        "Money came in. One step closer to the goal.",
      ],
      incomeLarge: [
        "Big income. Hamster is doing a tiny celebration.",
        "That is a solid deposit. The pouch feels stronger.",
        "Nice amount. Hamster is very awake now.",
      ],
      saving: [
        "Savings got a little thicker. I will guard it.",
        "This saving matters. The pouch grows slowly.",
      ],
      expenseSmall: [
        "Small amount logged.",
        "Tiny spend noted. The pouch is still steady.",
        "Got it. This one is light.",
      ],
      expenseMedium: [
        "Logged. Let us not make it too frequent.",
        "Medium spend noted. I will keep an eye on it.",
        "Knowing where money went is already a win.",
      ],
      expenseLarge: [
        "Big spend logged. Hamster is a little nervous.",
        "That one has weight. We can adjust slowly.",
        "Large expense noted. I will remember it.",
      ],
      food: [
        "Food logged. Save me one bite next time.",
        "Meal recorded. Hamster understands.",
        "Eating happily is okay. Logging it helps.",
      ],
      overBudget: [
        "This month is a little high, but I will not scold you.",
        "Budget exceeded. Hamster is gently concerned.",
        "This category is over budget. We can guard the next one.",
      ],
      budgetWarning: [
        "Close to budget. I will keep watch.",
        "This category is moving fast. We can slow it down.",
      ],
    },
    goal: {
      start: [
        "Goal started. I will stay with you.",
        "First step done. Hamster will guard it.",
      ],
      half: [
        "Halfway there. The pouch feels heavier.",
        "That is real progress. Keep it gentle.",
      ],
      near: [
        "Almost there. Hamster is excited.",
        "So close now. The pouch is ready.",
      ],
      complete: [
        "Goal reached. We did it.",
        "Goal complete. Hamster celebrates softly.",
      ],
    },
    care: {
      streak: [
        "Seven days of tracking. That is steady.",
        "You are building a real habit. Hamster approves.",
      ],
      return: [
        "Welcome back. I kept the pouch safe.",
        "Good to see you again. One record is enough.",
      ],
      overBudget: [
        "Spending is a little high, but this is not a failure.",
        "Over budget just means we watch the next step.",
      ],
    },
    thoughts: [
      "One record today is already good.",
      "The pouch gets heavier slowly. No rush.",
      "If you log a spend, it cannot sneak away.",
      "I am here to guard the pouch with you.",
      "No need to be perfect. One record counts.",
      "Take it slow. Hamster is staying with you.",
      "Income goes in, expenses get seen.",
      "A tiny record is enough for today.",
    ],
  },
};

hamsterLinesByLanguage["zh-Hant"].thoughts = [
  "今日記一筆就已經好好。",
  "錢袋慢慢變重，唔使急。",
  "有支出記低，就唔會偷偷溜走。",
  "我一直喺度幫你守住錢袋。",
  "唔需要完美，記得一筆都算進步。",
  "慢慢來，倉鼠陪你守住今日。",
  "有收入就收好，有支出就知道去咗邊。",
  "今日先輕輕記一筆，已經足夠。",
];

function getHamsterLines() {
  return hamsterLinesByLanguage[normalizeLanguage(state?.language || "zh-Hant")] || hamsterLinesByLanguage["zh-Hant"];
}

function getHamsterOpeningLines() {
  return getHamsterLines().opening;
}

function getHamsterTransactionLines() {
  return getHamsterLines().transaction;
}

function getHamsterThoughtLines() {
  return getHamsterLines().thoughts;
}

function readSaved(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key) || "null") || fallback;
  } catch {
    return fallback;
  }
}

function normalizeStatsPanelState(savedState) {
  const defaults = {
    trend: false,
    calendar: false,
    budget: false,
    ratio: true,
  };
  return Object.fromEntries(
    Object.entries(defaults).map(([key, defaultValue]) => [key, typeof savedState?.[key] === "boolean" ? savedState[key] : defaultValue])
  );
}

function saveStatsPanelState() {
  localStorage.setItem(statsPanelStorageKey, JSON.stringify(statsPanelState));
}

function applyStatsPanelState() {
  document.querySelectorAll("[data-stats-panel]").forEach((panel) => {
    const key = panel.dataset.statsPanel;
    const isExpanded = Boolean(statsPanelState[key]);
    const body = panel.querySelector(".stats-collapsible-body");
    const toggle = panel.querySelector("[data-stats-toggle]");
    panel.classList.toggle("is-collapsed", !isExpanded);
    if (body) body.hidden = !isExpanded;
    if (toggle) toggle.setAttribute("aria-expanded", String(isExpanded));
  });
}

function toggleStatsPanel(key) {
  if (!(key in statsPanelState)) return;
  statsPanelState[key] = !statsPanelState[key];
  saveStatsPanelState();
  applyStatsPanelState();
}

function normalizeSettingsPanelState(savedState) {
  const defaults = {
    category: true,
    recurring: false,
  };
  return Object.fromEntries(
    Object.entries(defaults).map(([key, defaultValue]) => [key, typeof savedState?.[key] === "boolean" ? savedState[key] : defaultValue])
  );
}

function saveSettingsPanelState() {
  localStorage.setItem(settingsPanelStorageKey, JSON.stringify(settingsPanelState));
}

function applySettingsPanelState() {
  document.querySelectorAll("[data-settings-panel]").forEach((panel) => {
    const key = panel.dataset.settingsPanel;
    const isExpanded = Boolean(settingsPanelState[key]);
    const body = panel.querySelector(".settings-collapsible-body");
    const toggle = panel.querySelector("[data-settings-toggle]");
    const label = panel.querySelector(".settings-collapsible-action");
    panel.classList.toggle("is-collapsed", !isExpanded);
    if (body) body.hidden = !isExpanded;
    if (toggle) toggle.setAttribute("aria-expanded", String(isExpanded));
    if (label) label.textContent = isExpanded ? t("common.collapse") : t("common.expand");
  });
}

function toggleSettingsPanel(key) {
  if (!(key in settingsPanelState)) return;
  settingsPanelState[key] = !settingsPanelState[key];
  saveSettingsPanelState();
  applySettingsPanelState();
}

function attachCategoryIconAsset(category) {
  if (!category) return category;
  const iconImage = category.iconImage
    || hamsterCategoryIconAssets[category.id]
    || hamsterCategoryIconByLabel[category.label];
  return iconImage ? { ...category, iconImage } : category;
}

function mergeDefaultCategoryIcons(savedCategories, defaults) {
  const saved = Array.isArray(savedCategories) ? savedCategories : defaults;
  const defaultMap = new Map(defaults.map((category) => [category.id, category]));
  const merged = saved.map((category) => {
    const defaultCategory = defaultMap.get(category.id);
    return attachCategoryIconAsset(defaultCategory
      ? { ...category, icon: category.icon || defaultCategory.icon, iconImage: defaultCategory.iconImage }
      : category);
  });
  const existingIds = new Set(merged.map((category) => category.id));
  defaults.forEach((category) => {
    if (!existingIds.has(category.id)) merged.push(attachCategoryIconAsset(category));
  });
  return merged;
}

let expenseCategories = readSaved("piggy-expense-categories-v2", defaultExpenseCategories);
let incomeCategories = readSaved("piggy-income-categories-v2", defaultIncomeCategories);
expenseCategories = mergeDefaultCategoryIcons(expenseCategories, defaultExpenseCategories);
incomeCategories = mergeDefaultCategoryIcons(incomeCategories, defaultIncomeCategories);
let budgets = readSaved("hamster-budgets-v1", defaultBudgets);
let accounts = normalizeAccounts(readSaved("hamster-accounts-v1", defaultAccounts));
let accountOpeningBalances = readSaved("hamster-account-opening-balances-v1", defaultAccountOpeningBalances);
let favoriteCategories = normalizeFavoriteCategories(readSaved("hamster-favorite-categories-v1", defaultFavoriteCategories));
let savingsGoals = normalizeSavingsGoals(readSaved("hamster-savings-goals-v1", defaultSavingsGoals));
let recurringRules = readSaved("hamster-recurring-rules-v1", []);
const initialCalendarDate = new Date();
const onboardingStorageKey = "hamster-onboarding-dismissed-v2";
const setupStorageKey = "hamster-setup-completed-v1";
const welcomeStorageKey = "hamster-welcome-seen-v1";
const homeDragGuideSessionKey = "hamster-home-drag-guide-seen";
const dragDemoStorageKey = "hamster-drag-demo-seen-v1";
const goalMilestoneStorageKey = "hamster-goal-milestones-v1";
const statsPanelStorageKey = "hamster-stats-panels-v1";
const settingsPanelStorageKey = "hamster-settings-panels-v1";
let goalMilestones = readSaved(goalMilestoneStorageKey, {});
let statsPanelState = normalizeStatsPanelState(readSaved(statsPanelStorageKey, null));
let settingsPanelState = normalizeSettingsPanelState(readSaved(settingsPanelStorageKey, null));
const initialSoundMode = normalizeSoundMode(
  localStorage.getItem("hamster-sound-mode") || (localStorage.getItem("hamster-sound-enabled") === "false" ? "off" : "light")
);

const state = {
  records: readSaved("piggy-records", []),
  dragStartX: 0,
  dragStartY: 0,
  dragX: 0,
  dragY: 0,
  dragPointerX: 0,
  dragPointerY: 0,
  dragFrameId: 0,
  dragTargetMetrics: { expense: [], income: [] },
  dragBandMetrics: { expense: null, income: null },
  activeType: null,
  selectedCategory: null,
  pendingType: null,
  pendingCategory: null,
  pendingAccountId: localStorage.getItem("hamster-last-account") || "cash",
  pendingEditId: null,
  pendingCategoryEdit: null,
  pendingAccountEdit: null,
  pendingGoalEditId: null,
  activeCategoryType: "expense",
  tutorialStep: 0,
  lastSoundKey: null,
  lastHitFeedbackKey: null,
  amountEntry: "",
  activeGoalId: localStorage.getItem("piggy-active-goal") || "travel",
  soundMode: initialSoundMode,
  soundEnabled: initialSoundMode !== "off",
  language: normalizeLanguage(localStorage.getItem(languageStorageKey) || "zh-Hant"),
  showOnboarding: localStorage.getItem(onboardingStorageKey) !== "true",
  calendarYear: initialCalendarDate.getFullYear(),
  calendarMonth: initialCalendarDate.getMonth(),
  recordsFilterDate: toDateInputValue(new Date()),
  recordsScope: "day",
  recordsAccountId: "all",
  recordsSearch: "",
  undoRecord: null,
  activeWalletPeriod: "month",
  walletSwipeStartX: 0,
  quickAddType: "expense",
  isCommittingDrag: false,
  isAmountDialogCompact: false,
  activeAmountMetaPanel: null,
  setupCompleted: localStorage.getItem(setupStorageKey) === "true",
  hamsterThoughtCount: 0,
};

let audioContext = null;
let toastTimer = null;
let incomeCollectTimer = null;
let homeDragGuideTimer = null;
let dragDemoTimers = [];
let mascotExpressionTimer = null;
const lastHamsterLines = {};

const els = {
  pages: document.querySelectorAll(".app-page"),
  navButtons: document.querySelectorAll(".bottom-nav button"),
  appSplash: document.querySelector("#appSplash"),
  dragZone: document.querySelector(".drag-zone"),
  dragDemoHand: document.querySelector("#dragDemoHand"),
  skipDragDemoButton: document.querySelector("#skipDragDemoButton"),
  incomeCollectEffect: document.querySelector("#incomeCollectEffect"),
  pigButton: document.querySelector("#pigButton"),
  pigExpression: document.querySelector("#pigExpression"),
  pigMood: document.querySelector("#pigMood"),
  expenseBand: document.querySelector("#expenseBand"),
  incomeBand: document.querySelector("#incomeBand"),
  expenseCategories: document.querySelector("#expenseCategories"),
  incomeCategories: document.querySelector("#incomeCategories"),
  quickAddDialog: document.querySelector("#quickAddDialog"),
  quickTypeSwitch: document.querySelector("#quickTypeSwitch"),
  quickRecentCategories: document.querySelector("#quickRecentCategories"),
  quickAllCategories: document.querySelector("#quickAllCategories"),
  amountDialog: document.querySelector("#amountDialog"),
  dialogType: document.querySelector("#dialogType"),
  dialogCategory: document.querySelector("#dialogCategory"),
  dialogSummary: document.querySelector("#dialogSummary"),
  dialogToggleDetailsButton: document.querySelector("#dialogToggleDetailsButton"),
  dialogTypeSwitch: document.querySelector("#dialogTypeSwitch"),
  dialogCategorySelect: document.querySelector("#dialogCategorySelect"),
  amountInput: document.querySelector("#amountInput"),
  amountDisplay: document.querySelector("#amountDisplay"),
  transactionDateInput: document.querySelector("#transactionDateInput"),
  transactionTimeInput: document.querySelector("#transactionTimeInput"),
  dialogDateButton: document.querySelector("#dialogDateButton"),
  dialogAccountButton: document.querySelector("#dialogAccountButton"),
  dialogNoteButton: document.querySelector("#dialogNoteButton"),
  dialogDateSummary: document.querySelector("#dialogDateSummary"),
  dialogAccountSummary: document.querySelector("#dialogAccountSummary"),
  dialogNoteSummary: document.querySelector("#dialogNoteSummary"),
  dialogMetaPanel: document.querySelector("#dialogMetaPanel"),
  dialogMetaPanelTitle: document.querySelector("#dialogMetaPanelTitle"),
  dialogMetaCloseButton: document.querySelector("#dialogMetaCloseButton"),
  dialogMetaSections: document.querySelectorAll("[data-meta-section]"),
  saveButton: document.querySelector("#saveButton"),
  accountChoices: document.querySelector("#accountChoices"),
  noteInput: document.querySelector("#noteInput"),
  numberPad: document.querySelector("#numberPad"),
  recordsSummary: document.querySelector("#recordsSummary"),
  recordList: document.querySelector("#recordList"),
  recordScopeFilter: document.querySelector("#recordScopeFilter"),
  recordAccountFilter: document.querySelector("#recordAccountFilter"),
  recordDateFilter: document.querySelector("#recordDateFilter"),
  recordSearchInput: document.querySelector("#recordSearchInput"),
  clearRecordFilterButton: document.querySelector("#clearRecordFilterButton"),
  todayExpense: document.querySelector("#todayExpense"),
  todayIncome: document.querySelector("#todayIncome"),
  todayNet: document.querySelector("#todayNet"),
  todayRecordCount: document.querySelector("#todayRecordCount"),
  monthIncome: document.querySelector("#monthIncome"),
  monthExpense: document.querySelector("#monthExpense"),
  monthNet: document.querySelector("#monthNet"),
  monthRecordCount: document.querySelector("#monthRecordCount"),
  homeWalletPanel: document.querySelector("#homeWalletPanel"),
  homeWalletViewport: document.querySelector("#homeWalletViewport"),
  goalName: document.querySelector("#goalName"),
  goalPanel: document.querySelector(".goal-panel"),
  goalTabs: document.querySelector("#goalTabs"),
  goalLimitText: document.querySelector("#goalLimitText"),
  addGoalButton: document.querySelector("#addGoalButton"),
  goalEditButton: document.querySelector("#editGoalButton"),
  deleteGoalButton: document.querySelector("#deleteGoalButton"),
  goalEditDialog: document.querySelector("#goalEditDialog"),
  goalEditName: document.querySelector("#goalEditName"),
  goalEditTarget: document.querySelector("#goalEditTarget"),
  goalProgress: document.querySelector("#goalProgress"),
  goalBadge: document.querySelector("#goalBadge"),
  goalConfetti: document.querySelector("#goalConfetti"),
  goalText: document.querySelector("#goalText"),
  goalRemaining: document.querySelector("#goalRemaining"),
  goalEta: document.querySelector("#goalEta"),
  homeRecentList: document.querySelector("#homeRecentList"),
  viewAllRecordsButton: document.querySelector("#viewAllRecordsButton"),
  upcomingList: document.querySelector("#upcomingList"),
  upcomingTotal: document.querySelector("#upcomingTotal"),
  upcomingManageButton: document.querySelector("#upcomingManageButton"),
  expenseBreakdown: document.querySelector("#expenseBreakdown"),
  budgetStatusLabel: document.querySelector("#budgetStatusLabel"),
  budgetStatus: document.querySelector("#budgetStatus"),
  accountTotal: document.querySelector("#accountTotal"),
  accountOverview: document.querySelector("#accountOverview"),
  accountList: document.querySelector("#accountList"),
  openingBalanceForm: document.querySelector("#openingBalanceForm"),
  openingBalanceFields: document.querySelector("#openingBalanceFields"),
  accountForm: document.querySelector("#accountForm"),
  accountIcon: document.querySelector("#accountIcon"),
  accountIconImage: document.querySelector("#accountIconImage"),
  accountIconButton: document.querySelector("#accountIconButton"),
  accountName: document.querySelector("#accountName"),
  accountOpeningInput: document.querySelector("#accountOpeningInput"),
  saveAccountButton: document.querySelector("#saveAccountButton"),
  cancelAccountEditButton: document.querySelector("#cancelAccountEditButton"),
  accountManager: document.querySelector("#accountManager"),
  transferForm: document.querySelector("#transferForm"),
  transferFrom: document.querySelector("#transferFrom"),
  transferTo: document.querySelector("#transferTo"),
  transferAmount: document.querySelector("#transferAmount"),
  transferNote: document.querySelector("#transferNote"),
  statsIncome: document.querySelector("#statsIncome"),
  statsExpense: document.querySelector("#statsExpense"),
  statsNet: document.querySelector("#statsNet"),
  statsHighlight: document.querySelector("#statsHighlight"),
  monthlyReviewLabel: document.querySelector("#monthlyReviewLabel"),
  monthlyExpenseCompare: document.querySelector("#monthlyExpenseCompare"),
  monthlyTopCategory: document.querySelector("#monthlyTopCategory"),
  monthlySavingsRate: document.querySelector("#monthlySavingsRate"),
  dailyTrend: document.querySelector("#dailyTrend"),
  dailyTrendSummary: document.querySelector("#dailyTrendSummary"),
  hamsterInsight: document.querySelector("#hamsterInsight"),
  monthCalendar: document.querySelector("#monthCalendar"),
  monthCalendarLabel: document.querySelector("#monthCalendarLabel"),
  calendarMonthSelect: document.querySelector("#calendarMonthSelect"),
  calendarYearInput: document.querySelector("#calendarYearInput"),
  prevMonthButton: document.querySelector("#prevMonthButton"),
  currentMonthButton: document.querySelector("#currentMonthButton"),
  nextMonthButton: document.querySelector("#nextMonthButton"),
  expenseBreakdownSummary: document.querySelector("#expenseBreakdownSummary"),
  categoryForm: document.querySelector("#categoryForm"),
  categoryModeLabel: document.querySelector("#categoryModeLabel"),
  categoryTypeTabs: document.querySelector("#categoryTypeTabs"),
  favoriteShortcutPreview: document.querySelector("#favoriteShortcutPreview"),
  categoryType: document.querySelector("#categoryType"),
  categoryIcon: document.querySelector("#categoryIcon"),
  categoryIconImage: document.querySelector("#categoryIconImage"),
  categoryIconButton: document.querySelector("#categoryIconButton"),
  categoryName: document.querySelector("#categoryName"),
  categoryBudgetField: document.querySelector("#categoryBudgetField"),
  categoryBudget: document.querySelector("#categoryBudget"),
  saveCategoryButton: document.querySelector("#saveCategoryButton"),
  cancelCategoryEditButton: document.querySelector("#cancelCategoryEditButton"),
  categoryManager: document.querySelector("#categoryManager"),
  budgetManager: document.querySelector("#budgetManager"),
  saveBudgetsButton: document.querySelector("#saveBudgetsButton"),
  recurringForm: document.querySelector("#recurringForm"),
  recurringType: document.querySelector("#recurringType"),
  recurringCategory: document.querySelector("#recurringCategory"),
  recurringCategoryPreview: document.querySelector("#recurringCategoryPreview"),
  recurringAccount: document.querySelector("#recurringAccount"),
  recurringAmount: document.querySelector("#recurringAmount"),
  recurringFrequency: document.querySelector("#recurringFrequency"),
  recurringNextRun: document.querySelector("#recurringNextRun"),
  recurringNote: document.querySelector("#recurringNote"),
  recurringList: document.querySelector("#recurringList"),
  replayUsageGuideButton: document.querySelector("#replayUsageGuideButton"),
  tutorialDialog: document.querySelector("#tutorialDialog"),
  tutorialStepLabel: document.querySelector("#tutorialStepLabel"),
  tutorialTitle: document.querySelector("#tutorialTitle"),
  tutorialText: document.querySelector("#tutorialText"),
  tutorialPrevButton: document.querySelector("#tutorialPrevButton"),
  tutorialNextButton: document.querySelector("#tutorialNextButton"),
  languageGateDialog: document.querySelector("#languageGateDialog"),
  languageGateButtons: document.querySelectorAll("[data-language-choice]"),
  welcomeDialog: document.querySelector("#welcomeDialog"),
  welcomeLanguageSelect: document.querySelector("#welcomeLanguageSelect"),
  welcomeStartButton: document.querySelector("#welcomeStartButton"),
  welcomeTutorialButton: document.querySelector("#welcomeTutorialButton"),
  setupRestartButton: document.querySelector("#setupRestartButton"),
  setupDialog: document.querySelector("#setupDialog"),
  setupForm: document.querySelector("#setupForm"),
  setupGoalFields: document.querySelector("#setupGoalFields"),
  setupGoalName: document.querySelector("#setupGoalName"),
  setupGoalTarget: document.querySelector("#setupGoalTarget"),
  setupCategoryChoices: document.querySelector("#setupCategoryChoices"),
  completeSetupButton: document.querySelector("#completeSetupButton"),
  emojiPickerDialog: document.querySelector("#emojiPickerDialog"),
  emojiPickerGrid: document.querySelector("#emojiPickerGrid"),
  exportDataButton: document.querySelector("#exportDataButton"),
  exportCsvButton: document.querySelector("#exportCsvButton"),
  importDataButton: document.querySelector("#importDataButton"),
  importDataInput: document.querySelector("#importDataInput"),
  cloudBackupPanel: document.querySelector("#cloudBackupPanel"),
  cloudBackupStatus: document.querySelector("#cloudBackupStatus"),
  connectGoogleDriveButton: document.querySelector("#connectGoogleDriveButton"),
  backupToDriveButton: document.querySelector("#backupToDriveButton"),
  restoreFromDriveButton: document.querySelector("#restoreFromDriveButton"),
  disconnectGoogleDriveButton: document.querySelector("#disconnectGoogleDriveButton"),
  cloudConflictDialog: document.querySelector("#cloudConflictDialog"),
  cloudConflictSummary: document.querySelector("#cloudConflictSummary"),
  clearDataButton: document.querySelector("#clearDataButton"),
  clearDataDialog: document.querySelector("#clearDataDialog"),
  clearDataConfirmCheck: document.querySelector("#clearDataConfirmCheck"),
  clearDataConfirmButton: document.querySelector("#clearDataConfirmButton"),
  soundModeControl: document.querySelector("#soundModeControl"),
  languageSelect: document.querySelector("#languageSelect"),
  toast: document.querySelector("#toast"),
  onboardingHint: document.querySelector("#onboardingHint"),
  dismissOnboardingButton: document.querySelector("#dismissOnboardingButton"),
  dayDetailDialog: document.querySelector("#dayDetailDialog"),
  dayDetailTitle: document.querySelector("#dayDetailTitle"),
  dayDetailSummary: document.querySelector("#dayDetailSummary"),
  dayDetailList: document.querySelector("#dayDetailList"),
};

function formatMoney(value) {
  return `$${Number(value).toLocaleString("zh-HK", {
    maximumFractionDigits: 1,
  })}`;
}

function getRecordCountLabel(count) {
  return state.language === "en"
    ? `${count} ${count === 1 ? "record" : "records"}`
    : `${count}筆`;
}

function getRecordUnitLabel(count) {
  if (state.language === "en") return count === 1 ? "record" : "records";
  return t("accounts.records");
}

function getUsageLabel(count) {
  if (state.language === "en") return `${count} ${t("accounts.used")}`;
  return `${count}${t("accounts.used")}`;
}

function getShortActionLabel(action) {
  if (state.language === "en") return action === "edit" ? "Edit" : "Delete";
  return action === "edit" ? "改" : "刪";
}

function getLocale() {
  return state.language === "en" ? "en-US" : "zh-HK";
}

function getSelectedMonthLabel() {
  const date = new Date(state.calendarYear, state.calendarMonth, 1);
  return date.toLocaleDateString(getLocale(), { year: "numeric", month: "long" });
}

function formatCalendarMoney(value) {
  const amount = Math.abs(Number(value));
  if (amount >= 10000) {
    return `$${(amount / 10000).toLocaleString("zh-HK", {
      maximumFractionDigits: 1,
    })}萬`;
  }
  if (amount >= 1000) {
    return `$${(amount / 1000).toLocaleString("zh-HK", {
      maximumFractionDigits: 1,
    })}k`;
  }
  return formatMoney(amount);
}

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "\"": "&quot;",
    "'": "&#039;",
  })[character]);
}

function getCategoryIconSrc(category) {
  if (!category) return "";
  return category.iconImage
    || hamsterCategoryIconAssets[category.id]
    || hamsterCategoryIconByLabel[category.label]
    || "";
}

function getAccountIconSrc(account) {
  if (!account) return "";
  if (account.iconImage) return account.iconImage;
  if (account.id === "cash") return hamsterCategoryIconAssets.cash;
  if (account.id === "bank") return hamsterCategoryIconAssets.bank;
  if (account.id === "credit") return hamsterCategoryIconAssets.creditCard;
  return "";
}

function renderCategoryIcon(category, className = "category-visual", fallback = "項") {
  const src = getCategoryIconSrc(category);
  const icon = String(category?.icon || "").trim();
  const classes = `${className} category-visual${src ? " has-category-image" : ""}${!src && !icon ? " is-empty" : ""}`;
  if (src) {
    return `
      <span class="${escapeHtml(classes)}" aria-hidden="true">
        <img src="${escapeHtml(src)}" alt="" loading="lazy" decoding="async" draggable="false" />
      </span>
    `;
  }
  return `<span class="${escapeHtml(classes)}" aria-hidden="true">${escapeHtml(icon || (category ? "" : fallback))}</span>`;
}

function renderAccountIcon(account, className = "account-icon", fallback = "帳") {
  const src = getAccountIconSrc(account);
  const icon = String(account?.icon || "").trim();
  const classes = `${className}${src ? " has-account-image" : ""}${!src && !icon ? " is-empty" : ""}`;
  if (src) {
    return `
      <span class="${escapeHtml(classes)}" aria-hidden="true">
        <img src="${escapeHtml(src)}" alt="" loading="lazy" decoding="async" draggable="false" />
      </span>
    `;
  }
  return `<span class="${escapeHtml(classes)}" aria-hidden="true">${escapeHtml(icon || fallback)}</span>`;
}

function renderCategoryIconButtonPreview() {
  const src = els.categoryIconImage.value;
  if (src) {
    els.categoryIconButton.innerHTML = `<img src="${escapeHtml(src)}" alt="" loading="lazy" decoding="async" draggable="false" />`;
    els.categoryIconButton.classList.add("has-category-image");
    els.categoryIconButton.classList.remove("is-empty");
    return;
  }
  const icon = els.categoryIcon.value.trim();
  if (icon) {
    els.categoryIconButton.textContent = icon;
    els.categoryIconButton.classList.remove("is-empty");
    els.categoryIconButton.classList.remove("has-category-image");
    return;
  }
  els.categoryIconButton.textContent = "＋";
  els.categoryIconButton.classList.add("is-empty");
  els.categoryIconButton.classList.remove("has-category-image");
}

function renderAccountIconButtonPreview() {
  const src = els.accountIconImage.value;
  if (src) {
    els.accountIconButton.innerHTML = `<img src="${escapeHtml(src)}" alt="" loading="lazy" decoding="async" draggable="false" />`;
    els.accountIconButton.classList.add("has-account-image");
    els.accountIconButton.classList.remove("is-empty");
    return;
  }
  const icon = els.accountIcon.value.trim();
  if (icon) {
    els.accountIconButton.textContent = icon;
    els.accountIconButton.classList.remove("is-empty");
    els.accountIconButton.classList.remove("has-account-image");
    return;
  }
  els.accountIconButton.textContent = "＋";
  els.accountIconButton.classList.add("is-empty");
  els.accountIconButton.classList.remove("has-account-image");
}

function setCategoryFormIcon(icon, iconImage = "") {
  els.categoryIcon.value = icon || "";
  els.categoryIconImage.value = iconImage || "";
  renderCategoryIconButtonPreview();
}

function setAccountFormIcon(icon, iconImage = "") {
  els.accountIcon.value = icon || "";
  els.accountIconImage.value = iconImage || "";
  renderAccountIconButtonPreview();
}

function toDateInputValue(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function toTimeInputValue(date) {
  const hours = String(date.getHours()).padStart(2, "0");
  const minutes = String(date.getMinutes()).padStart(2, "0");
  return `${hours}:${minutes}`;
}

function parseDateInput(value) {
  const [year, month, day] = String(value || "").split("-").map(Number);
  if (!year || !month || !day) return new Date();
  return new Date(year, month - 1, day);
}

function dateInputToIso(value, baseDate = new Date()) {
  const date = parseDateInput(value);
  date.setHours(baseDate.getHours(), baseDate.getMinutes(), baseDate.getSeconds(), baseDate.getMilliseconds());
  return date.toISOString();
}

function dateTimeInputToIso(dateValue, timeValue, baseDate = new Date()) {
  const date = parseDateInput(dateValue);
  const [hours, minutes] = String(timeValue || "").split(":").map(Number);
  date.setHours(
    Number.isFinite(hours) ? hours : baseDate.getHours(),
    Number.isFinite(minutes) ? minutes : baseDate.getMinutes(),
    baseDate.getSeconds(),
    baseDate.getMilliseconds()
  );
  return date.toISOString();
}

function addDays(dateValue, days) {
  const date = parseDateInput(dateValue);
  date.setDate(date.getDate() + days);
  return toDateInputValue(date);
}

function addMonths(dateValue, months) {
  const date = parseDateInput(dateValue);
  const originalDay = date.getDate();
  date.setDate(1);
  date.setMonth(date.getMonth() + months);
  const lastDay = new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  date.setDate(Math.min(originalDay, lastDay));
  return toDateInputValue(date);
}

function saveRecords() {
  localStorage.setItem("piggy-records", JSON.stringify(state.records));
}

function saveCategories() {
  localStorage.setItem("piggy-expense-categories-v2", JSON.stringify(expenseCategories));
  localStorage.setItem("piggy-income-categories-v2", JSON.stringify(incomeCategories));
}

function saveBudgets() {
  localStorage.setItem("hamster-budgets-v1", JSON.stringify(budgets));
}

function saveAccounts() {
  localStorage.setItem("hamster-accounts-v1", JSON.stringify(accounts));
}

function saveAccountOpeningBalances() {
  localStorage.setItem("hamster-account-opening-balances-v1", JSON.stringify(accountOpeningBalances));
}

function saveFavoriteCategories() {
  localStorage.setItem("hamster-favorite-categories-v1", JSON.stringify(favoriteCategories));
}

function saveSavingsGoals() {
  localStorage.setItem("hamster-savings-goals-v1", JSON.stringify(savingsGoals));
}

function saveGoalMilestones() {
  localStorage.setItem(goalMilestoneStorageKey, JSON.stringify(goalMilestones));
}

function saveRecurringRules() {
  localStorage.setItem("hamster-recurring-rules-v1", JSON.stringify(recurringRules));
}

function saveActiveGoal(goalId = state.activeGoalId) {
  const goal = getGoalById(goalId);
  state.activeGoalId = goal.id;
  localStorage.setItem("piggy-active-goal", state.activeGoalId);
}

function resetAppData() {
  state.records = [];
  state.undoRecord = null;
  state.pendingEditId = null;
  state.pendingCategoryEdit = null;
  state.pendingAccountEdit = null;
  state.recordsScope = "day";
  state.recordsFilterDate = toDateInputValue(new Date());
  state.recordsAccountId = "all";
  state.recordsSearch = "";
  expenseCategories = mergeDefaultCategoryIcons(defaultExpenseCategories, defaultExpenseCategories);
  incomeCategories = mergeDefaultCategoryIcons(defaultIncomeCategories, defaultIncomeCategories);
  budgets = { ...defaultBudgets };
  accounts = normalizeAccounts(defaultAccounts);
  accountOpeningBalances = { ...defaultAccountOpeningBalances };
  favoriteCategories = normalizeFavoriteCategories(defaultFavoriteCategories);
  savingsGoals = normalizeSavingsGoals(defaultSavingsGoals);
  goalMilestones = {};
  recurringRules = [];
  state.activeGoalId = defaultSavingsGoals[0].id;
  state.pendingAccountId = getSelectableAccountId("cash");
  state.setupCompleted = false;
  state.showOnboarding = true;
  localStorage.setItem(setupStorageKey, "false");
  localStorage.removeItem(languageGateStorageKey);
  localStorage.removeItem(onboardingStorageKey);
  localStorage.removeItem(welcomeStorageKey);
  localStorage.removeItem(dragDemoStorageKey);
  localStorage.setItem("hamster-last-account", state.pendingAccountId);
  saveRecords();
  saveCategories();
  saveBudgets();
  saveAccounts();
  saveAccountOpeningBalances();
  saveFavoriteCategories();
  saveSavingsGoals();
  saveGoalMilestones();
  saveRecurringRules();
  saveActiveGoal(state.activeGoalId);
}

function getBackupDeviceLabel() {
  const platform = navigator.platform || "Browser";
  return `${platform} · ${new Date().toLocaleDateString(getLocale())}`;
}

function createBackupPayload({ source = "local" } = {}) {
  return {
    app: "守財倉鼠記帳",
    version: 3,
    exportedAt: new Date().toISOString(),
    backupId: "hamster-drive-backup",
    source,
    deviceLabel: getBackupDeviceLabel(),
    records: state.records,
    expenseCategories,
    incomeCategories,
    budgets,
    accounts,
    accountOpeningBalances,
    favoriteCategories,
    savingsGoals,
    goalMilestones,
    recurringRules,
    activeGoalId: state.activeGoalId,
    soundMode: state.soundMode,
    soundEnabled: state.soundEnabled,
    lastAccountId: state.pendingAccountId,
    setupCompleted: state.setupCompleted,
  };
}

function downloadBackupPayload(backup) {
  const blob = new Blob([JSON.stringify(backup, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  const date = new Date().toISOString().slice(0, 10);
  link.href = url;
  link.download = `hamster-bookkeeping-backup-${date}.json`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

function normalizeBackupRecords(records) {
  return (Array.isArray(records) ? records : [])
    .filter((record) => record && record.id && record.type && record.category && Number(record.amount) > 0)
    .map((record) => ({
      ...record,
      amount: Number(record.amount),
      createdAt: record.createdAt || new Date().toISOString(),
    }));
}

function mergeById(localItems, cloudItems) {
  const map = new Map();
  (Array.isArray(cloudItems) ? cloudItems : []).forEach((item) => {
    if (item?.id) map.set(item.id, item);
  });
  (Array.isArray(localItems) ? localItems : []).forEach((item) => {
    if (item?.id) map.set(item.id, item);
  });
  return Array.from(map.values());
}

function mergeFavoriteCategoryGroups(localGroups, cloudGroups) {
  const result = normalizeFavoriteCategories(cloudGroups || defaultFavoriteCategories);
  const local = normalizeFavoriteCategories(localGroups || defaultFavoriteCategories);
  return {
    expense: local.expense.length ? local.expense.slice(0, maxFavoriteCategories) : result.expense.slice(0, maxFavoriteCategories),
    income: local.income.length ? local.income.slice(0, maxFavoriteCategories) : result.income.slice(0, maxFavoriteCategories),
  };
}

function mergeBackupPayloads(localBackup, cloudBackup) {
  const recordMap = new Map();
  normalizeBackupRecords(cloudBackup?.records).forEach((record) => recordMap.set(record.id, record));
  normalizeBackupRecords(localBackup?.records).forEach((record) => recordMap.set(record.id, record));
  const mergedExpenseCategories = mergeById(localBackup?.expenseCategories, cloudBackup?.expenseCategories);
  const mergedIncomeCategories = mergeById(localBackup?.incomeCategories, cloudBackup?.incomeCategories);
  const mergedGoals = mergeById(localBackup?.savingsGoals, cloudBackup?.savingsGoals);

  return {
    ...cloudBackup,
    ...localBackup,
    version: 3,
    exportedAt: new Date().toISOString(),
    backupId: "hamster-drive-backup",
    source: "merged",
    records: Array.from(recordMap.values()).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)),
    expenseCategories: mergedExpenseCategories.length ? mergedExpenseCategories : defaultExpenseCategories,
    incomeCategories: mergedIncomeCategories.length ? mergedIncomeCategories : defaultIncomeCategories,
    budgets: { ...(cloudBackup?.budgets || {}), ...(localBackup?.budgets || {}) },
    accounts: mergeById(localBackup?.accounts, cloudBackup?.accounts),
    accountOpeningBalances: {
      ...defaultAccountOpeningBalances,
      ...(cloudBackup?.accountOpeningBalances || {}),
      ...(localBackup?.accountOpeningBalances || {}),
    },
    favoriteCategories: mergeFavoriteCategoryGroups(localBackup?.favoriteCategories, cloudBackup?.favoriteCategories),
    savingsGoals: mergedGoals.length ? mergedGoals : defaultSavingsGoals,
    goalMilestones: { ...(cloudBackup?.goalMilestones || {}), ...(localBackup?.goalMilestones || {}) },
    recurringRules: mergeById(localBackup?.recurringRules, cloudBackup?.recurringRules),
    soundMode: localBackup?.soundMode || cloudBackup?.soundMode || "light",
    soundEnabled: typeof localBackup?.soundEnabled === "boolean" ? localBackup.soundEnabled : cloudBackup?.soundEnabled,
    lastAccountId: localBackup?.lastAccountId || cloudBackup?.lastAccountId || "cash",
    setupCompleted: typeof localBackup?.setupCompleted === "boolean" ? localBackup.setupCompleted : Boolean(cloudBackup?.setupCompleted),
  };
}

function getBackupSummary(backup) {
  const recordCount = Array.isArray(backup?.records) ? backup.records.length : 0;
  const exportedAt = backup?.exportedAt ? new Date(backup.exportedAt).toLocaleString(getLocale()) : t("backup.summary.unknownTime");
  return state.language === "en"
    ? `${recordCount} ${getRecordUnitLabel(recordCount)} · ${exportedAt}`
    : `${recordCount} ${t("backup.summary.recordUnit")} · ${exportedAt}`;
}

function applyBackupPayload(backup, { silent = false } = {}) {
  if (!backup || !Array.isArray(backup.records)) {
    throw new Error("Invalid backup");
  }

  state.records = normalizeBackupRecords(backup.records);

  if (Array.isArray(backup.expenseCategories)) {
    expenseCategories = mergeDefaultCategoryIcons(backup.expenseCategories, defaultExpenseCategories);
  }
  if (Array.isArray(backup.incomeCategories)) {
    incomeCategories = mergeDefaultCategoryIcons(backup.incomeCategories, defaultIncomeCategories);
  }
  if (backup.budgets && typeof backup.budgets === "object") budgets = backup.budgets;
  if (Array.isArray(backup.accounts)) accounts = normalizeAccounts(backup.accounts);
  if (backup.accountOpeningBalances && typeof backup.accountOpeningBalances === "object") {
    accountOpeningBalances = { ...defaultAccountOpeningBalances, ...backup.accountOpeningBalances };
  }
  if (backup.favoriteCategories && typeof backup.favoriteCategories === "object") {
    favoriteCategories = normalizeFavoriteCategories(backup.favoriteCategories);
  }
  if (Array.isArray(backup.savingsGoals)) savingsGoals = normalizeSavingsGoals(backup.savingsGoals);
  if (backup.goalMilestones && typeof backup.goalMilestones === "object") {
    goalMilestones = Object.fromEntries(
      Object.entries(backup.goalMilestones)
        .map(([goalId, milestone]) => [String(goalId), getGoalMilestone(Number(milestone) || 0)])
        .filter(([goalId, milestone]) => goalId && milestone)
    );
  }
  if (Array.isArray(backup.recurringRules)) recurringRules = backup.recurringRules;
  if (typeof backup.setupCompleted === "boolean") {
    state.setupCompleted = backup.setupCompleted;
    localStorage.setItem(setupStorageKey, state.setupCompleted ? "true" : "false");
  }
  if (savingsGoals.some((goal) => goal.id === backup.activeGoalId)) {
    saveActiveGoal(backup.activeGoalId);
  }
  if (backup.soundMode || typeof backup.soundEnabled === "boolean") {
    setSoundMode(backup.soundMode || (backup.soundEnabled ? "light" : "off"), { silent: true });
  }
  if (backup.lastAccountId) {
    state.pendingAccountId = getSelectableAccountId(backup.lastAccountId);
    localStorage.setItem("hamster-last-account", state.pendingAccountId);
  }

  saveCategories();
  saveBudgets();
  saveAccounts();
  saveAccountOpeningBalances();
  saveFavoriteCategories();
  saveSavingsGoals();
  saveGoalMilestones();
  saveRecurringRules();
  saveRecords();
  renderCategories();
  renderAccountChoices();
  renderTransferForm();
  renderRecurringFormOptions();
  renderAll();
  showPage("home");
  if (!silent) {
    playSound("success");
    showToast(t("toast.backupImported"));
  }
}

function exportBackup() {
  downloadBackupPayload(createBackupPayload());
}

function exportCsv() {
  const headers = ["日期", "類型", "分類", "帳戶", "轉出", "轉入", "金額", "備註"];
  const rows = state.records
    .slice()
    .sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt))
    .map((record) => {
      const category = getRecordCategory(record);
      const date = new Date(record.createdAt).toLocaleString(getLocale());
      return [
        date,
        record.type === "transfer" ? "轉帳" : record.type === "expense" ? "支出" : "收入",
        category.label,
        record.account?.label || "",
        record.fromAccount?.label || "",
        record.toAccount?.label || "",
        record.amount,
        record.note || "",
      ];
    });
  const csv = [headers, ...rows]
    .map((row) => row.map((cell) => `"${String(cell).replace(/"/g, "\"\"")}"`).join(","))
    .join("\n");
  const blob = new Blob([`\uFEFF${csv}`], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  const date = new Date().toISOString().slice(0, 10);
  link.href = url;
  link.download = `hamster-bookkeeping-records-${date}.csv`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

function importBackup(file) {
  const reader = new FileReader();
  reader.addEventListener("load", () => {
    try {
      const backup = JSON.parse(reader.result);
      applyBackupPayload(backup);
    } catch {
      playSound("delete");
      showToast(t("toast.invalidBackup"));
    } finally {
      els.importDataInput.value = "";
    }
  });
  reader.readAsText(file);
}

function createId() {
  if (crypto.randomUUID) return crypto.randomUUID();
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function normalizeSoundMode(value) {
  return ["off", "light", "full"].includes(value) ? value : "light";
}

function setSoundMode(mode, options = {}) {
  state.soundMode = normalizeSoundMode(mode);
  state.soundEnabled = state.soundMode !== "off";
  localStorage.setItem("hamster-sound-mode", state.soundMode);
  localStorage.setItem("hamster-sound-enabled", state.soundEnabled ? "true" : "false");
  els.soundModeControl.querySelectorAll("[data-sound-mode]").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.soundMode === state.soundMode);
  });
  if (!options.silent && state.soundEnabled) playSound(state.soundMode === "full" ? "goalWin" : "success");
}

function applyLanguage() {
  document.documentElement.lang = state.language === "en" ? "en" : "zh-Hant";
  document.title = t("app.title", "守財倉鼠記帳");
  document.querySelector('meta[name="apple-mobile-web-app-title"]')?.setAttribute("content", t("app.title", "守財倉鼠"));

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.textContent = t(element.dataset.i18n, element.textContent);
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    element.setAttribute("placeholder", t(element.dataset.i18nPlaceholder, element.getAttribute("placeholder") || ""));
  });
  document.querySelectorAll("[data-i18n-aria]").forEach((element) => {
    element.setAttribute("aria-label", t(element.dataset.i18nAria, element.getAttribute("aria-label") || ""));
  });
  if (els.languageSelect) els.languageSelect.value = state.language;
  if (els.welcomeLanguageSelect) els.welcomeLanguageSelect.value = state.language;
}

function setLanguage(language, options = {}) {
  state.language = normalizeLanguage(language);
  localStorage.setItem(languageStorageKey, state.language);
  applyLanguage();
  if (!options.silent) {
    renderCategories();
    renderNumberPad();
    renderAll();
    showToast(state.language === "en" ? "Language updated" : "語言已更新");
  }
}

function getSuggestedLanguage() {
  const browserLanguages = Array.isArray(navigator.languages) && navigator.languages.length ? navigator.languages : [navigator.language || ""];
  return browserLanguages.some((language) => String(language).toLowerCase().startsWith("en")) ? "en" : "zh-Hant";
}

function syncLanguageGateSuggestion() {
  const suggestedLanguage = getSuggestedLanguage();
  els.languageGateButtons.forEach((button) => {
    const isSuggested = button.dataset.languageChoice === suggestedLanguage;
    button.classList.toggle("is-suggested", isSuggested);
    button.setAttribute("aria-current", isSuggested ? "true" : "false");
  });
}

function openLanguageGate() {
  if (localStorage.getItem(languageGateStorageKey)) return false;
  if (els.languageGateDialog.open) return true;
  syncLanguageGateSuggestion();
  els.languageGateDialog.showModal();
  playSound("open");
  return true;
}

function completeLanguageGate(language) {
  setLanguage(language, { silent: true });
  localStorage.setItem(languageGateStorageKey, "true");
  renderCategories();
  renderNumberPad();
  renderAll();
  if (els.languageGateDialog.open) els.languageGateDialog.close();
  window.setTimeout(() => openWelcomeDialog({ force: true }), 120);
}

function ensureAudioContext() {
  if (state.soundMode === "off") return null;
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) return null;
  if (!audioContext) audioContext = new AudioContextClass();
  if (audioContext.state === "suspended") audioContext.resume();
  return audioContext;
}

const soundPatterns = {
  tap: {
    light: [{ frequency: 420, start: 0, duration: 0.035, volume: 0.035 }],
    full: [{ frequency: 440, start: 0, duration: 0.035, volume: 0.045 }],
  },
  nav: {
    light: [{ frequency: 460, start: 0, duration: 0.045, volume: 0.032 }],
    full: [
      { frequency: 420, start: 0, duration: 0.035, volume: 0.036 },
      { frequency: 560, start: 0.035, duration: 0.045, volume: 0.026 },
    ],
  },
  plus: {
    light: [{ frequency: 620, start: 0, duration: 0.05, volume: 0.04 }],
    full: [
      { frequency: 560, start: 0, duration: 0.045, volume: 0.05 },
      { frequency: 820, start: 0.045, duration: 0.06, volume: 0.045 },
    ],
  },
  magnet: {
    light: [{ frequency: 720, start: 0, duration: 0.028, volume: 0.026 }],
    full: [
      { frequency: 680, start: 0, duration: 0.035, volume: 0.03 },
      { frequency: 920, start: 0.03, duration: 0.04, volume: 0.025 },
    ],
  },
  open: {
    light: [{ frequency: 620, start: 0, duration: 0.06, volume: 0.036 }],
    full: [
      { frequency: 520, start: 0, duration: 0.045, volume: 0.034 },
      { frequency: 760, start: 0.045, duration: 0.065, volume: 0.036 },
    ],
  },
  close: {
    light: [{ frequency: 360, start: 0, duration: 0.05, volume: 0.03 }],
    full: [
      { frequency: 520, start: 0, duration: 0.035, volume: 0.03 },
      { frequency: 320, start: 0.035, duration: 0.055, volume: 0.026 },
    ],
  },
  success: {
    light: [
      { frequency: 520, start: 0, duration: 0.055, volume: 0.04 },
      { frequency: 780, start: 0.055, duration: 0.07, volume: 0.035 },
    ],
    full: [
      { frequency: 520, start: 0, duration: 0.055, volume: 0.05 },
      { frequency: 780, start: 0.055, duration: 0.07, volume: 0.045 },
      { frequency: 1040, start: 0.12, duration: 0.08, volume: 0.035 },
    ],
  },
  coinDrop: {
    light: [
      { frequency: 760, start: 0, duration: 0.055, volume: 0.038 },
      { frequency: 1040, start: 0.06, duration: 0.06, volume: 0.032 },
    ],
    full: [
      { frequency: 620, start: 0, duration: 0.045, volume: 0.044 },
      { frequency: 940, start: 0.045, duration: 0.055, volume: 0.04 },
      { frequency: 1220, start: 0.105, duration: 0.075, volume: 0.032 },
    ],
  },
  receiptStamp: {
    light: [{ frequency: 300, start: 0, duration: 0.04, volume: 0.036 }],
    full: [
      { frequency: 360, start: 0, duration: 0.035, volume: 0.044 },
      { frequency: 220, start: 0.035, duration: 0.055, volume: 0.03 },
    ],
  },
  notice: {
    light: [{ frequency: 560, start: 0, duration: 0.06, volume: 0.032 }],
    full: [
      { frequency: 520, start: 0, duration: 0.055, volume: 0.035 },
      { frequency: 440, start: 0.07, duration: 0.07, volume: 0.03 },
    ],
  },
  goalWin: {
    light: [
      { frequency: 660, start: 0, duration: 0.06, volume: 0.04 },
      { frequency: 990, start: 0.07, duration: 0.08, volume: 0.034 },
    ],
    full: [
      { frequency: 640, start: 0, duration: 0.055, volume: 0.045 },
      { frequency: 820, start: 0.055, duration: 0.065, volume: 0.04 },
      { frequency: 1100, start: 0.125, duration: 0.095, volume: 0.036 },
      { frequency: 1320, start: 0.205, duration: 0.08, volume: 0.028 },
    ],
  },
  delete: {
    light: [{ frequency: 260, start: 0, duration: 0.05, volume: 0.034 }],
    full: [
      { frequency: 260, start: 0, duration: 0.045, volume: 0.045 },
      { frequency: 180, start: 0.045, duration: 0.06, volume: 0.035 },
    ],
  },
  clear: {
    light: [{ frequency: 210, start: 0, duration: 0.055, volume: 0.04 }],
    full: [
      { frequency: 210, start: 0, duration: 0.055, volume: 0.05 },
      { frequency: 150, start: 0.065, duration: 0.08, volume: 0.035 },
    ],
  },
};

function getSoundPattern(kind = "tap") {
  const mode = normalizeSoundMode(state.soundMode);
  if (mode === "off") return [];
  const pattern = soundPatterns[kind] || soundPatterns.tap;
  return pattern[mode] || pattern.light || [];
}

function playSound(kind = "tap") {
  const pattern = getSoundPattern(kind);
  if (!pattern.length) return;
  const context = ensureAudioContext();
  if (!context) return;
  const now = context.currentTime;

  pattern.forEach((note) => {
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(note.frequency, now + note.start);
    gain.gain.setValueAtTime(0.0001, now + note.start);
    gain.gain.exponentialRampToValueAtTime(note.volume, now + note.start + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + note.start + note.duration);
    oscillator.connect(gain);
    gain.connect(context.destination);
    oscillator.start(now + note.start);
    oscillator.stop(now + note.start + note.duration + 0.02);
  });
}

function vibrateOnce(duration = 12) {
  if (navigator.vibrate) navigator.vibrate(duration);
}

function startSplashAnimation() {
  if (!els.appSplash) return;
  const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
  const showDuration = reduceMotion ? 260 : 1120;
  const hideDuration = reduceMotion ? 90 : 260;

  document.body.classList.add("is-splashing");
  setTimeout(() => {
    els.appSplash.classList.add("is-hiding");
    document.body.classList.remove("is-splashing");
    setTimeout(() => {
      els.appSplash.hidden = true;
    }, hideDuration);
  }, showDuration);
}

function showToast(message, action = null) {
  els.toast.innerHTML = `
    <span>${escapeHtml(message)}</span>
    ${action ? `<button type="button" data-toast-action="${escapeHtml(action.id)}">${escapeHtml(action.label)}</button>` : ""}
  `;
  els.toast.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    els.toast.classList.remove("is-visible");
  }, action ? 3600 : 1500);
}

function getCategories(type) {
  return type === "expense" ? expenseCategories : incomeCategories;
}

function findCategory(type, id) {
  return getCategories(type).find((category) => category.id === id);
}

function getRecordCategory(record) {
  if (record.type === "transfer") return { id: "transfer", label: "轉帳", icon: "轉" };
  return findCategory(record.type, record.category.id) || record.category;
}

function getBudgetForCategory(categoryId) {
  return Number(budgets[categoryId] ?? defaultBudgets[categoryId] ?? 1000);
}

function normalizeAccountLabel(value) {
  return String(value || "").trim().slice(0, 16);
}

function normalizeAccountIcon(value, label = "帳") {
  return String(value || label || "帳").trim().slice(0, 2) || "帳";
}

function normalizeAccounts(savedAccounts) {
  const merged = new Map(defaultAccounts.map((account) => [
    account.id,
    { ...account, iconImage: account.iconImage || "", hidden: Boolean(account.hidden), protected: true },
  ]));
  const source = Array.isArray(savedAccounts) ? savedAccounts : [];

  source.forEach((account) => {
    if (!account || account.id === "main") return;
    const id = String(account.id || "").trim();
    const label = normalizeAccountLabel(account.label);
    if (!id || !label) return;
    const defaultAccount = defaultAccounts.find((item) => item.id === id);
    merged.set(id, {
      id,
      label,
      icon: normalizeAccountIcon(account.icon, label),
      iconImage: account.iconImage || "",
      hidden: Boolean(account.hidden),
      protected: Boolean(account.protected || defaultAccount),
    });
  });

  const normalized = Array.from(merged.values());
  if (!normalized.some((account) => !account.hidden) && normalized[0]) {
    normalized[0].hidden = false;
  }
  return normalized;
}

function normalizeFavoriteCategories(savedFavorites) {
  const normalizeList = (type) => {
    const source = Array.isArray(savedFavorites?.[type])
      ? savedFavorites[type]
      : defaultFavoriteCategories[type];

    return orderFavoriteCategoryIds(type, source);
  };

  return {
    expense: normalizeList("expense"),
    income: normalizeList("income"),
  };
}

function orderFavoriteCategoryIds(type, categoryIds) {
  const uniqueIds = Array.isArray(categoryIds) ? [...new Set(categoryIds)] : [];
  const categories = getCategories(type);
  return categories.map((category) => category.id).filter((id) => uniqueIds.includes(id)).slice(0, maxFavoriteCategories);
}

function toggleFavoriteCategory(type, categoryId) {
  const normalizedType = type === "income" ? "income" : "expense";
  const available = new Set(getCategories(normalizedType).map((category) => category.id));
  if (!available.has(categoryId)) return false;

  const currentList = favoriteCategories[normalizedType] || [];
  const isFavorite = currentList.includes(categoryId);
  const trimmedCurrentList = !isFavorite && currentList.length >= maxFavoriteCategories
    ? currentList.slice(0, maxFavoriteCategories - 1)
    : currentList;
  const nextList = isFavorite
    ? currentList.filter((id) => id !== categoryId)
    : [...trimmedCurrentList, categoryId];
  favoriteCategories = normalizeFavoriteCategories({
    ...favoriteCategories,
    [normalizedType]: orderFavoriteCategoryIds(normalizedType, nextList),
  });
  saveFavoriteCategories();
  renderCategories();
  renderCategoryManager();
  playSound("success");
  showToast(isFavorite ? "已取消快捷" : "已加入快捷");
  return true;
}

function normalizeSavingsGoals(savedGoals) {
  const source = Array.isArray(savedGoals) && savedGoals.length ? savedGoals : defaultSavingsGoals;
  const seen = new Set();
  const normalized = [];
  source.forEach((goal) => {
    const id = String(goal?.id || "").trim();
    const label = String(goal?.label || "").trim().slice(0, 16);
    const target = Math.max(1, Number(goal?.target || 0));
    if (!id || !label || !target || seen.has(id) || normalized.length >= maxSavingsGoals) return;
    seen.add(id);
    normalized.push({ id, label, target });
  });

  return normalized.length
    ? normalized
    : defaultSavingsGoals.slice(0, maxSavingsGoals).map((goal) => ({
      ...goal,
      target: Math.max(1, Number(goal.target) || 1),
    }));
}

function getGoalById(goalId) {
  return savingsGoals.find((goal) => goal.id === goalId) || savingsGoals[0] || defaultSavingsGoals[0];
}

function upsertSavingsGoal(goal) {
  const id = String(goal.id || `goal-${Date.now()}`).trim();
  const label = String(goal.label || "").trim().slice(0, 16);
  const target = Math.max(1, Number(goal.target || 0));
  if (!id || !label || !target) return null;

  const nextGoal = { id, label, target };
  const existingIndex = savingsGoals.findIndex((item) => item.id === id);
  if (existingIndex < 0 && savingsGoals.length >= maxSavingsGoals) {
    showToast("最多只可以有6個儲錢目標");
    playSound("delete");
    return null;
  }
  savingsGoals = existingIndex >= 0
    ? savingsGoals.map((item) => (item.id === id ? nextGoal : item))
    : normalizeSavingsGoals([...savingsGoals, nextGoal]);
  saveSavingsGoals();
  return nextGoal;
}

function deleteSavingsGoal(goalId = state.activeGoalId) {
  if (savingsGoals.length <= 1) {
    showToast(state.language === "en" ? "Keep at least one saving goal" : "至少保留一個儲錢目標");
    playSound("delete");
    return false;
  }

  const targetGoal = getGoalById(goalId);
  const beforeCount = savingsGoals.length;
  savingsGoals = savingsGoals.filter((goal) => goal.id !== targetGoal.id);
  if (savingsGoals.length === beforeCount) return false;

  if (goalMilestones[targetGoal.id] !== undefined) {
    const { [targetGoal.id]: deletedMilestone, ...remainingMilestones } = goalMilestones;
    goalMilestones = remainingMilestones;
    saveGoalMilestones();
  }
  saveSavingsGoals();
  if (state.activeGoalId === targetGoal.id) {
    saveActiveGoal(savingsGoals[0]?.id);
  } else {
    saveActiveGoal(state.activeGoalId);
  }
  renderAll();
  playSound("delete");
  showToast(state.language === "en" ? "Saving goal deleted" : "儲錢目標已刪除");
  return true;
}

function getActiveGoal() {
  return getGoalById(state.activeGoalId);
}

function getGoalProgressSnapshot() {
  const goal = getActiveGoal();
  const { net } = summarizeRecords(getMonthRecords());
  const saved = Math.max(0, net);
  const progress = Math.max(0, Math.min(100, (saved / goal.target) * 100));
  return { goal, saved, target: goal.target, progress };
}

function getGoalMilestone(progress) {
  return [10, 40, 75, 100].reduce((highest, threshold) => (
    progress >= threshold ? threshold : highest
  ), 0);
}

function getGoalMilestoneMessage(goal, milestone) {
  const goalLines = getHamsterLines().goal;
  if (milestone >= 100) return `${goal.label}: ${pickHamsterLine(goalLines.complete, `${goal.id}-complete`, "goal-complete")}`;
  if (milestone >= 75) return `${goal.label}: ${pickHamsterLine(goalLines.near, `${goal.id}-near`, "goal-near")}`;
  if (milestone >= 40) return `${goal.label}: ${pickHamsterLine(goalLines.half, `${goal.id}-half`, "goal-half")}`;
  return `${goal.label}: ${pickHamsterLine(goalLines.start, `${goal.id}-start`, "goal-start")}`;
}

function triggerGoalCelebration() {
  els.goalPanel.classList.remove("is-celebrating");
  void els.goalPanel.offsetWidth;
  els.goalPanel.classList.add("is-celebrating");
  window.setTimeout(() => els.goalPanel.classList.remove("is-celebrating"), 920);
}

function triggerGoalMilestoneFeedback(beforeGoalProgress, afterGoalProgress = getGoalProgressSnapshot()) {
  if (!beforeGoalProgress || beforeGoalProgress.goal.id !== afterGoalProgress.goal.id) return;
  const beforeMilestone = getGoalMilestone(beforeGoalProgress.progress);
  const milestone = getGoalMilestone(afterGoalProgress.progress);
  const recordedMilestone = Number(goalMilestones[afterGoalProgress.goal.id] || 0);
  if (!milestone || milestone <= Math.max(beforeMilestone, recordedMilestone)) return;

  goalMilestones = {
    ...goalMilestones,
    [afterGoalProgress.goal.id]: milestone,
  };
  saveGoalMilestones();
  setPigMood(milestone >= 75 ? "goal" : "happy");
  els.pigMood.textContent = getGoalMilestoneMessage(afterGoalProgress.goal, milestone);
  playMascotAction(milestone >= 100 ? "goal" : "income");
  playSound(milestone >= 100 ? "goalWin" : "success");
  vibrateOnce(milestone >= 100 ? 24 : 12);
  if (milestone >= 100) {
    els.goalBadge.hidden = false;
    triggerGoalCelebration();
  }
}

function setHomeWalletPeriod(period) {
  const nextPeriod = period === "today" ? "today" : "month";
  state.activeWalletPeriod = nextPeriod;
  els.homeWalletPanel.dataset.activePeriod = nextPeriod;
  els.homeWalletPanel.querySelectorAll("[data-wallet-period]").forEach((button) => {
    const isActive = button.dataset.walletPeriod === nextPeriod;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-selected", isActive ? "true" : "false");
  });
  els.homeWalletPanel.querySelectorAll("[data-wallet-slide]").forEach((slide) => {
    slide.classList.toggle("is-active", slide.dataset.walletSlide === nextPeriod);
  });
  els.homeWalletPanel.querySelectorAll(".wallet-dot").forEach((dot, index) => {
    dot.classList.toggle("is-active", index === (nextPeriod === "today" ? 1 : 0));
  });
}

function finishHomeWalletSwipe(clientX) {
  const distance = clientX - state.walletSwipeStartX;
  if (Math.abs(distance) < 44) return;
  setHomeWalletPeriod(distance < 0 ? "today" : "month");
}

function getGoalProjectionLabel(saved, target) {
  if (saved >= target) return "已達成";
  if (saved <= 0) return "開始後估算";
  const remaining = Math.max(0, target - saved);
  const monthsNeeded = Math.max(1, Math.ceil(remaining / saved));
  const eta = new Date();
  eta.setMonth(eta.getMonth() + monthsNeeded);
  return `約${eta.getFullYear()}年${eta.getMonth() + 1}月`;
}

function getAccountById(accountId) {
  if (accountId === "main") return legacyMainAccount;
  return accounts.find((account) => account.id === accountId) || getSelectableAccounts()[0] || defaultAccounts[0];
}

function getSelectableAccounts() {
  const visible = accounts.filter((account) => !account.hidden);
  return visible.length ? visible : accounts.slice(0, 1);
}

function getSelectableAccountId(accountId) {
  const selectable = getSelectableAccounts();
  return selectable.some((account) => account.id === accountId) ? accountId : selectable[0]?.id || "cash";
}

function getRecordAccountFilterOptions() {
  const optionMap = new Map();
  const addOption = (account) => {
    if (!account?.id || !account?.label) return;
    optionMap.set(account.id, { id: account.id, label: account.label });
  };

  accounts.forEach(addOption);
  state.records.forEach((record) => {
    if (record.type === "transfer") {
      addOption(record.fromAccount);
      addOption(record.toAccount);
      return;
    }
    addOption(record.account || getAccountById(record.account?.id || "main"));
  });

  return [
    { id: "all", label: "全部帳戶" },
    ...Array.from(optionMap.values()),
  ];
}

function recordMatchesAccountFilter(record, accountId = state.recordsAccountId) {
  if (!accountId || accountId === "all") return true;
  if (record.type === "transfer") {
    return record.fromAccount?.id === accountId || record.toAccount?.id === accountId;
  }
  return (record.account?.id || "main") === accountId;
}

function renderRecordAccountFilter() {
  const options = getRecordAccountFilterOptions();
  const activeId = options.some((option) => option.id === state.recordsAccountId)
    ? state.recordsAccountId
    : "all";
  state.recordsAccountId = activeId;
  els.recordAccountFilter.innerHTML = options
    .map((option) => `
      <option value="${escapeHtml(option.id)}" ${option.id === activeId ? "selected" : ""}>
        ${escapeHtml(option.id === "all" ? t("records.allAccounts") : option.label)}
      </option>
    `)
    .join("");
}

function getAccountOpeningBalance(accountId) {
  return Number(accountOpeningBalances[accountId] || 0);
}

function getAccountDelta(record, accountId) {
  if (record.type === "transfer") {
    if (record.fromAccount?.id === accountId) return -record.amount;
    if (record.toAccount?.id === accountId) return record.amount;
    return 0;
  }

  if ((record.account?.id || "main") !== accountId) return 0;
  return record.type === "income" ? record.amount : -record.amount;
}

function getTransferCategory() {
  return { id: "transfer", label: "轉帳", icon: "轉" };
}

function setAmountEntry(value) {
  const normalized = String(value)
    .replace(/[^\d.]/g, "")
    .replace(/(\..*)\./g, "$1");
  const [whole, decimal = ""] = normalized.split(".");
  state.amountEntry = normalized.includes(".")
    ? `${whole.slice(0, 7) || "0"}.${decimal.slice(0, 1)}`
    : whole.slice(0, 7);
  els.amountInput.value = state.amountEntry;
  els.amountDisplay.textContent = state.amountEntry ? formatMoney(Number(state.amountEntry)) : "$0";
  syncAmountSaveState();
}

function syncAmountSaveState() {
  const canSave = Number(state.amountEntry) > 0;
  els.saveButton.disabled = !canSave;
  els.saveButton.classList.toggle("is-disabled", !canSave);
}

function appendAmountKey(key) {
  if (key === "backspace") {
    setAmountEntry(state.amountEntry.slice(0, -1));
    return;
  }

  if (key === "." && state.amountEntry.includes(".")) return;
  if (key === "." && !state.amountEntry) {
    setAmountEntry("0.");
    return;
  }

  setAmountEntry(`${state.amountEntry}${key}`);
}

function renderCategories() {
  const expenseDragCategories = getDragCategories("expense");
  const incomeDragCategories = getDragCategories("income");

  els.expenseCategories.innerHTML = expenseDragCategories
    .map(categoryTemplate("expense", expenseDragCategories.length))
    .join("");
  els.incomeCategories.innerHTML = incomeDragCategories
    .map(categoryTemplate("income", incomeDragCategories.length))
    .join("");

  document.querySelectorAll(".category-chip").forEach((button) => {
    button.addEventListener("click", () => {
      const type = button.dataset.type;
      const category = findCategory(type, button.dataset.id);
      if (!category) return;
      playSound("open");
      openAmountDialog(type, category);
    });
  });
}

function categoryTemplate(type, total) {
  return (item, index) => {
    const placement = getRingPlacement(type, index, total);
    return `
    <button class="category-chip" type="button" data-type="${type}" data-id="${escapeHtml(item.id)}" style="--ring-x: ${placement.x}; --ring-y: ${placement.y}; --ticket-delay: ${index * 24}ms;" aria-label="${t(type === "expense" ? "type.expense" : "type.income")}：${escapeHtml(item.label)}">
      <span class="category-ticket">
        ${renderCategoryIcon(item, "category-ticket-icon")}
        <strong>${escapeHtml(item.label)}</strong>
      </span>
    </button>
  `;
  };
}

function getRingPlacement(type, index, total) {
  const progress = total <= 1 ? 0.5 : index / (total - 1);
  const arcLift = Math.sin(progress * Math.PI);
  const x = 12 + progress * 76;
  const y = type === "expense"
    ? 68 - arcLift * 38
    : 32 + arcLift * 38;

  return {
    x: `${x.toFixed(1)}%`,
    y: `${y.toFixed(1)}%`,
  };
}

function getRecentCategories(type, limit = 4) {
  const availableCategories = new Map(getCategories(type).map((category) => [category.id, category]));
  const seen = new Set();
  const recent = [];

  state.records
    .filter((record) => record.type === type)
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .forEach((record) => {
      const category = availableCategories.get(record.category?.id);
      if (!category?.id || seen.has(category.id)) return;
      seen.add(category.id);
      recent.push(category);
    });

  return recent.slice(0, limit);
}

function getFavoriteCategories(type) {
  const categories = getCategories(type);
  const favoriteIds = favoriteCategories[type] || [];
  return favoriteIds
    .map((id) => categories.find((category) => category.id === id))
    .filter(Boolean)
    .slice(0, maxFavoriteCategories);
}

function getDragCategories(type) {
  const categories = getCategories(type);
  const favorites = getFavoriteCategories(type);
  if (favorites.length) return favorites;

  const fillers = [...getRecentCategories(type, maxFavoriteCategories), ...categories];
  const seen = new Set();
  return fillers.filter((category) => {
    if (seen.has(category.id)) return false;
    seen.add(category.id);
    return true;
  }).slice(0, maxFavoriteCategories);
}

function quickCategoryButtonTemplate(type) {
  return (category) => `
    <button type="button" data-quick-category="${escapeHtml(category.id)}" data-quick-type="${type}">
      ${renderCategoryIcon(category, "quick-category-icon")}
      <strong>${escapeHtml(category.label)}</strong>
    </button>
  `;
}

function renderQuickAddDialog(type = state.quickAddType) {
  state.quickAddType = type === "income" ? "income" : "expense";
  const categories = getCategories(state.quickAddType);
  const recent = getRecentCategories(state.quickAddType);

  els.quickTypeSwitch.querySelectorAll("[data-quick-type]").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.quickType === state.quickAddType);
  });

  els.quickRecentCategories.innerHTML = recent.length
    ? recent.map(quickCategoryButtonTemplate(state.quickAddType)).join("")
    : `<div class="quick-empty">${t("quick.emptyRecent")}</div>`;
  els.quickAllCategories.innerHTML = categories
    .map(quickCategoryButtonTemplate(state.quickAddType))
    .join("");
}

function openQuickAddDialog() {
  renderQuickAddDialog(state.quickAddType);
  playSound("open");
  els.quickAddDialog.showModal();
}

function renderDialogCategoryOptions() {
  const type = state.pendingType || "expense";
  els.dialogCategorySelect.innerHTML = getCategories(type)
    .map((category) => `
      <option value="${category.id}" ${category.id === state.pendingCategory?.id ? "selected" : ""}>
        ${escapeHtml(category.label)}
      </option>
    `)
    .join("");
}

function syncAmountDialogTypeCategory() {
  const type = state.pendingType || "expense";
  const category = state.pendingCategory || getCategories(type)[0];
  const typeLabel = t(type === "expense" ? "type.expense" : "type.income");
  state.pendingCategory = category;
  els.dialogType.textContent = typeLabel;
  els.dialogType.classList.toggle("income", type === "income");
  els.dialogCategory.textContent = category?.label || "";
  els.dialogSummary.textContent = `${typeLabel} · ${category?.label || ""}`;
  els.dialogTypeSwitch.querySelectorAll("[data-dialog-type]").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.dialogType === type);
  });
  renderDialogCategoryOptions();
}

function formatDialogDateSummary(value, timeValue = "") {
  const today = toDateInputValue(new Date());
  const timeText = timeValue ? ` ${timeValue}` : "";
  if (!value || value === today) return `${t("amount.date.today")}${timeText}`;
  const date = parseDateInput(value);
  const dateText = date.toLocaleDateString(getLocale(), {
    month: "numeric",
    day: "numeric",
  });
  return `${dateText}${timeText}`;
}

function syncAmountMetaSummary() {
  const account = getAccountById(state.pendingAccountId);
  const note = els.noteInput.value.trim();
  els.dialogDateSummary.textContent = formatDialogDateSummary(els.transactionDateInput.value, els.transactionTimeInput.value);
  els.dialogAccountSummary.textContent = account.label;
  els.dialogNoteSummary.textContent = note ? (note.length > 8 ? `${note.slice(0, 8)}...` : note) : t("common.noNote");
}

function setAmountMetaPanel(panel) {
  const panelTitles = {
    date: t("amount.meta.dateTitle"),
    account: t("amount.meta.accountTitle"),
    note: t("amount.meta.noteTitle"),
  };
  state.activeAmountMetaPanel = panel || null;
  const isOpen = Boolean(state.activeAmountMetaPanel);
  els.dialogMetaPanel.hidden = !isOpen;
  els.dialogMetaPanel.classList.toggle("is-open", isOpen);
  els.dialogMetaPanelTitle.textContent = panelTitles[state.activeAmountMetaPanel] || t("amount.meta.defaultTitle");
  els.dialogMetaSections.forEach((section) => {
    section.hidden = section.dataset.metaSection !== state.activeAmountMetaPanel;
  });
  [
    [els.dialogDateButton, "date"],
    [els.dialogAccountButton, "account"],
    [els.dialogNoteButton, "note"],
  ].forEach(([button, key]) => {
    button.classList.toggle("is-active", state.activeAmountMetaPanel === key);
    button.setAttribute("aria-expanded", state.activeAmountMetaPanel === key ? "true" : "false");
  });

  if (state.activeAmountMetaPanel === "date") els.transactionDateInput.focus();
  if (state.activeAmountMetaPanel === "note") els.noteInput.focus();
}

function setAmountDialogCompact(isCompact) {
  state.isAmountDialogCompact = Boolean(isCompact);
  els.amountDialog.classList.toggle("is-compact", state.isAmountDialogCompact);
  els.amountDialog.classList.toggle("is-expanded", !state.isAmountDialogCompact);
  els.dialogToggleDetailsButton.hidden = !state.isAmountDialogCompact;
}

function setPigMood(mood) {
  els.pigButton.classList.toggle("is-happy", mood === "happy");
  els.pigButton.classList.toggle("is-sad", mood === "sad");
  els.pigMood.classList.toggle("happy", mood === "happy");
  els.pigMood.classList.toggle("sad", mood === "sad");
  els.pigMood.classList.toggle("goal", mood === "goal");
}

function shouldReduceMotion() {
  return typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function setMascotExpression(expression = "normal") {
  if (!els.pigExpression) return;
  const nextExpression = mascotExpressionAssets[expression] ? expression : "normal";
  els.pigButton.dataset.expression = nextExpression;

  if (nextExpression === "normal") {
    els.pigExpression.classList.remove("is-active");
    return;
  }

  els.pigExpression.src = mascotExpressionAssets[nextExpression];
  els.pigExpression.classList.remove("is-active");
  void els.pigExpression.offsetWidth;
  els.pigExpression.classList.add("is-active");
}

function playMascotExpression(expression, duration = 600) {
  if (shouldReduceMotion()) return;
  window.clearTimeout(mascotExpressionTimer);
  setMascotExpression(expression);
  mascotExpressionTimer = window.setTimeout(() => setMascotExpression("normal"), duration);
}

function resetMascotExpression() {
  window.clearTimeout(mascotExpressionTimer);
  setMascotExpression("normal");
}

function playMascotAction(action) {
  const classes = ["action-income", "action-expense", "action-warning", "action-goal"];
  els.pigButton.classList.remove(...classes);
  if (action === "income") {
    playMascotExpression("happy", 820);
  } else if (action === "expense") {
    playMascotExpression("happy", 680);
  } else if (action === "goal") {
    playMascotExpression("happy", 900);
  } else {
    resetMascotExpression();
  }
  void els.pigButton.offsetWidth;
  els.pigButton.classList.add(`action-${action}`);
  setTimeout(() => els.pigButton.classList.remove(`action-${action}`), 950);
}

function playIncomeCollectAnimation(message = "收入已收好") {
  if (!els.incomeCollectEffect) return;
  clearTimeout(incomeCollectTimer);
  els.incomeCollectEffect.classList.remove("is-active");
  els.pigButton.classList.remove("is-collecting-income");
  void els.incomeCollectEffect.offsetWidth;
  els.incomeCollectEffect.classList.add("is-active");
  els.pigButton.classList.add("is-collecting-income");
  els.pigMood.textContent = message;

  incomeCollectTimer = setTimeout(() => {
    els.incomeCollectEffect.classList.remove("is-active");
    els.pigButton.classList.remove("is-collecting-income");
  }, 1050);
}

function updatePigMoodByNet(net) {
  const activeGoal = getActiveGoal();
  const alert = getBudgetAlert();
  if (alert) {
    setPigMood("sad");
    els.pigMood.textContent = pickHamsterLine(getHamsterLines().care.overBudget, `${alert.category.id}-${Math.round(alert.ratio * 100)}`, "care-overBudget");
    if (!els.pigButton.classList.contains("action-warning")) {
      playMascotAction("warning");
      playSound("notice");
    }
    return;
  }

  if (net >= activeGoal.target) {
    setPigMood("goal");
    els.pigMood.textContent = "倉鼠達成儲錢目標";
    if (!els.pigButton.classList.contains("action-goal")) {
      playMascotAction("goal");
      playSound("goalWin");
    }
    return;
  }

  if (net > 0) {
    setPigMood("happy");
    els.pigMood.textContent = "倉鼠儲到錢，好開心";
  } else if (net < 0) {
    setPigMood("sad");
    els.pigMood.textContent = "倉鼠有少少擔心超支";
  } else {
    setPigMood("calm");
    els.pigMood.textContent = getIdleHamsterLine();
  }
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function getCachedDragChips() {
  return Object.values(state.dragTargetMetrics || {})
    .flat()
    .map((metric) => metric.chip)
    .filter(Boolean);
}

function cacheDragTargets() {
  state.dragTargetMetrics = { expense: [], income: [] };
  document.querySelectorAll(".category-chip").forEach((chip) => {
    const type = chip.dataset.type;
    if (!state.dragTargetMetrics[type]) return;
    const rect = chip.getBoundingClientRect();
    state.dragTargetMetrics[type].push({
      chip,
      id: chip.dataset.id,
      centerX: rect.left + rect.width / 2,
      centerY: rect.top + rect.height / 2,
    });
  });
  state.dragBandMetrics = {
    expense: els.expenseBand?.getBoundingClientRect() || null,
    income: els.incomeBand?.getBoundingClientRect() || null,
  };
}

function clearDragFrame() {
  if (!state.dragFrameId) return;
  cancelAnimationFrame(state.dragFrameId);
  state.dragFrameId = 0;
}

function findNearestCachedChip(type, x, y) {
  const metrics = state.dragTargetMetrics?.[type] || [];
  let nearest = null;

  metrics.forEach(({ chip, id, centerX, centerY }) => {
    const distance = Math.hypot(x - centerX, y - centerY);
    if (!nearest || distance < nearest.distance) {
      nearest = { chip, id, distance, centerX, centerY };
    }
  });

  return nearest;
}

function getCategoryAtPoint(type, x, y) {
  const nearest = findNearestCachedChip(type, x, y);
  if (!nearest) return null;

  const band = type === "expense" ? els.expenseBand : els.incomeBand;
  const bandRect = state.dragBandMetrics?.[type] || band.getBoundingClientRect();
  const inMagnetLane = y >= bandRect.top - 96 && y <= bandRect.bottom + 96;
  const maxDistance = inMagnetLane ? 210 : 148;
  if (nearest.distance > maxDistance) return null;

  return findCategory(type, nearest.id) || null;
}

function resetMagneticTickets(chips = getCachedDragChips()) {
  const targetChips = chips.length ? chips : document.querySelectorAll(".category-chip");
  targetChips.forEach((chip) => {
    chip.classList.remove("is-near", "is-hit-target", "is-release-locked");
    chip.style.setProperty("--pull-x", "0px");
    chip.style.setProperty("--pull-y", "0px");
    chip.style.setProperty("--magnet-strength", "0");
    chip.style.setProperty("--ticket-glow-opacity", "0");
  });
}

function updateMagneticTickets(type, x, y) {
  resetMagneticTickets();
  if (!type || !Number.isFinite(x) || !Number.isFinite(y)) return;

  const metrics = state.dragTargetMetrics?.[type] || [];
  metrics.forEach(({ chip, centerX, centerY }) => {
    const dx = x - centerX;
    const dy = y - centerY;
    const distance = Math.hypot(dx, dy);
    const strength = clamp((220 - distance) / 220, 0, 1);
    const pullX = clamp(dx * 0.32 * strength, -30, 30);
    const pullY = clamp(dy * 0.26 * strength, -22, 22);

    chip.classList.toggle("is-near", strength > 0.24);
    chip.style.setProperty("--pull-x", `${pullX.toFixed(1)}px`);
    chip.style.setProperty("--pull-y", `${pullY.toFixed(1)}px`);
    chip.style.setProperty("--magnet-strength", strength.toFixed(2));
    chip.style.setProperty("--ticket-glow-opacity", (strength * 0.78).toFixed(2));
  });
}

function triggerCategoryHitFeedback(type, category) {
  if (!type || !category?.id) {
    state.lastHitFeedbackKey = null;
    return;
  }

  const hitKey = `${type}-${category.id}`;
  if (hitKey === state.lastHitFeedbackKey) return;
  state.lastHitFeedbackKey = hitKey;
  state.lastSoundKey = hitKey;
  playSound("magnet");
  vibrateOnce(12);
}

function setDragPosition(rawX, rawY) {
  const maxDragRadius = 112;
  const distance = Math.hypot(rawX, rawY);
  const elasticOverflow = Math.log1p(distance / maxDragRadius) * 18;
  const elasticRadius = maxDragRadius + Math.min(28, elasticOverflow);
  const ratio = distance > maxDragRadius ? elasticRadius / distance : 1;
  state.dragX = rawX * ratio;
  state.dragY = rawY * ratio;
}

function scheduleDragUI(event) {
  state.dragPointerX = event.clientX;
  state.dragPointerY = event.clientY;
  setDragPosition(event.clientX - state.dragStartX, event.clientY - state.dragStartY);
  if (state.dragFrameId) return;
  state.dragFrameId = requestAnimationFrame(() => {
    state.dragFrameId = 0;
    updateDragUI();
  });
}

function updateDragUI() {
  const dragDistance = Math.hypot(state.dragX, state.dragY);
  const dragX = Number(state.dragX.toFixed(1));
  const dragY = Number(state.dragY.toFixed(1));
  els.dragZone.style.setProperty("--drag-x", `${dragX}px`);
  els.dragZone.style.setProperty("--drag-y", `${dragY}px`);
  els.pigButton.style.setProperty("--drag-x", `${dragX}px`);
  els.pigButton.style.setProperty("--drag-y", `${dragY}px`);
  const previousType = state.activeType;
  const type = dragDistance > 42 && dragY < -28 ? "expense" : dragDistance > 42 && dragY > 28 ? "income" : null;
  state.activeType = type;

  els.dragZone.classList.toggle("is-expense", type === "expense");
  els.dragZone.classList.toggle("is-income", type === "income");
  els.pigButton.classList.toggle("is-ready", Boolean(type) && dragDistance > 58);
  els.expenseBand.classList.toggle("is-active", type === "expense");
  els.incomeBand.classList.toggle("is-active", type === "income");
  if (type && type !== previousType) {
    cacheDragTargets();
  }
  setPigMood(type === "income" ? "happy" : type === "expense" ? "sad" : "calm");

  updateMagneticTickets(type, state.dragPointerX, state.dragPointerY);
  const hoveredCategory = type ? getCategoryAtPoint(type, state.dragPointerX, state.dragPointerY) : null;

  if (hoveredCategory) {
    state.selectedCategory = hoveredCategory;
  } else if (!type) {
    state.selectedCategory = null;
  } else if (type !== previousType || !hoveredCategory) {
    state.selectedCategory = null;
  }

  triggerCategoryHitFeedback(type, state.selectedCategory);

  highlightCategory(type, state.selectedCategory?.id);
  const isReleaseReady = Boolean(type && state.selectedCategory);
  els.dragZone.classList.toggle("is-release-ready", isReleaseReady);
}

function highlightCategory(type, id) {
  document.querySelectorAll(".category-chip").forEach((button) => {
    const isTarget = button.dataset.type === type && button.dataset.id === id;
    button.classList.toggle("is-selected", isTarget);
    button.classList.toggle("is-hit-target", isTarget);
  });
}

function resetDrag() {
  clearDragFrame();
  state.dragX = 0;
  state.dragY = 0;
  state.dragPointerX = 0;
  state.dragPointerY = 0;
  state.activeType = null;
  state.selectedCategory = null;
  state.lastSoundKey = null;
  state.lastHitFeedbackKey = null;
  state.isCommittingDrag = false;
  state.dragTargetMetrics = { expense: [], income: [] };
  state.dragBandMetrics = { expense: null, income: null };
  els.dragZone.classList.remove("is-dragging", "is-expense", "is-income", "is-release-ready");
  els.dragZone.classList.remove("is-committing");
  els.pigButton.classList.remove("is-dragging", "is-ready", "is-committing");
  els.expenseBand.classList.remove("is-active");
  els.incomeBand.classList.remove("is-active");
  els.dragZone.style.setProperty("--drag-x", "0px");
  els.dragZone.style.setProperty("--drag-y", "0px");
  els.pigButton.style.setProperty("--drag-x", "0px");
  els.pigButton.style.setProperty("--drag-y", "0px");
  resetMagneticTickets();
  highlightCategory(null, null);
  setPigMood("calm");
}

function commitDragSelection(type, category) {
  const chip = Array.from(document.querySelectorAll(".category-chip"))
    .find((button) => button.dataset.type === type && button.dataset.id === category.id);

  state.isCommittingDrag = true;
  els.pigButton.classList.remove("is-dragging");
  els.dragZone.classList.add("is-committing");
  els.pigButton.classList.add("is-committing");
  if (chip) chip.classList.add("is-release-locked");
  highlightCategory(type, category.id);
  playSound("open");
  vibrateOnce(16);

  window.setTimeout(() => {
    resetDrag();
    openAmountDialog(type, category, null, { compact: true });
  }, 150);
}

function finishDrag(event) {
  if (state.isCommittingDrag) return;
  if (!els.pigButton.classList.contains("is-dragging")) return;
  clearDragFrame();
  if (event && Number.isFinite(event.clientX) && Number.isFinite(event.clientY)) {
    state.dragPointerX = event.clientX;
    state.dragPointerY = event.clientY;
    setDragPosition(event.clientX - state.dragStartX, event.clientY - state.dragStartY);
    updateDragUI();
  }
  const type = state.activeType;
  const hasPointer = event && Number.isFinite(event.clientX) && Number.isFinite(event.clientY);
  const releaseCategory = type && hasPointer
    ? getCategoryAtPoint(type, event.clientX, event.clientY)
    : null;
  const category = releaseCategory || state.selectedCategory;
  const dragDistance = Math.hypot(state.dragX, state.dragY);
  const shouldOpen = dragDistance > 58;
  if (type && category && shouldOpen) {
    commitDragSelection(type, category);
  } else if (dragDistance < 8) {
    resetDrag();
    openQuickAddDialog();
  } else if (dragDistance > 28) {
    resetDrag();
    showToast(t("toast.dragNeedCategory"));
  } else {
    resetDrag();
  }
}

function openAmountDialog(type, category, record = null, options = {}) {
  state.pendingType = type;
  state.pendingCategory = category;
  state.pendingEditId = record?.id || null;
  state.pendingAccountId = getSelectableAccountId(record?.account?.id || state.pendingAccountId);
  syncAmountDialogTypeCategory();
  setAmountDialogCompact(Boolean(options.compact) && !record);
  setAmountMetaPanel(null);
  setAmountEntry(record ? String(record.amount) : "");
  els.transactionDateInput.value = record ? toDateInputValue(new Date(record.createdAt)) : toDateInputValue(new Date());
  els.transactionTimeInput.value = record ? toTimeInputValue(new Date(record.createdAt)) : toTimeInputValue(new Date());
  els.noteInput.value = record?.note || "";
  renderAccountChoices();
  syncAmountMetaSummary();
  els.amountDialog.showModal();
}

function addRecord(type, category, amount) {
  const note = els.noteInput.value.trim();
  const account = getAccountById(state.pendingAccountId);
  const beforeGoalProgress = getGoalProgressSnapshot();
  localStorage.setItem("hamster-last-account", account.id);

  if (state.pendingEditId) {
    state.records = state.records.map((record) =>
      record.id === state.pendingEditId
        ? {
            ...record,
            type,
            category: { ...category },
            account: { ...account },
            amount,
            note,
            createdAt: dateTimeInputToIso(els.transactionDateInput.value, els.transactionTimeInput.value, new Date(record.createdAt)),
          }
        : record
    );
    state.pendingEditId = null;
    saveRecords();
    renderAll();
    triggerGoalMilestoneFeedback(beforeGoalProgress);
    playSound(type === "income" ? "coinDrop" : "receiptStamp");
    showToast(t("toast.recordUpdated"));
    return;
  }

  const now = new Date();
  const recordDate = els.transactionDateInput.value || toDateInputValue(now);
  const recordTime = els.transactionTimeInput.value || toTimeInputValue(now);
  const record = {
    id: createId(),
    type,
    category: { ...category },
    account: { ...account },
    amount,
    note,
    createdAt: dateTimeInputToIso(recordDate, recordTime, now),
  };
  state.recordsFilterDate = recordDate;
  state.records.unshift(record);
  state.undoRecord = { action: "add", record };
  saveRecords();
  renderAll();
  const feedback = getTransactionFeedback(type, category, amount);
  applyTransactionFeedback(feedback);
  playMascotAction(feedback.action || (type === "income" ? "income" : "expense"));
  playSound(type === "income" ? "coinDrop" : "receiptStamp");
  vibrateOnce(18);
  showToast(t(type === "income" ? "toast.incomeAdded" : "toast.expenseAdded"), { id: "undo-add", label: state.language === "en" ? "Undo" : "復原" });
  if (type === "income") playIncomeCollectAnimation(feedback.message);
  triggerGoalMilestoneFeedback(beforeGoalProgress);
  setTimeout(() => renderSummary({ preserveMood: true }), 850);
}

function addTransferRecord(fromId, toId, amount, note = "") {
  if (fromId === toId || !amount || amount <= 0) return false;
  const fromAccount = getAccountById(fromId);
  const toAccount = getAccountById(toId);
  const now = new Date();
  const record = {
    id: createId(),
    type: "transfer",
    category: getTransferCategory(),
    fromAccount: { ...fromAccount },
    toAccount: { ...toAccount },
    amount,
    note,
    createdAt: now.toISOString(),
  };
  state.records.unshift(record);
  state.undoRecord = { action: "add", record };
  saveRecords();
  renderAll();
  playSound("success");
  vibrateOnce(14);
  showToast(t("toast.transferAdded"), { id: "undo-add", label: state.language === "en" ? "Undo" : "復原" });
  return true;
}

function undoLastAction() {
  if (!state.undoRecord?.record) return;

  if (state.undoRecord.action === "add") {
    state.records = state.records.filter((record) => record.id !== state.undoRecord.record.id);
    saveRecords();
    renderAll();
    state.undoRecord = null;
    els.toast.classList.remove("is-visible");
    playSound("delete");
    showToast(t("toast.undone"));
    return;
  }

  if (state.undoRecord.action === "delete") {
    state.records.unshift(state.undoRecord.record);
    saveRecords();
    renderAll();
    state.undoRecord = null;
    els.toast.classList.remove("is-visible");
    playSound("success");
    showToast(t("toast.undone"));
  }
}

function getNextRecurringDate(dateValue, frequency) {
  if (frequency === "weekly") return addDays(dateValue, 7);
  return addMonths(dateValue, 1);
}

function getRecurringOccurrencesForRange(startDate, endDate, options = {}) {
  const startValue = typeof startDate === "string" ? startDate : toDateInputValue(startDate);
  const endValue = typeof endDate === "string" ? endDate : toDateInputValue(endDate);
  const typeFilter = options.type || null;
  const items = [];

  recurringRules.forEach((rule) => {
    if (typeFilter && rule.type !== typeFilter) return;
    if (Number(rule.amount) <= 0) return;

    let nextRun = rule.nextRun || startValue;
    let guard = 0;
    while (nextRun < startValue && guard < 48) {
      nextRun = getNextRecurringDate(nextRun, rule.frequency);
      guard += 1;
    }

    guard = 0;
    while (nextRun <= endValue && guard < 48) {
      const category = findCategory(rule.type, rule.categoryId) || getCategories(rule.type)[0];
      const account = getAccountById(rule.accountId);
      if (category && account) {
        items.push({
          id: `${rule.id}-${nextRun}`,
          ruleId: rule.id,
          type: rule.type,
          date: nextRun,
          category,
          account,
          amount: Number(rule.amount),
          frequency: rule.frequency,
          note: rule.note || category.label,
        });
      }
      nextRun = getNextRecurringDate(nextRun, rule.frequency);
      guard += 1;
    }
  });

  return items.sort((a, b) => a.date.localeCompare(b.date) || b.amount - a.amount);
}

function getUpcomingRecurringItems(days = 30) {
  const startDate = new Date();
  const endDate = new Date(startDate);
  endDate.setDate(startDate.getDate() + days);
  return getRecurringOccurrencesForRange(startDate, endDate, { type: "expense" });
}

function runDueRecurringItems() {
  const today = toDateInputValue(new Date());
  let addedCount = 0;
  recurringRules = recurringRules.map((rule) => {
    let nextRun = rule.nextRun || today;
    let guard = 0;

    while (nextRun <= today && guard < 24) {
      const recurringKey = `${rule.id}-${nextRun}`;
      const alreadyExists = state.records.some((record) => record.recurringKey === recurringKey);
      const category = findCategory(rule.type, rule.categoryId) || getCategories(rule.type)[0];
      const account = getAccountById(rule.accountId);

      if (!alreadyExists && category && account && Number(rule.amount) > 0) {
        state.records.unshift({
          id: createId(),
          type: rule.type,
          category: { ...category },
          account: { ...account },
          amount: Number(rule.amount),
          note: rule.note || "每月固定項目",
          createdAt: dateInputToIso(nextRun, new Date()),
          recurringKey,
          recurringRuleId: rule.id,
        });
        addedCount += 1;
      }

      nextRun = getNextRecurringDate(nextRun, rule.frequency);
      guard += 1;
    }

    return { ...rule, nextRun };
  });

  if (addedCount) {
    saveRecords();
    saveRecurringRules();
  }

  return addedCount;
}

function getMonthRecords() {
  const now = new Date();
  return getRecordsForMonth(now.getFullYear(), now.getMonth());
}

function getRecordsForMonth(year, month) {
  return state.records.filter((record) => {
    const date = new Date(record.createdAt);
    return date.getFullYear() === year && date.getMonth() === month;
  });
}

function getSelectedMonthRecords() {
  return getRecordsForMonth(state.calendarYear, state.calendarMonth);
}

function renderCalendarPicker() {
  els.calendarMonthSelect.innerHTML = Array.from({ length: 12 }, (_, index) => `
    <option value="${index}">${new Date(2026, index, 1).toLocaleDateString(getLocale(), { month: "long" })}</option>
  `).join("");
  els.calendarMonthSelect.value = String(state.calendarMonth);
  els.calendarYearInput.value = state.calendarYear;
}

function isViewingCurrentMonth() {
  const now = new Date();
  return state.calendarYear === now.getFullYear() && state.calendarMonth === now.getMonth();
}

function setCalendarMonth(year, month) {
  const date = new Date(year, month, 1);
  state.calendarYear = date.getFullYear();
  state.calendarMonth = date.getMonth();
  renderStatsSummary();
  renderMonthlyReview();
  renderCalendarPicker();
  renderMonthlyCalendar();
  renderBudgetStatus();
  renderExpenseBreakdown();
}

function getRecordSignedAmount(record) {
  if (record.type === "transfer") return 0;
  return record.type === "income" ? record.amount : -record.amount;
}

function summarizeRecords(records) {
  const income = records
    .filter((record) => record.type === "income")
    .reduce((sum, record) => sum + record.amount, 0);
  const expense = records
    .filter((record) => record.type === "expense")
    .reduce((sum, record) => sum + record.amount, 0);
  return { income, expense, net: income - expense };
}

function getTopExpenseCategory(records) {
  return expenseCategories
    .map((category) => {
      const amount = records
        .filter((record) => record.type === "expense" && record.category.id === category.id)
        .reduce((sum, record) => sum + record.amount, 0);
      return { category, amount };
    })
    .filter((item) => item.amount > 0)
    .sort((a, b) => b.amount - a.amount)[0] || null;
}

function getBudgetAlert() {
  const monthExpenses = getMonthRecords().filter((record) => record.type === "expense");

  return expenseCategories
    .map((category) => {
      const spent = monthExpenses
        .filter((record) => record.category.id === category.id)
        .reduce((sum, record) => sum + record.amount, 0);
      const budget = getBudgetForCategory(category.id);
      return { category, spent, budget, ratio: budget ? spent / budget : 0 };
    })
    .filter((item) => item.ratio >= 0.8)
    .sort((a, b) => b.ratio - a.ratio)[0];
}

function pickHamsterLine(lines, seed = "", context = "default") {
  if (!lines?.length) return "";
  const textSeed = String(seed || new Date().toDateString());
  const score = Array.from(textSeed).reduce((sum, char) => sum + char.charCodeAt(0), 0);
  let index = score % lines.length;
  if (lines.length > 1 && lastHamsterLines[context] === lines[index]) {
    index = (index + 1) % lines.length;
  }
  const line = lines[index];
  lastHamsterLines[context] = line;
  return line;
}

function getTimeGreetingKey(now = new Date()) {
  const hour = now.getHours();
  if (hour < 5) return "lateNight";
  if (hour < 12) return "morning";
  if (hour < 15) return "noon";
  if (hour >= 20) return "night";
  return "random";
}

function getLastRecordDate() {
  const latestRecord = state.records
    .filter((record) => record.createdAt)
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))[0];
  return latestRecord ? new Date(latestRecord.createdAt) : null;
}

function getLocalDayDistance(fromDate, toDate = new Date()) {
  const from = new Date(fromDate.getFullYear(), fromDate.getMonth(), fromDate.getDate());
  const to = new Date(toDate.getFullYear(), toDate.getMonth(), toDate.getDate());
  return Math.round((to - from) / 86400000);
}

function getRecordStreakDays(now = new Date()) {
  const recordedDays = new Set(state.records
    .filter((record) => record.createdAt)
    .map((record) => toDateInputValue(new Date(record.createdAt))));
  let streak = 0;
  const cursor = new Date(now);
  if (!recordedDays.has(toDateInputValue(cursor))) {
    cursor.setDate(cursor.getDate() - 1);
  }
  while (recordedDays.has(toDateInputValue(cursor))) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

function getIdleHamsterLine(now = new Date()) {
  const key = getTimeGreetingKey(now);
  const seed = `${toDateInputValue(now)}-${key}-${state.records.length}`;
  const hamsterOpeningLines = getHamsterOpeningLines();
  return pickHamsterLine(hamsterOpeningLines[key] || hamsterOpeningLines.random, seed, `opening-${key}`);
}

function getOpeningGreeting(now = new Date()) {
  const lastRecordDate = getLastRecordDate();
  const daysSinceLastRecord = lastRecordDate ? getLocalDayDistance(lastRecordDate, now) : null;
  const streakDays = getRecordStreakDays(now);
  const { net } = summarizeRecords(getMonthRecords());
  const activeGoal = getActiveGoal();
  const goalProgress = activeGoal?.target ? Math.max(0, net) / activeGoal.target : 0;
  const todaySeed = toDateInputValue(now);
  const hamsterOpeningLines = getHamsterOpeningLines();
  const careLines = getHamsterLines().care;

  if (daysSinceLastRecord !== null && daysSinceLastRecord >= 3) {
    return { mood: "calm", message: pickHamsterLine(careLines.return, `${todaySeed}-inactive`, "care-return") };
  }

  if (streakDays >= 7) {
    return { mood: "happy", message: pickHamsterLine(careLines.streak, `${todaySeed}-streak-${streakDays}`, "care-streak") };
  }

  if (daysSinceLastRecord === 1) {
    return { mood: "happy", message: pickHamsterLine(hamsterOpeningLines.yesterday, `${todaySeed}-yesterday`, "opening-yesterday") };
  }

  if (goalProgress >= 0.35) {
    return { mood: "happy", message: pickHamsterLine(hamsterOpeningLines.progress, `${todaySeed}-progress`, "opening-progress") };
  }

  return { mood: "calm", message: getIdleHamsterLine(now) };
}

function applyOpeningGreeting() {
  const greeting = getOpeningGreeting();
  setPigMood(greeting.mood);
  els.pigMood.textContent = greeting.message;
}

function showHamsterThought() {
  state.hamsterThoughtCount += 1;
  const seed = `${new Date().toDateString()}-${state.records.length}-${state.hamsterThoughtCount}`;
  setPigMood("happy");
  els.pigMood.textContent = pickHamsterLine(getHamsterThoughtLines(), seed);
  els.pigMood.classList.remove("is-thinking");
  void els.pigMood.offsetWidth;
  els.pigMood.classList.add("is-thinking");
  window.setTimeout(() => els.pigMood.classList.remove("is-thinking"), 520);
  playSound("softTap");
  vibrateOnce(8);
}

function getTransactionFeedback(type, category, amount) {
  const { net } = summarizeRecords(getMonthRecords());
  const activeGoal = getActiveGoal();
  const alert = type === "expense" ? getBudgetAlert() : null;
  const categoryLabel = category?.label || "";
  const seed = `${type}-${category?.id || categoryLabel}-${amount}-${state.records.length}`;
  const hamsterTransactionLines = getHamsterTransactionLines();

  if (type === "income") {
    if (amount > 500) {
      return { mood: "happy", action: "income", message: pickHamsterLine(hamsterTransactionLines.incomeLarge, seed, "transaction-incomeLarge") };
    }

    if (category?.id === "saving" || categoryLabel.includes("儲蓄")) {
      return { mood: "happy", action: "income", message: pickHamsterLine(hamsterTransactionLines.saving, seed, "transaction-saving") };
    }

    if (activeGoal?.target && net >= activeGoal.target) {
      return { mood: "goal", action: "goal", message: getGoalMilestoneMessage(activeGoal, 100) };
    }

    return { mood: "happy", action: "income", message: pickHamsterLine(hamsterTransactionLines.income, seed, "transaction-income") };
  }

  if (alert?.ratio >= 1) {
    return {
      mood: "sad",
      action: "warning",
      message: pickHamsterLine(hamsterTransactionLines.overBudget, seed, "transaction-overBudget"),
    };
  }

  if (category?.id === "food" || categoryLabel.includes("飲食")) {
    return { mood: "happy", action: "expense", message: pickHamsterLine(hamsterTransactionLines.food, seed, "transaction-food") };
  }

  if (alert?.ratio >= 0.8) {
    return { mood: "sad", action: "warning", message: pickHamsterLine(hamsterTransactionLines.budgetWarning, seed, "transaction-budgetWarning") };
  }

  if (amount < 100) {
    return { mood: "calm", action: "expense", message: pickHamsterLine(hamsterTransactionLines.expenseSmall, seed, "transaction-expenseSmall") };
  }

  if (amount <= 500) {
    return { mood: "sad", action: "expense", message: pickHamsterLine(hamsterTransactionLines.expenseMedium, seed, "transaction-expenseMedium") };
  }

  if (amount > 500) {
    return { mood: "sad", action: "warning", message: pickHamsterLine(hamsterTransactionLines.expenseLarge, seed, "transaction-expenseLarge") };
  }

  return { mood: "sad", action: "expense", message: pickHamsterLine(hamsterTransactionLines.expenseMedium, seed, "transaction-expenseFallback") };
}

function applyTransactionFeedback(feedback) {
  setPigMood(feedback.mood);
  els.pigMood.textContent = feedback.message;
}

function renderSummary(options = {}) {
  const monthRecords = getMonthRecords();
  const { income, expense, net } = summarizeRecords(monthRecords);
  const goalSnapshot = getGoalProgressSnapshot();
  const activeGoal = goalSnapshot.goal;

  els.monthIncome.textContent = formatMoney(income);
  els.monthExpense.textContent = formatMoney(expense);
  els.monthNet.textContent = formatMoney(net);
  els.monthRecordCount.textContent = getRecordCountLabel(monthRecords.length);
  els.monthNet.style.color = net >= 0 ? "var(--income)" : "var(--expense)";

  const saved = goalSnapshot.saved;
  const remaining = Math.max(0, activeGoal.target - saved);
  els.goalName.textContent = activeGoal.label;
  const progress = goalSnapshot.progress;
  els.goalProgress.style.width = `${progress}%`;
  els.goalText.textContent = `${formatMoney(saved)} / ${formatMoney(activeGoal.target)}`;
  els.goalRemaining.textContent = formatMoney(remaining);
  els.goalEta.textContent = getGoalProjectionLabel(saved, activeGoal.target);
  const isGoalUnlocked = progress >= 100 || Number(goalMilestones[activeGoal.id] || 0) >= 100;
  els.goalPanel.classList.toggle("has-goal-progress", progress > 0);
  els.goalPanel.classList.toggle("is-goal-complete", isGoalUnlocked);
  els.goalPanel.dataset.goalStage = String(getGoalMilestone(progress));
  els.goalBadge.hidden = !isGoalUnlocked;
  if (!options.preserveMood) updatePigMoodByNet(net);
}

function renderTodaySummary() {
  const today = toDateInputValue(new Date());
  const todayRecords = state.records.filter((record) => toDateInputValue(new Date(record.createdAt)) === today);
  const { income, expense, net } = summarizeRecords(todayRecords);

  els.todayExpense.textContent = formatMoney(expense);
  els.todayIncome.textContent = formatMoney(income);
  els.todayNet.textContent = formatMoney(net);
  els.todayNet.style.color = net >= 0 ? "var(--income)" : "var(--expense)";
  els.todayRecordCount.textContent = getRecordCountLabel(todayRecords.length);
}

function renderStatsSummary() {
  const monthRecords = getSelectedMonthRecords();
  const { income, expense, net } = summarizeRecords(monthRecords);
  const topExpense = getTopExpenseCategory(monthRecords);
  const monthLabel = getSelectedMonthLabel();

  els.statsIncome.textContent = formatMoney(income);
  els.statsExpense.textContent = formatMoney(expense);
  els.statsNet.textContent = formatMoney(net);
  els.statsNet.style.color = net >= 0 ? "var(--income)" : "var(--expense)";
  els.statsHighlight.textContent = topExpense
    ? state.language === "en"
      ? `${topExpense.category.label} ${t("stats.topExpenseSuffix")} ${formatMoney(topExpense.amount)}`
      : `${topExpense.category.label}${t("stats.topExpenseSuffix")} ${formatMoney(topExpense.amount)}`
    : `${monthLabel} ${t("stats.noExpense")}`;
  els.hamsterInsight.textContent = getHamsterInsight({ income, expense, net, topExpense, monthLabel });
}

function getPreviousMonthRecords() {
  const previousMonth = new Date(state.calendarYear, state.calendarMonth - 1, 1);
  return getRecordsForMonth(previousMonth.getFullYear(), previousMonth.getMonth());
}

function renderMonthlyReview() {
  const monthRecords = getSelectedMonthRecords();
  const previousMonthRecords = getPreviousMonthRecords();
  const { income, expense, net } = summarizeRecords(monthRecords);
  const previousSummary = summarizeRecords(previousMonthRecords);
  const topExpense = getTopExpenseCategory(monthRecords);
  const expenseDiff = expense - previousSummary.expense;
  const savingsRate = income > 0 ? Math.round((net / income) * 100) : 0;

  let compareText = t("stats.review.same");
  if (expenseDiff > 0) compareText = `${t("stats.review.more")} ${formatMoney(expenseDiff)}`;
  if (expenseDiff < 0) compareText = `${t("stats.review.less")} ${formatMoney(Math.abs(expenseDiff))}`;

  els.monthlyReviewLabel.textContent = getSelectedMonthLabel();
  els.monthlyExpenseCompare.textContent = compareText;
  els.monthlyExpenseCompare.classList.toggle("expense", expenseDiff > 0);
  els.monthlyExpenseCompare.classList.toggle("income", expenseDiff < 0);
  els.monthlyTopCategory.textContent = topExpense
    ? `${topExpense.category.label} ${formatMoney(topExpense.amount)}`
    : t("stats.noExpense");
  els.monthlySavingsRate.title = t("stats.review.savingsRate");
  els.monthlySavingsRate.textContent = `${savingsRate}%`;
  els.monthlySavingsRate.classList.toggle("income", savingsRate >= 20);
  els.monthlySavingsRate.classList.toggle("expense", savingsRate < 0);
}

function getHamsterInsight({ income, expense, net, topExpense, monthLabel }) {
  if (!income && !expense) return `${monthLabel} ${t("stats.noDataInsight")}`;
  if (topExpense) return `${monthLabel} ${topExpense.category.label} ${t("stats.insight.topExpense")}`;
  if (net > 0) return `${monthLabel} ${t("stats.insight.netPositive")}`;
  if (net < 0) return `${monthLabel} ${t("stats.insight.netNegative")}`;
  return `${monthLabel} ${t("stats.insight.balanced")}`;
}

function renderDailyTrend() {
  const today = new Date();
  const days = Array.from({ length: 7 }, (_, index) => {
    const date = new Date(today);
    date.setDate(today.getDate() - (6 - index));
    const amount = state.records
      .filter((record) => {
        const recordDate = new Date(record.createdAt);
        return record.type === "expense" && recordDate.toDateString() === date.toDateString();
      })
      .reduce((sum, record) => sum + record.amount, 0);
    return {
      amount,
      label: date.toLocaleDateString(getLocale(), { weekday: "short" }),
    };
  });
  const maxAmount = Math.max(...days.map((day) => day.amount), 1);
  const totalAmount = days.reduce((sum, day) => sum + day.amount, 0);
  const activeDays = days.filter((day) => day.amount > 0).length;

  els.dailyTrendSummary.textContent = totalAmount
    ? state.language === "en"
      ? `${activeDays} ${t("stats.daily.activeDays")} · ${formatMoney(totalAmount)}`
      : `${activeDays}${t("stats.daily.activeDays")} · ${formatMoney(totalAmount)}`
    : t("stats.daily.noExpense");

  els.dailyTrend.innerHTML = days
    .map((day) => {
      const height = Math.max(8, Math.round((day.amount / maxAmount) * 72));
      return `
        <div class="trend-day">
          <div class="trend-bar-wrap">
            <span class="trend-bar" style="height: ${height}px"></span>
          </div>
          <strong>${day.amount ? formatMoney(day.amount) : "$0"}</strong>
          <span>${day.label}</span>
        </div>
      `;
    })
    .join("");
}

function renderCalendarUpcomingItems(items) {
  if (!items.length) return "";
  return `
    <li class="day-detail-upcoming">
      <strong>${t("dayDetail.upcoming")}</strong>
      <div>
        ${items.map((item) => `
          <span>
            ${renderCategoryIcon(item.category, "day-detail-upcoming-icon")}
            <span>${escapeHtml(item.note || item.category.label)} · -${formatMoney(item.amount)}</span>
          </span>
        `).join("")}
      </div>
    </li>
  `;
}

function renderMonthlyCalendar() {
  const now = new Date();
  const year = state.calendarYear;
  const month = state.calendarMonth;
  renderCalendarPicker();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstWeekday = new Date(year, month, 1).getDay();
  const monthRecords = getSelectedMonthRecords();
  const monthStart = toDateInputValue(new Date(year, month, 1));
  const monthEnd = toDateInputValue(new Date(year, month, daysInMonth));
  const upcomingItems = getRecurringOccurrencesForRange(monthStart, monthEnd, { type: "expense" });
  const weekdays = t("stats.calendar.weekdays", ["日", "一", "二", "三", "四", "五", "六"]);
  const dayCells = Array.from({ length: daysInMonth }, (_, index) => {
    const day = index + 1;
    const dateValue = toDateInputValue(new Date(year, month, day));
    const records = monthRecords.filter((record) => new Date(record.createdAt).getDate() === day);
    const upcoming = upcomingItems.filter((item) => item.date === dateValue);
    const income = records
      .filter((record) => record.type === "income")
      .reduce((sum, record) => sum + record.amount, 0);
    const expense = records
      .filter((record) => record.type === "expense")
      .reduce((sum, record) => sum + record.amount, 0);
    return { day, income, expense, net: income - expense, upcoming };
  });
  const cells = [
    ...Array.from({ length: firstWeekday }, () => null),
    ...dayCells,
  ];
  const trailing = (7 - (cells.length % 7)) % 7;
  cells.push(...Array.from({ length: trailing }, () => null));

  els.monthCalendarLabel.textContent = getSelectedMonthLabel();
  els.currentMonthButton.classList.toggle("is-active", isViewingCurrentMonth());
  els.monthCalendar.innerHTML = [
    ...weekdays.map((day) => `<div class="calendar-weekday">${day}</div>`),
    ...cells.map((cell) => {
      if (!cell) return `<div class="month-day is-empty"></div>`;
      const isToday = year === now.getFullYear() && month === now.getMonth() && cell.day === now.getDate();
      const hasRecords = Boolean(cell.income || cell.expense);
      const hasUpcoming = Boolean(cell.upcoming.length);
      const netType = cell.net > 0 ? "income" : cell.net < 0 ? "expense" : "neutral";
      const netPrefix = cell.net > 0 ? "+" : cell.net < 0 ? "-" : "";
      const ariaDate = new Date(year, month, cell.day).toLocaleDateString(getLocale(), { month: "long", day: "numeric" });
      const upcomingLabel = hasUpcoming ? `, ${t("dayDetail.upcoming")} ${cell.upcoming.length}` : "";
      return `
        <button class="month-day ${isToday ? "is-today" : ""} ${hasRecords ? "has-records" : ""} ${hasUpcoming ? "has-upcoming" : ""}" type="button" data-calendar-day="${cell.day}" aria-label="${ariaDate} ${t("dayDetail.label")}, ${t("dayDetail.net")} ${netPrefix}${formatMoney(Math.abs(cell.net))}${upcomingLabel}">
          <strong>${cell.day}</strong>
          ${hasRecords ? `<span class="month-day-net ${netType}">${netPrefix}${formatCalendarMoney(cell.net)}</span>` : `<span class="month-day-net empty">--</span>`}
          ${hasUpcoming ? `<span class="month-day-upcoming">${t("dayDetail.upcoming")} ${cell.upcoming.length}</span>` : ""}
        </button>
      `;
    }),
  ].join("");
}

function openDayDetail(day) {
  const year = state.calendarYear;
  const month = state.calendarMonth;
  const dateValue = toDateInputValue(new Date(year, month, day));
  const dayRecords = getSelectedMonthRecords()
    .filter((record) => new Date(record.createdAt).getDate() === day)
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  const upcomingItems = getRecurringOccurrencesForRange(dateValue, dateValue, { type: "expense" });
  const { income, expense, net } = summarizeRecords(dayRecords);

  els.dayDetailTitle.textContent = new Date(year, month, day).toLocaleDateString(getLocale(), {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
  els.dayDetailSummary.innerHTML = `
    <span class="income">+${formatMoney(income)}</span>
    <span class="expense">-${formatMoney(expense)}</span>
    <span class="${net >= 0 ? "income" : "expense"}">${t("dayDetail.net")} ${formatMoney(net)}</span>
    <span>${getRecordCountLabel(dayRecords.length)}</span>
  `;

  if (!dayRecords.length && !upcomingItems.length) {
    els.dayDetailList.innerHTML = `<li class="empty-state">${t("dayDetail.empty")}</li>`;
  } else {
    const recordItems = dayRecords
      .map((record) => {
        if (record.type === "transfer") {
          const time = new Date(record.createdAt).toLocaleTimeString(getLocale(), {
            hour: "2-digit",
            minute: "2-digit",
          });
          const details = [time, `${record.fromAccount?.label || t("common.account")} → ${record.toAccount?.label || t("common.account")}`, record.note].filter(Boolean).map(escapeHtml).join(" · ");
          return `
            <li class="day-detail-item">
              <span class="day-detail-icon">轉</span>
              <div class="day-detail-main">
                <strong>${t("dayDetail.transferTitle")}</strong>
                <span>${details}</span>
              </div>
              <span class="day-detail-amount transfer">${formatMoney(record.amount)}</span>
            </li>
          `;
        }
        const category = getRecordCategory(record);
        const account = getAccountById(record.account?.id || "main");
        const prefix = record.type === "expense" ? "-" : "+";
        const time = new Date(record.createdAt).toLocaleTimeString(getLocale(), {
          hour: "2-digit",
          minute: "2-digit",
        });
        const details = [time, account.label, record.note].filter(Boolean).map(escapeHtml).join(" · ");
        return `
          <li class="day-detail-item">
            ${renderCategoryIcon(category, "day-detail-icon")}
            <div class="day-detail-main">
              <strong>${escapeHtml(category.label)}</strong>
              <span>${details}</span>
            </div>
            <span class="day-detail-amount ${record.type}">${prefix}${formatMoney(record.amount)}</span>
          </li>
        `;
      })
      .join("");
    els.dayDetailList.innerHTML = `${recordItems}${renderCalendarUpcomingItems(upcomingItems)}`;
  }

  playSound("open");
  els.dayDetailDialog.showModal();
}

function renderAccounts() {
  const selectable = getSelectableAccounts();
  const balances = accounts.map((account) => {
    const activityAmount = state.records.reduce((sum, record) => sum + getAccountDelta(record, account.id), 0);
    const count = state.records.filter((record) => getAccountDelta(record, account.id) !== 0).length;
    return { ...account, amount: getAccountOpeningBalance(account.id) + activityAmount, count };
  });
  const total = balances.reduce((sum, account) => sum + account.amount, 0);
  const lastAccount = getAccountById(state.pendingAccountId);

  els.accountTotal.textContent = formatMoney(total);
  els.accountTotal.style.color = total >= 0 ? "var(--income)" : "var(--expense)";
  els.accountOverview.innerHTML = `
    <div>
      <span>${t("accounts.balance.total")}</span>
      <strong class="${total < 0 ? "expense" : "income"}">${formatMoney(total)}</strong>
    </div>
    <div>
      <span>${t("accounts.available")}</span>
      <strong>${selectable.length}</strong>
    </div>
    <div>
      <span>${t("accounts.lastUsed")}</span>
      <strong>${escapeHtml(lastAccount.label)}</strong>
    </div>
  `;
  els.accountList.innerHTML = balances
    .map((account) => `
      <div class="account-row ${account.hidden ? "is-hidden" : ""}">
        ${renderAccountIcon(account, "account-icon")}
        <div class="account-main">
          <strong>${escapeHtml(account.label)}</strong>
          <span>${account.hidden ? t("accounts.disabled") : state.language === "en" ? `${account.count} ${getRecordUnitLabel(account.count)}` : `${account.count}${t("accounts.records")}`}</span>
        </div>
        <span class="account-amount ${account.amount < 0 ? "expense" : "income"}">${formatMoney(account.amount)}</span>
      </div>
    `)
    .join("");
  renderOpeningBalances();
  renderTransferForm();
  renderAccountManager();
}

function renderOpeningBalances() {
  els.openingBalanceFields.innerHTML = getSelectableAccounts()
    .map((account) => `
      <label>
        <span>${escapeHtml(account.label)}</span>
        <input type="number" inputmode="decimal" step="0.1" placeholder="0" data-opening-account="${escapeHtml(account.id)}" value="${getAccountOpeningBalance(account.id) || ""}" />
      </label>
    `)
    .join("");
}

function renderTransferForm() {
  const selectable = getSelectableAccounts();
  const optionTemplate = (selectedId = "cash") => selectable
    .map((account) => `
      <option value="${account.id}" ${account.id === selectedId ? "selected" : ""}>
        ${escapeHtml(account.label)}
      </option>
    `)
    .join("");
  const selectedFrom = getSelectableAccountId(els.transferFrom.value || selectable[0]?.id);
  const selectedTo = selectable.find((account) => account.id !== selectedFrom)?.id || selectedFrom;

  els.transferFrom.innerHTML = optionTemplate(selectedFrom);
  els.transferTo.innerHTML = optionTemplate(els.transferTo.value && els.transferTo.value !== selectedFrom ? els.transferTo.value : selectedTo);
}

function resetAccountForm() {
  state.pendingAccountEdit = null;
  setAccountFormIcon("", "");
  els.accountName.value = "";
  els.accountOpeningInput.value = "";
  els.saveAccountButton.textContent = t("common.add");
  els.cancelAccountEditButton.hidden = true;
}

function upsertAccount(account) {
  const existingIndex = accounts.findIndex((item) => item.id === account.id);
  const nextAccount = {
    id: account.id,
    label: normalizeAccountLabel(account.label),
    icon: normalizeAccountIcon(account.icon, account.label),
    iconImage: account.iconImage || "",
    hidden: Boolean(account.hidden),
    protected: Boolean(account.protected || defaultAccounts.some((item) => item.id === account.id)),
  };
  if (!nextAccount.label) return false;

  if (existingIndex >= 0) {
    accounts = accounts.map((item) => (item.id === nextAccount.id ? { ...item, ...nextAccount } : item));
  } else {
    accounts = normalizeAccounts([...accounts, nextAccount]);
  }
  saveAccounts();
  state.pendingAccountId = getSelectableAccountId(state.pendingAccountId);
  return true;
}

function toggleAccountVisibility(accountId) {
  const account = accounts.find((item) => item.id === accountId);
  if (!account) return false;
  if (!account.hidden && getSelectableAccounts().length <= 1) {
    showToast(state.language === "en" ? "Keep at least one active account" : "至少要保留一個可用帳戶");
    playSound("delete");
    return false;
  }

  accounts = accounts.map((item) =>
    item.id === accountId ? { ...item, hidden: !item.hidden } : item
  );
  saveAccounts();
  state.pendingAccountId = getSelectableAccountId(state.pendingAccountId);
  localStorage.setItem("hamster-last-account", state.pendingAccountId);
  return true;
}

function getAccountUsage(accountId) {
  const recordCount = state.records.filter((record) => getAccountDelta(record, accountId) !== 0).length;
  const recurringCount = recurringRules.filter((rule) => rule.accountId === accountId).length;
  return recordCount + recurringCount;
}

function deleteAccount(accountId) {
  const account = accounts.find((item) => item.id === accountId);
  if (!account) return false;
  if (account.protected) {
    showToast(state.language === "en" ? "Default accounts can be disabled, not deleted" : "基本帳戶可停用，不能刪除");
    playSound("delete");
    return false;
  }
  if (getAccountUsage(accountId)) {
    showToast(state.language === "en" ? "This account has records. Disable it instead." : "已有記錄使用，請改為停用");
    playSound("delete");
    return false;
  }

  accounts = accounts.filter((item) => item.id !== accountId);
  delete accountOpeningBalances[accountId];
  saveAccounts();
  saveAccountOpeningBalances();
  state.pendingAccountId = getSelectableAccountId(state.pendingAccountId);
  localStorage.setItem("hamster-last-account", state.pendingAccountId);
  return true;
}

function renderAccountManager() {
  const visibleCount = getSelectableAccounts().length;
  els.accountManager.innerHTML = accounts
    .map((account) => {
      const balance = getAccountOpeningBalance(account.id);
      const usage = getAccountUsage(account.id);
      const canHide = account.hidden || visibleCount > 1;
      const canDelete = !account.protected && usage === 0;
      return `
        <div class="account-manage-row ${account.hidden ? "is-hidden" : ""}">
          ${renderAccountIcon(account, "account-icon")}
          <div class="account-main">
            <strong>${escapeHtml(account.label)}</strong>
            <span>${account.hidden ? t("accounts.disabledMenu") : `${t("accounts.initial")} ${formatMoney(balance)} · ${getUsageLabel(usage)}`}</span>
          </div>
          <div class="account-actions">
            <button type="button" data-account-edit="${escapeHtml(account.id)}">${getShortActionLabel("edit")}</button>
            <button type="button" data-account-toggle="${escapeHtml(account.id)}" ${canHide ? "" : "disabled"}>${account.hidden ? t("common.enable") : t("common.disable")}</button>
            <button class="delete" type="button" data-account-delete="${escapeHtml(account.id)}" ${canDelete ? "" : "disabled"}>${getShortActionLabel("delete")}</button>
          </div>
        </div>
      `;
    })
    .join("");
}

function renderGoals() {
  els.goalTabs.innerHTML = savingsGoals
    .map((goal) => `
      <button class="goal-tab ${goal.id === state.activeGoalId ? "is-active" : ""}" type="button" data-goal-id="${goal.id}">
        ${escapeHtml(goal.label)}
      </button>
    `)
    .join("");
  els.goalLimitText.textContent = `${savingsGoals.length}/${maxSavingsGoals} · 最多 6 個目標`;
  els.addGoalButton.disabled = savingsGoals.length >= maxSavingsGoals;
  els.deleteGoalButton.disabled = savingsGoals.length <= 1;
}

function openGoalEditDialog(goalId = state.activeGoalId) {
  const isNewGoal = goalId === null || goalId === "new";
  if (isNewGoal && savingsGoals.length >= maxSavingsGoals) {
    showToast(state.language === "en" ? "Up to 6 saving goals" : "最多只可以有6個儲錢目標");
    playSound("delete");
    return;
  }
  const activeGoal = isNewGoal ? null : getGoalById(goalId);
  state.pendingGoalEditId = activeGoal?.id || null;
  els.goalEditName.value = activeGoal?.label || "";
  els.goalEditTarget.value = activeGoal?.target || "";
  playSound("open");
  els.goalEditDialog.showModal();
}

function saveGoalEdit() {
  const activeGoal = state.pendingGoalEditId ? getGoalById(state.pendingGoalEditId) : null;
  const target = Number(els.goalEditTarget.value || activeGoal?.target || 0);
  if (!target || target <= 0) {
    showToast(state.language === "en" ? "Enter a target amount" : "請輸入目標金額");
    playSound("delete");
    return false;
  }
  const nextGoal = upsertSavingsGoal({
    id: activeGoal?.id || `goal-${Date.now()}`,
    label: els.goalEditName.value.trim() || activeGoal?.label || `目標${Math.min(savingsGoals.length + 1, maxSavingsGoals)}`,
    target,
  });
  if (!nextGoal) return false;
  saveActiveGoal(nextGoal.id);
  state.pendingGoalEditId = null;
  renderGoals();
  renderSummary({ preserveMood: true });
  playSound("success");
  showToast(activeGoal
    ? (state.language === "en" ? "Saving goal updated" : "儲錢目標已更新")
    : (state.language === "en" ? "Saving goal added" : "儲錢目標已新增"));
  return true;
}

function getDonutPoint(angle, radius, cx = 100, cy = 100) {
  const radians = (angle - 90) * Math.PI / 180;
  return {
    x: cx + radius * Math.cos(radians),
    y: cy + radius * Math.sin(radians),
  };
}

function getDonutSlicePath(startAngle, endAngle, outerRadius = 82, innerRadius = 49) {
  const largeArc = endAngle - startAngle > 180 ? 1 : 0;
  const outerStart = getDonutPoint(startAngle, outerRadius);
  const outerEnd = getDonutPoint(endAngle, outerRadius);
  const innerEnd = getDonutPoint(endAngle, innerRadius);
  const innerStart = getDonutPoint(startAngle, innerRadius);

  return [
    `M ${outerStart.x.toFixed(2)} ${outerStart.y.toFixed(2)}`,
    `A ${outerRadius} ${outerRadius} 0 ${largeArc} 1 ${outerEnd.x.toFixed(2)} ${outerEnd.y.toFixed(2)}`,
    `L ${innerEnd.x.toFixed(2)} ${innerEnd.y.toFixed(2)}`,
    `A ${innerRadius} ${innerRadius} 0 ${largeArc} 0 ${innerStart.x.toFixed(2)} ${innerStart.y.toFixed(2)}`,
    "Z",
  ].join(" ");
}

function renderExpenseDonutChart(segments, total) {
  return `
    <div class="expense-donut-chart" aria-label="${t("stats.ratio.title")}">
      <svg class="expense-donut-svg" viewBox="0 0 200 200" role="img" aria-label="${t("stats.ratio.title")}">
        ${segments.map((segment) => `
          <path
            class="expense-donut-segment"
            d="${segment.path}"
            fill="${segment.color}"
            data-breakdown-category="${escapeHtml(segment.category.id)}"
            tabindex="0"
            role="button"
            aria-label="${escapeHtml(segment.category.label)} ${segment.percent}% ${formatMoney(segment.amount)}"
          ></path>
        `).join("")}
        ${segments.filter((segment) => segment.percent >= 8).map((segment) => `
          <text class="expense-donut-percent" x="${segment.labelPoint.x.toFixed(1)}" y="${segment.labelPoint.y.toFixed(1)}">${segment.percent}%</text>
        `).join("")}
      </svg>
      <div class="expense-donut-center" aria-hidden="true">
        <span>${t("stats.ratio.monthExpense")}</span>
        <strong>${formatMoney(total)}</strong>
      </div>
      <div class="expense-donut-popover" id="expenseDonutPopover" hidden></div>
    </div>
  `;
}

function renderExpenseBreakdown() {
  const monthExpenses = getSelectedMonthRecords().filter((record) => record.type === "expense");
  const total = monthExpenses.reduce((sum, record) => sum + record.amount, 0);

  if (!total) {
    els.expenseBreakdownSummary.textContent = t("stats.noExpense");
    els.expenseBreakdown.innerHTML = `<div class="empty-state">${getSelectedMonthLabel()} ${t("stats.calendar.noRatio")}</div>`;
    return;
  }

  let currentAngle = 0;
  const segments = expenseCategories
    .map((category, index) => {
      const amount = monthExpenses
        .filter((record) => record.category.id === category.id)
        .reduce((sum, record) => sum + record.amount, 0);
      if (!amount) return null;
      const sweep = Math.min(amount / total * 360, 359.99);
      const startAngle = currentAngle;
      const endAngle = currentAngle + sweep;
      const middleAngle = startAngle + sweep / 2;
      currentAngle = endAngle;
      return {
        category,
        amount,
        percent: Math.round((amount / total) * 100),
        color: expenseDonutColors[index % expenseDonutColors.length],
        path: getDonutSlicePath(startAngle, endAngle),
        labelPoint: getDonutPoint(middleAngle, 66),
      };
    })
    .filter(Boolean);
  const topSegment = [...segments].sort((a, b) => b.amount - a.amount)[0];
  els.expenseBreakdownSummary.textContent = topSegment
    ? `${t("stats.ratio.largest")}: ${topSegment.category.label} ${topSegment.percent}%`
    : t("stats.noExpense");

  els.expenseBreakdown.innerHTML = `
    ${renderExpenseDonutChart(segments, total)}
    <div class="breakdown-list">
      ${segments.map(({ category, amount, percent, color }) => `
        <div class="breakdown-row" data-breakdown-category="${escapeHtml(category.id)}" data-breakdown-amount="${amount}" data-breakdown-percent="${percent}" style="--breakdown-color: ${color}">
          ${renderCategoryIcon(category, "breakdown-icon")}
          <strong>${escapeHtml(category.label)}</strong>
          <span class="breakdown-percent">${percent}%</span>
          <span class="breakdown-amount">${formatMoney(amount)}</span>
        </div>
      `).join("")}
    </div>
  `;
}

function getExpenseDonutSegmentTarget(event) {
  const target = event.target.closest(".expense-donut-segment");
  return target && els.expenseBreakdown.contains(target) ? target : null;
}

function selectExpenseBreakdownCategory(categoryId) {
  if (!categoryId) return;
  const category = findCategory("expense", categoryId);
  const row = Array.from(els.expenseBreakdown.querySelectorAll(".breakdown-row"))
    .find((item) => item.dataset.breakdownCategory === categoryId);
  const popover = els.expenseBreakdown.querySelector("#expenseDonutPopover");
  if (!category || !row || !popover) return;

  els.expenseBreakdown.querySelectorAll("[data-breakdown-category]").forEach((item) => {
    item.classList.toggle("is-selected", item.dataset.breakdownCategory === categoryId);
  });

  popover.innerHTML = `
    ${renderCategoryIcon(category, "expense-donut-popover-icon")}
    <div>
      <strong>${escapeHtml(category.label)}</strong>
      <span>${escapeHtml(row.dataset.breakdownPercent)}% · ${formatMoney(Number(row.dataset.breakdownAmount || 0))}</span>
    </div>
  `;
  popover.hidden = false;
}

function clearExpenseBreakdownSelection() {
  els.expenseBreakdown.querySelectorAll("[data-breakdown-category]").forEach((item) => {
    item.classList.remove("is-selected");
  });
  const popover = els.expenseBreakdown.querySelector("#expenseDonutPopover");
  if (popover) popover.hidden = true;
}

function renderBudgetStatus() {
  const monthExpenses = getSelectedMonthRecords().filter((record) => record.type === "expense");
  const rows = expenseCategories.map((category) => {
    const spent = monthExpenses
      .filter((record) => record.category.id === category.id)
      .reduce((sum, record) => sum + record.amount, 0);
    const budget = getBudgetForCategory(category.id);
    const percent = budget ? Math.round((spent / budget) * 100) : 0;
    return { category, spent, budget, percent };
  });
  const totalSpent = rows.reduce((sum, row) => sum + row.spent, 0);
  const totalBudget = rows.reduce((sum, row) => sum + row.budget, 0);
  const overBudget = rows.filter((row) => row.percent >= 100).length;

  els.budgetStatusLabel.textContent = totalBudget
    ? `${formatMoney(totalSpent)} / ${formatMoney(totalBudget)}`
    : t("stats.budget.notSet");

  if (!rows.length) {
    els.budgetStatus.innerHTML = `<div class="empty-state">${t("stats.budget.addExpenseCategory")}</div>`;
    return;
  }

  els.budgetStatus.innerHTML = rows
    .map(({ category, spent, budget, percent }) => {
      const cappedPercent = Math.min(percent, 100);
      return `
      <div class="budget-row ${percent >= 100 ? "is-over" : percent >= 80 ? "is-warning" : ""}" style="--budget-progress: ${cappedPercent}%">
        <div class="budget-row-main">
          ${renderCategoryIcon(category, "budget-icon")}
          <strong>${escapeHtml(category.label)}</strong>
        </div>
        <div class="budget-row-meta">
          <strong class="budget-usage">${formatMoney(spent)}</strong>
          <span class="budget-percent">${percent}% | ${formatMoney(budget)}</span>
        </div>
      </div>
    `;
    })
    .join("");

  if (overBudget) {
    els.budgetStatusLabel.textContent = `${overBudget}${state.language === "en" ? " " : ""}${t("stats.budget.overCount")}`;
  }
}

function renderBudgetManager() {
  els.budgetManager.innerHTML = expenseCategories
    .map((category) => `
      <label class="budget-edit-row">
        ${renderCategoryIcon(category, "budget-edit-icon")}
        <strong>${escapeHtml(category.label)}</strong>
        <input type="number" inputmode="decimal" min="0" step="10" data-budget-category="${escapeHtml(category.id)}" value="${getBudgetForCategory(category.id)}" />
      </label>
    `)
    .join("");
}

function renderEmojiPicker() {
  const hamsterOptions = hamsterCategoryIconChoices
    .map((choice) => `
      <button class="hamster-icon-option" type="button" data-category-icon-src="${escapeHtml(choice.src)}" data-category-icon-emoji="${escapeHtml(choice.icon)}" aria-label="選擇 ${escapeHtml(choice.label)} 圖示">
        <span class="hamster-icon-thumb">
          <img src="${escapeHtml(choice.src)}" alt="" loading="lazy" decoding="async" draggable="false" />
        </span>
        <strong>${escapeHtml(choice.label)}</strong>
      </button>
    `)
    .join("");
  const emojiOptions = categoryEmojiOptions
    .map((emoji) => `
      <button class="emoji-option" type="button" data-category-emoji="${escapeHtml(emoji)}" aria-label="選擇 ${escapeHtml(emoji)}">
        ${escapeHtml(emoji)}
      </button>
    `)
    .join("");

  els.emojiPickerGrid.innerHTML = `
    <button class="icon-clear-option" type="button" data-category-icon-clear="true">不使用圖示</button>
    <section class="icon-picker-section">
      <h2>倉鼠圖示</h2>
      <div class="hamster-icon-grid">${hamsterOptions}</div>
    </section>
    <section class="icon-picker-section">
      <h2>Emoji</h2>
      <div class="emoji-option-grid">${emojiOptions}</div>
    </section>
  `;
}

function openEmojiPicker(target = "category") {
  renderEmojiPicker();
  if (target === "account") {
    els.emojiPickerDialog.dataset.iconPickerTarget = "account";
  } else {
    els.emojiPickerDialog.dataset.iconPickerTarget = "category";
  }
  playSound("open");
  els.emojiPickerDialog.showModal();
}

function getCategoryUsage(type, categoryId) {
  const recordCount = state.records.filter((record) => record.type === type && record.category?.id === categoryId).length;
  const recurringCount = recurringRules.filter((rule) => rule.type === type && rule.categoryId === categoryId).length;
  return recordCount + recurringCount;
}

function resetCategoryForm() {
  state.pendingCategoryEdit = null;
  setCategoryFormIcon("");
  els.categoryName.value = "";
  els.categoryBudget.value = "";
  els.saveCategoryButton.textContent = t("common.add");
  els.cancelCategoryEditButton.hidden = true;
}

function setActiveCategoryType(type) {
  state.activeCategoryType = type === "income" ? "income" : "expense";
  els.categoryType.value = state.activeCategoryType;
  els.categoryModeLabel.textContent = state.activeCategoryType === "expense" ? t("settings.category.expenseMode") : t("settings.category.incomeMode");
  els.categoryBudgetField.hidden = state.activeCategoryType !== "expense";
  els.categoryTypeTabs.querySelectorAll("[data-category-type]").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.categoryType === state.activeCategoryType);
  });
  resetCategoryForm();
  renderCategoryManager();
}

function renderCategoryManager() {
  const type = state.activeCategoryType;
  const categories = getCategories(type);
  els.categoryType.value = type;
  els.categoryBudgetField.hidden = type !== "expense";
  els.categoryModeLabel.textContent = type === "expense" ? t("settings.category.expenseMode") : t("settings.category.incomeMode");
  els.categoryTypeTabs.querySelectorAll("[data-category-type]").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.categoryType === type);
  });

  els.categoryManager.innerHTML = categories
    .map((category) => {
      const usage = getCategoryUsage(type, category.id);
      const canDelete = usage === 0 && categories.length > 1;
      const isFavorite = favoriteCategories[type]?.includes(category.id);
      const favoriteLabel = isFavorite
        ? (state.language === "en" ? "In shortcuts" : "已在快捷")
        : (state.language === "en" ? "Add to shortcuts" : "加入快捷");
      const usageLabel = state.language === "en" ? `${usage} used` : `${usage}筆使用`;
      const meta = type === "expense"
        ? `${t("settings.category.monthBudget")} ${formatMoney(getBudgetForCategory(category.id))} · ${usageLabel}`
        : usageLabel;
      return `
        <div class="category-manage-row ${state.pendingCategoryEdit?.id === category.id && state.pendingCategoryEdit?.type === type ? "is-editing" : ""}">
          ${renderCategoryIcon(category, "category-manage-icon")}
          <div class="category-manage-main">
            <strong>${escapeHtml(category.label)}</strong>
            <span>${meta}</span>
          </div>
          <button class="favorite category-action-icon ${isFavorite ? "is-active" : ""}" type="button" data-category-action="favorite" data-type="${type}" data-id="${escapeHtml(category.id)}" aria-label="${favoriteLabel}" title="${favoriteLabel}"><span aria-hidden="true">${isFavorite ? "★" : "☆"}</span></button>
          <button class="category-action-icon edit" type="button" data-category-action="edit" data-type="${type}" data-id="${escapeHtml(category.id)}" aria-label="${t("common.edit")} ${escapeHtml(category.label)}" title="${t("common.edit")}"><span aria-hidden="true">✎</span></button>
          <button class="category-action-icon delete" type="button" data-category-action="delete" data-type="${type}" data-id="${escapeHtml(category.id)}" aria-label="${t("common.delete")} ${escapeHtml(category.label)}" title="${t("common.delete")}" ${canDelete ? "" : "disabled"}><span aria-hidden="true">🗑</span></button>
        </div>
      `;
    })
    .join("");
  renderFavoriteShortcutPreview();
}

function renderFavoriteShortcutPreview() {
  const type = state.activeCategoryType;
  const favorites = getFavoriteCategories(type);
  const previewCategories = getDragCategories(type);
  const label = type === "expense" ? t("settings.favorite.expenseShortcut") : t("settings.favorite.incomeShortcut");
  const hint = favorites.length
    ? (state.language === "en" ? `Starred ${favorites.length}/${maxFavoriteCategories}` : `已打星 ${favorites.length}/${maxFavoriteCategories}`)
    : (state.language === "en" ? "Recent or default items appear when nothing is starred" : "未打星時會用最近或預設項目");
  const chips = previewCategories.length
    ? previewCategories.map((category) => {
      const isStarred = favorites.some((favorite) => favorite.id === category.id);
      return `
        <span class="favorite-preview-chip ${isStarred ? "is-starred" : ""}">
          ${renderCategoryIcon(category, "favorite-preview-icon")}
          <strong>${escapeHtml(category.label)}</strong>
        </span>
      `;
    }).join("")
    : `<span class="favorite-preview-empty">${state.language === "en" ? "No available categories" : "未有可用分類"}</span>`;

  els.favoriteShortcutPreview.innerHTML = `
    <div class="favorite-preview-head">
      <strong>${label}</strong>
      <span>${hint}</span>
    </div>
    <div class="favorite-preview-list">${chips}</div>
  `;
}

function upsertCategory(type, category) {
  const list = type === "expense" ? expenseCategories : incomeCategories;
  const existingIndex = list.findIndex((item) => item.id === category.id);

  if (existingIndex >= 0) {
    list[existingIndex] = category;
  } else {
    list.push(category);
  }

  if (type === "expense") {
    expenseCategories = list;
  } else {
    incomeCategories = list;
  }

  state.records = state.records.map((record) =>
    record.type === type && record.category.id === category.id
      ? { ...record, category: { ...category } }
      : record
  );
  saveCategories();
  saveRecords();
}

function showHomeDragGuide({ long = false } = {}) {
  window.clearTimeout(homeDragGuideTimer);
  els.dragZone.classList.remove("is-guide-idle");
  els.dragZone.classList.add("is-guide-visible");
  homeDragGuideTimer = window.setTimeout(() => {
    els.dragZone.classList.remove("is-guide-visible");
    els.dragZone.classList.add("is-guide-idle");
  }, long ? 3200 : 1800);
}

function replayHomeDragGuide() {
  const isFirstHomeGuide = sessionStorage.getItem(homeDragGuideSessionKey) !== "true";
  sessionStorage.setItem(homeDragGuideSessionKey, "true");
  showHomeDragGuide({ long: isFirstHomeGuide });
}

function clearDragDemoTimers() {
  dragDemoTimers.forEach((timer) => window.clearTimeout(timer));
  dragDemoTimers = [];
}

function isBlockingDialogOpen() {
  return [
    els.setupDialog,
    els.tutorialDialog,
    els.quickAddDialog,
    els.amountDialog,
    els.goalEditDialog,
    els.emojiPickerDialog,
    els.clearDataDialog,
    els.dayDetailDialog,
  ].some((dialog) => dialog?.open);
}

function shouldAutoPlayDragDemo() {
  return (
    !localStorage.getItem(dragDemoStorageKey) &&
    state.setupCompleted &&
    state.records.length === 0 &&
    document.querySelector("#page-home")?.classList.contains("is-active") &&
    !isBlockingDialogOpen() &&
    !els.dragZone.classList.contains("is-dragging")
  );
}

function setDragDemoPose(type) {
  const dragY = type === "expense" ? -78 : type === "income" ? 78 : 0;
  els.dragZone.style.setProperty("--drag-x", "0px");
  els.dragZone.style.setProperty("--drag-y", `${dragY}px`);
  els.pigButton.style.setProperty("--drag-x", "0px");
  els.pigButton.style.setProperty("--drag-y", `${dragY}px`);
  els.dragZone.classList.toggle("is-expense", type === "expense");
  els.dragZone.classList.toggle("is-income", type === "income");
  els.pigButton.classList.toggle("is-ready", Boolean(type));
  els.expenseBand.classList.toggle("is-active", type === "expense");
  els.incomeBand.classList.toggle("is-active", type === "income");
}

function endDragDemo({ showGuide = true } = {}) {
  clearDragDemoTimers();
  els.skipDragDemoButton.hidden = true;
  els.dragZone.classList.remove("is-demoing", "is-dragging", "is-expense", "is-income", "is-release-ready");
  els.pigButton.classList.remove("is-dragging", "is-ready");
  els.expenseBand.classList.remove("is-active");
  els.incomeBand.classList.remove("is-active");
  els.dragZone.style.setProperty("--drag-x", "0px");
  els.dragZone.style.setProperty("--drag-y", "0px");
  els.pigButton.style.setProperty("--drag-x", "0px");
  els.pigButton.style.setProperty("--drag-y", "0px");
  resetMagneticTickets();
  highlightCategory(null, null);
  if (showGuide) showHomeDragGuide({ long: true });
}

function skipDragDemo({ markSeen = true, quiet = false } = {}) {
  if (markSeen) localStorage.setItem(dragDemoStorageKey, "true");
  endDragDemo({ showGuide: false });
  if (!quiet) {
    setPigMood("calm");
    els.pigMood.textContent = "之後可在設定重看示範";
    showToast("已跳過拖動示範");
  }
}

function playDragDemo({ force = false } = {}) {
  if (!force && !shouldAutoPlayDragDemo()) return;
  const reduceMotion = typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!force) localStorage.setItem(dragDemoStorageKey, "true");
  if (reduceMotion) {
    showHomeDragGuide({ long: true });
    return;
  }

  clearDragDemoTimers();
  els.dragZone.classList.remove("is-guide-idle");
  els.dragZone.classList.add("is-demoing", "is-guide-visible", "is-dragging");
  els.pigButton.classList.add("is-dragging");
  els.skipDragDemoButton.hidden = false;
  setDragDemoPose(null);
  setPigMood("happy");
  els.pigMood.textContent = "睇住我示範一次";

  dragDemoTimers = [
    window.setTimeout(() => setDragDemoPose("expense"), 520),
    window.setTimeout(() => {
      setDragDemoPose(null);
      els.pigMood.textContent = "上拖記支出";
    }, 1440),
    window.setTimeout(() => setDragDemoPose("income"), 2040),
    window.setTimeout(() => {
      setDragDemoPose(null);
      els.pigMood.textContent = "下拖記收入";
    }, 3020),
    window.setTimeout(() => {
      endDragDemo({ showGuide: true });
      els.pigMood.textContent = "試試按住倉鼠記一筆";
    }, 3800),
  ];
}

function showPage(pageName) {
  els.pages.forEach((page) => {
    const isActive = page.dataset.page === pageName;
    page.classList.toggle("is-active", isActive);
    page.toggleAttribute("hidden", !isActive);
  });

  els.navButtons.forEach((button) => {
    button.classList.toggle("is-active", button.dataset.pageTarget === pageName);
  });

  if (pageName === "home") {
    if (shouldAutoPlayDragDemo()) {
      window.setTimeout(() => playDragDemo(), 240);
    } else {
      replayHomeDragGuide();
    }
  }
}

function renderRecords() {
  const selectedDate = state.recordsFilterDate || toDateInputValue(new Date());
  const search = state.recordsSearch.trim().toLowerCase();
  const now = new Date();
  const scope = state.recordsScope || "day";
  renderRecordAccountFilter();
  els.recordScopeFilter.value = scope;
  els.recordDateFilter.value = selectedDate;
  els.recordDateFilter.disabled = scope !== "day";
  els.recordSearchInput.value = state.recordsSearch;

  const visibleRecords = state.records
    .filter((record) => {
      const date = new Date(record.createdAt);
      if (scope === "all") return true;
      if (scope === "month") return date.getFullYear() === now.getFullYear() && date.getMonth() === now.getMonth();
      return toDateInputValue(date) === selectedDate;
    })
    .filter((record) => recordMatchesAccountFilter(record))
    .filter((record) => {
      if (!search) return true;
      const category = getRecordCategory(record);
      const account = getAccountById(record.account?.id || record.fromAccount?.id || "main");
      const haystack = [
        category.label,
        category.icon,
        account.label,
        record.fromAccount?.label,
        record.toAccount?.label,
        record.note,
        record.type === "transfer" ? "轉帳" : record.type === "expense" ? "支出" : "收入",
        record.amount,
      ].join(" ").toLowerCase();
      return haystack.includes(search);
    })
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  const { income, expense, net } = summarizeRecords(visibleRecords);

  els.recordsSummary.innerHTML = `
    <div>
      <span>${t("type.income")}</span>
      <strong class="income">${formatMoney(income)}</strong>
    </div>
    <div>
      <span>${t("type.expense")}</span>
      <strong class="expense">${formatMoney(expense)}</strong>
    </div>
    <div>
      <span>${t("records.net")}</span>
      <strong class="${net < 0 ? "expense" : "income"}">${formatMoney(net)}</strong>
    </div>
  `;

  if (!visibleRecords.length) {
    els.recordList.innerHTML = `<li class="empty-state">${t("records.empty")}</li>`;
    return;
  }

  els.recordList.innerHTML = visibleRecords
    .map((record) => {
      if (record.type === "transfer") {
        const time = new Date(record.createdAt).toLocaleString(getLocale(), {
          month: "numeric",
          day: "numeric",
          hour: "2-digit",
          minute: "2-digit",
        });
        const details = [time, `${record.fromAccount?.label || t("common.account")} → ${record.toAccount?.label || t("common.account")}`, record.note].filter(Boolean).map(escapeHtml).join(" · ");
        return `
          <li class="record-item transfer">
            <span class="record-icon">轉</span>
            <div>
              <strong>${t("records.transfer")}</strong>
              <span>${details}</span>
            </div>
            <span class="record-amount transfer">${formatMoney(record.amount)}</span>
            <button class="record-action delete" type="button" data-action="delete" data-id="${escapeHtml(record.id)}" aria-label="${t("common.delete")}">${getShortActionLabel("delete")}</button>
          </li>
        `;
      }
      const prefix = record.type === "expense" ? "-" : "+";
      const category = getRecordCategory(record);
      const time = new Date(record.createdAt).toLocaleString(getLocale(), {
        month: "numeric",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
      const account = getAccountById(record.account?.id || "main");
      const details = [time, account.label, record.note].filter(Boolean).map(escapeHtml).join(" · ");
      return `
        <li class="record-item">
          ${renderCategoryIcon(category, "record-icon")}
          <div>
            <strong>${escapeHtml(category.label)}</strong>
            <span>${details}</span>
          </div>
          <span class="record-amount ${record.type}">${prefix}${formatMoney(record.amount)}</span>
          <button class="record-action edit" type="button" data-action="edit" data-id="${escapeHtml(record.id)}" aria-label="${t("common.edit")} ${escapeHtml(category.label)}">${getShortActionLabel("edit")}</button>
          <button class="record-action delete" type="button" data-action="delete" data-id="${escapeHtml(record.id)}" aria-label="${t("common.delete")} ${escapeHtml(category.label)}">${getShortActionLabel("delete")}</button>
        </li>
      `;
    })
    .join("");
}

function renderHomeRecentRecords() {
  const records = state.records
    .slice()
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 3);

  if (!records.length) {
    els.homeRecentList.innerHTML = `<div class="empty-state compact">${t("home.recent.empty")}</div>`;
    return;
  }

  els.homeRecentList.innerHTML = records
    .map((record) => {
      if (record.type === "transfer") {
        return `
          <div class="home-recent-item">
            <span class="home-recent-icon">轉</span>
            <div>
              <strong>${t("records.transfer")}</strong>
              <span>${escapeHtml(record.fromAccount?.label || t("common.account"))} → ${escapeHtml(record.toAccount?.label || t("common.account"))}</span>
            </div>
            <span class="record-amount transfer">${formatMoney(record.amount)}</span>
          </div>
        `;
      }

      const category = getRecordCategory(record);
      const prefix = record.type === "expense" ? "-" : "+";
      const time = new Date(record.createdAt).toLocaleDateString(getLocale(), {
        month: "numeric",
        day: "numeric",
      });
      return `
        <div class="home-recent-item">
          ${renderCategoryIcon(category, "home-recent-icon")}
          <div>
            <strong>${escapeHtml(category.label)}</strong>
            <span>${time} · ${escapeHtml(record.account?.label || t("common.account"))}${record.note ? ` · ${escapeHtml(record.note)}` : ""}</span>
          </div>
          <span class="record-amount ${record.type}">${prefix}${formatMoney(record.amount)}</span>
        </div>
      `;
    })
    .join("");
}

function renderAccountChoices() {
  state.pendingAccountId = getSelectableAccountId(state.pendingAccountId);
  els.accountChoices.innerHTML = getSelectableAccounts()
    .map((account) => `
      <button class="${account.id === state.pendingAccountId ? "is-active" : ""}" type="button" data-account-id="${account.id}">
        ${renderAccountIcon(account, "account-choice-icon")}
        ${escapeHtml(account.label)}
      </button>
    `)
    .join("");
  syncAmountMetaSummary();
}

function renderAccountSelect(select, selectedId = "cash") {
  const selectable = getSelectableAccounts();
  const normalizedSelectedId = getSelectableAccountId(selectedId);
  select.innerHTML = selectable
    .map((account) => `
      <option value="${account.id}" ${account.id === normalizedSelectedId ? "selected" : ""}>
        ${escapeHtml(account.label)}
      </option>
    `)
    .join("");
}

function renderNumberPad() {
  els.numberPad.innerHTML = numberKeys
    .map((key) => `
      <button type="button" data-key="${key}">
        ${key === "backspace" ? t("amount.backspace") : key}
      </button>
    `)
    .join("");
}

function getUpcomingDateLabel(dateValue) {
  const date = parseDateInput(dateValue);
  const today = toDateInputValue(new Date());
  if (dateValue === today) return t("common.today");
  return date.toLocaleDateString(getLocale(), {
    month: "numeric",
    day: "numeric",
  });
}

function renderUpcomingRecurringPanel() {
  const upcomingItems = getUpcomingRecurringItems(30);
  const total = upcomingItems.reduce((sum, item) => sum + item.amount, 0);
  els.upcomingTotal.textContent = formatMoney(total);

  if (!upcomingItems.length) {
    els.upcomingList.innerHTML = `<div class="empty-state compact">${t("home.upcoming.empty")}</div>`;
    return;
  }

  els.upcomingList.innerHTML = upcomingItems
    .slice(0, 3)
    .map((item) => `
      <div class="upcoming-item">
        ${renderCategoryIcon(item.category, "upcoming-icon")}
        <div>
          <strong>${escapeHtml(item.note || item.category.label)}</strong>
          <span>${getUpcomingDateLabel(item.date)} · ${escapeHtml(item.account.label)}</span>
        </div>
        <strong class="expense">-${formatMoney(item.amount)}</strong>
      </div>
    `)
    .join("");
}

function renderRecurringFormOptions() {
  const type = els.recurringType.value || "expense";
  const categories = getCategories(type);

  els.recurringCategory.innerHTML = categories
    .map((category) => `
      <option value="${category.id}">
        ${escapeHtml(category.icon)} ${escapeHtml(category.label)}
      </option>
    `)
    .join("");
  renderRecurringCategoryPreview();
  renderAccountSelect(els.recurringAccount, els.recurringAccount.value || "bank");
  if (!els.recurringNextRun.value) {
    els.recurringNextRun.value = toDateInputValue(new Date());
  }
}

function renderRecurringCategoryPreview() {
  const type = els.recurringType.value || "expense";
  const category = findCategory(type, els.recurringCategory.value) || getCategories(type)[0];
  els.recurringCategoryPreview.innerHTML = category
    ? renderCategoryIcon(category, "recurring-preview-icon")
    : "";
}

function renderRecurringList() {
  if (!recurringRules.length) {
    els.recurringList.innerHTML = `<div class="empty-state">${state.language === "en" ? "No monthly fixed items yet." : "未有每月固定項目。"}</div>`;
    return;
  }

  els.recurringList.innerHTML = recurringRules
    .map((rule) => {
      const category = findCategory(rule.type, rule.categoryId) || getCategories(rule.type)[0] || { icon: "項", label: "項目" };
      const account = getAccountById(rule.accountId);
      return `
        <div class="recurring-row">
          ${renderCategoryIcon(category, "recurring-icon")}
          <div>
            <strong>${escapeHtml(rule.note || category.label)}</strong>
            <span>${t(rule.type === "expense" ? "type.expense" : "type.income")} · ${escapeHtml(account.label)} · ${rule.frequency === "weekly" ? t("settings.recurring.weekly") : t("settings.recurring.monthly")} · ${state.language === "en" ? "Next" : "下次"} ${escapeHtml(rule.nextRun)}</span>
          </div>
          <strong class="${rule.type}">${rule.type === "expense" ? "-" : "+"}${formatMoney(rule.amount)}</strong>
          <button type="button" data-recurring-delete="${escapeHtml(rule.id)}">${getShortActionLabel("delete")}</button>
        </div>
      `;
    })
    .join("");
}

function renderOnboarding() {
  els.onboardingHint.hidden = !state.showOnboarding;
}

function dismissOnboardingHint() {
  state.showOnboarding = false;
  localStorage.setItem(onboardingStorageKey, "true");
  localStorage.setItem("hamster-onboarding-dismissed", "true");
  renderOnboarding();
}

function renderTutorialStep() {
  const tutorialSteps = getTutorialSteps();
  const step = tutorialSteps[state.tutorialStep];
  els.tutorialStepLabel.textContent = `${state.tutorialStep + 1} / ${tutorialSteps.length}`;
  els.tutorialTitle.textContent = step.title;
  els.tutorialText.textContent = step.text;
  els.tutorialPrevButton.disabled = state.tutorialStep === 0;
  els.tutorialNextButton.textContent = state.tutorialStep === tutorialSteps.length - 1 ? t("tutorial.done") : t("tutorial.next");
}

function openTutorial(startStep = 0) {
  const tutorialSteps = getTutorialSteps();
  state.tutorialStep = clamp(startStep, 0, tutorialSteps.length - 1);
  renderTutorialStep();
  els.tutorialDialog.showModal();
  playSound("open");
}

function startLearnByDoingGuide({ force = false } = {}) {
  showPage("home");
  dismissOnboardingHint();
  showHomeDragGuide({ long: true });
  window.setTimeout(() => playDragDemo({ force }), force ? 180 : 420);
}

function replayUsageGuide() {
  state.showOnboarding = true;
  localStorage.removeItem(onboardingStorageKey);
  renderOnboarding();
  showPage("home");
  showHomeDragGuide({ long: true });
  window.setTimeout(() => playDragDemo({ force: true }), 180);
}

function openWelcomeDialog({ force = false } = {}) {
  if (!force && localStorage.getItem(welcomeStorageKey) === "true") return false;
  if (els.welcomeDialog.open) return true;
  els.welcomeDialog.showModal();
  playSound("open");
  return true;
}

function completeWelcomeStart({ tutorial = false } = {}) {
  localStorage.setItem(welcomeStorageKey, "true");
  state.setupCompleted = true;
  localStorage.setItem(setupStorageKey, "true");
  if (els.welcomeDialog.open) els.welcomeDialog.close();
  if (tutorial) {
    showToast(state.language === "en" ? "Try it once with the hamster" : "跟住倉鼠試一次就得");
    startLearnByDoingGuide({ force: true });
    return;
  }
  showToast(state.language === "en" ? "You can set accounts and goals later" : "可以之後再設定帳戶同目標");
  startLearnByDoingGuide();
}

function openFirstRunEntry() {
  if (!localStorage.getItem(languageGateStorageKey) && openLanguageGate()) return;
  if (state.setupCompleted) {
    window.setTimeout(() => playDragDemo(), 180);
    return;
  }
  if (!state.records.length && openWelcomeDialog()) return;
  if (!state.records.length && !state.setupCompleted) openSetupDialog();
}

function setupCategoryChoiceTemplate(type, favoriteSource = favoriteCategories) {
  return (category) => {
    const checked = favoriteSource[type]?.includes(category.id) ? "checked" : "";
    return `
      <label class="setup-choice">
        <input type="checkbox" data-setup-category-type="${type}" value="${escapeHtml(category.id)}" ${checked} />
        ${renderCategoryIcon(category, "setup-choice-icon")}
        <strong>${escapeHtml(category.label)}</strong>
      </label>
    `;
  };
}

function getSetupCategoryChoices(type, favoriteSource = favoriteCategories) {
  const categories = getCategories(type);
  const sourceIds = favoriteSource[type]?.length
    ? favoriteSource[type]
    : defaultFavoriteCategories[type];
  const selected = sourceIds
    .map((id) => categories.find((category) => category.id === id))
    .filter(Boolean);

  return selected.length ? selected.slice(0, maxFavoriteCategories) : categories.slice(0, 3);
}

function renderSetupDialog(usePresetDefaults = false) {
  const presetFavorites = usePresetDefaults ? defaultFavoriteCategories : favoriteCategories;
  const activeGoal = getActiveGoal();
  els.setupGoalName.value = activeGoal.label;
  els.setupGoalTarget.value = activeGoal.target;

  els.setupCategoryChoices.innerHTML = `
    <div class="setup-choice-group">
      <div class="setup-choice-title">${state.language === "en" ? "Common expenses" : "支出常用"}</div>
      <div class="setup-choice-list">${getSetupCategoryChoices("expense", presetFavorites).map(setupCategoryChoiceTemplate("expense", presetFavorites)).join("")}</div>
    </div>
    <div class="setup-choice-group">
      <div class="setup-choice-title">${state.language === "en" ? "Common income" : "收入常用"}</div>
      <div class="setup-choice-list">${getSetupCategoryChoices("income", presetFavorites).map(setupCategoryChoiceTemplate("income", presetFavorites)).join("")}</div>
    </div>
  `;
}

function openSetupDialog(force = false, useDefaultPresets = false) {
  if (!force && state.setupCompleted) return;
  renderSetupDialog(useDefaultPresets);
  if (!els.setupDialog.open) {
    els.setupDialog.showModal();
    playSound("open");
  }
}

function completeSetup() {
  const setupGoal = upsertSavingsGoal({
    id: "custom",
    label: els.setupGoalName.value.trim() || "儲錢目標",
    target: Number(els.setupGoalTarget.value || 5000),
  });
  if (setupGoal) saveActiveGoal(setupGoal.id);

  const nextFavorites = { expense: [], income: [] };
  els.setupCategoryChoices.querySelectorAll("[data-setup-category-type]:checked").forEach((input) => {
    const type = input.dataset.setupCategoryType;
    if (!nextFavorites[type].includes(input.value)) nextFavorites[type].push(input.value);
  });
  favoriteCategories = normalizeFavoriteCategories(nextFavorites);

  state.setupCompleted = true;
  localStorage.setItem(setupStorageKey, "true");
  saveFavoriteCategories();
  renderCategories();
  renderAll();
  playSound("success");
  showToast(state.language === "en" ? "First setup completed" : "首次設定已完成");
}

function renderAll() {
  renderOnboarding();
  renderGoals();
  renderSummary();
  renderTodaySummary();
  renderStatsSummary();
  renderMonthlyReview();
  renderDailyTrend();
  renderMonthlyCalendar();
  renderBudgetStatus();
  renderAccounts();
  renderExpenseBreakdown();
  renderBudgetManager();
  renderCategoryManager();
  renderRecurringFormOptions();
  renderRecurringList();
  renderRecords();
  renderHomeRecentRecords();
  renderUpcomingRecurringPanel();
  applyStatsPanelState();
  applySettingsPanelState();
}

els.toast.addEventListener("click", (event) => {
  const button = event.target.closest("[data-toast-action]");
  if (!button) return;
  if (button.dataset.toastAction === "undo-add") {
    undoLastAction();
  }
});

els.pigMood.addEventListener("click", (event) => {
  event.preventDefault();
  showHamsterThought();
});

els.expenseBreakdown.addEventListener("pointerover", (event) => {
  const target = getExpenseDonutSegmentTarget(event);
  if (!target) return;
  selectExpenseBreakdownCategory(target.dataset.breakdownCategory);
});

els.expenseBreakdown.addEventListener("pointerleave", (event) => {
  if (event.pointerType === "touch") return;
  clearExpenseBreakdownSelection();
});

els.expenseBreakdown.addEventListener("click", (event) => {
  const target = getExpenseDonutSegmentTarget(event);
  if (!target) return;
  selectExpenseBreakdownCategory(target.dataset.breakdownCategory);
});

els.expenseBreakdown.addEventListener("focusin", (event) => {
  const target = getExpenseDonutSegmentTarget(event);
  if (!target) return;
  selectExpenseBreakdownCategory(target.dataset.breakdownCategory);
});

els.expenseBreakdown.addEventListener("focusout", (event) => {
  if (els.expenseBreakdown.contains(event.relatedTarget)) return;
  clearExpenseBreakdownSelection();
});

els.expenseBreakdown.addEventListener("keydown", (event) => {
  if (event.key !== "Enter" && event.key !== " ") return;
  const target = getExpenseDonutSegmentTarget(event);
  if (!target) return;
  event.preventDefault();
  selectExpenseBreakdownCategory(target.dataset.breakdownCategory);
});

els.pigButton.addEventListener("pointerdown", (event) => {
  if (els.dragZone.classList.contains("is-demoing")) {
    skipDragDemo({ quiet: true });
  }
  if (state.isCommittingDrag) return;
  event.preventDefault();
  playSound("tap");
  state.dragStartX = event.clientX;
  state.dragStartY = event.clientY;
  state.dragPointerX = event.clientX;
  state.dragPointerY = event.clientY;
  state.dragX = 0;
  state.dragY = 0;
  cacheDragTargets();
  els.dragZone.style.setProperty("--drag-x", "0px");
  els.dragZone.style.setProperty("--drag-y", "0px");
  els.pigButton.setPointerCapture(event.pointerId);
  els.dragZone.classList.add("is-dragging");
  els.pigButton.classList.add("is-dragging");
});

els.pigButton.addEventListener("pointermove", (event) => {
  if (!els.pigButton.classList.contains("is-dragging")) return;
  scheduleDragUI(event);
});

window.addEventListener("pointerup", finishDrag);
window.addEventListener("pointercancel", resetDrag);
els.pigButton.addEventListener("lostpointercapture", finishDrag);

els.homeWalletPanel.addEventListener("click", (event) => {
  const button = event.target.closest("[data-wallet-period]");
  if (!button) return;
  setHomeWalletPeriod(button.dataset.walletPeriod);
  playSound("softTap");
});

els.homeWalletViewport.addEventListener("pointerdown", (event) => {
  state.walletSwipeStartX = event.clientX;
});

els.homeWalletViewport.addEventListener("pointerup", (event) => {
  finishHomeWalletSwipe(event.clientX);
});

els.homeWalletViewport.addEventListener("keydown", (event) => {
  if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
  event.preventDefault();
  setHomeWalletPeriod(event.key === "ArrowLeft" ? "today" : "month");
});

els.amountDialog.addEventListener("close", () => {
  if (els.amountDialog.returnValue !== "save") {
    state.pendingEditId = null;
    setAmountDialogCompact(false);
    setAmountMetaPanel(null);
    setAmountEntry("");
    els.noteInput.value = "";
    els.transactionDateInput.value = toDateInputValue(new Date());
    els.transactionTimeInput.value = toTimeInputValue(new Date());
    syncAmountMetaSummary();
    return;
  }
  const amount = Number(els.amountInput.value);
  if (!amount || amount <= 0 || !state.pendingType || !state.pendingCategory) return;
  addRecord(state.pendingType, state.pendingCategory, amount);
  setAmountDialogCompact(false);
  setAmountMetaPanel(null);
  setAmountEntry("");
  els.noteInput.value = "";
  els.transactionDateInput.value = toDateInputValue(new Date());
  els.transactionTimeInput.value = toTimeInputValue(new Date());
  syncAmountMetaSummary();
});

els.numberPad.addEventListener("click", (event) => {
  const button = event.target.closest("[data-key]");
  if (!button) return;
  playSound("tap");
  appendAmountKey(button.dataset.key);
});

els.accountChoices.addEventListener("click", (event) => {
  const button = event.target.closest("[data-account-id]");
  if (!button) return;
  state.pendingAccountId = getSelectableAccountId(button.dataset.accountId);
  renderAccountChoices();
  syncAmountMetaSummary();
  setAmountMetaPanel(null);
  playSound("tap");
});

[
  [els.dialogDateButton, "date"],
  [els.dialogAccountButton, "account"],
  [els.dialogNoteButton, "note"],
].forEach(([button, panel]) => {
  button.addEventListener("click", () => {
    const nextPanel = state.activeAmountMetaPanel === panel ? null : panel;
    setAmountMetaPanel(nextPanel);
    playSound("tap");
  });
});

els.dialogMetaCloseButton.addEventListener("click", () => {
  setAmountMetaPanel(null);
  playSound("tap");
});

els.transactionDateInput.addEventListener("change", syncAmountMetaSummary);
els.transactionTimeInput.addEventListener("change", syncAmountMetaSummary);
els.noteInput.addEventListener("input", syncAmountMetaSummary);

els.dialogToggleDetailsButton.addEventListener("click", () => {
  setAmountDialogCompact(false);
  playSound("tap");
});

els.quickTypeSwitch.addEventListener("click", (event) => {
  const button = event.target.closest("[data-quick-type]");
  if (!button) return;
  renderQuickAddDialog(button.dataset.quickType);
  playSound("tap");
});

els.quickAddDialog.addEventListener("click", (event) => {
  const button = event.target.closest("[data-quick-category]");
  if (!button) return;
  const type = button.dataset.quickType;
  const category = findCategory(type, button.dataset.quickCategory);
  if (!category) return;
  els.quickAddDialog.close();
  playSound("open");
  openAmountDialog(type, category);
});

els.dialogTypeSwitch.addEventListener("click", (event) => {
  const button = event.target.closest("[data-dialog-type]");
  if (!button) return;
  const type = button.dataset.dialogType;
  if (type === state.pendingType) return;
  state.pendingType = type;
  state.pendingCategory = getCategories(type)[0] || null;
  syncAmountDialogTypeCategory();
  playSound("tap");
});

els.dialogCategorySelect.addEventListener("change", () => {
  const category = findCategory(state.pendingType, els.dialogCategorySelect.value);
  if (!category) return;
  state.pendingCategory = category;
  syncAmountDialogTypeCategory();
  playSound("tap");
});

els.monthCalendar.addEventListener("click", (event) => {
  const button = event.target.closest("[data-calendar-day]");
  if (!button) return;
  openDayDetail(Number(button.dataset.calendarDay));
});

els.calendarMonthSelect.addEventListener("change", () => {
  setCalendarMonth(state.calendarYear, Number(els.calendarMonthSelect.value));
  playSound("tap");
});

els.calendarYearInput.addEventListener("change", () => {
  const year = clamp(Number(els.calendarYearInput.value) || new Date().getFullYear(), 2000, 2099);
  setCalendarMonth(year, state.calendarMonth);
  playSound("tap");
});

els.prevMonthButton.addEventListener("click", () => {
  setCalendarMonth(state.calendarYear, state.calendarMonth - 1);
  playSound("nav");
});

els.nextMonthButton.addEventListener("click", () => {
  setCalendarMonth(state.calendarYear, state.calendarMonth + 1);
  playSound("nav");
});

els.currentMonthButton.addEventListener("click", () => {
  const now = new Date();
  setCalendarMonth(now.getFullYear(), now.getMonth());
  playSound("tap");
});

document.querySelectorAll("[data-stats-toggle]").forEach((button) => {
  button.addEventListener("click", () => {
    toggleStatsPanel(button.dataset.statsToggle);
    playSound("tap");
  });
});

document.querySelectorAll("[data-settings-toggle]").forEach((button) => {
  button.addEventListener("click", () => {
    toggleSettingsPanel(button.dataset.settingsToggle);
    playSound("tap");
  });
});

els.recordScopeFilter.addEventListener("change", () => {
  state.recordsScope = els.recordScopeFilter.value;
  renderRecords();
  playSound("tap");
});

els.recordAccountFilter.addEventListener("change", () => {
  state.recordsAccountId = els.recordAccountFilter.value;
  renderRecords();
  playSound("tap");
});

els.recordDateFilter.addEventListener("change", () => {
  state.recordsFilterDate = els.recordDateFilter.value || toDateInputValue(new Date());
  renderRecords();
  playSound("tap");
});

els.recordSearchInput.addEventListener("input", () => {
  state.recordsSearch = els.recordSearchInput.value;
  renderRecords();
});

els.clearRecordFilterButton.addEventListener("click", () => {
  state.recordsScope = "day";
  state.recordsFilterDate = toDateInputValue(new Date());
  state.recordsAccountId = "all";
  state.recordsSearch = "";
  renderRecords();
  playSound("tap");
});

els.openingBalanceForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const nextBalances = { ...accountOpeningBalances };
  els.openingBalanceFields.querySelectorAll("[data-opening-account]").forEach((input) => {
    nextBalances[input.dataset.openingAccount] = Number(input.value || 0);
  });
  accountOpeningBalances = nextBalances;
  saveAccountOpeningBalances();
  renderAccounts();
  showToast(state.language === "en" ? "Opening balances saved" : "期初結餘已儲存");
  playSound("success");
});

els.accountForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const label = normalizeAccountLabel(els.accountName.value);
  if (!label) {
    showToast(state.language === "en" ? "Enter an account name" : "請輸入帳戶名稱");
    playSound("delete");
    return;
  }

  const existingAccount = state.pendingAccountEdit
    ? accounts.find((account) => account.id === state.pendingAccountEdit)
    : null;
  const id = existingAccount?.id || `account-${Date.now()}`;
  const openingBalance = Number(els.accountOpeningInput.value || 0);
  const saved = upsertAccount({
    id,
    label,
    icon: normalizeAccountIcon(els.accountIcon.value, label),
    iconImage: els.accountIconImage.value.trim(),
    hidden: Boolean(existingAccount?.hidden),
    protected: Boolean(existingAccount?.protected),
  });
  if (!saved) return;

  accountOpeningBalances = {
    ...accountOpeningBalances,
    [id]: openingBalance,
  };
  saveAccountOpeningBalances();
  resetAccountForm();
  renderAccountChoices();
  renderAccounts();
  renderRecurringFormOptions();
  playSound("success");
  showToast(existingAccount ? (state.language === "en" ? "Account updated" : "帳戶已更新") : (state.language === "en" ? "Account added" : "帳戶已加入"));
});

els.cancelAccountEditButton.addEventListener("click", () => {
  resetAccountForm();
  renderAccountManager();
  playSound("tap");
});

els.accountManager.addEventListener("click", (event) => {
  const editButton = event.target.closest("[data-account-edit]");
  const toggleButton = event.target.closest("[data-account-toggle]");
  const deleteButton = event.target.closest("[data-account-delete]");

  if (editButton) {
    const account = accounts.find((item) => item.id === editButton.dataset.accountEdit);
    if (!account) return;
    state.pendingAccountEdit = account.id;
    setAccountFormIcon(account.icon, getAccountIconSrc(account));
    els.accountName.value = account.label;
    els.accountOpeningInput.value = getAccountOpeningBalance(account.id) || "";
    els.saveAccountButton.textContent = t("common.update");
    els.cancelAccountEditButton.hidden = false;
    renderAccountManager();
    playSound("tap");
    return;
  }

  if (deleteButton) {
    const changed = deleteAccount(deleteButton.dataset.accountDelete);
    if (!changed) return;
    resetAccountForm();
    renderAccountChoices();
    renderAccounts();
    renderRecurringFormOptions();
    playSound("delete");
    showToast(state.language === "en" ? "Account deleted" : "帳戶已刪除");
    return;
  }

  if (toggleButton) {
    const changed = toggleAccountVisibility(toggleButton.dataset.accountToggle);
    if (!changed) return;
    resetAccountForm();
    renderAccountChoices();
    renderAccounts();
    renderRecurringFormOptions();
    playSound("success");
    showToast(state.language === "en" ? "Account visibility updated" : "帳戶顯示已更新");
  }
});

els.transferForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const amount = Number(els.transferAmount.value);
  const fromId = els.transferFrom.value;
  const toId = els.transferTo.value;
  if (fromId === toId) {
    showToast(state.language === "en" ? "Choose different accounts" : "請選不同帳戶");
    playSound("delete");
    return;
  }
  if (!amount || amount <= 0) {
    showToast(state.language === "en" ? "Enter a transfer amount" : "請輸入轉帳金額");
    playSound("delete");
    return;
  }
  addTransferRecord(fromId, toId, amount, els.transferNote.value.trim());
  els.transferAmount.value = "";
  els.transferNote.value = "";
});

els.dismissOnboardingButton.addEventListener("click", () => {
  dismissOnboardingHint();
  playSound("tap");
  showToast(state.language === "en" ? "Hint hidden" : "提示已收起");
});

els.goalTabs.addEventListener("click", (event) => {
  const button = event.target.closest("[data-goal-id]");
  if (!button) return;
  saveActiveGoal(button.dataset.goalId);
  playSound("tap");
  showToast(state.language === "en" ? "Saving goal switched" : "儲錢目標已切換");
  renderAll();
});

els.addGoalButton.addEventListener("click", () => {
  openGoalEditDialog(null);
});

els.goalEditButton.addEventListener("click", () => {
  openGoalEditDialog();
});

els.deleteGoalButton.addEventListener("click", () => {
  deleteSavingsGoal(state.activeGoalId);
});

els.goalEditDialog.addEventListener("close", () => {
  if (els.goalEditDialog.returnValue !== "save") {
    state.pendingGoalEditId = null;
    return;
  }
  saveGoalEdit();
});

els.viewAllRecordsButton.addEventListener("click", () => {
  state.recordsScope = "all";
  showPage("records");
  renderRecords();
  playSound("nav");
});

els.upcomingManageButton.addEventListener("click", () => {
  settingsPanelState.recurring = true;
  saveSettingsPanelState();
  applySettingsPanelState();
  showPage("manage");
  playSound("nav");
});

els.categoryTypeTabs.addEventListener("click", (event) => {
  const button = event.target.closest("[data-category-type]");
  if (!button) return;
  setActiveCategoryType(button.dataset.categoryType);
  playSound("tap");
});

els.recordList.addEventListener("click", (event) => {
  const button = event.target.closest("[data-action]");
  if (!button) return;

  const record = state.records.find((item) => item.id === button.dataset.id);
  if (!record) return;

  if (button.dataset.action === "delete") {
    state.records = state.records.filter((item) => item.id !== record.id);
    state.undoRecord = { action: "delete", record };
    saveRecords();
    renderAll();
    playSound("delete");
    showToast(state.language === "en" ? "Record deleted" : "記錄已刪除", { id: "undo-add", label: state.language === "en" ? "Undo" : "復原" });
    return;
  }

  playSound("open");
  openAmountDialog(record.type, getRecordCategory(record), record);
});

els.categoryManager.addEventListener("click", (event) => {
  const button = event.target.closest("[data-category-action]");
  if (!button) return;
  const type = button.dataset.type;
  const category = findCategory(type, button.dataset.id);
  if (!category) return;

  if (button.dataset.categoryAction === "delete") {
    const categories = getCategories(type);
    const usage = getCategoryUsage(type, category.id);
    if (usage || categories.length <= 1) {
      showToast(usage
        ? (state.language === "en" ? "This category has records and cannot be deleted" : "已有記錄使用，不能刪除")
        : (state.language === "en" ? "Keep at least one category" : "至少保留一個分類"));
      playSound("delete");
      return;
    }
    if (type === "expense") {
      expenseCategories = expenseCategories.filter((item) => item.id !== category.id);
      delete budgets[category.id];
      saveBudgets();
    } else {
      incomeCategories = incomeCategories.filter((item) => item.id !== category.id);
    }
    saveCategories();
    resetCategoryForm();
    renderCategories();
    renderAll();
    playSound("delete");
    showToast(t("toast.categoryDeleted"));
    return;
  }

  if (button.dataset.categoryAction === "favorite") {
    toggleFavoriteCategory(type, category.id);
    return;
  }

  state.pendingCategoryEdit = { type, id: category.id };
  state.activeCategoryType = type;
  els.categoryType.value = type;
  setCategoryFormIcon(category.icon, getCategoryIconSrc(category));
  els.categoryName.value = category.label;
  els.categoryBudget.value = type === "expense" ? getBudgetForCategory(category.id) : "";
  els.saveCategoryButton.textContent = t("common.update");
  els.cancelCategoryEditButton.hidden = false;
  renderCategoryManager();
  playSound("tap");
});

els.categoryIconButton.addEventListener("click", () => {
  openEmojiPicker("category");
});

els.accountIconButton.addEventListener("click", () => {
  openEmojiPicker("account");
});

els.emojiPickerGrid.addEventListener("click", (event) => {
  const imageButton = event.target.closest("[data-category-icon-src]");
  const emojiButton = event.target.closest("[data-category-emoji]");
  const clearButton = event.target.closest("[data-category-icon-clear]");
  const pickerTarget = els.emojiPickerDialog.dataset.iconPickerTarget || "category";
  if (clearButton) {
    if (pickerTarget === "account") {
      setAccountFormIcon("", "");
    } else {
      setCategoryFormIcon("", "");
    }
  } else if (imageButton) {
    if (pickerTarget === "account") {
      setAccountFormIcon(imageButton.dataset.categoryIconEmoji || "帳", imageButton.dataset.categoryIconSrc);
    } else {
      setCategoryFormIcon(imageButton.dataset.categoryIconEmoji || "項", imageButton.dataset.categoryIconSrc);
    }
  } else if (emojiButton) {
    if (pickerTarget === "account") {
      setAccountFormIcon(emojiButton.dataset.categoryEmoji, "");
    } else {
      setCategoryFormIcon(emojiButton.dataset.categoryEmoji, "");
    }
  } else {
    return;
  }
  els.emojiPickerDialog.close();
  playSound("tap");
});

els.categoryForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const isEditingCategory = Boolean(state.pendingCategoryEdit);
  const type = state.pendingCategoryEdit?.type || state.activeCategoryType || els.categoryType.value;
  const icon = els.categoryIcon.value.trim();
  const iconImage = els.categoryIconImage.value.trim();
  const label = els.categoryName.value.trim();
  if (!label) return;

  const id = state.pendingCategoryEdit?.id || `custom-${Date.now()}`;
  upsertCategory(type, attachCategoryIconAsset({ id, label, icon, ...(iconImage ? { iconImage } : {}) }));
  if (type === "expense") {
    budgets[id] = Math.max(0, Number(els.categoryBudget.value || getBudgetForCategory(id) || 0));
    saveBudgets();
  }
  state.pendingCategoryEdit = null;
  resetCategoryForm();
  setActiveCategoryType(type);
  renderCategories();
  renderAll();
  playSound("success");
  showToast(t(isEditingCategory ? "toast.categoryUpdated" : "toast.categoryAdded"));
});

els.cancelCategoryEditButton.addEventListener("click", () => {
  resetCategoryForm();
  renderCategoryManager();
  playSound("tap");
});

els.saveBudgetsButton.addEventListener("click", () => {
  const nextBudgets = { ...budgets };
  els.budgetManager.querySelectorAll("[data-budget-category]").forEach((input) => {
    nextBudgets[input.dataset.budgetCategory] = Math.max(0, Number(input.value || 0));
  });
  budgets = nextBudgets;
  saveBudgets();
  renderAll();
  playSound("success");
  showToast(state.language === "en" ? "Budget saved" : "預算已儲存");
});

els.recurringType.addEventListener("change", () => {
  renderRecurringFormOptions();
  playSound("tap");
});

els.recurringCategory.addEventListener("change", () => {
  renderRecurringCategoryPreview();
  playSound("tap");
});

els.recurringForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const amount = Number(els.recurringAmount.value);
  if (!amount || amount <= 0) {
    showToast(state.language === "en" ? "Enter an amount" : "請輸入金額");
    playSound("delete");
    return;
  }
  recurringRules.unshift({
    id: createId(),
    type: els.recurringType.value,
    categoryId: els.recurringCategory.value,
    accountId: els.recurringAccount.value,
    amount,
    frequency: els.recurringFrequency.value,
    nextRun: els.recurringNextRun.value || toDateInputValue(new Date()),
    note: els.recurringNote.value.trim(),
  });
  saveRecurringRules();
  els.recurringAmount.value = "";
  els.recurringNote.value = "";
  els.recurringNextRun.value = toDateInputValue(new Date());
  renderRecurringList();
  renderUpcomingRecurringPanel();
  renderMonthlyCalendar();
  playSound("success");
  showToast(state.language === "en" ? "Monthly fixed item added" : "每月固定項目已新增");
});

els.recurringList.addEventListener("click", (event) => {
  const button = event.target.closest("[data-recurring-delete]");
  if (!button) return;
  recurringRules = recurringRules.filter((rule) => rule.id !== button.dataset.recurringDelete);
  saveRecurringRules();
  renderRecurringList();
  renderUpcomingRecurringPanel();
  renderMonthlyCalendar();
  playSound("delete");
  showToast(state.language === "en" ? "Monthly fixed item deleted" : "每月固定項目已刪除");
});

els.replayUsageGuideButton.addEventListener("click", () => {
  replayUsageGuide();
  playSound("tap");
  showToast(state.language === "en" ? "Hamster guide restarted" : "倉鼠教學已重開");
});

els.welcomeStartButton.addEventListener("click", () => {
  completeWelcomeStart();
  playSound("success");
});

els.welcomeTutorialButton.addEventListener("click", () => {
  completeWelcomeStart({ tutorial: true });
});

els.setupRestartButton.addEventListener("click", () => {
  openSetupDialog(true, true);
});

els.setupDialog.addEventListener("close", () => {
  if (els.setupDialog.returnValue === "complete") {
    completeSetup();
    window.setTimeout(() => playDragDemo(), 420);
    return;
  }
  if (els.setupDialog.returnValue === "later") {
    state.setupCompleted = true;
    localStorage.setItem(setupStorageKey, "true");
    showToast(state.language === "en" ? "You can restart setup in Settings" : "可在設定重新首次設定");
    window.setTimeout(() => playDragDemo(), 420);
  }
});

els.skipDragDemoButton.addEventListener("click", () => {
  skipDragDemo();
  playSound("tap");
});

els.tutorialPrevButton.addEventListener("click", () => {
  if (state.tutorialStep <= 0) return;
  state.tutorialStep -= 1;
  renderTutorialStep();
  playSound("tap");
});

els.tutorialNextButton.addEventListener("click", () => {
  const tutorialSteps = getTutorialSteps();
  if (state.tutorialStep >= tutorialSteps.length - 1) {
    els.tutorialDialog.close();
    playSound("success");
    return;
  }
  state.tutorialStep += 1;
  renderTutorialStep();
  playSound("tap");
});

els.soundModeControl.addEventListener("click", (event) => {
  const button = event.target.closest("[data-sound-mode]");
  if (!button) return;
  setSoundMode(button.dataset.soundMode);
  const labels = { off: "音效已關閉", light: "音效：輕量", full: "音效：完整" };
  const englishLabels = { off: "Sound off", light: "Sound: light", full: "Sound: full" };
  showToast(state.language === "en" ? englishLabels[state.soundMode] : labels[state.soundMode]);
});

els.languageSelect.addEventListener("change", () => {
  setLanguage(els.languageSelect.value);
});

els.languageGateButtons.forEach((button) => {
  button.addEventListener("click", () => {
    completeLanguageGate(button.dataset.languageChoice);
  });
});

els.welcomeLanguageSelect.addEventListener("change", () => {
  setLanguage(els.welcomeLanguageSelect.value);
});

els.exportDataButton.addEventListener("click", () => {
  exportBackup();
  playSound("success");
  showToast(t("toast.backupExported"));
});

els.exportCsvButton.addEventListener("click", () => {
  exportCsv();
  playSound("success");
  showToast(state.language === "en" ? "CSV exported" : "CSV 已匯出");
});

els.importDataButton.addEventListener("click", () => {
  playSound("tap");
  els.importDataInput.click();
});

els.importDataInput.addEventListener("change", () => {
  const file = els.importDataInput.files?.[0];
  if (!file) return;
  importBackup(file);
});

els.clearDataButton.addEventListener("click", () => {
  playSound("delete");
  els.clearDataConfirmCheck.checked = false;
  els.clearDataConfirmButton.disabled = true;
  els.clearDataDialog.showModal();
});

els.clearDataConfirmCheck.addEventListener("change", () => {
  els.clearDataConfirmButton.disabled = !els.clearDataConfirmCheck.checked;
});

els.clearDataDialog.addEventListener("close", () => {
  if (els.clearDataDialog.returnValue !== "clear") return;
  if (!els.clearDataConfirmCheck.checked) return;
  resetAppData();
  renderCategories();
  renderAccountChoices();
  renderTransferForm();
  renderRecurringFormOptions();
  setActiveCategoryType("expense");
  renderAll();
  setPigMood("calm");
  playSound("clear");
  vibrateOnce(30);
  showToast(t("toast.clearAllDone"));
  els.pigMood.textContent = state.language === "en" ? "Data cleared. Start fresh." : "資料已清除，重新開始";
  window.setTimeout(() => openWelcomeDialog({ force: true }), 450);
});

function triggerNavAddBounce(button) {
  button.classList.remove("is-bouncing");
  void button.offsetWidth;
  button.classList.add("is-bouncing");
  window.setTimeout(() => button.classList.remove("is-bouncing"), 360);
}

els.navButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const isCenterAction = button.classList.contains("nav-add");
    if (isCenterAction) triggerNavAddBounce(button);
    playSound(isCenterAction ? "plus" : "nav");
    showPage(button.dataset.pageTarget);
  });
});

const dueRecurringCount = runDueRecurringItems();
renderCategories();
renderAccountChoices();
renderNumberPad();
renderTransferForm();
renderRecurringFormOptions();
setActiveCategoryType("expense");
setSoundMode(state.soundMode, { silent: true });
applyLanguage();
renderAll();
applyOpeningGreeting();
showPage("home");
startSplashAnimation();
window.setTimeout(openFirstRunEntry, 900);
if (dueRecurringCount) {
  showToast(state.language === "en"
    ? `${dueRecurringCount} monthly fixed ${dueRecurringCount === 1 ? "item" : "items"} added`
    : `已加入${dueRecurringCount}筆每月固定項目`);
}

if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  navigator.serviceWorker.register("./sw.js").catch(() => {});
}
