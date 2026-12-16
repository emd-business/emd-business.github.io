# EMD Business — مكتبة الكودات (النسخة الجديدة /new/)

> هذا الملف مولَّد بـ `python3 tools/library.py` من المصدر نفسه، فيبقى مطابقًا للكود. لا تعدّله يدويًّا: عدّل الوصف في tools/library.py.

## الفكرة في سطرين
التطبيق الحي ملف واحد ضخم (index.html ≈ 5.2MB) تراكمت فيه مئات الكتل. النسخة الجديدة **نفس الشكل والمزايا** لكن بكود منظم:
ملفات صغيرة لكل موضوع تُجمع في صفحة واحدة خفيفة (≈ 0.34MB)، والمزايا الكبيرة النادرة تُحمَّل **عند الحاجة فقط** من مجلد lazy/.

## المجلدات
| المجلد | ما فيه |
|---|---|
| `lib/` | القواعد والخدمات (التخزين، الطلبات، المال، المخزون، السحابة، التتبع، المزامنة…) |
| `screens/` | الشاشات والنوافذ |
| `app/` | الأحداث (مستمع واحد) والتشغيل |
| `lazy/` | وحدات عند الطلب. أغلبها **مولَّد** من التطبيق الحي بأدوات tools/port-*.py — لا تعدّلها يدويًّا |
| `tools/` | أدوات النقل من التطبيق الحي، وpublish.py (بناء النشر)، وهذه المكتبة |
| `parser/` | مصدر محلّل رسائل الطلبات parse.js واختباراته (189 رسالة + sized + books) |
| `tests/` | اختبارات القواعد والمزامنة والواجهة |
| `static/` | ملفات تُنسخ كما هي |
| `shell.html` | هيكل الصفحة والتنسيق (CSS) |
| `ORDER.txt` | ترتيب ملفات lib/screens/app في البناء |

## الأوامر
```
sh test-all.sh <مجلد>            # كل الاختبارات ثم البناء في المجلد (نسخة التجربة /new/)
python3 tools/publish.py <من> <إلى>  # بناء النشر: يحوّل مفاتيح التجربة emd_rb_* إلى مفاتيح التطبيق الحي ويوقف وضع التجربة
python3 parser/build.py           # إعادة بناء المحلّل بعد تعديل parser/
python3 tools/port-<اسم>.py       # إعادة توليد وحدة lazy/<اسم>.js من index.html الحي
python3 tools/library.py          # تحديث هذا الملف
```

## قواعد ثابتة (يفحصها build.py والاختبارات)
1. كل دالة تُعرّف **مرة واحدة** في كل الملفات.
2. لا `MutationObserver` ولا `setInterval` (إلا الساعة). كل شاشة تُرسم من `render()`، والأحداث كلها في `app/events.js`.
3. **وضع التجربة** (`CLOUD_SANDBOX=true` في /new/): البيانات في مفاتيح `emd_rb_*` منفصلة عن بيانات التاجر الحقيقية، ولا كتابة على السحابة ولا على الأرشيف المشترك ولا على الحساب (`cloudCanWrite()` و`PH.coBlock()`).
4. نصوص التطبيق بالفصحى، والألوان كحلي وذهبي.
5. الوحدات المنقولة تعمل داخل غلاف `(function(RW){ var PH=RW.EMDPosH … new Proxy(window) })`: فيرى الكود القديم `window.db` و`localStorage` و`save` لكنها توجَّه إلى بيانات النسخة الجديدة عبر `posHelpers()` في lib/direct.js.

## كيف أنقل نسخة حية جديدة (مثلًا V299) إلى /new/
1. اسحب آخر index.html حي إلى `/home/user/emd-business.github.io/`.
2. شغّل كل `tools/port-*.py`: ما تغيّر في الكتل المنقولة يدخل تلقائيًّا. إن فشل `rep()` (AssertionError) فقد تغيّر نص في الحي: حدّث الاستبدال.
3. الكتلة الجديدة كليًّا: إن كانت مستقلة (نافذة) اصنع لها `tools/port-<اسم>.py` على نمط port-rate.py / port-bulk.py، وأضف زر الدخول في الشاشة المناسبة وفي `app/events.js`. وإن كانت تعديلًا على شيء مبني في النواة فانقلها يدويًّا إلى الملف المناسب في lib/ أو screens/.
4. `sh test-all.sh` (يشغّل tools/fusha.py ثم ux.py أولًا: يحوّل العبارات العامية المنقولة إلى الفصحى، ويتوقف إن تغيّرت عبارة في الحي) ثم فحص الشاشات، ثم ارفع إلى new/ فقط.
5. حدّث جدول «ما نُقل من الحي» أدناه في tools/library.py.

