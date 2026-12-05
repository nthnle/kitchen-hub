// Vietnamese alongside English, so kids see both words every day. Turned on with "vietnamese": true
// in config.json; off, nothing here shows. Southern words where the regions differ (thơm, bắp, đậu phộng).

// Headings, tabs and greetings.
const VI_UI = {
  'Good morning': 'Chào buổi sáng',
  'Good afternoon': 'Chào buổi chiều',
  'Good evening': 'Chào buổi tối',
  'Shopping list': 'Danh sách mua sắm',
  Shopping: 'Mua sắm',
  'Chores today': 'Việc nhà hôm nay',
  Chores: 'Việc nhà',
  Today: 'Hôm nay',
  Tomorrow: 'Ngày mai',
  'Before bed': 'Trước khi đi ngủ',
  'Coming up': 'Sắp tới',
  Home: 'Nhà',
  Week: 'Tuần',
  Calendar: 'Lịch',
  Watch: 'Xem',
  Find: 'Tìm',
  'Where is it?': 'Để ở đâu?',
  Photos: 'Hình ảnh',
  More: 'Thêm',
};

// Common shopping list items (lowercase, singular). Items not here show in English only.
const VI_WORDS = {
  // dairy and eggs
  milk: 'sữa', 'whole milk': 'sữa nguyên kem', 'chocolate milk': 'sữa sô-cô-la', 'soy milk': 'sữa đậu nành',
  'almond milk': 'sữa hạnh nhân', 'oat milk': 'sữa yến mạch', 'condensed milk': 'sữa đặc', formula: 'sữa công thức',
  'baby formula': 'sữa công thức', egg: 'trứng', butter: 'bơ', cheese: 'phô mai', 'cream cheese': 'phô mai kem',
  yogurt: 'sữa chua', 'sour cream': 'kem chua', 'heavy cream': 'kem tươi', 'whipped cream': 'kem tươi', 'ice cream': 'kem',
  // bread, rice and noodles
  bread: 'bánh mì', bagel: 'bánh mì vòng', baguette: 'bánh mì', rice: 'gạo', 'jasmine rice': 'gạo thơm',
  'sticky rice': 'gạo nếp', noodle: 'mì', 'rice noodle': 'bún', vermicelli: 'bún', 'pho noodle': 'bánh phở',
  'instant noodle': 'mì gói', ramen: 'mì gói', pasta: 'mì Ý', spaghetti: 'mì Ý', flour: 'bột mì', cereal: 'ngũ cốc',
  oatmeal: 'yến mạch', oat: 'yến mạch', cracker: 'bánh quy giòn', cookie: 'bánh quy', cake: 'bánh kem',
  'rice paper': 'bánh tráng', 'spring roll wrapper': 'bánh tráng', tortilla: 'bánh tortilla',
  // meat, fish and tofu
  meat: 'thịt', chicken: 'thịt gà', 'chicken breast': 'ức gà', 'chicken wing': 'cánh gà', 'chicken thigh': 'đùi gà',
  'chicken leg': 'đùi gà', beef: 'thịt bò', 'ground beef': 'thịt bò xay', steak: 'bít tết', pork: 'thịt heo',
  'ground pork': 'thịt heo xay', 'pork belly': 'thịt ba rọi', rib: 'sườn', 'pork rib': 'sườn heo', bacon: 'thịt xông khói',
  ham: 'giăm bông', sausage: 'xúc xích', 'hot dog': 'xúc xích', turkey: 'gà tây', 'lunch meat': 'thịt nguội',
  meatball: 'thịt viên', fish: 'cá', salmon: 'cá hồi', tuna: 'cá ngừ', 'canned tuna': 'cá ngừ hộp', shrimp: 'tôm',
  crab: 'cua', squid: 'mực', tofu: 'đậu hũ', duck: 'vịt', lamb: 'thịt cừu',
  // vegetables and herbs
  vegetable: 'rau củ', veggie: 'rau củ', lettuce: 'xà lách', salad: 'rau trộn', spinach: 'cải bó xôi', cabbage: 'bắp cải',
  'bok choy': 'cải thìa', broccoli: 'bông cải xanh', cauliflower: 'bông cải trắng', carrot: 'cà rốt', potato: 'khoai tây',
  'sweet potato': 'khoai lang', onion: 'hành tây', 'green onion': 'hành lá', scallion: 'hành lá', shallot: 'hành tím',
  garlic: 'tỏi', ginger: 'gừng', tomato: 'cà chua', cucumber: 'dưa leo', 'bell pepper': 'ớt chuông', chili: 'ớt',
  'chili pepper': 'ớt', corn: 'bắp', mushroom: 'nấm', eggplant: 'cà tím', zucchini: 'bí ngòi', pumpkin: 'bí đỏ',
  squash: 'bí', celery: 'cần tây', 'green bean': 'đậu que', pea: 'đậu Hà Lan', 'bean sprout': 'giá', cilantro: 'ngò',
  basil: 'húng quế', 'thai basil': 'rau quế', mint: 'bạc hà', lemongrass: 'sả', herb: 'rau thơm', avocado: 'bơ',
  asparagus: 'măng tây', 'bamboo shoot': 'măng', okra: 'đậu bắp', radish: 'củ cải', 'daikon': 'củ cải trắng',
  // fruit
  fruit: 'trái cây', apple: 'táo', banana: 'chuối', orange: 'cam', mandarin: 'quýt', tangerine: 'quýt', clementine: 'quýt',
  grape: 'nho', strawberry: 'dâu tây', blueberry: 'việt quất', watermelon: 'dưa hấu', mango: 'xoài', pineapple: 'thơm',
  papaya: 'đu đủ', lemon: 'chanh vàng', lime: 'chanh', peach: 'đào', pear: 'lê', cherry: 'anh đào', coconut: 'dừa',
  'dragon fruit': 'thanh long', lychee: 'vải', longan: 'nhãn', durian: 'sầu riêng', jackfruit: 'mít', guava: 'ổi',
  persimmon: 'hồng', pomegranate: 'lựu', plum: 'mận', grapefruit: 'bưởi', pomelo: 'bưởi', melon: 'dưa lưới',
  cantaloupe: 'dưa lưới', raisin: 'nho khô', kiwi: 'kiwi',
  // pantry
  sugar: 'đường', salt: 'muối', pepper: 'tiêu', 'black pepper': 'tiêu', oil: 'dầu ăn', 'cooking oil': 'dầu ăn',
  'olive oil': 'dầu ô liu', 'sesame oil': 'dầu mè', vinegar: 'giấm', 'soy sauce': 'nước tương', 'fish sauce': 'nước mắm',
  'oyster sauce': 'dầu hào', 'hoisin sauce': 'tương đen', sriracha: 'tương ớt', 'hot sauce': 'tương ớt', ketchup: 'tương cà',
  mayo: 'sốt mayonnaise', mayonnaise: 'sốt mayonnaise', mustard: 'mù tạt', honey: 'mật ong', jam: 'mứt',
  'peanut butter': 'bơ đậu phộng', chocolate: 'sô-cô-la', candy: 'kẹo', chip: 'khoai tây chiên', popcorn: 'bắp rang',
  nut: 'hạt', peanut: 'đậu phộng', almond: 'hạnh nhân', cashew: 'hạt điều', bean: 'đậu', soup: 'súp', broth: 'nước dùng',
  'chicken broth': 'nước dùng gà', cornstarch: 'bột bắp', 'tapioca starch': 'bột năng', 'baking powder': 'bột nở',
  seaweed: 'rong biển', 'sesame seed': 'hạt mè', snack: 'đồ ăn vặt',
  // drinks
  coffee: 'cà phê', tea: 'trà', 'green tea': 'trà xanh', juice: 'nước ép', 'orange juice': 'nước cam',
  'apple juice': 'nước táo', water: 'nước', 'bottled water': 'nước suối', 'sparkling water': 'nước có ga',
  'coconut water': 'nước dừa', soda: 'nước ngọt', beer: 'bia', wine: 'rượu vang',
  // frozen
  pizza: 'pizza', 'frozen pizza': 'pizza đông lạnh', dumpling: 'sủi cảo', ice: 'đá', 'frozen vegetable': 'rau củ đông lạnh',
  // household
  'paper towel': 'giấy lau tay', 'toilet paper': 'giấy vệ sinh', tissue: 'khăn giấy', napkin: 'khăn giấy ăn',
  'dish soap': 'nước rửa chén', 'dishwasher detergent': 'nước rửa chén cho máy', 'laundry detergent': 'nước giặt',
  detergent: 'nước giặt', 'fabric softener': 'nước xả vải', 'trash bag': 'túi rác', 'garbage bag': 'túi rác',
  bleach: 'thuốc tẩy', sponge: 'miếng rửa chén', soap: 'xà bông', 'hand soap': 'xà bông rửa tay', shampoo: 'dầu gội',
  conditioner: 'dầu xả', toothpaste: 'kem đánh răng', toothbrush: 'bàn chải đánh răng', floss: 'chỉ nha khoa',
  deodorant: 'lăn khử mùi', lotion: 'kem dưỡng da', sunscreen: 'kem chống nắng', battery: 'pin', 'light bulb': 'bóng đèn',
  'aluminum foil': 'giấy bạc', foil: 'giấy bạc', 'plastic wrap': 'màng bọc thực phẩm', 'ziploc bag': 'túi zip',
  'cotton swab': 'tăm bông', 'band-aid': 'băng cá nhân', bandage: 'băng cá nhân', medicine: 'thuốc', vitamin: 'vitamin',
  candle: 'nến', 'birthday candle': 'nến sinh nhật', flower: 'hoa',
  // baby and pets
  diaper: 'tã', wipe: 'khăn ướt', 'baby wipe': 'khăn ướt', 'baby food': 'đồ ăn dặm', pacifier: 'núm vú giả',
  'baby bottle': 'bình sữa', 'cat food': 'thức ăn cho mèo', 'dog food': 'thức ăn cho chó', 'cat litter': 'cát vệ sinh cho mèo',
  litter: 'cát vệ sinh cho mèo',
};

