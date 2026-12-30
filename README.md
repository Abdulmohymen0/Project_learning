# explain-project

مهارة لـ Claude Code تشرح أي مشروع برمجي كدروس HTML فيها أنيميشن وأسئلة ومقلدات، من كود المشروع نفسه.

## التثبيت بأمر واحد

Windows (في PowerShell):

```powershell
git clone https://github.com/Abdulmohymen0/Project_learning "$HOME\.claude\skills\explain-project"
```

Mac و Linux:

```bash
git clone https://github.com/Abdulmohymen0/Project_learning ~/.claude/skills/explain-project
```

بعدها سكر Claude Code وافتحه من جديد داخل مجلد مشروعك. للتحديث: `git pull` من داخل مجلد المهارة.

## أو التثبيت من ملف مضغوط

1. من صفحة GitHub: Code ثم Download ZIP، وفك الضغط. لو اسم المجلد `Project_learning-main`، سمّيه `explain-project`.
2. انقله إلى مجلد المهارات (أنشئه لو مش موجود):
   - Windows: `C:\Users\<اسمك>\.claude\skills\`
   - Mac و Linux: `~/.claude/skills/`
3. تأكد أن الملف موجود هكي: `skills\explain-project\SKILL.md`، بلا مجلد مكرر داخل مجلد.
4. سكر Claude Code وافتحه من جديد **داخل مجلد مشروعك**.

## الاستعمال

اكتب: `/explain-project نبي نفهم مشروع تخرجي`

يسألك على الموعد ومستواك، يقرا المشروع، يقترح خطة، وبعدها يكتب الدروس ويعطيك صفحة «ابدأ من هنا».

## تحتاج

- [Node.js](https://nodejs.org) نسخة 22 أو أحدث، لبناء الدروس واختبارها.
- Chrome أو Edge، للاختبار.

القراءة نفسها ما تحتاج شي: الدروس تنفتح في أي متصفح وبلا إنترنت.

الخطوط Alexandria و Readex Pro مرفقة برخصة SIL OFL، ونص الرخصة في `assets/fonts`.