## ما نُقل من التطبيق الحي (حتى V298)
| النسخة الحية | الميزة | أين في النسخة الجديدة |
|---|---|---|
| V254–V259, V277 | القراءة الذكية: رسالة خطأ الدخول وإعادة المحاولة، الكلمات المحتملة لأكثر من منتج، اختيار نفس السلسلة، الملاحظات من العميل فقط، غير المتوفر/غير المسجل يُحفظ انتظارًا | screens/ai.js |
| V258, V235, V232 | تحليل الرسائل والتعلّم من التصحيحات | parser/ (ext298.html) |
| V260 | «📣 رسالة جماعية» | lazy/bulk.js ← tools/port-bulk.py، الزر في screens/customers.js و«كل الصفحات› أدوات» |
| V266, V269 | رسوم التوصيل (3 طرق) | lazy/store.js ← tools/port-store.py |
| V272 | قانون حماية البيانات: موافقة الحساب الجديد + شريط الموافقة للحسابات القديمة | lib/cloud.js، screens/account.js |
| V273, V286, V287 | تصميم الفاتورة وإرسالها و«📷 ارفع فاتورتك» | lazy/invoice.js ← tools/port-invoice.py، lib/print.js |
| V274 | الصور الشفافة PNG | lib/alpha.js، screens/products.js |
| V276 | «📸 استوديو الصور» | lazy/studio.js ← tools/port-studio.py |
| V283 | «📌 تثبيت اللون» | lazy/store.js |
| V284 | سرعة رابط التتبع وزر «أرسله الآن» | lib/track.js، lib/wa.js |
| V285 | حماية حالة الشحن في المزامنة | lib/sync.js (+ tests/sync.test.js) |
| V288 | البحث برقم الطلب أولًا + تلميح الأرشيف | screens/home-orders.js |
| V288–V290 | تصحيح التكلفة وفترة «♾ الكل» في المالية | lazy/money.js ← tools/port-money.py |
| V295 | خيارات التوصيل في المتجر | lazy/store.js |
| V296 | نافذة التقييم الكاملة وصور النشر | lazy/rate.js ← tools/port-rate.py |
| V298 | التحديد المتعدد: ملصقات/إجراءات/طباعة/تصدير المحدد | screens/home-orders.js |
| V255–V299 (وضع الشركة) | أوامر التوريد والمخزون للشركات | lazy/company.js (كان منقولًا) |

**لم يُنقل بعد:** تحسينات قراءة إيصال المتجر بالذكاء الاصطناعي (V257: حفظ نتيجة قراءة الإيصال) لأنها في صفحة متجر التاجر، وإشعار الخصوصية في صفحة المتجر (store/ ليست جزءًا من /new/).

## الملفات الأساسية (بترتيب البناء)
### `lib/store.js` — 44 سطر
التخزين: مفتاح البيانات (نسخة التجربة emd_rb_* أو الحية)، load/save، بيانات التجربة، التثبيت.

**الدوال (12):** `lsGet`، `lsSet`، `load`، `badCopy`، `fix`، `adopt`، `save`، `saveNow`، `pinned`، `setPin`، `companies`، `storeName`
### `lib/util.js` — 14 سطر
أدوات عامة: رقم النسخة، $ و esc، التواريخ، الأرقام، تطبيع النص العربي normTxt.

**الدوال (9):** `esc`، `digits`، `num`، `money`، `normTxt`، `phoneKey`، `pad`، `dkey`، `nOrders`
### `lib/alpha.js` — 4 سطر
V274: إبقاء الصور الشفافة PNG، والعادية JPG خفيفة (ALPHA.has / ALPHA.png).

