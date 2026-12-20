const CONTACT = {
  phone: '0532200618',
  internationalPhone: '966532200618',
  email: 'mmna1212@hotmail.com',
  license: '1100089520'
};

const properties = [
  { id: 1, title: 'شقق الروضة — تشطيب حديث وموقع حيوي', location: 'حي الروضة، جدة', district: 'الروضة', type: 'شقة', offer: 'بيع', area: 168, price: 1350000, label: 'جاهز للسكن', art: 'art-1', meta: ['3 غرف', '3 حمامات', 'موقف خاص'] },
  { id: 2, title: 'فيلا أبحر — رحابة قريبة من البحر', location: 'أبحر الشمالية، جدة', district: 'أبحر الشمالية', type: 'فيلا', offer: 'بيع', area: 490, price: 3900000, label: 'واجهة بحرية', art: 'art-2', meta: ['5 غرف', '6 حمامات', 'مسبح خاص'] },
  { id: 3, title: 'أرض المنار — فرصة تطوير سكني', location: 'حي المنار، جدة', district: 'المنار', type: 'أرض', offer: 'استثمار', area: 720, price: 2160000, label: 'فرصة استثمارية', art: 'art-3', meta: ['شارع 20م', 'واجهة شمالية', 'سكني'] },
  { id: 4, title: 'عمارة الصفا — أصل قائم بعائد واعد', location: 'حي الصفا، جدة', district: 'الصفا', type: 'عمارة', offer: 'استثمار', area: 640, price: 4800000, label: 'دخل قائم', art: 'art-4', meta: ['12 وحدة', 'مؤجرة جزئياً', 'زاوية'] },
  { id: 5, title: 'مكتب الحمراء — عنوان أعمال مرن', location: 'حي الحمراء، جدة', district: 'الحمراء', type: 'مكتب', offer: 'إيجار', area: 135, price: 110000, priceSuffix: ' / سنوياً', label: 'جاهز للتشغيل', art: 'art-2', meta: ['5 مكاتب', 'قاعة اجتماع', 'مواقف'] },
  { id: 6, title: 'شقق المروة — تملّك على الخارطة', location: 'حي المروة، جدة', district: 'المروة', type: 'تحت الإنشاء', offer: 'بيع', area: 142, price: 820000, label: 'بيع على الخارطة', art: 'art-3', meta: ['3 غرف', 'دفعات مرنة', 'تسليم 2027'] }
];

const articles = [
  { slug: 'jeddah-property-value', category: 'دليل السوق', title: 'كيف تقرأ قيمة العقار في جدة قبل سعره؟', excerpt: 'ست إشارات عملية تساعدك على تقييم الحي، جودة الأصل، وفرص نموه بثقة.', art: '' },
  { slug: 'first-home', category: 'قرار التملّك', title: 'من البحث إلى المفتاح: دليل بيتك الأول', excerpt: 'خطوات مرتبة تقلل التردد وتحمي ميزانيتك من المفاجآت.', art: 'art-light' },
  { slug: 'off-plan', category: 'البيع على الخارطة', title: 'ماذا تفحص قبل شراء وحدة تحت الإنشاء؟', excerpt: 'قائمة واضحة للمطور، العقد، الدفعات، وموعد التسليم.', art: 'art-city' }
];

const money = (value) => new Intl.NumberFormat('ar-SA').format(value) + ' ر.س';
const icon = (name) => ({ search: '⌕', key: '⌁', chart: '⌁', home: '⌂', compass: '⌖' }[name] || '◇');

function propertyCard(item) {
  return `
    <article class='property-card reveal' data-property-id='${item.id}'>
      <a class='nav-link' href='/properties/${item.id}' aria-label='عرض ${item.title}'>
        <div class='property-media'>
          <div class='building-art ${item.art}'></div>
          <span class='property-badge'>${item.label}</span>
          <span class='property-offer'>${item.offer}</span>
        </div>
        <div class='property-body'>
          <div class='property-topline'><span class='property-location'>${item.location}</span><span>${item.type}</span></div>
          <h3>${item.title}</h3>
          <div class='property-meta'>${item.meta.slice(0, 2).map((value) => `<span>${value}</span>`).join('')}<span>${item.area} م²</span></div>
          <div class='property-price'><strong>${money(item.price)}${item.priceSuffix || ''}</strong><small>اطلب التفاصيل</small></div>
        </div>
      </a>
      <button class='favorite' type='button' aria-label='إضافة إلى المفضلة'>♡</button>
    </article>`;
}

