const humic = 'humic-and-amino-acid';
const amino = 'amino-acid-vitamins';
const groundnutFungicide = 'mancozeb-63-carbendazim-12-wp';
const pendiwirt = 'pendiwirt-extra-herbicides';

export const cropGuides = {
  groundnut: {
    overview: ['Groundnut is an oilseed legume that forms its pods below ground. Tell us whether the crop is flowering, pegging or filling pods.', 'मूंगफली एक तिलहनी दलहनी फसल है जिसकी फलियाँ ज़मीन के नीचे बनती हैं। बताएं कि फसल में फूल, पेग या भरती हुई फलियाँ हैं।', 'મગફળી તેલીબિયાંવાળો કઠોળ પાક છે, જેની શીંગો જમીનની નીચે બને છે. પાકમાં ફૂલ, સૂયા કે ભરાતી શીંગો છે તે જણાવો.'],
    products: [groundnutFungicide],
  },
  til: {
    overview: ['Til, or sesame, is an oilseed crop. For a nutrition enquiry, note whether the plants are still growing leaves, flowering or forming capsules.', 'तिल एक तिलहनी फसल है। पोषण की पूछताछ के लिए बताएं कि फसल में पत्तियाँ, फूल या फलियाँ बन रही हैं।', 'તલ તેલીબિયાંનો પાક છે. પોષણ અંગે પૂછતી વખતે પાકમાં પાંદડાં, ફૂલ કે ડોડવા બનતા હોય તે જણાવો.'],
    products: [humic],
  },
  castor: {
    overview: ['Castor is an oilseed crop. Note whether the plants are establishing or forming seed clusters, and whether the field is irrigated or rainfed.', 'अरंडी एक तिलहनी फसल है। बताएं कि पौधे जम रहे हैं या बीज के गुच्छे बन रहे हैं, और खेत सिंचित है या वर्षा पर निर्भर है।', 'દિવેલા તેલીબિયાંનો પાક છે. છોડ ઊગી રહ્યા છે કે બીજના ઝૂમખાં બની રહ્યાં છે અને ખેતર સિંચિત છે કે વરસાદ આધારિત છે તે જણાવો.'],
    products: [humic],
  },
  bajra: {
    overview: ['Bajra, or pearl millet, is grown for grain and fodder. Tell us which you grow it for and whether the plants are tillering or forming heads.', 'बाजरा अनाज और चारे के लिए उगाया जाता है। बताएं कि फसल किस उद्देश्य के लिए है और कल्ले या बालियाँ बन रही हैं।', 'બાજરી અનાજ અને ચારા માટે ઉગાડાય છે. પાકનો હેતુ અને છોડમાં ફૂટ કે ડૂંડાં આવી રહ્યાં છે તે જણાવો.'],
    products: [amino],
  },
  cotton: {
    overview: ['Cotton produces fibre in bolls. For a crop protection enquiry, describe what you see in the field and whether the crop is at the leaf, flowering or boll stage.', 'कपास के टिंडों में रेशा बनता है। फसल सुरक्षा की पूछताछ में खेत के लक्षण और पत्ती, फूल या टिंडे की अवस्था बताएं।', 'કપાસના જીંડવામાં રેસા બને છે. પાક સંરક્ષણની પૂછપરછમાં ખેતરમાં દેખાતાં લક્ષણો અને પાંદડાં, ફૂલ કે જીંડવાની અવસ્થા જણાવો.'],
    products: ['buprofezin-25-sc', pendiwirt],
  },
  mag: {
    overview: ['Mag, or green gram, is a pulse harvested for its seeds. Mention whether the plants are at the leaf, flowering or pod stage.', 'मूंग एक दलहनी फसल है जिसके दाने काटे जाते हैं। बताएं कि फसल पत्ती, फूल या फली की अवस्था में है।', 'મગ દાણા માટે ઉગાડાતો કઠોળ પાક છે. પાક પાંદડાં, ફૂલ કે શીંગની અવસ્થામાં છે તે જણાવો.'],
    products: [amino],
  },
  udad: {
    overview: ['Udad, or black gram, is a pulse used for dal. Tell us the crop stage and when you first noticed any changes in the leaves or pods.', 'उड़द दाल के लिए उगाई जाने वाली फसल है। फसल की अवस्था और पत्तियों या फलियों में बदलाव पहली बार कब दिखा, यह बताएं।', 'અડદ દાળ માટે ઉગાડાતો કઠોળ પાક છે. પાકનો તબક્કો અને પાંદડાં કે શીંગોમાં ફેરફાર પહેલી વાર ક્યારે દેખાયો તે જણાવો.'],
    products: [amino],
  },
  chodi: {
    overview: ['Chodi, or cowpea, can be grown for tender pods or dry grain. Tell us which you grow it for and whether it has started flowering.', 'चोड़ी, या लोबिया, हरी फलियों या सूखे दानों के लिए उगाई जाती है। बताएं कि आप इसे किस लिए उगा रहे हैं और फूल शुरू हुए हैं या नहीं।', 'ચોળી લીલી શીંગો કે સૂકા દાણા માટે ઉગાડાય છે. પાકનો હેતુ અને ફૂલ આવવાનું શરૂ થયું છે કે નહીં તે જણાવો.'],
    products: [amino],
  },
  tuver: {
    overview: ['Tuver, or pigeon pea, is a pulse typically grown for dal. Let us know whether it is flowering or setting pods and if it is grown with another crop.', 'तुवर, या अरहर, आमतौर पर दाल के लिए उगाई जाती है। बताएं कि फूल या फलियाँ आ रही हैं और क्या साथ में कोई अन्य फसल है।', 'તુવેર સામાન્ય રીતે દાળ માટે ઉગાડાય છે. ફૂલ કે શીંગો આવી રહ્યાં છે અને સાથે બીજો પાક છે કે નહીં તે જણાવો.'],
    products: [humic],
  },
  wheat: {
    overview: ['Wheat is a cereal crop that develops grain in ears. Share whether it is tillering, forming heads or filling grain, along with any soil-test results.', 'गेहूँ एक अनाज की फसल है जिसमें दाने बालियों में भरते हैं। कल्ले, बालियाँ या दाने भरने की अवस्था और मिट्टी की जाँच के नतीजे बताएं।', 'ઘઉં ધાન્ય પાક છે જેના દાણા ડૂંડામાં ભરાય છે. ફૂટ, ડૂંડાં કે દાણા ભરાવાની અવસ્થા અને જમીન પરીક્ષણની માહિતી જણાવો.'],
    products: [humic, 'dragon-insecticide'],
  },
  chana: {
    overview: ['Chana, or chickpea, is a pulse harvested for its seeds. Tell us if you grow desi or kabuli chickpea and share the crop stage.', 'चना दानों के लिए उगाई जाने वाली दलहनी फसल है। बताएं कि चना देसी है या काबुली और फसल किस अवस्था में है।', 'ચણા દાણા માટે ઉગાડાતો કઠોળ પાક છે. દેશી કે કાબુલી ચણા અને પાકનો તબક્કો જણાવો.'],
    products: [humic],
  },
  geera: {
    overview: ['Geera, or cumin, is a spice grown for its aromatic seeds. Mention whether the crop is at the leaf, flowering or seed-forming stage.', 'जीरा सुगंधित बीजों के लिए उगाया जाने वाला मसाला है। बताएं कि फसल पत्ती, फूल या बीज बनने की अवस्था में है।', 'જીરું સુગંધિત બીજ માટે ઉગાડાતો મસાલા પાક છે. પાક પાંદડાં, ફૂલ કે બીજ બનવાની અવસ્થામાં છે તે જણાવો.'],
    products: [amino],
  },
  garlic: {
    overview: ['Garlic is a bulb crop planted from cloves. For a nutrition enquiry, share whether the crop is still producing leaves or forming bulbs.', 'लहसुन एक कंद वाली फसल है जिसे कलियों से लगाया जाता है। पोषण की पूछताछ में बताएं कि पत्तियाँ बढ़ रही हैं या कंद बन रहे हैं।', 'લસણ કળીમાંથી ઉગાડાતો ગાંઠવાળો પાક છે. પોષણની પૂછપરછમાં પાંદડાં વધી રહ્યાં છે કે ગાંઠ બંધાઈ રહી છે તે જણાવો.'],
    products: ['double-upaj'],
  },
  onion: {
    overview: ['Onion is a vegetable grown for its bulb. Tell us whether the crop was direct-sown or transplanted and whether the bulbs have started forming.', 'प्याज कंद के लिए उगाई जाने वाली सब्ज़ी है। बताएं कि सीधी बुवाई की गई थी या रोपाई, और कंद बनने शुरू हुए हैं या नहीं।', 'ડુંગળી ગાંઠ માટે ઉગાડાતો શાકભાજી પાક છે. સીધી વાવણી કરી હતી કે રોપણી અને ગાંઠ બંધાવાની શરૂઆત થઈ છે કે નહીં તે જણાવો.'],
    products: [pendiwirt, 'double-upaj'],
  },
  'summer-groundnut': {
    overview: ['Summer groundnut is groundnut grown in the summer season. Include your irrigation schedule and tell us whether the crop is flowering, pegging or filling pods.', 'ग्रीष्मकालीन मूंगफली गर्मी के मौसम में उगाई जाती है। सिंचाई की जानकारी और फूल, पेग या फली भरने की अवस्था बताएं।', 'ઉનાળુ મગફળી ઉનાળાની ઋતુમાં ઉગાડાય છે. સિંચાઈની માહિતી અને ફૂલ, સૂયા કે શીંગ ભરાવાની અવસ્થા જણાવો.'],
    products: [groundnutFungicide],
  },
};