**الدوال (0):** —
### `lib/ui.js` — 14 سطر
النوافذ السفلية openSheet/closeSheet، التنبيه toast، تحميل الوحدات loadScript.

**الدوال (5):** `toast`، `openSheet`، `closeSheetIfMenu`، `closeSheet`، `copyText`
### `lib/orders.js` — 70 سطر
الطلب: الحالات ST، الرقم onum، العميل cname/cphone، المنتجات items، السجل history.

**الدوال (18):** `by`، `status`، `oid`، `items`، `qty`، `iname`، `cname`، `cphone`، `cplace`، `odate`، `firstPos`، `prefix`، `idsFmt`، `onum`، `findOrder`، `nextId`، `setStatus`، `upsertCustomer`
### `lib/products.js` — 38 سطر
فهرس المنتجات index() وproduct(name) والأسعار catPrice.

**الدوال (10):** `dirty`، `index`، `product`، `catPrice`، `catCost`، `itemPrice`، `itemCost`، `pimg`، `minStock`، `pIndex`
### `lib/money.js` — 11 سطر
حساب المبلغ: subtotal/total/paid/remaining/payState ورسوم التوصيل.

**الدوال (8):** `subtotal`، `total`، `cost`، `payOld`، `legacyPaid`، `payState`، `paid`، `remaining`
### `lib/stock.js` — 74 سطر
المخزون: available وshortage وdemand، وترقية الطلبات المنتظرة promoteWaiting.

**الدوال (6):** `available`، `shortage`، `demand`، `promoteWaiting`، `stockReconcile`، `rcAlert`
### `lib/customers.js` — 15 سطر
سجل العملاء المجمّع برقم الهاتف customersIndex، و«📣 رسالة جماعية» bulkOpen (يحمّل lazy/bulk.js).

**الدوال (3):** `customersIndex`، `custByKey`، `bulkOpen`
### `lib/wa.js` — 61 سطر
رسائل واتساب حسب الحالة waSheet، وجلب رابط التتبع مع إعادة المحاولة (V284).

**الدوال (9):** `waSaved`، `waTypeFor`، `waTemplate`، `waLink`، `waFill`، `waText`، `waPhone`، `waOpen`، `waSheet`
### `lib/flow.js` — 31 سطر
دورة الطلب: التجهيز ← الشحن ← الاستلام، وتغيير الحالة setStatus.

**الدوال (9):** `nowIso`، `addEvent`، `packList`، `packDone`، `setPackItem`، `finishPacking`، `shipOrder`، `receiveOrder`، `daysSince`
### `lib/print.js` — 42 سطر
الطباعة بإطار مخفي printDoc، وفتح الفاتورة openInvoice (يحمّل lazy/invoice.js).

**الدوال (13):** `printDoc`، `printHead`، `loadScript`، `withDocs`، `lbLoad`، `lbRun`، `openLabels`، `isDesk`، `quickLabel`، `quickLabelSettings`، `qlOpt`، `invLoad`، `openInvoice`
### `lib/sync.js` — 136 سطر
دمج البيانات بين الأجهزة سجلًا سجلًا mergeDb، مع حماية حالة الشحن (V285).

**الدوال (32):** `syTm`، `syRk`، `syAdvAt`، `sySetAt`، `syUnion`، `syKeepShip`، `fnv`، `hv`، `syArr`، `isObj`، `clone`، `syNorm`، `kO`، `kP`، `kPT`، `kC`، `oIdent`، `oNum`، `sigOf`، `syStocks`، `syDed`، `syItems`، `syStampList`، `syTomb`، `syPrime`، `syStamp`، `subHashes`، `syBase`، `merge3`، `syRenumber`، `syMerge`، `syMergeKeys`
### `lib/archive.js` — 31 سطر
أرشيف الطلبات القديمة في IndexedDB وفتح طلب مؤرشف archWin.

**الدوال (12):** `archOpen`، `archAll`، `archIds`، `archTs`، `archRecord`، `archImport`، `archRefresh`، `archTick`، `archLoad`، `archWin`، `archAutoRun`، `archAutoTick`
### `lib/cloud.js` — 161 سطر
الحساب والسحابة (Supabase auth + الحفظ)، وموافقة سياسة الخصوصية PDPL (V272: consentCheck/consentBar).