function articleCard(item, featured = false) {
  return `
    <article class='article-card ${featured ? 'featured' : ''} reveal'>
      <a class='nav-link' href='/blog/${item.slug}'>
        <div class='article-art ${item.art}'></div>
        <div class='article-info'><small>${item.category}</small><h3>${item.title}</h3><p>${item.excerpt}</p><span class='text-link'>اقرأ المقال <span>←</span></span></div>
      </a>
    </article>`;
}

const pageHero = (eyebrow, title, copy) => `
  <section class='page-hero'><div class='container'>
    <div class='breadcrumbs'><a class='nav-link' href='/'>الرئيسية</a> / ${eyebrow}</div>
    <span class='eyebrow'>${eyebrow}</span><h1>${title}</h1><p>${copy}</p>
  </div></section>`;

function contactStrip() {
  return `<section class='contact-strip'><div class='container contact-strip-inner'><div><span class='eyebrow'>جاهز لخطوتك التالية؟</span><h2>دعنا نجد العقار الأنسب لك في جدة.</h2></div><div class='contact-strip-actions'><a class='primary-button' href='https://wa.me/${CONTACT.internationalPhone}' target='_blank' rel='noopener'>ابدأ عبر واتساب <span>↗</span></a><a class='secondary-button nav-link' href='/contact'>أرسل طلبك</a></div></div></section>`;
}

