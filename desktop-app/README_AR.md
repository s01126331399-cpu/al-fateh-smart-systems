# برنامج AlFathSmart — مصدر تطبيق Windows

يُحفظ مصدر تطبيق Windows داخل هذا المجلد، منفصلًا عن ملفات الموقع.

## مكان المصدر المطلوب

ارفع حزمة المصدر بحيث يصبح المسار:
`desktop-app/AlFathSmart/src-tauri/Cargo.toml`

ويجب أن تحتوي الحزمة كذلك على:
- `desktop-app/AlFathSmart/ui/`
- `desktop-app/AlFathSmart/tools/license-center/`
- `desktop-app/AlFathSmart/verify-offline.ps1`

## بناء EXE على GitHub

تم إعداد الـ Workflow التالي:
`.github/workflows/alfathsmart-windows-build.yml`

بعد رفع مصدر التطبيق إلى المسار السابق على فرع `main`، سيبدأ GitHub Actions بناء Windows تلقائيًا. ويمكن تشغيله يدويًا من تبويب Actions.

### بناء الاختبار
إذا لم تكن متغيرات الشركة مضبوطة، يُنتج البناء ملفات اختبار داخل Actions Artifacts فقط. هذه الملفات لا تصلح لتفعيل تراخيص العملاء.

### الإصدار التجاري
يتطلب دفع وسم إصدار `v*` بعد إعداد متغيري المستودع:
- `ALFATH_PUBLIC_KEY_BASE64`: المفتاح العام Ed25519 فقط، وليس المفتاح الخاص.
- `ALFATH_UPDATE_MANIFEST_URL`: رابط HTTPS حقيقي لبيان التحديثات الموقّع.

يُنشأ الإصدار كمسودة للمراجعة. لا تنشره حتى تنجح اختبارات التثبيت والتفعيل والنسخ الاحتياطي والترقية على Windows.

**ممنوع رفع المفاتيح الخاصة أو قواعد بيانات العملاء أو ملفات DPAPI إلى GitHub.**