**الدوال (44):** `cloudCanWrite`، `cJ`، `cMeta`، `cSetMeta`، `cDel`، `clSynced`، `clCollect`، `clHash`، `clDataHash`، `clCounts`، `clCnt`، `clEmpty`، `clKeyHashes`، `clSetBase`، `clBase`، `clTouchDb`، `clErrText`، `clCall`، `cSession`، `cSaveSession`، `cToken`، `cUid`، `clSite`، `cloudReadHash`، `cState`، `clRemoteMeta`، `clRemoteFull`، `clToday`، `cloudPush`، `clApply`، `cloudPull`، `cloudMerge`، `cloudCheck`، `cloudDirty`، `cloudTick`، `clDevice`، `clFmt`، `clAgo`، `nDays`، `cloudBoot`، `consentLocal`، `consentSave`، `consentBar`، `consentCheck`
### `lib/storeapi.js` — 23 سطر
ربط «🛍️ متجري»: storeState، storeOpen، وتحميل qrcode ثم studio.js ثم store.js.

**الدوال (11):** `storeState`، `storePublished`، `storeSeed`، `storeHelpers`، `storeLoad`، `storeOpen`، `storeOrdersOpen`، `quickOpen`، `storeTick`، `storeBoot`، `storeHomeCard`
### `lib/track.js` — 85 سطر
رابط تتبع الطلب للعميل trLink (مهلة 12 ث، رموز الأخطاء)، trBoot، وشريط «🔗 لم يُرسل» trPill (V284).

**الدوال (21):** `trToken`، `trHas`، `trUrl`، `trUid`، `trPayload`، `trErr`، `trPost`، `trReady`، `trLink`، `trSync`، `trBoot`، `trPending`، `trPill`، `trMeta`، `trWatched`، `trRating`، `trStars`، `trPoll`، `trLog`، `trTick`، `trPills`
### `lib/push.js` — 74 سطر
إشعارات الجوال، وفتح التقييم من الإشعار (rate:).

**الدوال (23):** `puCfg`، `puSave`، `puSup`، `puIos`، `puStd`، `puPerm`، `puCall`، `puReg`، `puB64`، `puShow`، `puSubscribe`، `puLink`، `puEnable`، `puDisable`، `puResync`، `puCollect`، `puSeen`، `puMarkSeen`، `puTick`، `puGo`، `puBoot`، `pushSheet`، `puPaint`
### `lib/support.js` — 13 سطر
المساعدة والدعم (يحمّل lazy/support.js).

**الدوال (4):** `supHelpers`، `supLoad`، `supportOpen`، `supTick`
### `lib/direct.js` — 38 سطر
البيع المباشر، وposHelpers(): الجسر الذي تستعمله كل الوحدات المنقولة (db، ls، openOrder، storeState، coBlock، alias…).

**الدوال (15):** `dsList`، `dsRet`، `dsVoid`، `dsNet`، `dsPaid`، `dsSummary`، `dsDay`، `dsLook`، `dsHelpers`، `dsWant`، `posLs`، `dsMgr`، `posHelpers`، `directLoad`، `directOpen`
### `lib/finance.js` — 14 سطر
المالية (يحمّل invoice.js ثم money.js).

**الدوال (3):** `finHelpers`، `financeLoad`، `financeOpen`
### `lib/modes.js` — 57 سطر
نوع النشاط والشريط السفلي.

**الدوال (15):** `mdLs`، `mode`، `shopMode`، `barSlots`، `renderBar`، `modesHelpers`، `modesLoad`، `modesOpen`، `modesHome`، `varPass`، `coOpen`، `coTick`، `cashCards`، `c438`، `modesFirstRun`
### `lib/icons.js` — 22 سطر
شكل أيقونات الحالات (النافذة في lazy/icons.js).

**الدوال (5):** `icStyle`، `icApply`، `icSvg`، `statIcon`، `icOpen`
### `lib/notify.js` — 17 سطر
مركز التنبيهات nfLoad، وفتح التقييم الكامل rateOpen (lazy/rate.js).