function homePage() {
  return `
    <section class='hero'>
      <div class='hero-art' aria-hidden='true'></div>
      <div class='hero-content'>
        <span class='hero-kicker'>تسويق عقاري مرخّص في جدة</span>
        <h1>بابك لعقار<br>يشبه طموحك.</h1>
        <p class='hero-intro'>فرص سكنية واستثمارية منتقاة في أحياء جدة، بمعلومة واضحة ومتابعة شخصية من أول سؤال حتى إتمام الصفقة.</p>
        <form class='search-panel' id='hero-search'>
          <div class='search-field'><label for='hero-district'>الحي</label><select id='hero-district' name='district'><option value=''>كل أحياء جدة</option><option>الروضة</option><option>أبحر الشمالية</option><option>المنار</option><option>الصفا</option><option>الحمراء</option><option>المروة</option></select></div>
          <div class='search-field'><label for='hero-type'>نوع العقار</label><select id='hero-type' name='type'><option value=''>كل الأنواع</option><option>شقة</option><option>فيلا</option><option>أرض</option><option>عمارة</option><option>مكتب</option><option>تحت الإنشاء</option></select></div>
          <div class='search-field'><label for='hero-offer'>نوع العرض</label><select id='hero-offer' name='offer'><option value=''>كل العروض</option><option>بيع</option><option>إيجار</option><option>استثمار</option></select></div>
          <button class='search-submit' type='submit'>استكشف الآن</button>
        </form>
      </div>
      <div class='hero-scroll'>اكتشف جدة</div>
    </section>

    <section class='license-strip'><div class='container'><span>ترخيص الهيئة العامة للعقار</span><strong>رقم فال ${CONTACT.license}</strong><i></i><span>جدة، المملكة العربية السعودية</span></div></section>

    <section class='section'><div class='container'>
      <div class='stats reveal'><div class='stat'><strong>جدة</strong><span>تركيز محلي ومعرفة بالأحياء</span></div><div class='stat'><strong>3</strong><span>بيع · إيجار · استثمار</span></div><div class='stat'><strong>6</strong><span>فئات عقارية متنوعة</span></div><div class='stat'><strong>فال</strong><span>تسويق عقاري مرخّص</span></div></div>
    </div></section>

    <section class='section section-sand'><div class='container'>
      <div class='section-heading-row'><div><span class='eyebrow'>مختارات حالية</span><h2 class='section-title'>فرص حقيقية.<br>وتفاصيل بلا مبالغة.</h2></div><a class='text-link nav-link' href='/properties'>شاهد كل العقارات <span>←</span></a></div>
      <div class='property-grid'>${properties.slice(0, 3).map(propertyCard).join('')}</div>
    </div></section>

    <section class='section property-types'><div class='container'>
      <span class='eyebrow'>ابحث بطريقتك</span><h2 class='section-title'>كل ما تحتاجه<br>في مكان واحد.</h2>
      <div class='type-grid'>
        ${[['شقق تمليك','مساحات مختارة للحياة اليومية','01'],['فلل','خصوصية ومساحة للعائلة','02'],['أراضٍ','فرص للبناء والتطوير','03'],['عمائر','أصول استثمارية قائمة','04'],['تجاري ومكاتب','مواقع تدعم نمو أعمالك','05'],['بيع على الخارطة','مشاريع واعدة بخطط سداد','06']].map(([title, copy, number]) => `<a class='type-card nav-link' href='/properties'><span>${number}</span><h3>${title}</h3><p>${copy}</p><i>↗</i></a>`).join('')}
      </div>
    </div></section>

    <section class='section section-green'><div class='container'>
      <span class='eyebrow'>خبرة تعمل لصالحك</span><h2 class='section-title'>أكثر من عرض عقار.<br>متابعة تصنع فرقاً.</h2>
      <div class='service-grid'>
        <a class='service-card nav-link' href='/services'><span class='service-number'>01</span><div class='service-icon'>${icon('home')}</div><h3>تسويق العقارات</h3><p>عرض احترافي للعقار وتأهيل جاد للمهتمين ومتابعة واضحة.</p></a>
        <a class='service-card nav-link' href='/services'><span class='service-number'>02</span><div class='service-icon'>${icon('search')}</div><h3>البحث والتملّك</h3><p>نختصر لك الخيارات المتاحة بحسب الحي والاحتياج والميزانية.</p></a>
        <a class='service-card nav-link' href='/services'><span class='service-number'>03</span><div class='service-icon'>${icon('chart')}</div><h3>الفرص الاستثمارية</h3><p>مقارنة أولية للقيمة والموقع وقابلية الأصل للنمو والعائد.</p></a>
        <a class='service-card nav-link' href='/services'><span class='service-number'>04</span><div class='service-icon'>${icon('key')}</div><h3>المتابعة حتى الإتمام</h3><p>تنسيق المعاينات والتفاوض ومتابعة الخطوات حتى إتمام الصفقة.</p></a>
      </div>
    </div></section>

    <section class='section'><div class='container'>
      <span class='eyebrow'>رحلة واضحة</span><h2 class='section-title'>من أول رسالة<br>إلى قرار مطمئن.</h2>
      <div class='journey-grid'>
        <div class='journey-step reveal'><span>01 / نفهمك</span><h3>احتياجك أولاً</h3><p>نحدد هدفك والحي والميزانية وما لا يمكن التنازل عنه.</p></div>
        <div class='journey-step reveal'><span>02 / نرشّح</span><h3>خيارات مناسبة</h3><p>نشاركك الفرص الأقرب لمعاييرك مع بياناتها الأساسية.</p></div>
        <div class='journey-step reveal'><span>03 / نعاين</span><h3>رؤية على الواقع</h3><p>ننسق الزيارة ونجيب عن الأسئلة ونوضح النقاط المهمة.</p></div>
        <div class='journey-step reveal'><span>04 / نتابع</span><h3>حتى الإتمام</h3><p>نساند التفاوض ونتابع مسار الصفقة بخطوات واضحة.</p></div>
      </div>
    </div></section>

    <section class='editorial reveal'><div class='editorial-art' aria-hidden='true'></div><div class='editorial-copy'><span class='eyebrow'>لماذا بيوت جدة؟</span><blockquote class='quote'>«العقار المناسب لا يبدأ من كثرة الخيارات؛ يبدأ من فهم ما يناسبك فعلاً.»</blockquote><div class='signature'>أحمد علي الزهراني — مسوّق عقاري مرخّص</div><a class='text-link nav-link' href='/about' style='margin-top:35px;width:max-content'>تعرّف علينا <span>←</span></a></div></section>

    <section class='section'><div class='container'><div class='section-heading-row'><div><span class='eyebrow'>من دليل بيوت جدة</span><h2 class='section-title'>معرفة محلية<br>قبل القرار.</h2></div><a class='text-link nav-link' href='/blog'>كل المقالات <span>←</span></a></div><div class='blog-grid'>${articles.map((article, index) => articleCard(article, index === 0)).join('')}</div></div></section>
    ${contactStrip()}`;
}

function propertiesPage() {
  return `${pageHero('العقارات', 'فرص في جدة،\nمنتقاة لاحتياجك.', 'استكشف الشقق والفلل والأراضي والعمائر والمكاتب والمشاريع المتاحة للبيع أو الإيجار أو الاستثمار.')}
    <div class='filter-bar'><div class='filter-inner'><input id='filter-query' type='search' placeholder='ابحث بالحي أو اسم العقار'><select id='filter-district'><option value=''>كل الأحياء</option><option>الروضة</option><option>أبحر الشمالية</option><option>المنار</option><option>الصفا</option><option>الحمراء</option><option>المروة</option></select><select id='filter-type'><option value=''>كل الأنواع</option><option>شقة</option><option>فيلا</option><option>أرض</option><option>عمارة</option><option>مكتب</option><option>تحت الإنشاء</option></select><select id='filter-offer'><option value=''>كل العروض</option><option>بيع</option><option>إيجار</option><option>استثمار</option></select><div class='filter-count'><b id='result-count'>${properties.length}</b>&nbsp; فرص</div></div></div>
    <section class='section'><div class='container properties-layout'><div class='property-grid' id='property-results'>${properties.map(propertyCard).join('')}</div><div class='empty-state' id='empty-state'><h2>لا توجد نتائج مطابقة</h2><p>جرّب تغيير الحي أو نوع العقار.</p></div></div></section>`;
}

