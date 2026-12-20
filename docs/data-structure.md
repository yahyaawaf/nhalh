# بنية البيانات

| الملف | المحتوى |
|---|---|
| `data/groups.js` | المجموعات الست وروابطها (`ST.groups`) |
| `data/subjects.js` | التخصصات الثمانية عشر: الدرس، المفاهيم، الأهداف، الأمثلة، المهمة الأدائية، بطاقة الخروج (`ST.subjects`) |
| `data/questions.js` | بنك الأسئلة الأساسي (`ST.questionsBase`) |
| `data/site.js` | قائمة الصفحات (`ST.pages`) |
| `data/*.json` | نسخ JSON مطابقة للمرجعية والتكامل الخارجي |

## شكل السؤال
```json
{ "id":"math-05", "subject":"math", "type":"mcq", "diff":"easy", "concept":"الضرب", "q":"٩ × ٢ = ؟",
  "options":["١٨","١١","٢٧"], "answer":0, "explain":"٩ + ٩ = ١٨." }
```
الأنواع: `mcq`, `apply`, `hots`, `image` (خيارات `{g,t}`)، `tf` (`answer` منطقية)، `fill` (`accept`: قائمة إجابات مقبولة)، `match` (`pairs`: [[أ,ب],…])، `order` (`items` بالترتيب الصحيح).
الصعوبة: `easy` / `medium` / `hard`.
مفاتيح الرسوم المصورة المتاحة في `assets/js/glyphs.js` (مثل `circle`, `sun`, `arrow:down`, `atoms:element`).

## التحقق
أي سؤال يجب أن يحوي: نصًا، تفسيرًا، إجابة صحيحة موجودة، وبلا خيارات مكررة. يُنفَّذ الفحص تلقائيًا في «لوحة تحكم المعلمة».

## نقل تعديلات المتصفح إلى المشروع
صدّري البنك من صفحة بنك الأسئلة، ثم ضعي مصفوفة `questions` في `data/questions.js`:
```js
window.ST = window.ST || {};
ST.questionsBase = [ /* الأسئلة */ ];
```