**الدوال (6):** `nfKey`، `nfHelpers`، `nfLoad`، `rateOpen`، `nfOpen`، `nfBadge`
### `lib/parseclean.js` — 23 سطر
تنظيف رسالة الطلب قبل التحليل (V120).

**الدوال (3):** `pcIgn`، `pcDig`، `parseClean`
### `lib/dup.js` — 31 سطر
كشف الطلب المكرر عند الحفظ.

**الدوال (8):** `dupSettings`، `dupNorm`، `dupDig`، `dupProds`، `dupSameItems`، `dupFind`، `dupDate`، `dupAsk`
### `lib/setload.js` — 50 سطر
تحميل وحدات الإعدادات المنقولة (lazy/settings.js).

**الدوال (22):** `setHelpers`، `setLoad`، `setRun`، `stOwner`، `setAfterSave`، `pwaStd`، `pwaInstall`، `stCfgOn`، `stLoad`، `stCan`، `stDeny`، `stWho`، `stTick`، `stPermFor`، `stViewGuard`، `lkHas`، `lkLoad`، `lkCover`، `lkCoverOff`، `lkBoot`، `lkOpen`، `lkTick`
### `lib/look.js` — 30 سطر
المظهر: الوضع الليلي ولون التمييز.

**الدوال (15):** `lookGet`، `lookOwner`، `lookLogo`، `homeImgGet`، `homeImgSet`، `lookMigrate`، `lookFancy`، `lookBody`، `lookLoad`، `lookBoot`، `lookOpen`، `lookSweep`، `lookTick`، `lookNative`، `storeRow`
### `lib/lang.js` — 14 سطر
اللغة الإنجليزية عند الطلب (lazy/lang.js).

**الدوال (6):** `langGet`، `langSet`، `langToggle`، `langDesc`، `langBoot`، `langWiz`
### `lib/head.js` — 15 سطر
رأس الصفحة وأزراره.

**الدوال (6):** `headToggle`، `headPaint`، `headStaff`، `headLogout`، `headReload`، `waCtlOpen`
### `lib/bkban.js` — 15 سطر
تذكير النسخة الاحتياطية أعلى الصفحة.

**الدوال (3):** `bkNeed`، `bkTick`، `bkBoot`
### `screens/homecfg.js` — 10 سطر
تخصيص الرئيسية.

**الدوال (6):** `hcJson`، `hcMerge`، `hcOrder`، `hcHidden`، `hcPri`، `hcSections`
### `screens/home-orders.js` — 148 سطر
الرئيسية وصفحة الطلبات: البحث (الرقم المطابق أولًا + تلميح الأرشيف V288)، ووضع التحديد وشريطه (V36/V298).

**الدوال (23):** `hay`، `render`، `homeHtml`، `filtered`، `qNum`، `idNum`، `archHint`، `ibTime`، `ibDay`، `ibTodo`، `cardHtml`، `ordersHtml`، `selBar`، `selRefresh`، `bulkActsSheet`، `exportSel`، `refreshList`، `heroSrc`، `heroImg`، `homeImgSheet`، `homeImgPicked`، `stHint`، `stHelp`
### `screens/order-form.js` — 170 سطر
نموذج الطلب الجديد/التعديل newOrder وحفظه.

**الدوال (12):** `itemRow`، `readItems`، `feeRowHtml`، `formHtml`، `bindForm`، `suggest`، `collect`، `newOrder`، `afterSave`، `openOrder`، `ofSummary`، `pickProd`
### `screens/import.js` — 71 سطر
«🤖 استيراد طلب من رسالة»: التحليل، القراءة الذكية، التعلّم، الرسائل الجاهزة.

**الدوال (10):** `loadParser`، `importSheet`، `learnData`، `learnSheet`، `learnDel`، `aiReadMsg`، `doParse`، `importBar`، `learnImport`، `learnAsk`
### `screens/ai.js` — 125 سطر
الذكاء الاصطناعي: القراءة الذكية aiRead (V254–V277: إعادة المحاولة، الاحتمالات، السلسلة، طلب الانتظار، الملاحظات) و«🤖 اسأل EMD».