function detailPage(id) {
  const item = properties.find((property) => property.id === Number(id));
  if (!item) return notFound();
  return `<section class='detail-hero'><div class='detail-visual'><div class='building-art ${item.art}'></div><span class='property-badge'>${item.label}</span></div><div class='detail-panel'><span class='tag'>${item.location} · ${item.offer}</span><h1>${item.title}</h1><div class='price'>${money(item.price)}${item.priceSuffix || ''}</div><div class='detail-facts'><div class='detail-fact'><small>نوع العقار</small><strong>${item.type}</strong></div><div class='detail-fact'><small>نوع العرض</small><strong>${item.offer}</strong></div><div class='detail-fact'><small>المساحة</small><strong>${item.area} م²</strong></div><div class='detail-fact'><small>الحي</small><strong>${item.district}</strong></div></div><a class='primary-button' href='https://wa.me/${CONTACT.internationalPhone}?text=${encodeURIComponent('أرغب في معرفة تفاصيل ' + item.title)}' target='_blank' rel='noopener'>اطلب التفاصيل عبر واتساب <span>↗</span></a></div></section>
    <section class='section'><div class='container detail-description'><div><span class='eyebrow'>عن العقار</span><h2>تفاصيل مرتبة تساعدك على تقييم الفرصة.</h2></div><div><p>عقار متاح ضمن مختارات بيوت جدة الحالية. نشارك البيانات الأساسية وننسق المعاينة ونوضح مسار العرض قبل اتخاذ أي التزام.</p><p>تواصل معنا للحصول على الموقع الدقيق، المخطط، حالة العقار، والمستندات المتاحة.</p></div></div></section>
    <section class='section section-sand'><div class='container'><div class='section-heading-row'><div><span class='eyebrow'>المعلومات الأساسية</span><h2 class='section-title'>ما يميز الفرصة.</h2></div></div><div class='amenities'>${[...item.meta, 'قريب من الخدمات', 'معاينة بالتنسيق', 'بيانات إضافية عند الطلب'].map((value) => `<div class='amenity'>${value}</div>`).join('')}</div></div></section>${contactStrip()}`;
}

function servicesPage() {
  return `${pageHero('خدماتنا', 'خدمة عقارية واضحة،\nحول احتياجك أنت.', 'دعم شخصي في عرض العقار أو العثور على الفرصة المناسبة داخل جدة.')}
    <section class='section'><div class='container'>
      <div class='full-service reveal'><div><strong>01 — للمالك</strong><h2>تسويق وبيع العقار</h2><p>نقدم العقار بصورة مرتبة، نجيب عن استفسارات المهتمين، وننسق المعاينات والمتابعة.</p></div><div class='service-benefits'><span>تجهيز بيانات العرض</span><span>محتوى تسويقي واضح</span><span>تأهيل المهتمين</span><span>متابعة التفاوض</span></div></div>
      <div class='full-service reveal'><div><strong>02 — للمشتري</strong><h2>البحث عن عقار</h2><p>نحوّل احتياجك وميزانيتك إلى معايير بحث، ثم نرشح المتاح الأقرب لها.</p></div><div class='service-benefits'><span>فهم الاحتياج</span><span>ترشيح الفرص</span><span>تنسيق المعاينات</span><span>مقارنة الخيارات</span></div></div>
      <div class='full-service reveal'><div><strong>03 — للمستثمر</strong><h2>استكشاف الفرص</h2><p>نرتب البيانات الأساسية للفرصة ونساعدك على قراءة الموقع ونوع الأصل قبل التقدم.</p></div><div class='service-benefits'><span>فرص سكنية وتجارية</span><span>أراضٍ وعمائر</span><span>مقارنة أولية</span><span>دعم التفاوض</span></div></div>
      <div class='full-service reveal'><div><strong>04 — للمشاريع</strong><h2>وحدات تحت الإنشاء</h2><p>عرض المشاريع المتاحة ومشاركة معلومات الوحدة وخطط السداد ومراحل التسليم.</p></div><div class='service-benefits'><span>تفاصيل المطور</span><span>المخططات والمساحات</span><span>خطط السداد</span><span>متابعة الحجز</span></div></div>
    </div></section>${contactStrip()}`;
}

