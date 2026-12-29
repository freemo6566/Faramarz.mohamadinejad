(function () {
  var wa = 'https://wa.me/989166230315';
  var faq = [
    { q: 'معرفی', k: ['کیست', 'کیه', 'معرفی', 'درباره', 'فرامرز', 'سابقه', 'رزومه', 'تحصیل', 'مدرک'],
      a: 'فرامرز محمدی‌نژاد، کارشناس ارشد توسعه منابع انسانی، پژوهشگر و نویسنده با ۲۳ سال سابقه مدیریت است.', l: ['رزومه', '#cv'] },
    { q: 'کتاب‌ها', k: ['کتاب', 'تالیف', 'دانلود', 'pdf', 'دیجیتال', 'معمار', 'پرواز'],
      a: 'سه کتاب: «زندگی دیجیتال سالم»، «معمار زندگی سالم: خود باش» و «پرواز در آتش». فایل PDF هر سه در بخش کتاب‌هاست.', l: ['دیدن کتاب‌ها', '#books'] },
    { q: 'خدمات', k: ['خدمات', 'تخصص', 'همکاری', 'مشاوره', 'سخنرانی', 'آموزش', 'منابع انسانی'],
      a: 'زمینه‌های همکاری: مشاوره سازمانی، مشاوره نظامی پروژه‌های سینمایی، تولید تیزر و ویدیو، سخنرانی و همکاری پژوهشی و فرهنگی.', l: ['تخصص‌ها', '#research'] },
    { q: 'تیزر و سینما', k: ['تیزر', 'ویدیو', 'تبلیغ', 'کلیپ', 'سینما', 'فیلم', 'مستند', 'منصور', 'شکارچی', 'خفاش'],
      a: 'ساخت تیزر و ویدیوی تبلیغاتی، و مشاوره نظامی فیلم «منصور» و مستندهای «شکارچی» و «خفاش».', l: ['درخواست همکاری', wa] },
    { q: 'مقاله‌ها', k: ['مقاله', 'نشریه', 'رسانه'],
      a: 'مقاله‌هایی درباره رسانه و اعتیاد دیجیتال با امکان دانلود PDF.', l: ['دیدن مقاله‌ها', '#articles'] },
    { q: 'هزینه', k: ['هزینه', 'قیمت', 'تعرفه', 'چند'],
      a: 'هزینه در سایت اعلام نشده است. لطفاً در واتس‌اپ بپرسید.', l: ['پرسیدن در واتس‌اپ', wa] },
    { q: 'تماس', k: ['تماس', 'شماره', 'تلفن', 'ایمیل', 'واتس', 'ارتباط', 'آدرس', 'نشانی'],
      a: 'تلفن و واتس‌اپ: ۰۹۱۶۶۲۳۰۳۱۵\nایمیل: faramarz6566@gmail.com', l: ['پیام در واتس‌اپ', wa] },
    { q: '', k: ['سلام', 'درود'], a: 'سلام! درباره کتاب‌ها، خدمات یا راه تماس بپرسید.' }
  ];

  function norm(s) {
    return s.toLowerCase().replace(/ي/g, 'ی').replace(/ك/g, 'ک').replace(/[أإآ]/g, 'ا').replace(/\u200c/g, ' ');
  }
  function find(text) {
    var t = norm(text), best = null, top = 0;
    faq.forEach(function (f) {
      var score = f.k.filter(function (k) { return t.indexOf(norm(k)) > -1; })
        .reduce(function (n, k) { return n + (k === 'سلام' || k === 'درود' ? 0.5 : 1); }, 0);
      if (score > top) { top = score; best = f; }
    });
    return best || { a: 'پاسخ این سؤال را ندارم. می‌توانید مستقیم در واتس‌اپ بپرسید.', l: ['رفتن به واتس‌اپ', wa] };
  }

  var host = document.createElement('div');
  document.body.appendChild(host);
  var root = host.attachShadow({ mode: 'open' });
  root.innerHTML =
    '<style>*{box-sizing:border-box;font-family:Vazirmatn,Tahoma,sans-serif}[hidden]{display:none!important}' +
    'button{cursor:pointer}:focus-visible{outline:3px solid #c9a227}' +
    '.open{position:fixed;left:16px;bottom:calc(16px + env(safe-area-inset-bottom,0px));z-index:9999;background:#14213d;color:#fff;border:2px solid #c9a227;border-radius:30px;padding:12px 18px;font-size:15px;box-shadow:0 6px 18px rgba(20,33,61,.3)}' +
    '.box{position:fixed;left:12px;bottom:calc(74px + env(safe-area-inset-bottom,0px));z-index:9999;width:min(360px,calc(100vw - 24px));height:min(480px,calc(100vh - 160px));display:flex;flex-direction:column;direction:rtl;background:#fff;color:#14213d;border:1px solid #14213d;border-radius:14px;overflow:hidden;box-shadow:0 10px 30px rgba(0,0,0,.25)}' +
    'header{background:#14213d;color:#fff;padding:12px;border-bottom:3px solid #c9a227}' +
    '.log{flex:1;overflow:auto;padding:12px}.m{white-space:pre-line;line-height:1.8;font-size:14px;margin:0 0 8px;padding:8px 12px;border-radius:12px;background:#eef0f5}' +
    '.me{background:#14213d;color:#fff;margin-right:40px}.m a{display:block;color:#14213d;font-weight:bold}' +
    '.chips{display:flex;gap:6px;overflow:auto;padding:6px 10px;flex:none}.chips button{white-space:nowrap;background:#fff;color:#14213d;border:1px solid #c9a227;border-radius:16px;padding:5px 10px}' +
    'form{display:flex;gap:6px;padding:10px}input{flex:1;min-width:0;font-size:16px;padding:8px;border:1px solid #aaa;border-radius:8px}form button{background:#14213d;color:#fff;border:0;border-radius:8px;padding:0 14px}</style>' +
    '<div class="box" hidden role="dialog" aria-label="دستیار سایت"><header>دستیار سایت</header><div class="log" aria-live="polite"></div><div class="chips"></div>' +
    '<form><input aria-label="سؤال شما" placeholder="سؤالتان را بنویسید"><button>ارسال</button></form></div>' +
    '<button class="open" aria-expanded="false">پرسش از دستیار</button>';

  var box = root.querySelector('.box'), log = root.querySelector('.log'), input = root.querySelector('input'),
      open = root.querySelector('.open');

  function add(text, mine, link) {
    var p = document.createElement('p');
    p.className = mine ? 'm me' : 'm';
    p.textContent = text;
    if (link) {
      var a = document.createElement('a');
      a.textContent = link[0];
      a.href = link[1];
      if (link[1].charAt(0) !== '#') { a.target = '_blank'; a.rel = 'noopener'; }
      else a.onclick = toggle;
      p.appendChild(a);
    }
    log.appendChild(p);
    log.scrollTop = log.scrollHeight;
  }
  function ask(text) {
    add(text, true);
    var r = find(text);
    add(r.a, false, r.l);
  }
  function toggle() {
    box.hidden = !box.hidden;
    open.setAttribute('aria-expanded', String(!box.hidden));
    open.textContent = box.hidden ? 'پرسش از دستیار' : 'بستن';
  }

  faq.forEach(function (f) {
    if (!f.q) return;
    var b = document.createElement('button');
    b.type = 'button';
    b.textContent = f.q;
    b.onclick = function () { ask(f.q); };
    root.querySelector('.chips').appendChild(b);
  });
  open.onclick = toggle;
  root.querySelector('form').onsubmit = function (e) {
    e.preventDefault();
    var v = input.value.trim();
    if (v) { ask(v); input.value = ''; }
  };
  add('سلام! من دستیار سایت فرامرز محمدی‌نژاد هستم. یک موضوع را انتخاب کنید یا سؤالتان را بنویسید.');
})();