let BILINGUAL = false;
function setBilingual(on) {
  BILINGUAL = !!on;
  document.body.classList.toggle('bilingual', BILINGUAL);
}

// A heading or label with its Vietnamese underneath (hidden unless Vietnamese is on).
function bi(en, vi = VI_UI[en]) {
  return vi ? [en, el('span', { class: 'vi', lang: 'vi' }, vi)] : en;
}
// "Tomorrow · Wednesday" / "Ngày mai · Thứ Tư"
const biTomorrow = (d) => bi(`Tomorrow · ${d.toLocaleDateString([], { weekday: 'long' })}`,
  `Ngày mai · ${d.toLocaleDateString('vi-VN', { weekday: 'long' })}`);

// "Thứ Sáu, ngày 4 tháng 12"
const viDate = (d) => `${d.toLocaleDateString('vi-VN', { weekday: 'long' })}, ngày ${d.getDate()} tháng ${d.getMonth() + 1}`;

// The Vietnamese for a shopping list item, or null. Takes "2 Eggs", "bananas", "Milk!" and so on.
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
function viWord(text) {
  let t = String(text).toLowerCase().normalize('NFC').replace(/[!.,;:()]+/g, ' ').replace(/\s+/g, ' ').trim();
  if (/[àáảãạăằắẳẵặâầấẩẫậđèéẻẽẹêềếểễệìíỉĩịòóỏõọôồốổỗộơờớởỡợùúủũụưừứửữựỳýỷỹỵ]/.test(t)) return null; // already Vietnamese
  t = t.replace(/^(\d+\s*(x\s*)?)?((lbs?|pounds?|oz|gallons?|cartons?|bags?|boxes?|packs?|cans?|bottles?|jars?|dozen|a|an|some)\s+)*(of\s+)?/, '')
    .replace(/\s*x?\s*\d+$/, '').trim();
  for (const k of [t, t.replace(/ies$/, 'y'), t.replace(/(oes|ches|shes|sses|xes)$/, (m) => m.slice(0, -2)), t.replace(/s$/, '')]) {
    if (VI_WORDS[k]) return cap(VI_WORDS[k]);
  }
  return null;
}
// An item's name with its Vietnamese beside it, for lists.
function itemNodes(text) {
  const v = BILINGUAL && viWord(text);
  return v ? [text, el('span', { class: 'vi vi-item', lang: 'vi' }, v)] : text;
}
// The same as plain text, for one-line summaries: "Milk (Sữa) · Eggs (Trứng)".
function itemText(text) {
  const v = BILINGUAL && viWord(text);
  return v ? `${text} (${v})` : text;
}
