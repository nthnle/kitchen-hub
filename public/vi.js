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
  // "Guava juice" → "Nước ép ổi", for any fruit on the list.
  const juice = t.match(/^(.+) juice$/);
  const fruit = juice && viWord(juice[1]);
  return fruit ? `Nước ép ${fruit.toLowerCase()}` : null;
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

// Common chores, matched on the whole name (lowercase, without "the", "your" or a trailing "!").
const VI_CHORES = {
  'make bed': 'Dọn giường', 'make my bed': 'Dọn giường', 'brush teeth': 'Đánh răng', 'take a bath': 'Tắm', bath: 'Tắm',
  'take a shower': 'Tắm', shower: 'Tắm', 'get dressed': 'Thay đồ', 'comb hair': 'Chải tóc', 'wash hands': 'Rửa tay',
  homework: 'Làm bài tập', 'do homework': 'Làm bài tập', reading: 'Đọc sách', read: 'Đọc sách', 'read a book': 'Đọc sách',
  'practice piano': 'Tập đàn piano', piano: 'Tập đàn piano', 'pack backpack': 'Soạn cặp', 'pack bag': 'Soạn cặp',
  'pack lunch': 'Chuẩn bị đồ ăn trưa', 'clean room': 'Dọn phòng', 'clean up room': 'Dọn phòng', 'tidy room': 'Dọn phòng',
  'pick up toys': 'Dọn đồ chơi', 'put away toys': 'Cất đồ chơi', 'clean up toys': 'Dọn đồ chơi',
  'set table': 'Dọn bàn ăn', 'clear table': 'Dọn bàn sau khi ăn', 'wipe table': 'Lau bàn', 'do dishes': 'Rửa chén',
  'wash dishes': 'Rửa chén', dishes: 'Rửa chén', 'load dishwasher': 'Xếp chén vào máy', 'unload dishwasher': 'Lấy chén ra khỏi máy',
  'empty dishwasher': 'Lấy chén ra khỏi máy', 'take out trash': 'Đổ rác', 'take out garbage': 'Đổ rác', trash: 'Đổ rác',
  'take out recycling': 'Đổ rác tái chế', recycling: 'Đổ rác tái chế', 'trash cans out': 'Đem thùng rác ra', 'bring in trash cans': 'Đem thùng rác vào',
  laundry: 'Giặt đồ', 'do laundry': 'Giặt đồ', 'fold laundry': 'Xếp quần áo', 'fold clothes': 'Xếp quần áo',
  'put away laundry': 'Cất quần áo', 'put away clothes': 'Cất quần áo', 'dirty clothes in hamper': 'Bỏ đồ dơ vào giỏ',
  vacuum: 'Hút bụi', vacuuming: 'Hút bụi', sweep: 'Quét nhà', 'sweep floor': 'Quét nhà', mop: 'Lau nhà', 'mop floor': 'Lau nhà',
  dust: 'Lau bụi', dusting: 'Lau bụi', 'clean bathroom': 'Dọn nhà tắm', 'clean toilet': 'Chùi bồn cầu', 'clean kitchen': 'Dọn bếp',
  'water plants': 'Tưới cây', 'water the garden': 'Tưới vườn', 'water garden': 'Tưới vườn', 'mow lawn': 'Cắt cỏ', 'mow grass': 'Cắt cỏ',
  'rake leaves': 'Cào lá', 'feed dog': 'Cho chó ăn', 'feed cat': 'Cho mèo ăn', 'feed fish': 'Cho cá ăn', 'feed pets': 'Cho thú cưng ăn',
  'walk dog': 'Dắt chó đi dạo', 'clean litter box': 'Dọn cát cho mèo', 'get mail': 'Lấy thư', 'check mail': 'Lấy thư',
  'make lunch': 'Nấu bữa trưa', 'make dinner': 'Nấu bữa tối', 'cook dinner': 'Nấu bữa tối', groceries: 'Đi chợ',
  'grocery shopping': 'Đi chợ', 'wash car': 'Rửa xe', 'change sheets': 'Thay ga giường', 'take vitamins': 'Uống vitamin',
  'take medicine': 'Uống thuốc', 'go to bed': 'Đi ngủ', bedtime: 'Đi ngủ', 'say thank you': 'Nói cảm ơn', 'help cook': 'Phụ nấu ăn',
};
function viChore(text) {
  const t = String(text).toLowerCase().normalize('NFC').replace(/[!.]+$/, '').replace(/\b(the|your|my)\s+/g, '').replace(/\s+/g, ' ').trim();
  return VI_CHORES[t] || VI_CHORES[t.replace(/s$/, '')] || null;
}
const choreNodes = (text) => {
  const v = BILINGUAL && viChore(text);
  return v ? [text, el('span', { class: 'vi vi-item', lang: 'vi' }, v)] : text;
};

// Weekdays as Vietnamese calendars write them: CN, T2 … T7.
const VI_DAYS = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
const viDay = (i) => (BILINGUAL ? el('span', { class: 'vi vi-item', lang: 'vi' }, VI_DAYS[i]) : null);

// Holidays (by the kind in holidays.js): their name, and the greeting on the day.
const VI_HOLIDAYS = {
  newyear: ['Năm Mới', 'Chúc Mừng Năm Mới'], lunar: ['Tết', null], valentine: ['Lễ Tình Nhân', 'Chúc Mừng Lễ Tình Nhân'],
  easter: ['Lễ Phục Sinh', 'Chúc Mừng Lễ Phục Sinh'], july4: ['Ngày Độc Lập', 'Chúc Mừng Ngày Độc Lập'],
  halloween: ['Halloween', 'Chúc Mừng Halloween'], autumn: ['Lễ Tạ Ơn', 'Chúc Mừng Lễ Tạ Ơn'], christmas: ['Giáng Sinh', 'Chúc Mừng Giáng Sinh'],
};
const viHolidayName = (h) => (BILINGUAL && h && VI_HOLIDAYS[h.kind] ? el('span', { class: 'vi vi-item', lang: 'vi' }, VI_HOLIDAYS[h.kind][0]) : null);
const viHolidayGreeting = (h) => (BILINGUAL && h && VI_HOLIDAYS[h.kind] && VI_HOLIDAYS[h.kind][1]) || null;

// Weather words, by the kind wxKind() gives.
const VI_WX = { sun: 'Nắng', moon: 'Trời quang', partly: 'Có mây', cloud: 'Nhiều mây', rain: 'Mưa', storm: 'Giông bão', snow: 'Tuyết', fog: 'Sương mù' };
// "9 giờ tối"
function viHour(d) {
  const h = d.getHours();
  return `${h % 12 || 12} giờ ${h < 11 ? 'sáng' : h < 13 ? 'trưa' : h < 18 ? 'chiều' : 'tối'}`;
}