function projectsPage() {
  const projectProperties = properties.filter((item) => item.type === 'تحت الإنشاء' || item.type === 'عمارة');
  return `${pageHero('المشاريع', 'مشاريع وفرص\nتستحق نظرة أقرب.', 'وحدات تحت الإنشاء وأصول استثمارية متاحة في جدة، بتفاصيل أولية واضحة ومتابعة مباشرة.')}
    <section class='section'><div class='container project-intro'><div><span class='eyebrow'>أعمالنا ومختاراتنا</span><h2>نختار ما يمكن شرحه بوضوح.</h2></div><p>كل فرصة معروضة هنا مرتبطة بتوفرها وقت الاستفسار. اطلب ملف المشروع أو بيانات الأصل للتأكد من الوحدات والأسعار وخطط السداد الحالية.</p></div></section>
    <section class='section section-sand'><div class='container'><div class='property-grid project-grid'>${projectProperties.map(propertyCard).join('')}</div></div></section>
    ${contactStrip()}`;
}

function journeyPage() {
  return `${pageHero('رحلتك معنا', 'أربع خطوات،\nوصورة أوضح.', 'تعرف من البداية كيف ننتقل من طلبك إلى المعاينة ثم متابعة الصفقة.')}
    <section class='section'><div class='container'><div class='journey-grid'>
      <div class='journey-step reveal'><span>01 / اكتشاف</span><h3>نفهم هدفك</h3><p>سكن، استثمار، بيع أو إيجار؛ نرتب الأولويات والميزانية.</p></div>
      <div class='journey-step reveal'><span>02 / اختيار</span><h3>نرشح المتاح</h3><p>خيارات مناسبة مع البيانات الأساسية اللازمة للمقارنة.</p></div>
      <div class='journey-step reveal'><span>03 / معاينة</span><h3>ننسق الزيارة</h3><p>موعد واضح وأسئلة مرتبة تساعد على تقييم العقار.</p></div>
      <div class='journey-step reveal'><span>04 / متابعة</span><h3>نساند القرار</h3><p>متابعة العرض والتفاوض والخطوات حتى الإتمام.</p></div>
    </div></div></section>${contactStrip()}`;
}

function aboutPage() {
  return `${pageHero('من نحن', 'معرفة محلية،\nوخدمة شخصية.', 'بيوت جدة منصة عقارية شخصية بإشراف أحمد علي الزهراني، مسوّق عقاري مرخّص في جدة.')}
    <section class='section'><div class='container about-grid'><div class='about-art reveal'></div><div class='about-copy'><span class='eyebrow'>عن بيوت جدة</span><h2>نقرّب الفرصة، ونوضح التفاصيل، ونبقى معك.</h2><p>أُنشئت بيوت جدة لتقديم العقارات المتاحة لدى المسوّق في صورة حديثة وسهلة، من الشقق الجاهزة ووحدات البيع على الخارطة إلى الأراضي والفلل والأصول الاستثمارية.</p><p class='license-card'><small>رقم ترخيص فال</small><strong>${CONTACT.license}</strong><span>الهيئة العامة للعقار</span></p><div class='values'><div class='value'><strong>وضوح</strong><span>معلومة مرتبة بدون مبالغة.</span></div><div class='value'><strong>محلية</strong><span>تركيز كامل على مدينة جدة.</span></div><div class='value'><strong>اهتمام</strong><span>متابعة شخصية لكل طلب.</span></div><div class='value'><strong>مرونة</strong><span>بيع وإيجار وفرص استثمار.</span></div></div></div></div></section>
    <section class='section section-green'><div class='container about-statement'><span class='eyebrow'>وعدنا</span><h2>لن نغرقك في العروض.<br>سنساعدك على رؤية الأنسب.</h2><a class='primary-button' href='https://wa.me/${CONTACT.internationalPhone}' target='_blank' rel='noopener'>تحدث معنا الآن <span>↗</span></a></div></section>`;
}

function blogPage() {
  return `${pageHero('المدونة', 'دليل بيوت جدة،\nبلغة بسيطة.', 'قراءات تساعدك على فهم العقار والسوق والاستعداد لقرارك القادم.')}
    <section class='section'><div class='container'><div class='blog-grid'>${articles.map((article, index) => articleCard(article, index === 0)).join('')}</div></div></section>${contactStrip()}`;
}

