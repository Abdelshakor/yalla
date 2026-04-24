# Yalla Arabic Website

هذا المجلد يحتوي نسخة HTML/CSS/JS كاملة لموقع **yalla-arabic.me** بنفس ستايل الريفرنس: ألوان Canva، أقسام الصفحة الرئيسية، صفحة العينة المجانية، صفحة المساعدة، الخصوصية، و 10 صفحات وحدات مع Audio + Quiz.

## 1) ملفات الخطوط

ملفات الخطوط غير مرفقة داخل هذا الـ ZIP. انسخ الخطين عندك يدويًا إلى:

```text
fonts/Fredoka-SemiBold.ttf
fonts/Amiri-Bold.ttf
```

الأكواد جاهزة لاستخدامهما من `styles/main.css` بدون Google Fonts وبدون CDN.

## 2) تغيير رابط Amazon

كل أزرار Amazon الآن تستخدم placeholder:

```text
https://www.amazon.com/dp/ASIN
```

استبدل `ASIN` برقم المنتج الحقيقي. أسهل طريقة:

- افتح المشروع في VS Code.
- اعمل Search على `https://www.amazon.com/dp/ASIN`.
- Replace بالرابط الحقيقي، مثل:

```text
https://www.amazon.com/dp/B0XXXXXXXX
```

## 3) تغيير روابط Instagram و Facebook

ابحث في الملفات عن:

```text
https://www.instagram.com/yallaarabic
https://www.facebook.com/yallaarabic
```

واستبدلهم بالروابط الحقيقية.

## 4) إضافة ملفات الصوت

الموقع لا يعمل autoplay. الصوت يعمل فقط عند ضغط المستخدم على زرار الصوت.

ضع ملفات العينة هنا:

```text
audio/free-sample/cat.mp3
audio/free-sample/dog.mp3
audio/free-sample/fish.mp3
audio/free-sample/rabbit.mp3
```

ضع صوت كل وحدة داخل مجلدها، مثال Unit 01:

```text
audio/unit/01/cat.mp3
audio/unit/01/dog.mp3
audio/unit/01/fish.mp3
audio/unit/01/rabbit.mp3
audio/unit/01/lion.mp3
audio/unit/01/bird.mp3
audio/unit/01/horse.mp3
audio/unit/01/elephant.mp3
```

نفس الفكرة للوحدات 02 إلى 10. أسماء الملفات موجودة داخل كل صفحة `unit/XX.html` في `window.UNIT_DATA`.

## 5) تعديل كلمات أي وحدة

افتح ملف الوحدة المطلوب، مثل:

```text
unit/01.html
```

وابحث عن:

```html
<script>window.UNIT_DATA = ...</script>
```

غيّر الكلمات، الترجمة، transliteration، أو مسار الصوت. الكويز يتكوّن تلقائيًا من نفس الكلمات.

## 6) الخصوصية

صفحة `privacy.html` قصيرة جدًا كما طلبت:

1. We collect nothing — no tracking, no cookies، no ads.
2. الخطوط self-hosted.
3. يوجد رابط خارجي لـ Amazon فقط.

## 7) robots.txt

الملف جاهز بهذا المحتوى:

```text
User-agent: *
Disallow: /unit/
Allow: /
```

## 8) النشر

ارفع محتويات مجلد `yalla-arabic.me/` كما هي إلى الاستضافة. تأكد أن المسارات كما يلي:

```text
index.html
free-sample.html
help.html
privacy.html
robots.txt
styles/main.css
scripts/main.js
scripts/unit.js
images/...
fonts/Fredoka-SemiBold.ttf
fonts/Amiri-Bold.ttf
audio/...
unit/01.html ... unit/10.html
```


## QR-friendly audio links

Each unit page is ready for QR codes. Use the word anchor in the URL so the scan opens the correct audio card:

- Unit page: `unit/01.html`
- Word card example: `unit/01.html#lion`
- Query example: `unit/01.html?word=lion`

The page will scroll to and highlight the matching card. The learner taps the card or the speaker button to play audio, which avoids browser autoplay blocking.