**الدوال (23):** `aiErr`، `aiCall`، `aiN`، `aiRx`، `aiPhones`، `aiProdNames`، `aiProdWords`، `aiMask`، `aiTok`، `aiAmbOf`، `aiSay`، `aiSerPick`، `aiNoteOk`، `aiImportBar`، `aiRead`، `aiUndo`، `aiNames`، `aiHide`، `aiCtx`، `askSheet`، `aiBubble`، `aiPaint`، `askGo`
### `screens/sheets.js` — 32 سطر
النوافذ العامة: «كل الصفحات» moreSheet، التنبيهات، قائمة البطاقة.

**الدوال (3):** `cardMore`، `moreSheet`، `alertsSheet`
### `screens/prep.js` — 160 سطر
«ماذا أجهز الآن؟»: التجهيز والشحن والاستلام.

**الدوال (17):** `byOld`، `prepLists`، `pickTotals`، `selIds`، `prepCard`، `prepHtml`، `refreshPrep`، `packSheet`، `shipSheet`، `afterFlow`، `advanceOrder`، `moveOrder`، `advanceToShip`، `printPrep`، `printHandover`، `shipShortBox`، `recvAsk`
### `screens/closing.js` — 57 سطر
تقفيلة اليوم.

**الدوال (8):** `closeCfg`، `closeSave`، `closings`، `dayOf`، `closingReport`، `closingText`، `closingSheet`، `closingTick`
### `screens/insights.js` — 98 سطر
تفاصيل اليوم والأداء وتتبع الطلبات.

**الدوال (21):** `insActive`، `insToday`، `insRow`، `insAge`، `insReco`، `dayHtml`، `nfMode`، `nfOk`، `nfReady`، `nfWaiting`، `nfMsg`، `nfSend`، `perfHtml`، `nfSetMode`، `trNumber`، `trToken2`، `trEnsureAll`، `trSummary`، `trackSheet`، `insCopy`، `pcs`
### `screens/account.js` — 76 سطر
نافذة الحساب: دخول، حساب جديد (مع مربع الموافقة V272)، نسيت كلمة المرور.

**الدوال (15):** `cloudPaint`، `clStatusHtml`، `clPw`، `clHead`، `clHtml`، `cloudMsg`، `clPaintSheet`، `cloudSheet`، `clVal`، `clBusy`، `clAfterLogin`، `clClick`، `clLoadRemote`، `clLoadHist`، `clRestore`
### `screens/products.js` — 107 سطر
صفحة المنتجات ونموذج المنتج والصور.

**الدوال (12):** `productsHtml`، `pStats`، `pSmart`، `stockHtml`، `productSheet`، `shrink`، `addStockSheet`، `v81Compress`، `v81Pick`، `v81Sheet`، `pImgSheet`، `addProductSheet`
### `screens/quickedit.js` — 63 سطر
«✏️ تعديل سريع» للمنتجات.

**الدوال (9):** `qeOpen`، `qeN`، `qeFind`، `qeList`، `qeClear`، `qeEdit`، `qeSave`، `qeRes`، `qeQty`
### `screens/customers.js` — 64 سطر
صفحة العملاء وزر «📣 رسالة جماعية».

**الدوال (5):** `customersHtml`، `customerProfile`، `customerEdit`، `customersManage`، `customerPay`
### `screens/settings.js` — 101 سطر
الإعدادات وبيانات التجربة وأقسامها (ومنها «🧾 تصميم الفاتورة»).

**الدوال (14):** `invpOn`، `setItem`، `setEntry`، `setBody`، `setClose`، `setPaint`، `settingsSheet`، `setRunItem`، `setGroup`، `srcLabel`، `recopy`، `banner`، `demo`، `setFind`
### `app/events.js` — 133 سطر
مستمع نقرات واحد للصفحة كلها: كل data-act هنا.

**الدوال (1):** `ck`
### `app/boot.js` — 32 سطر
التشغيل: التحميل الأول، المؤقتات (التتبع، الموافقة، التنبيهات، الأرشيف).

**الدوال (4):** `welcome`، `boot`، `firstRun`، `startEmpty`