function articlePage(slug) {
  const article = articles.find((item) => item.slug === slug) || articles[0];
  return `${pageHero(article.category, article.title, article.excerpt)}
    <section class='section'><article class='container article-page'><p class='lead'>سعر العقار رقم ظاهر، أما قيمته فنتيجة مجموعة تفاصيل تعمل معاً: الحي، جودة المبنى، سهولة الاستخدام، والقدرة على الاحتفاظ بالطلب مستقبلاً.</p><h2>ابدأ بالحي، لا باسم الشارع فقط</h2><p>راقب سهولة الحركة في أوقات مختلفة، الخدمات اليومية، ونوعية التطوير المحيط. داخل جدة قد يختلف السعر والتجربة كثيراً بين شارعين في الحي نفسه.</p><div class='article-callout'>العقار المناسب ليس الأرخص دائماً؛ بل الذي يحقق احتياجك بأقل تكلفة خفية على المدى الطويل.</div><h2>افحص الأصل وقابلية استخدامه</h2><p>التوزيع العملي، الإضاءة والتهوية، جودة الأعمال الأساسية، والمستندات المتاحة أهم من الانطباع الأول. دوّن أسئلتك أثناء المعاينة واطلب إجابات واضحة.</p><h2>قارن على أساس واحد</h2><p>وحّد عناصر المقارنة: المساحة، العمر، حالة التشطيب، رسوم الخدمات، وموقع العقار. ثم احسب تكلفة التمويل والصيانة والتعديلات المتوقعة.</p><a class='primary-button' href='https://wa.me/${CONTACT.internationalPhone}' target='_blank' rel='noopener'>ناقش احتياجك معنا</a></article></section>`;
}

function faqPage() {
  const questions = [
    ['هل العقارات المعروضة متاحة حالياً؟','العروض مرتبطة بالتوفر وقت الاستفسار. تواصل معنا للتأكد من الحالة والسعر وآخر تحديثات العقار.'],
    ['هل تساعدون في البحث عن عقار غير معروض؟','نعم، شاركنا نوع العقار والحي والميزانية وسنراجع ما هو متاح ضمن نطاق عملنا في جدة.'],
    ['هل يمكن تنسيق معاينة؟','نعم، بعد تأكيد جدية الطلب وتوفر العقار ننسق موعداً مناسباً للمعاينة.'],
    ['هل تقدمون عقارات للبيع والإيجار؟','نعم، تشمل العروض البيع والإيجار والفرص الاستثمارية بحسب المتاح.'],
    ['هل توجد مشاريع بيع على الخارطة؟','تُعرض المشاريع المتاحة عند توفر وحدات مناسبة، مع مشاركة البيانات وخطط السداد المتاحة من الجهة المطورة.'],
    ['هل بيوت جدة جهة مرخصة؟',`الموقع بإشراف مسوّق عقاري مرخص، رقم ترخيص فال ${CONTACT.license}.`]
  ];
  return `${pageHero('الأسئلة الشائعة', 'إجابات واضحة،\nقبل أن تبدأ.', 'أكثر الأسئلة شيوعاً حول العروض والمعاينات وطريقة العمل.')}
    <section class='section'><div class='container faq-list'>${questions.map(([question, answer], index) => `<details ${index === 0 ? 'open' : ''}><summary><span>${String(index + 1).padStart(2, '0')}</span>${question}<i>＋</i></summary><p>${answer}</p></details>`).join('')}</div></section>${contactStrip()}`;
}

function contactPage() {
  return `${pageHero('تواصل معنا', 'ابدأ برسالة،\nودعنا نرتب الصورة.', 'أرسل تفاصيل طلبك أو تحدث معنا مباشرة عبر واتساب.')}
    <section class='section'><div class='container contact-grid'><div class='contact-info'><span class='eyebrow'>نحن قريبون</span><h2>عقار في جدة؟ ابدأ بمحادثة واضحة.</h2><p>سواء كنت تبحث عن بيت، تعرض عقاراً، أو تراجع فرصة استثمارية، شاركنا احتياجك وسنتابع معك.</p><div class='contact-method'><small>الجوال وواتساب</small><a href='tel:+966532200618'>${CONTACT.phone}</a></div><div class='contact-method'><small>البريد الإلكتروني</small><a href='mailto:${CONTACT.email}'>${CONTACT.email}</a></div><div class='contact-method'><small>نطاق الخدمة</small><span>جدة، المملكة العربية السعودية</span></div><div class='contact-method'><small>ترخيص فال</small><span>${CONTACT.license}</span></div></div>
      <form class='contact-form' id='contact-form'><div class='form-field'><label for='name'>الاسم</label><input id='name' name='name' required></div><div class='form-field'><label for='phone'>رقم الجوال</label><input id='phone' name='phone' type='tel' required></div><div class='form-field'><label for='interest'>نوع الطلب</label><select id='interest' name='interest'><option>شراء عقار</option><option>استئجار عقار</option><option>عرض عقار</option><option>فرصة استثمارية</option></select></div><div class='form-field'><label for='district'>الحي المفضل</label><input id='district' name='district' placeholder='مثال: الروضة'></div><div class='form-field full'><label for='message'>حدثنا عن احتياجك</label><textarea id='message' name='message' required></textarea></div><button class='primary-button' type='submit'>إرسال عبر واتساب <span>↗</span></button></form>
    </div></section>`;
}

