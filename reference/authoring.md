# Writing lessons

## Folder layout

Keep lessons outside the project repository unless the user wants them inside.

```
<lessons>/            built HTML files and the index page
<lessons>/_src/       course.mjs, l1.mjs, l2.mjs ...
```

## course.mjs

```js
export default {
  title: 'دروس مشروعي',            // index page heading
  lead: '12 درس، ساعتين في اليوم.',
  lang: 'ar',                      // ar and en have built-in labels; other languages: pass ui
  root: 'C:/projects/my-app',      // project root; code is checked against it. Relative paths start at _src
  out: '..',                       // where HTML goes
  // dir: 'rtl',                   // guessed from lang
  // ui: { next: '...' },          // override any label from assets/ui.json, e.g. to match a dialect
  // theme: { navy:'#0B3D5C', sky:'#E1EDF6', teal:'#0F6F73', tint:'#D8EBEA', muted:'#4A6878', line:'#C3D7E5' },
  lessons: [{ name: 'كيف يشتغل النظام', day: 'السبت' }, { name: 'الشاشات', day: 'الأحد' }],
};
```

`name` becomes the file name. `theme` can follow the project's own colours: `navy` is dark (white text sits on it), `sky` is the light page background, `teal` is the accent (white text sits on it), `tint` is a pale accent.

## l1.mjs

```js
export default ({p,ul,h,key,warn,tbl,cx,free,cmd,code,file,journey,pick}, {bank,names}) => ({
  title: 'كيف يشتغل النظام',
  lead: 'جملة أو جملتين: ماذا سيقدر القارئ يفعل بعد الدرس.',
  sections: [
    // [id, short nav label, heading, html]
    ['api', 'API', '1. ما هو الـ API؟',
      p('شرح من الصفر. ~GET /cars~ كود، و**هذا غامق**.') +
      cx('server/routes.js', [
        ["app.get('/cars', listCars);", 'ماذا يفعل هذا السطر ولماذا.'],
      ]) +
      journey([['الشاشة','cars.js'],['الخادم','Express'],['القاعدة','MySQL']], {
        'نجاح': [
          [0,'','تفتح الشاشة','شرح','loadCars();','client/cars.js','بلا بيانات'],
          [1,'GET /cars','الطلب يصل','شرح',"app.get('/cars', listCars);",'server/routes.js'],
          [2,'SELECT','القاعدة ترد','شرح'],
          [0,'JSON','الشاشة ترسم','شرح'],
        ],
        'الخادم طافي': [[0,'','تفتح الشاشة','شرح'],[1,'GET /cars','لا أحد يرد','شرح','',undefined,'',1]],
      })],
  ],
  quiz: [['السؤال؟', [['خيار','لماذا خطأ'],['خيار','لماذا صح']], 1]],
  oral: [['سؤال اللجنة؟', ['فقرة الجواب'], 'سؤال المتابعة؟', 'جوابه']],
  end: p('ماذا يجب أن تقدر عليه قبل الدرس التالي.'),
  script: `/* optional browser JS for this lesson's simulators */`,
});
```

`quiz`, `oral`, `end` and `script` are optional. Section ids must be unique; `quiz`, `oral` and `end` are taken.

## Components

All return HTML strings; join them with `+`.

| Call | Result |
|---|---|
| `p(...paragraphs)` | paragraphs |
| `h(text)` | small heading |
| `ul(...items)` | bullet list |
| `tbl([headers],[[cells]])` | table |
| `key(...paragraphs)` | highlighted takeaway |
| `warn(text)` | caution or honest limitation |
| `cx(file,[[code,explanation],...])` | real code in explained pieces; **checked** against the file |
| `free(title,[[code,explanation],...])` | same look, unchecked: SQL, HTTP, JSON, made-up examples |
| `code(text, file?)` | plain code block; checked when `file` is given |
| `file(path)` | a file path; checked that it exists |
| `cmd(text)` | command with a copy button |
| `journey(nodes, scenarios)` | animated packet moving between 2 to 5 stations |
| `pick([[label,title,html],...], true?)` | list on one side, explanation on the other: folders, tables, screens. Pass `true` when labels are prose, not paths |
| `rehearsal([[title,minutes,say,show],...])` | presentation outline with a rehearsal timer |
| `exam(names, bank)` | mock defense with self-grading and a weak-topic report |

`bank` holds the `oral` questions of every earlier lesson, so the mock defense goes last. Add general ones: `exam(names, [...bank, [1,'سؤال',['جواب'],'متابعة','جوابها']])`; the first value is the lesson to go back to.

**Journey step:** `[station index, packet label, title, explanation, code, file, data shape, isError]`. Only the first four are needed. The packet travels from the previous step's station. Code is checked against `file`; start the path with `!` to show code that is not literally in it, such as the HTTP request a route receives.

**Checking:** each code line must exist in the named file, ignoring whitespace. Put `...` on its own or between parts for omitted code. Quote lines exactly. Secret files such as `.env` are refused.

**Inline markup:** `~code~` and `**bold**` work in all prose. Text in `~ ~` is escaped, other text is HTML, so write `&lt;` for a literal `<`. In a JS template string escape `${` as `\${`, and in any string write a backslash as `\\`.

## Simulators

Put markup with ids in a section and the behaviour in `script`. Available there: `$(id)`, `all(selector, root?)`, `mk(tag, html, class)`, `esc(text)`, `press(buttons, index)`. Do not redeclare those names, or `DATA` and `UI`.

```js
// section html
`<div class="two"><div class="panel"><label class="f">السعر <input type="number" id="price" value="100"></label></div>
<div class="panel" id="result" aria-live="polite"></div></div>`
// script
`const run=()=>{const v=+$('price').value;$('result').innerHTML=v>0?'<span class="pill g">201</span>':'<span class="pill r">422</span>'};$('price').oninput=run;run();`
```

Useful classes: `panel`, `two` (side by side), `row` (buttons), `main` (primary button), `pill` with `g` or `r`, `log` (event list), `big`. Always `esc()` what the reader types.

Ideas that taught well:

| Topic | Simulator |
|---|---|
| Login | try accounts; show the status code and which file answered |
| JSON to screen | edit the JSON; the card redraws or shows the parsing error |
| Styling | colour and text controls on a small mock screen; show the line to edit |
| State machine | a button per actor; refused moves give the real error message |
| Race condition | same story without the lock, then with it, as two journey scenarios |
| Transaction | choose where it fails, with and without the transaction |
| Permissions | toggle a role's permissions, then try actions |
| Tenancy, filters | change user or filter; show the resulting query and rows |
| AI feature | type a question; show what the code extracts and the final prompt |
| Append-only log, limits, expiry | buttons plus a clock the reader can advance |

## Edit exercises

For each: the file, the line to find, what to replace it with, what to say while doing it, and how to undo it safely. Go from colour and text, to a new button, to a new box, to showing a field the server already sends, to a button that calls the server. Apply every exercise to a copy of the project and run its checks before teaching it. Remind the user to commit first.