## الوحدات عند الطلب (lazy/)
| الملف | الحجم | المصدر |
|---|---|---|
| `lazy/archive.js` | 23 KB | مُولَّد بـ tools/port-archive.py من V67 — لا تعدّل هنا |
| `lazy/bulk.js` | 31 KB | مُولَّد بـ tools/port-bulk.py من V260 — لا تعدّل هنا |
| `lazy/company.js` | 148 KB | مُولَّد بـ tools/port-pos.py من emd430-js — لا تعدّل هنا |
| `lazy/direct.js` | 61 KB | مُولَّد بـ tools/port-direct.py من V113 — لا تعدّل هنا |
| `lazy/direct453.js` | 66 KB | مُولَّد بـ tools/port-direct.py من V113 — لا تعدّل هنا |
| `lazy/docs.js` | 4 KB | EMD Business — الفاتورة (يُحمَّل عند الحاجة فقط). |
| `lazy/icons.js` | 20 KB | مُولَّد بـ tools/port-icons.py من V412 — لا تعدّل هنا |
| `lazy/invoice.js` | 84 KB | مُولَّد بـ tools/port-invoice.py من V273 وV286 وV287 — لا تعدّل هنا |
| `lazy/label.js` | 90 KB | مُولَّد بـ tools/port-label.py من V418 وV422 وV423 وV424 وV137 وV138 وV143 وV155 — لا تعدّل هنا |
| `lazy/lang.js` | 261 KB | مُولَّد بـ tools/port-lang.py من V98 وV412 وV413 وV141 — لا تعدّل هنا |
| `lazy/lock.js` | 18 KB | مُولَّد بـ tools/port-lock.py من V73 وV74 وV80 — لا تعدّل هنا |
| `lazy/look.js` | 41 KB | مُولَّد بـ tools/port-look.py من V89 وV409 — لا تعدّل هنا |
| `lazy/modes.js` | 34 KB | مُولَّد بـ tools/port-modes.py من V416 وV417 — لا تعدّل هنا |
| `lazy/money.js` | 61 KB | مُولَّد بـ tools/port-money.py من V75 — لا تعدّل هنا |
| `lazy/notify.js` | 20 KB | مُولَّد بـ tools/port-notify.py من V317/V233 — لا تعدّل هنا |
| `lazy/pos.js` | 321 KB | مُولَّد بـ tools/port-pos.py من EMD-V448-invoices، EMD-V419-pos، EMD-V420-pos2، EMD-V449-cashier، EMD-V451-cashier، emd434-js، emd442-js، EMD-V443-invoice-js، EMD-V444-js، EMD-V450-variants، emd439-js، EMD-V421-import — لا تعدّل هنا |
| `lazy/rate.js` | 23 KB | مُولَّد بـ tools/port-rate.py من V296 — لا تعدّل هنا |
| `lazy/settings.js` | 120 KB | مُولَّد بـ tools/port-settings.py من V333 وV129 وV120 وV121 وV117 وV313 وV122 وV124 وV315 — لا تعدّل هنا |
| `lazy/staff.js` | 50 KB | مُولَّد بـ tools/port-staff.py من V108 وV111 وV119 — لا تعدّل هنا |
| `lazy/store.js` | 290 KB | «🛍️ متجري»: منشئ المتجر وطلباته. يُحمَّل عند الحاجة فقط. |
| `lazy/studio.js` | 78 KB | مُولَّد بـ tools/port-studio.py من V276 — لا تعدّل هنا |
| `lazy/support.js` | 31 KB | مُولَّد بـ tools/port-support.py من V101 — لا تعدّل هنا |
| `lazy/wactl.js` | 13 KB | مُولَّد بـ tools/port-wactl.py من V190 وV192 وV193 — لا تعدّل هنا |

