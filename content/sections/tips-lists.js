// Section of tips.html: ready checklists for common situations (type lessons, each with a «done» mark).
(function(){
function L(id, min, t, body, tryIt){
  var o = { id: id, min: min, t: { ar: t[0], en: t[1] }, body: { ar: body[0], en: body[1] } };
  if(tryIt) o['try'] = { ar: tryIt[0], en: tryIt[1] };
  return o;
}
SECTIONS.add({
  page: 'tips', id: 'lists', order: 2, kind: 'ls', type: 'lessons',
  title: { ar: 'قوائم جاهزة للمواقف المهمة', en: 'Ready checklists for key moments' },
  nav: { ar: 'القوائم', en: 'Checklists' },
  desc: {
    ar: 'خطوات مرتّبة للأمور التي تحدث من حين لآخر وننسى تنفيذها بشكل صحيح. علّم القائمة عندما تتمها.',
    en: 'Ordered steps for things that happen now and then and are easy to get wrong. Tick a checklist when you finish it.'
  },
  doneLabel: { ar: 'أتممت هذه القائمة', en: 'I did this checklist' },
  items: [
    L('cl-new-pc', 20,
      ["إعداد جهاز كمبيوتر جديد", "Setting up a new PC"],
      ["1. حدّث الويندوز حتى لا تبقى تحديثات (`Settings > Windows Update`).\n2. أنشئ حساب **Standard** لعملك اليومي، واترك حساب المسؤول للتثبيت.\n3. فعّل **Windows Hello** (PIN أو بصمة).\n4. اضبط الخصوصية: `Privacy & security` (البيانات الاختيارية، الإعلانات، الموقع).\n5. احذف التطبيقات الزائدة التي لن تستخدمها.\n6. فعّل **System Restore** وأنشئ نقطة استرجاع.\n7. ثبّت متصفحك ومدير كلمات المرور ومانع إعلانات من المواقع الرسمية.\n8. اضبط **النسخ الاحتياطي** (File History أو برنامج) وجرّبه.\n9. إذا كان BitLocker مفعّلاً: تأكد من أن مفتاح الاسترجاع محفوظ.\n10. أنشئ **Recovery Drive** على فلاشة واحفظها.",
       "1. Update Windows until nothing is left (`Settings > Windows Update`).\n2. Create a **Standard** account for daily work; keep admin for installing.\n3. Turn on **Windows Hello** (PIN or fingerprint).\n4. Set privacy: `Privacy & security` (optional data, ads, location).\n5. Remove preinstalled apps you will not use.\n6. Turn on **System Restore** and make a restore point.\n7. Install your browser, password manager and ad blocker from official sites.\n8. Set up **backups** (File History or a tool) and test them.\n9. If BitLocker is on, make sure the recovery key is saved.\n10. Make a **Recovery Drive** on a USB stick and keep it."],
      ["افتح `msinfo32` واكتب مواصفات جهازك في ملاحظة؛ ستحتاج إليها في أي مشكلة.", "Open `msinfo32` and note your PC's specs; you will need them for any problem."]),
    L('cl-monthly', 15,
      ["صيانة شهرية في ربع ساعة", "A 15-minute monthly check-up"],
      ["1. ويندوز وكل البرامج محدّثة (`winget upgrade --all` أو UniGetUI).\n2. المتصفح والإضافات: احذف الإضافات التي لا تستخدمها.\n3. فحص سريع بـ Windows Security.\n4. **المساحة**: Storage Sense أو Disk Cleanup، وأفرغ Downloads.\n5. **النسخ الاحتياطي** هل نُفّذ فعلاً؟ استعد ملفاً واحداً كاختبار.\n6. **صحة القرص الصلب**: CrystalDiskInfo.\n7. Startup apps: هل أُضيف شيء جديد؟\n8. Restart حقيقي.",
       "1. Windows and all programs updated (`winget upgrade --all` or UniGetUI).\n2. Browser and extensions: remove unused extensions.\n3. A quick scan with Windows Security.\n4. **Space**: Storage Sense or Disk Cleanup, and empty Downloads.\n5. Did the **backup** really run? Restore one file as a test.\n6. **Drive health**: CrystalDiskInfo.\n7. Startup apps: anything new added?\n8. A real restart."],
      ["ضع تذكيراً في التقويم أول يوم من كل شهر.", "Set a calendar reminder for the first day of each month."]),
    L('cl-yearly', 30,
      ["مراجعة أمان سنوية لحساباتك", "A yearly security review of your accounts"],
      ["1. **البريد الأساسي**: كلمة مرور فريدة قوية + تحقق بخطوتين أو passkey.\n2. حدّث **بريد ورقم الاسترجاع** في جوجل ومايكروسوفت وآبل والبنك.\n3. **haveibeenpwned.com** وPassword Checkup: غيّر أي كلمة مرور مسرّبة أو مكررة.\n4. راجع **الأجهزة المتصلة** بحساباتك واحذف القديمة.\n5. راجع **التطبيقات المربوطة** بحسابات جوجل وفيسبوك (Third-party access).\n6. احذف الحسابات التي لم تعد تستخدمها.\n7. جدّد **الرموز الاحتياطية** واحفظها ورقياً.\n8. فعّل Inactive Account Manager / Legacy Contact.\n9. **Google Takeout** نسخة سنوية.\n10. سجّل الدخول إلى الحسابات التي فيها ذكريات حتى لا تُغلق.",
       "1. **Main email**: a strong unique password + two-step verification or a passkey.\n2. Update **recovery email and phone** for Google, Microsoft, Apple and your bank.\n3. **haveibeenpwned.com** and Password Checkup: change any leaked or reused password.\n4. Check **devices signed in** to your accounts and remove old ones.\n5. Review **apps connected** to your Google and Facebook accounts (third-party access).\n6. Delete accounts you no longer use.\n7. Renew **backup codes** and keep them on paper.\n8. Turn on Inactive Account Manager / Legacy Contact.\n9. A yearly **Google Takeout** copy.\n10. Sign in to accounts holding memories so they are not closed."]),
    L('cl-scammed', 10,
      ["إذا تعرضت للنصب أو كنت تشك", "If you have been scammed (or suspect it)"],
      ["1. **اتصل بالبنك فوراً** على الرقم الموجود على البطاقة؛ وأوقف البطاقة من التطبيق.\n2. إذا أعطيت كلمة مرور: غيّرها من جهاز نظيف، وكذلك أي حساب بالكلمة نفسها.\n3. إذا أعطيت رمز تحقق: أبلغ الجهة فوراً، و«Sign out of all devices».\n4. إذا دخل أحد على جهازك (AnyDesk وغيره): افصل الإنترنت، احذف البرنامج، افحص الجهاز، وغيّر كلمات المرور من جهاز آخر.\n5. صوّر كل شيء (رسائل، أرقام، تحويلات).\n6. أبلغ الشرطة، وأبلغ عن الرسالة أو الإعلان.\n7. انتبه من «استرجاع المال مقابل رسوم» بعدها: إنه نصب آخر.\n8. أخبر شخصاً قريباً؛ فالخجل هو الذي يجعل النصابين يكسبون.",
       "1. **Call your bank at once** on the number on your card; freeze the card in the app.\n2. Gave a password? Change it from a clean device, and any account sharing it.\n3. Gave a verification code? Tell the organisation now, and «Sign out of all devices».\n4. Someone got into your PC (AnyDesk etc.)? Disconnect the internet, remove the program, scan, and change passwords from another device.\n5. Screenshot everything (messages, numbers, transfers).\n6. Report to the police, and report the message or ad.\n7. Beware «recover your money for a fee» afterwards: another scam.\n8. Tell someone close; embarrassment is what lets scammers win."]),
    L('cl-sell-device', 15,
      ["قبل أن تبيع جهازاً أو تعطيه لغيرك", "Before selling or giving away a device"],
      ["1. **نسخة احتياطية** كاملة وتأكد من أنها تُفتح.\n2. صدّر كلمات المرور ومفاتيح البرامج.\n3. سجّل الخروج من حسابات جوجل وآبل ومايكروسوفت، وأوقف Find My.\n4. احذف الجهاز من الأجهزة الموثوقة في حسابك.\n5. افصل ربط الساعة والسماعات.\n6. أخرج الشريحة وبطاقة الذاكرة، واحذف الـ eSIM.\n7. **Reset** كامل: الحاسوب بـ «Clean data»، والهاتف Factory reset.\n8. الراوتر والطابعة والتلفزيون: Factory reset أيضاً.",
       "1. A full **backup**, and check it opens.\n2. Export passwords and software keys.\n3. Sign out of Google, Apple and Microsoft, and turn off Find My.\n4. Remove the device from trusted devices in your account.\n5. Unpair the watch and earbuds.\n6. Remove the SIM and memory card, and erase the eSIM.\n7. A full **reset**: PC with «Clean data», phone with factory reset.\n8. Router, printer and TV: factory reset too."]),
    L('cl-phone-lost', 10,
      ["ضاع الهاتف أو سُرق", "Phone lost or stolen"],
      ["1. من جهاز آخر: google.com/android/find أو icloud.com/find > حدّد المكان، أو شغّل صوتاً، أو أقفله.\n2. إذا لم يكن سيعود: **Erase**.\n3. اتصل بشركة الاتصالات لتوقف الخط وتُصدر شريحة بديلة (بالرقم نفسه).\n4. غيّر كلمة مرور البريد والبنك، و«Sign out of all devices» في واتساب وجوجل.\n5. نبّه البنك وراقب الحساب.\n6. محضر بالـ IMEI، ثم التأمين.\n7. على الهاتف الجديد: استعد النسخة الاحتياطية، واحذف القديم من حساباتك.",
       "1. From another device: google.com/android/find or icloud.com/find > locate, play a sound, or lock it.\n2. If it is not coming back: **Erase**.\n3. Call your carrier to block the line and issue a replacement SIM (same number).\n4. Change email and bank passwords, and «Sign out of all devices» in WhatsApp and Google.\n5. Alert your bank and watch the account.\n6. A police report with the IMEI, then the insurer.\n7. On the new phone: restore the backup and remove the old one from your accounts."],
      ["الآن وأنت هادئ: اطلب `*#06#` واكتب الـ IMEI في مكان آمن.", "Now, while calm: dial `*#06#` and note the IMEI somewhere safe."]),
    L('cl-backup-plan', 20,
      ["خطة نسخ احتياطي حقيقية في 20 دقيقة", "A real backup plan in 20 minutes"],
      ["1. حدّد المهم: Documents وPictures وVideos ورسائل البريد والمستندات الرسمية.\n2. **نسخة 1 في البيت**: قرص خارجي + File History أو Hasleo بجدول أسبوعي.\n3. **نسخة 2 خارج البيت**: سحابة (ويُفضّل أن تكون مشفّرة) أو قرص عند قريب.\n4. **صورة كاملة** للجهاز كل شهر.\n5. **الهاتف**: نسخة Google أو iCloud، وواتساب.\n6. افصل القرص بعد النسخ (حماية من الفدية).\n7. **جرّب الاسترجاع** كل 3 أشهر.\n8. اكتب الخطة ومكان المفاتيح في ورقة.",
       "1. Decide what matters: Documents, Pictures, Videos, email and official papers.\n2. **Copy 1 at home**: an external drive + File History or Hasleo on a weekly schedule.\n3. **Copy 2 elsewhere**: the cloud (ideally encrypted) or a drive at a relative's.\n4. A **full image** of the PC monthly.\n5. **Phone**: Google or iCloud backup, and WhatsApp.\n6. Unplug the drive after backing up (ransomware protection).\n7. **Test a restore** every 3 months.\n8. Write the plan and where the keys are on paper."]),
    L('cl-slow-pc', 30,
      ["أصبح الجهاز بطيئاً", "The PC has become slow"],
      ["1. **Restart** حقيقي.\n2. Task Manager: ما الذي يستهلك CPU أو Memory أو Disk؟\n3. عطّل البرامج الزائدة من **Startup apps**.\n4. احذف البرامج والإضافات التي لا تستخدمها.\n5. **المساحة**: اترك 15% فارغة على الأقل من الـ C.\n6. فحص فيروسات (Defender + Malwarebytes).\n7. `sfc /scannow` و DISM.\n8. صحة القرص الصلب (CrystalDiskInfo).\n9. ما زال بطيئاً وفيه قرص صلب عادي؟ **SSD** سيُحدث فرقاً كبيراً جداً، وبعده الذاكرة العشوائية.\n10. الحل الأخير: **`Reset this PC > Keep my files`**.",
       "1. A real **restart**.\n2. Task Manager: what is eating CPU, Memory or Disk?\n3. Turn off extras in **Startup apps**.\n4. Remove programs and extensions you do not use.\n5. **Space**: keep at least 15% of C free.\n6. A malware scan (Defender + Malwarebytes).\n7. `sfc /scannow` and DISM.\n8. Drive health (CrystalDiskInfo).\n9. Still slow with a hard disk? An **SSD** makes a huge difference, then RAM.\n10. Last resort: **Reset this PC > Keep my files**."]),
    L('cl-elderly', 25,
      ["تجهيز جهاز أو هاتف لشخص كبير في السن", "Setting up a device for an older relative"],
      ["1. كبّر الخط والأيقونات ومؤشر الفأرة.\n2. شاشة رئيسية فيها التطبيقات المهمة فقط (أو Assistive Access / Simple mode).\n3. اختصار لمكالمات الفيديو مع العائلة.\n4. **حساب Standard** على الحاسوب، وتحديثات تلقائية.\n5. مانع إعلانات ومتصفح فيه حماية من النصب.\n6. اتفقوا على **كلمة سر عائلية** للمكالمات المستعجلة.\n7. علّمهم الجملة: «هقفل وأكلمكم على الرقم الرسمي».\n8. Quick Assist أو RustDesk لكي تساعدهم من بعيد (بموافقتهم).\n9. معلومات الطوارئ على شاشة القفل.\n10. ورقة فيها كلمات المرور الأساسية في مكان آمن في بيتهم.",
       "1. Enlarge text, icons and the pointer.\n2. A home screen with only key apps (or Assistive Access / Simple mode).\n3. A shortcut for video calls with family.\n4. A **Standard account** on the PC, with automatic updates.\n5. An ad blocker and a browser with scam protection.\n6. Agree a **family safe word** for urgent calls.\n7. Teach them: «I'll hang up and call you on the official number».\n8. Quick Assist or RustDesk so you can help remotely (with their consent).\n9. Emergency info on the lock screen.\n10. A sheet with the key passwords kept safely at their home."]),
    L('cl-travel', 10,
      ["قبل السفر بالأجهزة", "Before travelling with your devices"],
      ["1. نسخة احتياطية للهاتف واللابتوب.\n2. **eSIM للسفر** أو باقة رومينج؛ واعرف هل الـ VPN مسموح في البلد.\n3. نزّل الخرائط **للاستخدام دون إنترنت** والتذاكر وبطاقات الصعود في المحفظة.\n4. شاحن متعدد المنافذ + كابلات + power bank في **حقيبة اليد**.\n5. محوّل قابس (الشواحن الحديثة تعمل على أي فولت).\n6. فعّل Find My، وقفل شاشة قوياً، وSIM PIN.\n7. على الواي فاي العام: VPN، ودون أعمال بنكية.\n8. لا تنشر صور السفر وأنت ما زلت خارج البيت.",
       "1. Back up the phone and laptop.\n2. A **travel eSIM** or roaming plan; and check whether VPNs are allowed in that country.\n3. Download maps **offline**, and tickets and boarding passes to your wallet.\n4. A multi-port charger + cables + a power bank in **hand luggage**.\n5. A plug adapter (modern chargers accept any voltage).\n6. Turn on Find My, a strong screen lock and a SIM PIN.\n7. On public Wi-Fi: a VPN, and no banking.\n8. Do not post travel photos while you are still away."])
  ]
});
})();
