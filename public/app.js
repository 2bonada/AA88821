const properties = [
  { id: 1, title: 'فيلا السرو — واجهة معاصرة ومساحات رحبة', location: 'حي حطين، الرياض', city: 'الرياض', type: 'فيلا', beds: 5, baths: 6, area: 620, price: 4850000, label: 'عرض مميز', art: 'art-1' },
  { id: 2, title: 'شقة الغدير — إطلالة مفتوحة وتشطيب هادئ', location: 'حي الغدير، الرياض', city: 'الرياض', type: 'شقة', beds: 3, baths: 3, area: 210, price: 1650000, label: 'جاهز للسكن', art: 'art-2' },
  { id: 3, title: 'تاون هاوس النخيل — بيت لعائلة تنمو', location: 'حي النخيل، جدة', city: 'جدة', type: 'تاون هاوس', beds: 4, baths: 5, area: 380, price: 2950000, label: 'جديد', art: 'art-3' },
  { id: 4, title: 'بنتهاوس الواجهة — تفاصيل فوق المدينة', location: 'واجهة روشن، الرياض', city: 'الرياض', type: 'بنتهاوس', beds: 4, baths: 4, area: 340, price: 3700000, label: 'حصري', art: 'art-4' },
  { id: 5, title: 'فيلا المرجان — هدوء قريب من البحر', location: 'أبحر الشمالية، جدة', city: 'جدة', type: 'فيلا', beds: 6, baths: 7, area: 740, price: 6200000, label: 'إطلالة بحرية', art: 'art-2' },
  { id: 6, title: 'شقة الخبر — عنوان يومي أكثر بساطة', location: 'العليا، الخبر', city: 'الخبر', type: 'شقة', beds: 2, baths: 2, area: 155, price: 1180000, label: 'فرصة', art: 'art-3' }
];

const articles = [
  { slug: 'market-guide', category: 'دليل السوق', title: 'كيف تقرأ قيمة العقار قبل أن تقرأ سعره؟', excerpt: 'ست إشارات عملية تساعدك على تقييم الموقع، جودة الأصل، وفرص نموه بثقة.', art: '' },
  { slug: 'first-home', category: 'قرار الشراء', title: 'من البحث إلى المفتاح: دليل البيت الأول', excerpt: 'خطوات مرتبة تقلل التردد وتحمي ميزانيتك من المفاجآت.', art: 'art-light' },
  { slug: 'riyadh-districts', category: 'أحياء ومدن', title: 'أحياء الرياض الصاعدة في 2026', excerpt: 'نظرة هادئة على النمو والخدمات وقابلية العيش.', art: 'art-city' }
];

const money = (value) => new Intl.NumberFormat('ar-SA').format(value) + ' ر.س';
const icon = (name) => ({ search: '⌕', key: '⌁', chart: '⌁', home: '⌂' }[name] || '◇');