## أدوات tools/
- `tools/fusha.py`: تحويل العبارات العامية في الوحدات المنقولة (lazy/*.js) إلى الفصحى — يُشغَّل تلقائيًا من test-all.sh بعد أي port-*.py.
- `tools/library.py`: يولّد LIBRARY.md (مكتبة الكودات): شرح كل ملف ودواله تلقائيًا من المصدر. شغّله بعد أي تعديل:  python3 tools/library.py
- `tools/port-archive.py`: يبني src/lazy/archive.js: نافذة «🗄️ أرشيف الطلبات» V67 من التطبيق الحالي (البحث، الأرشفة حسب المدة، الإرجاع، الشهور).
- `tools/port-bulk.py`: يبني src/lazy/bulk.js: «📣 رسالة جماعية» (V260) — اختيار العملاء، نص بقوالب، إرسال واتساب واحدًا واحدًا بحد يومي، والرسائل السابقة.
- `tools/port-direct.py`: يبني src/lazy/direct.js من «البيع المباشر» V113 في التطبيق الحالي، عبر window.EMDDirH
- `tools/port-icons.py`: يبني src/lazy/icons.js: نافذة «🎛️ شكل الأزرار والشريط السفلي» V412 من التطبيق الحالي داخل غلاف التجربة (window.EMDPosH).
- `tools/port-invoice.py`: يبني src/lazy/invoice.js: تصميم الفاتورة وإرسالها (V273) + تخصيص القوالب وتصميم التاجر من Canva (V286) + «📷 ارفع فاتورتك» بالذكاء الاصطناعي (V287).
- `tools/port-label.py`: يبني src/lazy/label.js: ملصق الشحن كاملًا من التطبيق الحالي —
- `tools/port-lang.py`: يبني src/lazy/lang.js: الواجهة الإنجليزية من التطبيق الحالي — V98 (القاموس والترجمة عند العرض) + إضافات V412 وV413 وV141.
- `tools/port-lock.py`: يبني src/lazy/lock.js: قفل التطبيق بكلمة مرور من التطبيق الحالي — V73 (التحقق PBKDF2 + القفل التلقائي) + V74 (زر 👁) + V80 (النافذة وشاشة القفل).
- `tools/port-look.py`: يبني src/lazy/look.js: نافذة «المظهر والهوية» ومحرك الألوان V89 + الثيمات الجاهزة V409 من التطبيق الحالي،
- `tools/port-modes.py`: يبني src/lazy/modes.js من «نوع النشاط» V416 ولوحة البيع V417 في نسخة التطوير V453، عبر window.EMDModH
- `tools/port-money.py`: يبني src/lazy/money.js من «المالية» V75 في التطبيق الحالي، عبر window.EMDMonH
- `tools/port-notify.py`: يبني src/lazy/notify.js من «مركز التنبيهات» V317/V233 في التطبيق الحي، عبر window.EMDNotH
- `tools/port-pos.py`: يبني src/lazy/pos.js (نقطة البيع: V419 وV420 وV449 وV451) من نسخة التطوير V453.
- `tools/port-rate.py`: يبني src/lazy/rate.js: نافذة التقييم الكاملة (V296) — نسخ التقييم ومشاركته وصور النشر (5 تصاميم × منشور/ستوري).
- `tools/port-settings.py`: يبني src/lazy/settings.js من وحدات الإعدادات في التطبيق الحالي (بيانات النشاط V333، حروف رقم الطلب V129،
- `tools/port-staff.py`: يبني src/lazy/staff.js: الموظفون والصلاحيات V108 + زر الموظفين V111 من التطبيق الحالي، داخل غلاف التجربة (window.EMDPosH).
- `tools/port-store.py`: import re,json,os
- `tools/port-studio.py`: يبني src/lazy/studio.js: «📸 استوديو الصور» (V276) من التطبيق الحالي — يُحمَّل مع «🛍️ متجري».
- `tools/port-support.py`: يبني src/lazy/support.js من «مركز المساعدة والدعم» V101 في التطبيق الحالي، عبر window.EMDSupH
- `tools/port-wactl.py`: يبني src/lazy/wactl.js: «💬 التحكم برسائل واتساب» من التطبيق الحالي — V190 (الرسائل الافتراضية) + V192 (النافذة) + V193 (تفعيل كل رسالة).
- `tools/publish.py`: !/usr/bin/env python3
- `tools/ux.py`: تحسينات «ما يُتوِّه المستخدم» (مراجعة 2026-12-11) على الوحدات المنقولة lazy/*.js — يُشغَّل من test-all.sh بعد fusha.py.

---
المجموع: 47 ملفًا أساسيًّا، 539 دالة، 23 وحدة عند الطلب.