function legalPage(type) {
  const isPrivacy = type === 'privacy';
  return `${pageHero(isPrivacy ? 'سياسة الخصوصية' : 'الشروط والأحكام', isPrivacy ? 'بياناتك،\nبمسؤولية ووضوح.' : 'استخدام واضح،\nومعلومة مسؤولة.', isPrivacy ? 'نوضح هنا البيانات التي قد نجمعها عند تواصلك معنا وكيف نستخدمها.' : 'تنظم هذه الشروط استخدام الموقع والمعلومات والعروض المنشورة فيه.')}
    <section class='section'><article class='container legal-page'>
      <p class='lead'>آخر تحديث: يناير 2026</p>
      ${isPrivacy ? `
        <h2>البيانات التي نتلقاها</h2><p>قد نتلقى الاسم ورقم الجوال والبريد وتفاصيل الطلب التي ترسلها طوعاً عبر نموذج التواصل أو واتساب.</p>
        <h2>كيف نستخدم البيانات</h2><p>نستخدمها للرد على استفسارك، تنسيق المعاينة، ومشاركة الفرص ذات الصلة بطلبك. لا نبيع بيانات التواصل لأطراف أخرى.</p>
        <h2>التواصل الخارجي</h2><p>عند استخدام روابط واتساب أو البريد تخضع المعالجة أيضاً لسياسات تلك الخدمات.</p>
        <h2>طلب الحذف أو التعديل</h2><p>يمكنك التواصل معنا عبر ${CONTACT.email} لطلب تعديل بياناتك أو حذفها من سجلات التواصل المتاحة لدينا.</p>` : `
        <h2>طبيعة المعلومات</h2><p>المعلومات والأسعار والتوفر المعروضة أولية وقابلة للتغيير. يجب تأكيدها قبل اتخاذ أي التزام أو توقيع.</p>
        <h2>المعاينة والتحقق</h2><p>يتحمل المستخدم مسؤولية المعاينة والتحقق من المستندات والحالة النظامية والفنية للعقار والاستعانة بالمختصين عند الحاجة.</p>
        <h2>حقوق المحتوى</h2><p>لا يجوز نسخ محتوى الموقع أو إعادة استخدامه تجارياً دون موافقة مسبقة.</p>
        <h2>التواصل</h2><p>لا يُعد إرسال نموذج أو رسالة قبولاً لعرض أو عقداً ملزماً. يتم توثيق أي اتفاقات بشكل مستقل.</p>`}
    </article></section>`;
}

function notFound() {
  return `<section class='not-found'><div><strong>404</strong><h1>الصفحة غير موجودة</h1><p>يبدو أن هذا العنوان انتقل إلى مكان آخر.</p><a class='primary-button nav-link' href='/'>العودة للرئيسية</a></div></section>`;
}

function getPage(pathname) {
  const detail = pathname.match(/^\/properties\/(\d+)$/);
  const article = pathname.match(/^\/blog\/([^/]+)$/);
  if (detail) return detailPage(detail[1]);
  if (article) return articlePage(article[1]);
  return ({
    '/': homePage,
    '/properties': propertiesPage,
    '/services': servicesPage,
    '/projects': projectsPage,
    '/journey': journeyPage,
    '/about': aboutPage,
    '/blog': blogPage,
    '/faq': faqPage,
    '/contact': contactPage,
    '/privacy': () => legalPage('privacy'),
    '/terms': () => legalPage('terms')
  }[pathname] || notFound)();
}

const main = document.querySelector('#main');
const header = document.querySelector('#site-header');
const toast = document.querySelector('.toast');
const fileMode = window.location.protocol === 'file:';

function currentRoute() {
  if (fileMode) {
    const hash = window.location.hash.slice(1) || '/';
    const [pathname, query = ''] = hash.split('?');
    return { pathname: pathname || '/', search: query ? `?${query}` : '' };
  }
  return { pathname: window.location.pathname.replace(/\/$/, '') || '/', search: window.location.search };
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  window.setTimeout(() => toast.classList.remove('show'), 2600);
}

