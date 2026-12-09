// v3.09.78 — Company alias matcher for «ختام البورصة»: maps news aliases to canonical QSE dropdown names.
// One function per file (QNA rule).

function matchStockClosingCompany(textChunk) {
  if (!textChunk || typeof textChunk !== 'string') return null;

  var str = textChunk.trim();

  // Mapping of canonical names to known newspaper, agency, and wire aliases
  var aliasMap = [
    { canonical: 'QNB', aliases: ['QNB', 'كيو إن بي', 'كيو ان بي', 'بنك قطر الوطني', 'الوطني'] },
    { canonical: 'Ooredoo', aliases: ['Ooredoo', 'أوريدو', 'اوريدو', 'أريدُ', 'اريدُ', 'أريد', 'اريد'] },
    { canonical: 'صناعات قطر', aliases: ['صناعات قطر', 'صناعات'] },
    { canonical: 'المصرف', aliases: ['مصرف قطر الإسلامي', 'مصرف قطر الاسلامي', 'المصرف الإسلامي', 'المصرف'] },
    { canonical: 'التجاري', aliases: ['البنك التجاري', 'التجاري'] },
    { canonical: 'الاهلي', aliases: ['البنك الأهلي', 'البنك الاهلي', 'الأهلي', 'الاهلي'] },
    { canonical: 'الدولي', aliases: ['بنك قطر الدولي الإسلامي', 'الدولي الإسلامي', 'الدولي الاسلامي', 'الدولي'] },
    { canonical: 'الريان', aliases: ['مصرف الريان', 'الريان'] },
    { canonical: 'بنك دخان', aliases: ['بنك دخان', 'دخان'] },
    { canonical: 'QFC بنك لشا', aliases: ['بنك لشا', 'لشا', 'QFC بنك لشا', 'بنك لشا (QFC)'] },
    { canonical: 'قطر للوقود', aliases: ['قطر للوقود', 'وقود'] },
    { canonical: 'بلدنا', aliases: ['شركة بلدنا', 'بلدنا'] },
    { canonical: 'إزدان القابضة', aliases: ['مجموعة إزدان', 'إزدان القابضة', 'ازدان القابضة', 'إزدان', 'ازدان'] },
    { canonical: 'أعمال', aliases: ['شركة أعمال', 'أعمال', 'اعمال'] },
    { canonical: 'استثمار القابضة', aliases: ['استثمار القابضة', 'استثمار'] },
    { canonical: 'الاجارة', aliases: ['الإجارة القابضة', 'الاجارة القابضة', 'الإجارة', 'الاجارة'] },
    { canonical: 'مسيعيد', aliases: ['مسيعيد للبتروكيماويات', 'مسيعيد'] },
    { canonical: 'قامكو', aliases: ['قطر لصناعة الألمنيوم', 'قامكو'] },
    { canonical: 'كيو إل إم', aliases: ['كيو إل إم', 'كيو ال ام', 'كيو ال إم', 'QLM'] },
    { canonical: 'مقدام', aliases: ['مجموعة مقدام', 'مقدام'] },
    { canonical: 'ميزة', aliases: ['شركة ميزة', 'ميزة'] },
    { canonical: 'مجمع المناعي', aliases: ['مجمع شركات المناعي', 'مجمع المناعي', 'المناعي'] },
    { canonical: 'مجموعة الدوحة للتامين', aliases: ['مجموعة الدوحة للتأمين', 'مجموعة الدوحة للتامين', 'الدوحة للتأمين', 'الدوحة للتامين'] },
    { canonical: 'بنك الدوحة', aliases: ['بنك الدوحة'] },
    { canonical: 'الخليج التكافلي', aliases: ['شركة الخليج التكافلي', 'الخليج التكافلي'] },
    { canonical: 'الخليج الدولية', aliases: ['الخليج الدولية للخدمات', 'الخليج الدولية'] },
    { canonical: 'ناقلات', aliases: ['قطر لنقل الغاز', 'ناقلات'] },
    { canonical: 'الملاحة', aliases: ['الملاحة القطرية', 'ملاحة', 'الملاحة'] },
    { canonical: 'ودام', aliases: ['ودام الغذائية', 'ودام'] },
    { canonical: 'الميرة', aliases: ['الميرة للمواد الاستهلاكية', 'الميرة'] },
    { canonical: 'المستثمرين', aliases: ['مجموعة المستثمرين القطريين', 'المستثمرين القطريين', 'المستثمرين'] },
    { canonical: 'المتحدة للتنمية', aliases: ['الشركة المتحدة للتنمية', 'المتحدة للتنمية', 'المتحدة'] },
    { canonical: 'بروة', aliases: ['بروة العقارية', 'بروة'] },
    { canonical: 'مزايا', aliases: ['مزايا للتطوير العقاري', 'مزايا قطر', 'مزايا'] },
    { canonical: 'الكهرباء والماء', aliases: ['شركة الكهرباء والماء', 'الكهرباء والماء القطرية', 'الكهرباء والماء'] },
    { canonical: 'الرعاية', aliases: ['المجموعة للرعاية الطبية', 'الرعاية الطبية', 'الرعاية'] },
    { canonical: 'الطبية', aliases: ['القطرية الألمانية للمستلزمات الطبية', 'المستلزمات الطبية', 'الطبية'] },
    { canonical: 'السينما', aliases: ['قطر للسينما وتوزيع الأفلام', 'قطر للسينما', 'السينما'] },
    { canonical: 'السلام', aliases: ['السلام العالمية', 'السلام'] },
    { canonical: 'التحويلية', aliases: ['القطرية للصناعات التحويلية', 'التحويلية'] },
    { canonical: 'الاسمنت', aliases: ['قطر الوطنية لصناعة الاسمنت', 'قطر الوطنية لصناعة الإسمنت', 'قطر للإسمنت', 'الاسمنت', 'الإسمنت'] },
    { canonical: 'الاسلامية', aliases: ['القطرية الإسلامية للتأمين', 'الاسلامية للتأمين', 'الإسلامية للتأمين', 'الاسلامية', 'الإسلامية'] },
    { canonical: 'العامة', aliases: ['الشركة العامة للتأمين', 'العامة للتأمين', 'العامة'] },
    { canonical: 'الفالح', aliases: ['الفالح التعليمية', 'الفالح'] },
    { canonical: 'المحار', aliases: ['المحار القابضة', 'المحار'] },
    { canonical: 'نبراس للطاقة', aliases: ['نبراس للطاقة', 'نبراس'] },
    { canonical: 'بيمه', aliases: ['الضمان للتأمين الإسلامي', 'بيمه', 'بيمة'] },
    { canonical: 'دلالة', aliases: ['دلالة للوساطة', 'دلالة'] },
    { canonical: 'زاد', aliases: ['زاد القابضة', 'زاد'] },
    { canonical: 'إنماء', aliases: ['إنماء القابضة', 'إنماء', 'انماء'] },
    { canonical: 'داندي', aliases: ['شركة داندي المحدودة', 'داندي المحدودة', 'شركة داندي', 'داندي'] },
    { canonical: 'مخازن', aliases: ['الخليج للمخازن', 'مخازن'] },
    { canonical: 'قطر وعمان', aliases: ['قطر وعمان للاستثمار', 'قطر وعمان'] },
    { canonical: 'فودافون قطر', aliases: ['فودافون قطر', 'فودافون'] },
    { canonical: 'قطر', aliases: ['شركة قطر للتأمين', 'قطر للتأمين', 'قطر للتامين'] }
  ];

  for (var i = 0; i < aliasMap.length; i++) {
    var entry = aliasMap[i];
    for (var j = 0; j < entry.aliases.length; j++) {
      var a = entry.aliases[j];
      var escaped = a.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      // Matches word boundary with optional Arabic conjunction waw "و"
      var regex = new RegExp('(?:^|[\\s،\\(\\/])(?:و)?' + escaped + '(?=[\\s،\\)\\/:-]|$)', 'i');
      if (regex.test(str)) {
        return entry.canonical;
      }
    }
  }

  return null;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.matchStockClosingCompany = matchStockClosingCompany;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = matchStockClosingCompany;
}