export const cropProductNotes = {
  [humic]: ['A general plant nutrition input to ask about for your soil and crop stage.', 'अपनी मिट्टी और फसल की अवस्था के लिए इस सामान्य पौध पोषण उत्पाद के बारे में पूछें।', 'તમારી જમીન અને પાકના તબક્કા માટે આ સામાન્ય છોડ પોષણ ઉત્પાદન વિશે પૂછો.'],
  [amino]: ['A general crop nutrition option to discuss for your crop stage.', 'अपनी फसल की अवस्था के लिए इस सामान्य पोषण विकल्प पर बात करें।', 'તમારા પાકની અવસ્થા માટે આ સામાન્ય પોષણ વિકલ્પ વિશે પૂછો.'],
  [groundnutFungicide]: ['This formulation is listed for groundnut leaf spot and rust.', 'यह फॉर्मूलेशन मूंगफली के पत्ती धब्बा और रतुआ रोगों के लिए सूचीबद्ध है।', 'આ ફોર્મ્યુલેશન મગફળીના પાનનાં ટપકાં અને ગેરુ માટે સૂચિબદ્ધ છે.'],
  'buprofezin-25-sc': ['This formulation is listed for certain sucking pests in cotton.', 'यह फॉर्मूलेशन कपास के कुछ रस चूसने वाले कीटों के लिए सूचीबद्ध है।', 'આ ફોર્મ્યુલેશન કપાસની કેટલીક ચૂસિયા જીવાતો માટે સૂચિબદ્ધ છે.'],
  [pendiwirt]: ['This formulation is listed for certain annual grasses and broadleaf weeds.', 'यह फॉर्मूलेशन कुछ वार्षिक घासों और चौड़ी पत्ती वाले खरपतवारों के लिए सूचीबद्ध है।', 'આ ફોર્મ્યુલેશન અમુક વાર્ષિક ઘાસ અને પહોળાં પાનવાળા નીંદણ માટે સૂચિબદ્ધ છે.'],
  'dragon-insecticide': ['The Landwirt catalog lists wheat among this product’s target crops.', 'लैंडविर्ट की उत्पाद सूची में गेहूँ इस उत्पाद की लक्षित फसलों में शामिल है।', 'લેન્ડવિર્ટની ઉત્પાદન સૂચિમાં ઘઉં આ ઉત્પાદનના લક્ષિત પાકોમાં છે.'],
  'double-upaj': ['The Landwirt catalog lists vegetables. Ask about your specific bulb crop.', 'लैंडविर्ट की सूची में सब्ज़ियाँ हैं। अपनी विशेष कंद वाली फसल के बारे में पूछें।', 'લેન્ડવિર્ટની સૂચિમાં શાકભાજી છે. તમારા ચોક્કસ ગાંઠવાળા પાક વિશે પૂછો.'],
};

export const formulationReferences = {
  [groundnutFungicide]: 'https://ppqs.gov.in/sites/default/files/carbendazim_12_mancozeb_63_wp93fupl_limited_1.pdf',
  'buprofezin-25-sc': 'https://ppqs.gov.in/sites/default/files/buprofezin_25_sc93frallis_india_limited_1.pdf',
  [pendiwirt]: 'https://ppqs.gov.in/sites/default/files/pendimethalin_38.7_cs93fupl_limited_1.pdf',
};
