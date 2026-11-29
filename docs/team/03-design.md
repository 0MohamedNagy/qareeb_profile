# 03 — التصميم

## الهوية
من الشعارات: كحلي `#031A39` وأخضر `#138B46` على أبيض. وضع فاتح فقط. لا توهج ولا زجاج ولا تدرجات. القيم كلها في `src/styles/tokens.css`.

## الألوان والتباين (محسوب بمعادلة WCAG)
| الاستخدام | على | النسبة |
|---|---|---|
| `--color-text` | أبيض / surface / surface-green | 17.4 / 16.2 / 15.4 |
| `--color-text-muted` | أبيض / surface / surface-green | 7.0 / 6.6 / 6.2 |
| `--color-link` و success | أبيض / surface-green | 6.7 / 5.9 |
| أبيض على `--color-primary` | زر | 4.95 |
| `--color-primary` نصًا | أبيض / surface | 4.95 / 4.63 |
| error / warning | أبيض | 6.6 / 6.3 |
| inverse / inverse-muted | كحلي | 17.4 / 10.9 |
| `--color-border-input` (غير نصي) | أبيض / surface / surface-green | 4.0 / 3.8 / 3.6 |

- `--color-brand-green` للزخرفة فقط (4.37 على أبيض).
- لا تضع `--color-primary` نصًا على surface-green (4.38)؛ استخدم `--color-link`.

## الخط
Cairo بأوزان 400 و700 و800 فقط، من Google Fonts (احذف IBM Plex Sans Arabic والوزنين 600 و900). `display=swap`. النص الأساسي والخانات 16px على الأقل. لا `letter-spacing` للعربي.

## المكونات
- زر أساسي: خلفية primary، نص أبيض، 700، `--radius-md`، ارتفاع `--size-tap` على الأقل.
- زر ثانوي (ومنه واتساب): خلفية بيضاء، حد ونص `--color-link`.
- بطاقة: خلفية bg، حد `--color-border`، `--radius-lg`. كل البطاقات بنفس الحجم.
- خانة: حد `--color-border-input`، `--radius-sm`. الخطأ: حد ونص error مع النص نفسه، لا اللون وحده.
- تركيز: `outline: var(--focus-width) solid var(--color-focus); outline-offset: 2px`. على الكحلي استخدم focus-inverse.
- معطّل: `aria-disabled`/`disabled` مع `opacity: .6`.
- لوحات النتيجة: `--radius-md`، حد 1px من لون الحالة، نص `--color-text`: نجاح (success)، مكرر (warning)، شبكة وخادم (error)، غير مُعد (surface وborder). الخلفية متغير `-bg` المقابل.
- الهيدر: ارتفاع `--size-header`، الشعار بارتفاع 40px.
- حركة: انتقالات لون وظل فقط، بمتغيرات المدة.
- الهيدر والفوتر على أبيض أو surface: الشعار لا يوضع على كحلي (لا توجد نسخة فاتحة).

## الصور (في public/)
| الملف | المقاس | الاستخدام |
|---|---|---|
| `brand/logo-horizontal.webp` | 480×181، شفاف | الهيدر/الفوتر، alt `قريب Qareeb` |
| `brand/mark.webp` | 192×207، شفاف | رمز زخرفي، `alt=""` |
| `brand/favicon-48.png` | 48×48 | `rel="icon"` |
| `brand/apple-touch-icon.png` | 180×180 | `rel="apple-touch-icon"` |
| `brand/icon-512.png` | 512×512 | احتياطي لأيقونة كبيرة |
| `images/agriculture-480.webp`, `-960.webp` | 480×268، 960×536 | اختيارية لبطاقة الزراعة؛ UX قرر عدم استخدامها |
| `og-image.jpg` | 1200×630 | Open Graph |

```html
<meta property="og:image" content="https://qareeb-profile.vercel.app/og-image.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#ffffff">
```

- OG بصيغة JPEG لا WebP لتوافق أوسع مع تطبيقات المعاينة. نص `قريب` فيها من شعار الكلمة، والسطر الثاني Cairo 800.
- التخطيط يتبع `02-ux.md`: لا صورة في البطاقات، فلا تُربط ملفات الزراعة بالصفحة.
- صورة المواشي اختيرت لأن الثلاث الأخرى فيها مجسات أو شاشات أو أرقام (معيار القبول 12).

## يحذفه مهندس الواجهة بعد الاستبدال
`public/favicon.png`، `public/favicon.svg` (ليس شعار قريب)، `public/icons.svg` (بعد التأكد)، `public/images/*.jpg`، `src/assets/hero.png`، `react.svg`، `vite.svg`. أبقِ `src/assets/qareeb-*.png` كمصدر للشعار.

## Handoff
- **تم:** tokens.css، هذا الملف، صور WebP، أيقونات، صورة OG. لم يُحذف شيء.
- **طريقة التحقق:** التباين محسوب بسكربت؛ صورة OG والشعار والرمز والأيقونتان وصورة الزراعة 480 شوهدت، والعربي متصل والشدة في مكانها.
- **لم يُتحقق منه:** tokens.css داخل صفحة مبنية؛ معاينة OG في واتساب وفيسبوك؛ صورة 960 بالعين.
- **المطلوب من الدور التالي:** استيراد tokens.css، تحديث `index.html` (الخط والأيقونات والـmeta).
- **أسئلة مفتوحة:** هل لدينا ملف شعار أصلي SVG؟ (الحالي مستخرج من PNG.) حق استخدام صورة المواشي (تبدو مولدة)؟
