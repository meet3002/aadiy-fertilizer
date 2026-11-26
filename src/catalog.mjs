export const email = 'info@aadiyfertilizer.com';
export const phone = '+91 99989 77036';
export const phoneLink = 'tel:+919998977036';
export const office = 'Office 203, Nakshatra 7, Raiya Road, Rajkot, Gujarat 360005';
export const plant = 'Plot 8, opposite The Black Stone Hotel, Sokhada, Rajkot, Gujarat 360003';

const item = (id, name, grade = '', specs = {}) => ({ id, name, grade, specs });
const category = (id, legacy, icon, theme, name, description, products) =>
  ({ id, legacy, icon, theme, name, description, products });

export const categories = [
  category('soil-application', 'SOILAPPLICATION.html', 'grass', 'olive',
    ['Soil Application', 'मृदा अनुप्रयोग', 'જમીન માટેનાં ખાતર'],
    ['Zinc and sulphur products for soil application.', 'मिट्टी में देने के लिए जिंक और सल्फर उत्पाद।', 'જમીનમાં આપવા માટે ઝિંક અને સલ્ફર ઉત્પાદનો.'], [
      item('aadiy-suvarn-zinc', 'Aadiy Suvarn Zinc', 'Zn 5%', { Zinc: '5%', Iron: '2%', Manganese: '0.5%', Copper: '0.2%', Boron: '0.5%' }),
      item('sulphur-fada', 'Sulphur 90% Fada', 'S 90%'),
      item('aadiy-s-90', 'Aadiy S-90', 'S 90%', { Sulphur: '90% minimum' }),
    ]),
  category('water-soluble', 'Water Soluble Fertilizer.html', 'water_drop', 'blue',
    ['100% Water Soluble Fertilizer', '100% जल में घुलनशील उर्वरक', '100% પાણીમાં દ્રાવ્ય ખાતર'],
    ['Water-soluble NPK grades and individual nutrients.', 'जल में घुलनशील एनपीके ग्रेड और अलग-अलग पोषक तत्व।', 'પાણીમાં દ્રાવ્ય એનપીકે ગ્રેડ અને અલગ પોષક તત્ત્વો.'], [
      item('npk-19-19-19', 'NPK 19:19:19', '19:19:19', { 'Nitrogen (N)': '19% minimum', 'Phosphate (P₂O₅)': '19% minimum', 'Potash (K₂O)': '19% minimum' }),
      item('npk-00-52-34', 'NPK 00:52:34', '00:52:34'),
      item('npk-00-00-50', 'NPK 00:00:50', '00:00:50'),
      item('npk-13-00-45', 'NPK 13:00:45', '13:00:45'),
      item('npk-13-40-13', 'NPK 13:40:13', '13:40:13'),
      item('npk-12-61-00', 'NPK 12:61:00', '12:61:00'),
      item('boron-20', 'Boron 20%', 'B 20%'),
      item('calcium-nitrate', 'Calcium Nitrate', 'Ca'),
      item('boronated-calcium-nitrate', 'Boronated Calcium Nitrate', 'Ca + B'),
      item('potassium-schoenite', 'Potassium Schoenite', 'K'),
    ]),
  category('liquid-suspension', 'Liquid and suspension fertilizer.html', 'experiment', 'gold',
    ['Liquid & Suspension Fertilizer', 'तरल और सस्पेंशन उर्वरक', 'પ્રવાહી અને સસ્પેન્શન ખાતર'],
    ['Liquid and suspension products for crop nutrition.', 'फसल पोषण के लिए तरल और सस्पेंशन उत्पाद।', 'પાક પોષણ માટે પ્રવાહી અને સસ્પેન્શન ઉત્પાદનો.'], [
      item('npk-11-11-08', 'NPK 11:11:08', '11:11:08'),
      item('cal-born', 'Cal-Born', 'Ca + B', { Calcium: '14% minimum', Boron: '1.5% minimum' }),
      item('power-boost', 'Power Boost'),
      item('flash', 'Flash'),
      item('doctor-zinc', 'Doctor Zinc'),
      item('grow-more', 'Grow More'),
      item('crown', 'Crown'),
      item('magnum', 'Magnum'),
      item('power-plus', 'Power Plus'),
      item('orthophosphoric-acid', 'Orthophosphoric Acid'),
    ]),
  category('edta', 'EDTA.html', 'science', 'plum',
    ['EDTA', 'ईडीटीए', 'ઈડીટીએ'],
    ['Chelated nutrient grades including iron, zinc and copper.', 'आयरन, जिंक और कॉपर सहित चीलेटेड पोषक ग्रेड।', 'આયર્ન, ઝિંક અને કોપર સહિતના ચીલેટેડ પોષક ગ્રેડ.'], [
      item('fe-12-edta', 'Fe 12% EDTA', 'Fe 12%', { Iron: '12% minimum' }),
      item('zn-12-edta', 'Zn 12% EDTA', 'Zn 12%', { Zinc: '12% minimum' }),
      item('ca-09-edta', 'Ca 09% EDTA', 'Ca 9%', { Calcium: '9% minimum' }),
      item('cu-12-edta', 'Cu 12% EDTA', 'Cu 12%'),
      item('ca-b-edta', 'Ca 6% + B 5.5% EDTA', 'Ca + B', { Calcium: '6% minimum', Boron: '5.5% minimum' }),
      item('micoraza', 'Micoraza'),
    ]),
  category('mixed-micronutrients', 'MIXMICRONUTRIENT.html', 'biotech', 'terra',
    ['Mixed Micronutrients', 'मिश्रित सूक्ष्म पोषक तत्व', 'મિશ્ર સૂક્ષ્મ પોષક તત્ત્વો'],
    ['Blends containing a mix of essential micronutrients.', 'आवश्यक सूक्ष्म पोषक तत्वों वाले मिश्रण।', 'જરૂરી સૂક્ષ્મ પોષક તત્ત્વો ધરાવતા મિશ્રણો.'], [
      item('grow-more', 'Grow More'),
      item('nutri-pro-g3', 'Nutri Pro G-3', 'G-3', { Zinc: '8%', Iron: '2%', Manganese: '0.5%', Copper: '0.5%', Boron: '0.5%' }),
      item('nutri-gen-g2', 'Nutri Gen G-2', 'G-2', { Zinc: '4%', Iron: '6%', Manganese: '1%', Copper: '0.3%', Boron: '0.5%' }),
      item('nutri-max-g4', 'Nutri Max G-4 EDTA', 'G-4', { Zinc: '6%', Iron: '4%', Manganese: '1%', Copper: '0.5%', Boron: '0.5%' }),
    ]),
  category('sulphur-based', 'Sulfideshop.html', 'grid_view', 'gold',
    ['Sulfide-based Fertilizer', 'सल्फाइड-आधारित उर्वरक', 'સલ્ફાઇડ આધારિત ખાતર'],
    ['Sulphur products and magnesium, iron and zinc sulphates.', 'सल्फर उत्पाद और मैग्नीशियम, आयरन व जिंक सल्फेट।', 'સલ્ફર ઉત્પાદનો અને મેગ્નેશિયમ, આયર્ન અને ઝિંક સલ્ફેટ.'], [
      item('magnesium-sulphate', 'Magnesium Sulphate', 'Mg'),
      item('sulphur-fada', 'Sulphur 90% Fada', 'S 90%'),
      item('ferrous-sulphate', 'Ferrous Sulphate', 'Fe'),
      item('zinc-sulphate', 'Zinc Sulphate Monohydrate', 'Zn'),
    ]),
  category('plant-growth-regulators', 'PGR.html', 'spa', 'blue',
    ['Plant Growth Regulators', 'पौध वृद्धि नियामक', 'છોડ વૃદ્ધિ નિયામકો'],
    ['The plant growth regulator range, including Potassium Humate.', 'पोटैशियम ह्यूमेट सहित पौध वृद्धि नियामक श्रेणी।', 'પોટેશિયમ હ્યુમેટ સહિતના છોડ વૃદ્ધિ નિયામકો.'], [
      item('potassium-humate', 'Potassium Humate 98%', '98%'),
    ]),
  category('biofertilizer', 'biofertilizer.html', 'eco', 'olive',
    ['Biofertilizer', 'जैव उर्वरक', 'જૈવિક ખાતર'],
    ['Micoraza biofertilizer in standard and granule formats.', 'मानक और दानेदार स्वरूप में मिकोराज़ा जैव उर्वरक।', 'સામાન્ય અને દાણાદાર સ્વરૂપમાં મિકોરાઝા જૈવિક ખાતર.'], [
      item('micoraza', 'Micoraza'),
      item('micoraza-granules', 'Micoraza Granules', '16 kg', { 'Pack size': '16 kg' }),
    ]),
];

export const crops = [
  ['peanut', 'Peanut', 'मूंगफली', 'મગફળી'],
  ['cotton', 'Cotton', 'कपास', 'કપાસ'],
  ['potato', 'Potato', 'आलू', 'બટાકા'],
  ['maize', 'Maize', 'मक्का', 'મકાઈ'],
  ['banana', 'Banana', 'केला', 'કેળા'],
  ['pomegranate', 'Pomegranate', 'अनार', 'દાડમ'],
];

export const categoryUrl = ({ id }) => `categories/${id}.html`;
export const productUrl = (family, product) => `products/${family.id}/${product.id}.html`;

export function contactUrl(product, crop) {
  const params = new URLSearchParams();
  if (product) params.set('product', product);
  if (crop) params.set('crop', crop);
  return `contact.html${params.size ? `?${params}` : ''}`;
}