function navigate(url, replace = false) {
  const parsed = new URL(url, fileMode ? 'http://local' : window.location.origin);
  if (fileMode) {
    const target = parsed.pathname + parsed.search;
    if (replace) window.location.replace(`#${target}`);
    else if (window.location.hash === `#${target}`) render();
    else window.location.hash = target;
    return;
  }
  history[replace ? 'replaceState' : 'pushState']({}, '', parsed.pathname + parsed.search);
  render();
}

function render() {
  const { pathname: path } = currentRoute();
  main.innerHTML = getPage(path);
  document.body.classList.remove('menu-open');
  document.querySelector('.menu-toggle').setAttribute('aria-expanded', 'false');
  header.classList.toggle('solid', path !== '/');
  document.querySelectorAll('.main-nav a').forEach((link) => link.classList.toggle('active', link.getAttribute('href') === path));
  wirePage();
  window.scrollTo({ top: 0, behavior: 'instant' });
  main.focus({ preventScroll: true });
}

function wirePage() {
  document.querySelectorAll('.nav-link').forEach((link) => link.addEventListener('click', (event) => {
    if (event.metaKey || event.ctrlKey || link.target === '_blank') return;
    event.preventDefault();
    navigate(link.href);
  }));

  document.querySelectorAll('.favorite').forEach((button) => button.addEventListener('click', () => {
    button.classList.toggle('active');
    button.textContent = button.classList.contains('active') ? '♥' : '♡';
    showToast(button.classList.contains('active') ? 'تمت الإضافة إلى المفضلة' : 'تمت الإزالة من المفضلة');
  }));

  const heroSearch = document.querySelector('#hero-search');
  heroSearch?.addEventListener('submit', (event) => {
    event.preventDefault();
    const params = new URLSearchParams(new FormData(heroSearch));
    [...params.keys()].forEach((key) => { if (!params.get(key)) params.delete(key); });
    navigate('/properties?' + params.toString());
  });

  const filters = ['filter-query', 'filter-district', 'filter-type', 'filter-offer'].map((id) => document.querySelector('#' + id)).filter(Boolean);
  if (filters.length) {
    const params = new URLSearchParams(currentRoute().search);
    document.querySelector('#filter-district').value = params.get('district') || '';
    document.querySelector('#filter-type').value = params.get('type') || '';
    document.querySelector('#filter-offer').value = params.get('offer') || '';
    const applyFilters = () => {
      const query = document.querySelector('#filter-query').value.trim().toLowerCase();
      const district = document.querySelector('#filter-district').value;
      const type = document.querySelector('#filter-type').value;
      const offer = document.querySelector('#filter-offer').value;
      const visible = properties.filter((item) => (!query || (item.title + item.location).toLowerCase().includes(query)) && (!district || item.district === district) && (!type || item.type === type) && (!offer || item.offer === offer));
      document.querySelector('#property-results').innerHTML = visible.map(propertyCard).join('');
      document.querySelector('#result-count').textContent = visible.length;
      document.querySelector('#empty-state').classList.toggle('show', !visible.length);
      document.querySelectorAll('#property-results .nav-link').forEach((link) => link.addEventListener('click', (event) => { event.preventDefault(); navigate(link.href); }));
      document.querySelectorAll('#property-results .favorite').forEach((button) => button.addEventListener('click', () => { button.classList.toggle('active'); button.textContent = button.classList.contains('active') ? '♥' : '♡'; }));
      observeReveals();
    };
    filters.forEach((field) => field.addEventListener('input', applyFilters));
    applyFilters();
  }

  document.querySelector('#contact-form')?.addEventListener('submit', (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const message = `مرحباً، أنا ${data.get('name')}%0Aنوع الطلب: ${data.get('interest')}%0Aالحي: ${data.get('district') || 'غير محدد'}%0Aرقم التواصل: ${data.get('phone')}%0Aالتفاصيل: ${data.get('message')}`;
    window.open(`https://wa.me/${CONTACT.internationalPhone}?text=${encodeURI(message)}`, '_blank', 'noopener');
    showToast('سيتم فتح واتساب لإكمال إرسال الطلب');
  });
  observeReveals();
}

function observeReveals() {
  if (!('IntersectionObserver' in window)) {
    document.querySelectorAll('.reveal').forEach((item) => item.classList.add('visible'));
    return;
  }
  const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  }), { threshold: 0.08 });
  document.querySelectorAll('.reveal:not(.visible)').forEach((item) => observer.observe(item));
}

document.querySelector('.menu-toggle').addEventListener('click', (event) => {
  const open = document.body.classList.toggle('menu-open');
  event.currentTarget.setAttribute('aria-expanded', String(open));
});
window.addEventListener('popstate', render);
window.addEventListener('hashchange', render);
window.addEventListener('scroll', () => header.classList.toggle('scrolled', window.scrollY > 28));
render();