function propertyCard(item) {
  return `
    <article class='property-card reveal' data-property-id='${item.id}'>
      <a class='nav-link' href='/properties/${item.id}' aria-label='عرض ${item.title}'>
        <div class='property-media'>
          <div class='building-art ${item.art}'></div>
          <span class='property-badge'>${item.label}</span>
        </div>
        <div class='property-body'>
          <span class='property-location'>${item.location}</span>
          <h3>${item.title}</h3>
          <div class='property-meta'><span>${item.beds} غرف</span><span>${item.baths} حمامات</span><span>${item.area} م²</span></div>
          <div class='property-price'><strong>${money(item.price)}</strong><small>قابل للتفاوض</small></div>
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

function homePage() {
  return `
    <section class='hero'>
      <div class='hero-art' aria-hidden='true'></div>
      <div class='hero-content'>
        <span class='hero-kicker'>عقار أوضح. قرار أهدأ.</span>
        <h1>مساحتك القادمة<br>تبدأ من هنا.</h1>
        <p class='hero-intro'>نبحث معك عن عقار يوازن بين طموحك، ميزانيتك، وطريقة الحياة التي تريدها فعلاً.</p>
        <form class='search-panel' id='hero-search'>
          <div class='search-field'><label for='hero-city'>المدينة</label><select id='hero-city' name='city'><option value=''>كل المدن</option><option>الرياض</option><option>جدة</option><option>الخبر</option></select></div>
          <div class='search-field'><label for='hero-type'>نوع العقار</label><select id='hero-type' name='type'><option value=''>كل الأنواع</option><option>فيلا</option><option>شقة</option><option>تاون هاوس</option><option>بنتهاوس</option></select></div>
          <div class='search-field'><label for='hero-budget'>الميزانية</label><select id='hero-budget' name='budget'><option value=''>أي ميزانية</option><option value='2000000'>أقل من 2 مليون</option><option value='4000000'>أقل من 4 مليون</option><option value='7000000'>أقل من 7 مليون</option></select></div>
          <button class='search-submit' type='submit'>ابحث الآن</button>
        </form>
      </div>
      <div class='hero-scroll'>اكتشف</div>
    </section>

    <section class='section'><div class='container'>
      <div class='stats reveal'><div class='stat'><strong>+480</strong><span>عقار تم اختياره بعناية</span></div><div class='stat'><strong>92%</strong><span>عملاء يوصون بتجربتنا</span></div><div class='stat'><strong>14</strong><span>عاماً من الخبرة المحلية</span></div><div class='stat'><strong>24h</strong><span>متوسط وقت الرد</span></div></div>
    </div></section>

    <section class='section section-sand'><div class='container'>
      <div class='section-heading-row'><div><span class='eyebrow'>مختارات أصول</span><h2 class='section-title'>عقارات لا تحتاج<br>إلى مبالغة.</h2></div><a class='text-link nav-link' href='/properties'>شاهد كل العقارات <span>←</span></a></div>
      <div class='property-grid'>${properties.slice(0, 3).map(propertyCard).join('')}</div>
    </div></section>

    <section class='section section-green'><div class='container'>
      <span class='eyebrow'>خبرة تعمل لصالحك</span><h2 class='section-title'>أكثر من وسيط.<br>شريك في القرار.</h2>
      <div class='service-grid'>
        <a class='service-card nav-link' href='/services'><span class='service-number'>01</span><div class='service-icon'>${icon('search')}</div><h3>بحث واختيار</h3><p>نختصر السوق في قائمة تناسبك فعلاً، بعد تحقق كامل من كل أصل.</p></a>
        <a class='service-card nav-link' href='/services'><span class='service-number'>02</span><div class='service-icon'>${icon('chart')}</div><h3>تقييم وتفاوض</h3><p>بيانات واضحة، مقارنة عادلة، وتفاوض يحفظ لك قيمة قرارك.</p></a>
        <a class='service-card nav-link' href='/services'><span class='service-number'>03</span><div class='service-icon'>${icon('key')}</div><h3>إتمام وتسليم</h3><p>نرافقك في التحقق والتوثيق حتى تستلم مفتاحك باطمئنان.</p></a>
      </div>
    </div></section>

    <section class='section'><div class='container'>
      <span class='eyebrow'>رحلة مصممة حولك</span><h2 class='section-title'>من الفكرة إلى المفتاح<br>في أربع خطوات.</h2>
      <div class='journey-grid'>
        <div class='journey-step reveal'><span>01</span><h3>نفهم أولوياتك</h3><p>جلسة قصيرة نرتب فيها احتياجك الحقيقي والميزانية والأحياء المناسبة.</p></div>
        <div class='journey-step reveal'><span>02</span><h3>نصفي الخيارات</h3><p>مختارات مدققة وتقارير مختصرة تشرح لك لماذا يناسبك كل عقار.</p></div>
        <div class='journey-step reveal'><span>03</span><h3>نعاين ونفاوض</h3><p>جولات منظمة، فحص مبدئي، وتفاوض مستند إلى قيمة السوق.</p></div>
        <div class='journey-step reveal'><span>04</span><h3>نوثق ونُسلّم</h3><p>متابعة الإجراءات والعقود حتى لحظة التسليم وما بعدها.</p></div>
      </div>
    </div></section>

    <section class='editorial reveal'><div class='editorial-art' aria-hidden='true'></div><div class='editorial-copy'><span class='eyebrow'>لماذا أصول؟</span><blockquote class='quote'>«العقار قرار حياة قبل أن يكون صفقة. لذلك نبدأ بالاستماع، لا بالعرض.»</blockquote><div class='signature'>فريق الاستشارات العقارية</div><a class='text-link nav-link' href='/about' style='margin-top:35px;width:max-content'>تعرّف علينا <span>←</span></a></div></section>

    <section class='section'><div class='container'><div class='section-heading-row'><div><span class='eyebrow'>من المدونة</span><h2 class='section-title'>معرفة تساعدك<br>قبل القرار.</h2></div><a class='text-link nav-link' href='/blog'>كل المقالات <span>←</span></a></div><div class='blog-grid'>${articles.map((article, index) => articleCard(article, index === 0)).join('')}</div></div></section>
    ${newsletter()}`;
}

function newsletter() {
  return `<section class='newsletter'><div class='container newsletter-inner'><h2>رؤية عقارية<br>تصل إلى بريدك.</h2><form class='newsletter-form'><input type='email' required aria-label='البريد الإلكتروني' placeholder='بريدك الإلكتروني'><button type='submit' aria-label='اشتراك'>←</button></form></div></section>`;
}

function propertiesPage() {
  return `${pageHero('العقارات', 'مكان يناسب يومك،\nوقرار يناسب غدك.', 'تصفح مجموعة منتقاة من العقارات السكنية، واستخدم الفلاتر للوصول إلى الأنسب لك.')}
    <div class='filter-bar'><div class='filter-inner'><input id='filter-query' type='search' placeholder='ابحث بالحي أو اسم العقار'><select id='filter-city'><option value=''>كل المدن</option><option>الرياض</option><option>جدة</option><option>الخبر</option></select><select id='filter-type'><option value=''>كل الأنواع</option><option>فيلا</option><option>شقة</option><option>تاون هاوس</option><option>بنتهاوس</option></select><select id='filter-budget'><option value=''>أي ميزانية</option><option value='2000000'>أقل من 2 مليون</option><option value='4000000'>أقل من 4 مليون</option><option value='7000000'>أقل من 7 مليون</option></select><div class='filter-count'><b id='result-count'>${properties.length}</b>&nbsp; عقارات</div></div></div>
    <section class='section'><div class='container properties-layout'><div class='property-grid' id='property-results'>${properties.map(propertyCard).join('')}</div><div class='empty-state' id='empty-state'><h2>لا توجد نتائج مطابقة</h2><p>جرّب تغيير المدينة أو الميزانية.</p></div></div></section>`;
}

function detailPage(id) {
  const item = properties.find((property) => property.id === Number(id));
  if (!item) return notFound();
  return `<section class='detail-hero'><div class='detail-visual'><div class='building-art ${item.art}'></div><span class='property-badge'>${item.label}</span></div><div class='detail-panel'><span class='tag'>${item.location}</span><h1>${item.title}</h1><div class='price'>${money(item.price)}</div><div class='detail-facts'><div class='detail-fact'><small>غرف النوم</small><strong>${item.beds} غرف</strong></div><div class='detail-fact'><small>الحمامات</small><strong>${item.baths} حمامات</strong></div><div class='detail-fact'><small>المساحة</small><strong>${item.area} م²</strong></div><div class='detail-fact'><small>نوع العقار</small><strong>${item.type}</strong></div></div><a class='primary-button nav-link' href='/contact'>احجز معاينة <span>↗</span></a></div></section>
    <section class='section'><div class='container detail-description'><div><span class='eyebrow'>عن العقار</span><h2>بيت صُمم ليمنح يومك مساحة أكبر.</h2></div><div><p>اختيار متوازن بين الهدوء، الخصوصية، وسهولة الوصول. تمت مراجعة العقار مبدئياً والتحقق من بياناته الأساسية قبل عرضه.</p><p>توزيع داخلي مرن، إضاءة طبيعية وفيرة، وتشطيبات محايدة تجعل المساحة قابلة لأن تصبح بيتك أنت.</p></div></div></section>
    <section class='section section-sand'><div class='container'><div class='section-heading-row'><div><span class='eyebrow'>المزايا</span><h2 class='section-title'>تفاصيل محسوبة.</h2></div></div><div class='amenities'><div class='amenity'>موقفان خاصان</div><div class='amenity'>مطبخ مجهز</div><div class='amenity'>نظام دخول ذكي</div><div class='amenity'>غرفة خادمة</div><div class='amenity'>حديقة أو شرفة</div><div class='amenity'>قريب من الخدمات</div></div></div></section>`;
}

function servicesPage() {
  return `${pageHero('خدماتنا', 'دعم عقاري يبدأ قبل البحث،\nويستمر بعد المفتاح.', 'خدمات مترابطة تمنحك وضوحاً أكبر في كل مرحلة من مراحل البيع أو الشراء.')}
    <section class='section'><div class='container'>
      <div class='full-service reveal'><div><strong>01 — للمشتري</strong><h2>بحث واختيار العقار</h2><p>نحوّل احتياجك إلى معايير دقيقة، ثم نمسح السوق ونبني قائمة قصيرة تستحق وقتك.</p></div><div class='service-benefits'><span>تحليل الاحتياج والميزانية</span><span>قائمة خيارات مدققة</span><span>تنسيق المعاينات</span><span>مقارنة القيمة والسعر</span></div></div>
      <div class='full-service reveal'><div><strong>02 — للمالك</strong><h2>تسويق وبيع الأصول</h2><p>نصنع تموضعاً واضحاً للعقار ونقدمه إلى الجمهور الصحيح بمحتوى ومتابعة احترافية.</p></div><div class='service-benefits'><span>تقييم وتسعير واقعي</span><span>إخراج وتسويق بصري</span><span>تأهيل المشترين</span><span>تقارير أداء دورية</span></div></div>
      <div class='full-service reveal'><div><strong>03 — للمستثمر</strong><h2>استشارات الفرص</h2><p>قراءة موضوعية للفرصة ومخاطرها وسيناريوهات العائد قبل الالتزام.</p></div><div class='service-benefits'><span>تحليل المنطقة</span><span>مقارنة الفرص</span><span>فحص مبدئي</span><span>خطة تفاوض وخروج</span></div></div>
    </div></section>${newsletter()}`;
}

function journeyPage() {
  return `${pageHero('رحلتك معنا', 'عملية واضحة،\nمن أول سؤال إلى الاستلام.', 'تعرف مسبقاً ماذا سيحدث، ما الذي نحتاجه منك، وما الذي سننجزه لك.')}
    <section class='section'><div class='container'><div class='journey-grid'>
      <div class='journey-step reveal'><span>01 / اكتشاف</span><h3>نبدأ بك أنت</h3><p>نتحدث عن أهدافك، نمط حياتك، الميزانية، وما لا يمكن التنازل عنه.</p></div>
      <div class='journey-step reveal'><span>02 / اختيار</span><h3>نختصر السوق</h3><p>خيارات قليلة وقوية مع ملخص واضح لنقاط القوة والملاحظات.</p></div>
      <div class='journey-step reveal'><span>03 / تحقق</span><h3>نعاين ونراجع</h3><p>زيارة منظمة، تحقق مبدئي من الأصل، ومقارنة بالسوق المحيط.</p></div>
      <div class='journey-step reveal'><span>04 / إتمام</span><h3>نفاوض ونُسلّم</h3><p>دعم في العرض والعقد والإجراءات حتى يصبح المفتاح في يدك.</p></div>
    </div></div></section>
    <section class='section section-green'><div class='container'><span class='eyebrow'>ابدأ بخطوة بسيطة</span><h2 class='section-title'>أخبرنا ما الذي تبحث عنه،<br>ونرتب لك الطريق.</h2><a class='primary-button nav-link' style='background:var(--olive);color:var(--forest);border:0' href='/contact'>ابدأ رحلتك</a></div></section>`;
}

function aboutPage() {
  return `${pageHero('من نحن', 'نعرف السوق،\nونفهم معنى البيت.', 'فريق عقاري محلي يوازن بين البيانات، الخبرة، والاهتمام الحقيقي بما يناسبك.')}
    <section class='section'><div class='container about-grid'><div class='about-art reveal'></div><div class='about-copy'><span class='eyebrow'>قصتنا</span><h2>بدأنا لأن البحث عن عقار يستحق تجربة أفضل.</h2><p>في سوق مليء بالخيارات، القيمة الحقيقية ليست في عرض المزيد، بل في معرفة ما الذي يجب استبعاده. أصول تجمع خبرات التسويق والتقييم وخدمة العملاء لتقدم تجربة واحدة مترابطة.</p><div class='values'><div class='value'><strong>وضوح</strong><span>نقول ما نعرفه وما يحتاج إلى تحقق.</span></div><div class='value'><strong>عناية</strong><span>كل توصية تبدأ من أولويات العميل.</span></div><div class='value'><strong>خبرة</strong><span>قرار مدعوم بمعرفة السوق المحلي.</span></div><div class='value'><strong>استمرارية</strong><span>العلاقة لا تنتهي عند توقيع العقد.</span></div></div></div></div></section>
    <section class='section section-sand'><div class='container'><div class='stats'><div class='stat'><strong>14</strong><span>عاماً من الخبرة</span></div><div class='stat'><strong>+480</strong><span>عقاراً مختاراً</span></div><div class='stat'><strong>3</strong><span>مدن نخدمها</span></div><div class='stat'><strong>92%</strong><span>معدل التوصية</span></div></div></div></section>`;
}

function blogPage() {
  return `${pageHero('المدونة', 'معرفة عقارية،\nبدون تعقيد.', 'أدلة وقراءات تساعدك على فهم السوق وبناء قرار أكثر ثقة.')}
    <section class='section'><div class='container'><div class='blog-grid'>${articles.map((article, index) => articleCard(article, index === 0)).join('')}</div></div></section>${newsletter()}`;
}

function articlePage(slug) {
  const article = articles.find((item) => item.slug === slug) || articles[0];
  return `${pageHero(article.category, article.title, article.excerpt)}
    <section class='section'><article class='container article-page'><p class='lead'>سعر العقار رقم ظاهر، أما قيمته فهي نتيجة مجموعة تفاصيل تعمل معاً: الموقع، جودة المبنى، سهولة الاستخدام، والقدرة على الاحتفاظ بالطلب مستقبلاً.</p><h2>ابدأ بالمكان، لا بالخريطة فقط</h2><p>الموقع الجيد ليس مجرد اسم حي معروف. راقب سهولة الحركة في أوقات مختلفة، الخدمات اليومية على مسافة قريبة، ونوعية التطوير المخطط حول العقار. الشارع نفسه قد يصنع فرقاً كبيراً داخل الحي الواحد.</p><div class='article-callout'>العقار المناسب ليس الأرخص دائماً؛ بل الذي يحقق احتياجك بأقل تكلفة خفية على المدى الطويل.</div><h2>افحص جودة الأصل وقابلية تعديله</h2><p>التوزيع العملي، الإضاءة والتهوية، جودة الأعمال الأساسية، وإمكانية تعديل المساحات أهم من الزخارف السريعة. اطلب بيانات واضحة، وسجّل ملاحظاتك أثناء المعاينة بدلاً من الاعتماد على الانطباع الأول.</p><h2>قارن على أساس واحد</h2><p>لا تقارن سعراً إجمالياً بسعر متر، أو عقاراً مجدداً بآخر يحتاج إلى أعمال. وحّد عناصر المقارنة ثم أضف تكلفة التمويل والصيانة والتعديلات المتوقعة قبل اتخاذ القرار.</p><a class='primary-button nav-link' href='/contact'>ناقش قرارك مع مستشار</a></article></section>`;
}

function contactPage() {
  return `${pageHero('تواصل معنا', 'لنتحدث عن\nخطوتك القادمة.', 'أرسل احتياجك، وسيعود إليك مستشار عقاري خلال يوم عمل واحد.')}
    <section class='section'><div class='container contact-grid'><div class='contact-info'><span class='eyebrow'>نحن قريبون</span><h2>ابدأ بمحادثة واضحة، بدون التزام.</h2><p>سواء كنت تبحث عن بيت، تبيع أصلاً، أو تراجع فرصة استثمارية، سنساعدك على ترتيب الصورة.</p><div class='contact-method'><small>الهاتف</small><a href='tel:+966555888821'>+966 55 588 8821</a></div><div class='contact-method'><small>البريد</small><a href='mailto:hello@osoul.sa'>hello@osoul.sa</a></div><div class='contact-method'><small>الموقع</small><span>الرياض، المملكة العربية السعودية</span></div></div>
      <form class='contact-form' id='contact-form'><div class='form-field'><label for='name'>الاسم</label><input id='name' required></div><div class='form-field'><label for='phone'>رقم الجوال</label><input id='phone' type='tel' required></div><div class='form-field'><label for='interest'>نوع الطلب</label><select id='interest'><option>شراء عقار</option><option>بيع عقار</option><option>استشارة استثمارية</option></select></div><div class='form-field'><label for='city'>المدينة</label><select id='city'><option>الرياض</option><option>جدة</option><option>الخبر</option></select></div><div class='form-field full'><label for='message'>حدثنا عن احتياجك</label><textarea id='message' required></textarea></div><button class='primary-button' type='submit'>إرسال الطلب <span>←</span></button></form>
    </div></section>`;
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
    '/journey': journeyPage,
    '/about': aboutPage,
    '/blog': blogPage,
    '/contact': contactPage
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
  return {
    pathname: window.location.pathname.replace(/\/$/, '') || '/',
    search: window.location.search
  };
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
    event.preventDefault(); navigate(link.href);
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

  const filters = ['filter-query', 'filter-city', 'filter-type', 'filter-budget'].map((id) => document.querySelector('#' + id)).filter(Boolean);
  if (filters.length) {
    const params = new URLSearchParams(currentRoute().search);
    document.querySelector('#filter-city').value = params.get('city') || '';
    document.querySelector('#filter-type').value = params.get('type') || '';
    document.querySelector('#filter-budget').value = params.get('budget') || '';
    const applyFilters = () => {
      const query = document.querySelector('#filter-query').value.trim().toLowerCase();
      const city = document.querySelector('#filter-city').value;
      const type = document.querySelector('#filter-type').value;
      const budget = Number(document.querySelector('#filter-budget').value || Infinity);
      const visible = properties.filter((item) => (!query || (item.title + item.location).toLowerCase().includes(query)) && (!city || item.city === city) && (!type || item.type === type) && item.price <= budget);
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

  document.querySelectorAll('.newsletter-form').forEach((form) => form.addEventListener('submit', (event) => { event.preventDefault(); form.reset(); showToast('تم الاشتراك — أهلاً بك في نشرة أصول'); }));
  document.querySelector('#contact-form')?.addEventListener('submit', (event) => { event.preventDefault(); event.currentTarget.reset(); showToast('وصلنا طلبك، سيتواصل معك مستشار قريباً'); });
  observeReveals();
}

function observeReveals() {
  const observer = new IntersectionObserver((entries) => entries.forEach((entry) => { if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); } }), { threshold: 0.08 });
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
