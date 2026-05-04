// Product image mapping utility - Real Images Version
export const getProductImage = (productName) => {
  const name = productName.toLowerCase();
  
  // Electronics - Real product images
  if (name.includes('phone') || name.includes('smartphone') || name.includes('mobile')) {
    return 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=300&fit=crop&auto=format';
  }
  if (name.includes('laptop') || name.includes('notebook') || name.includes('computer')) {
    return 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&h=300&fit=crop&auto=format';
  }
  if (name.includes('headphone') || name.includes('earphone') || name.includes('airpod')) {
    return 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop&auto=format';
  }
  if (name.includes('watch') || name.includes('smartwatch') || name.includes('timepiece')) {
    return 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=300&fit=crop&auto=format';
  }
  if (name.includes('tablet') || name.includes('ipad')) {
    return 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400&h=300&fit=crop&auto=format';
  }
  if (name.includes('camera') || name.includes('photo')) {
    return 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400&h=300&fit=crop&auto=format';
  }
  if (name.includes('speaker') || name.includes('audio') || name.includes('sound')) {
    return 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=300&fit=crop&auto=format';
  }
  if (name.includes('mouse') || name.includes('trackpad')) {
    return 'https://images.unsplash.com/photo-1615655988961-35d014da3eb8?w=400&h=300&fit=crop&auto=format';
  }
  if (name.includes('keyboard') || name.includes('keypad')) {
    return 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400&h=300&fit=crop&auto=format';
  }
  if (name.includes('monitor') || name.includes('display') || name.includes('screen')) {
    return 'https://images.unsplash.com/photo-1527443223283-1e2e5b933b1f?w=400&h=300&fit=crop&auto=format';
  }
  if (name.includes('charger') || name.includes('adapter') || name.includes('cable')) {
    return 'https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=400&h=300&fit=crop&auto=format';
  }
  if (name.includes('battery') || name.includes('power')) {
    return 'https://images.unsplash.com/photo-1596576869310-b5f5a8328564?w=400&h=300&fit=crop&auto=format';
  }
  if (name.includes('router') || name.includes('wifi') || name.includes('network')) {
    return 'https://images.unsplash.com/photo-1558494949-ef010cbcc31c?w=400&h=300&fit=crop&auto=format';
  }
  if (name.includes('usb') || name.includes('flash') || name.includes('drive')) {
    return 'https://images.unsplash.com/photo-1592478411213-6153e4ebc07d?w=400&h=300&fit=crop&auto=format';
  }
  
  // Clothing & Accessories - Real fashion images
  if (name.includes('shirt') || name.includes('t-shirt') || name.includes('top')) {
    return 'https://images.unsplash.com/photo-1521572168576-79b9023a39b1?w=400&h=300&fit=crop&auto=format';
  }
  if (name.includes('pants') || name.includes('jeans') || name.includes('trousers')) {
    return 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=300&fit=crop&auto=format';
  }
  if (name.includes('dress') || name.includes('skirt')) {
    return 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=400&h=300&fit=crop&auto=format';
  }
  if (name.includes('shoes') || name.includes('sneakers') || name.includes('boots')) {
    return 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&h=300&fit=crop&auto=format';
  }
  if (name.includes('hat') || name.includes('cap') || name.includes('beanie')) {
    return 'https://images.unsplash.com/photo-1574180546462-cbf692e0c026?w=400&h=300&fit=crop&auto=format';
  }
  if (name.includes('bag') || name.includes('backpack') || name.includes('purse')) {
    return 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=300&fit=crop&auto=format';
  }
  if (name.includes('sunglasses') || name.includes('glasses') || name.includes('spectacles')) {
    return 'https://images.unsplash.com/photo-1511499767150-a48a237f11aa?w=400&h=300&fit=crop&auto=format';
  }
  if (name.includes('jacket') || name.includes('coat') || name.includes('blazer')) {
    return 'https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?w=400&h=300&fit=crop&auto=format';
  }
  if (name.includes('socks') || name.includes('stockings')) {
    return 'https://images.unsplash.com/photo-1574180546462-cbf692e0c026?w=400&h=300&fit=crop&auto=format';
  }
  if (name.includes('gloves') || name.includes('mittens')) {
    return 'https://images.unsplash.com/photo-1551698618-1d433538d3af?w=400&h=300&fit=crop&auto=format';
  }
  if (name.includes('scarf') || name.includes('shawl')) {
    return 'https://images.unsplash.com/photo-1584859009951-65806f680234?w=400&h=300&fit=crop&auto=format';
  }
  
  // Home & Kitchen - Real home images
  if (name.includes('chair') || name.includes('sofa') || name.includes('couch')) {
    return 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop&auto=format';
  }
  if (name.includes('table') || name.includes('desk')) {
    return 'https://images.unsplash.com/photo-1517457243980-e500e78dea09?w=400&h=300&fit=crop&auto=format';
  }
  if (name.includes('bed') || name.includes('mattress')) {
    return 'https://images.unsplash.com/photo-1615529328338-f6ba7f24c8d3?w=400&h=300&fit=crop&auto=format';
  }
  if (name.includes('lamp') || name.includes('light') || name.includes('bulb')) {
    return 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop&auto=format';
  }
  if (name.includes('plant') || name.includes('flower') || name.includes('tree')) {
    return 'https://images.unsplash.com/photo-1485955900006-10b4e6d39668?w=400&h=300&fit=crop&auto=format';
  }
  if (name.includes('book') || name.includes('novel') || name.includes('magazine')) {
    return 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop&auto=format';
  }
  if (name.includes('clock') || name.includes('timer') || name.includes('alarm')) {
    return 'https://images.unsplash.com/photo-1567597279235-77c57227a948?w=400&h=300&fit=crop&auto=format';
  }
  if (name.includes('mirror') || name.includes('reflection')) {
    return 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop&auto=format';
  }
  if (name.includes('pillow') || name.includes('cushion')) {
    return 'https://images.unsplash.com/photo-1512909006720-0b2d2b7c0c9d?w=400&h=300&fit=crop&auto=format';
  }
  if (name.includes('blanket') || name.includes('quilt') || name.includes('comforter')) {
    return 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop&auto=format';
  }
  
  // Sports & Fitness - Real sports images
  if (name.includes('ball') || name.includes('soccer') || name.includes('basketball')) {
    return 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=400&h=300&fit=crop&auto=format';
  }
  if (name.includes('bicycle') || name.includes('bike') || name.includes('cycle')) {
    return 'https://images.unsplash.com/photo-1508619328635-8e527ad739e5?w=400&h=300&fit=crop&auto=format';
  }
  if (name.includes('weights') || name.includes('dumbbell') || name.includes('gym')) {
    return 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop&auto=format';
  }
  if (name.includes('yoga') || name.includes('mat') || name.includes('exercise')) {
    return 'https://images.unsplash.com/photo-1545205597-3d9d02c29597?w=400&h=300&fit=crop&auto=format';
  }
  if (name.includes('running') || name.includes('shoe') || name.includes('trainer')) {
    return 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=300&fit=crop&auto=format';
  }
  if (name.includes('tennis') || name.includes('racket') || name.includes('sport')) {
    return 'https://images.unsplash.com/photo-1595435934249-5de74945a354?w=400&h=300&fit=crop&auto=format';
  }
  if (name.includes('golf') || name.includes('club')) {
    return 'https://images.unsplash.com/photo-1595435934249-5de74945a354?w=400&h=300&fit=crop&auto=format';
  }
  if (name.includes('swimming') || name.includes('pool') || name.includes('water')) {
    return 'https://images.unsplash.com/photo-1577946746143-8f5e3adad91f?w=400&h=300&fit=crop&auto=format';
  }
  
  // Food & Drinks - Real food images
  if (name.includes('coffee') || name.includes('mug') || name.includes('cup')) {
    return 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&h=300&fit=crop&auto=format';
  }
  if (name.includes('pizza') || name.includes('food') || name.includes('meal')) {
    return 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&h=300&fit=crop&auto=format';
  }
  if (name.includes('burger') || name.includes('sandwich') || name.includes('fast food')) {
    return 'https://images.unsplash.com/photo-1568901349404-c1c0cc97c9b0?w=400&h=300&fit=crop&auto=format';
  }
  if (name.includes('bottle') || name.includes('water') || name.includes('drink')) {
    return 'https://images.unsplash.com/photo-1540220234-2d6b91c2bb99?w=400&h=300&fit=crop&auto=format';
  }
  if (name.includes('cake') || name.includes('dessert') || name.includes('sweet')) {
    return 'https://images.unsplash.com/photo-1563729784404-701e327a86ca?w=400&h=300&fit=crop&auto=format';
  }
  if (name.includes('fruit') || name.includes('apple') || name.includes('banana')) {
    return 'https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=400&h=300&fit=crop&auto=format';
  }
  if (name.includes('vegetable') || name.includes('salad') || name.includes('healthy')) {
    return 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop&auto=format';
  }
  
  // Beauty & Personal Care - Real beauty images
  if (name.includes('makeup') || name.includes('lipstick') || name.includes('cosmetic')) {
    return 'https://images.unsplash.com/photo-1522337360788-8b13dee73837?w=400&h=300&fit=crop&auto=format';
  }
  if (name.includes('perfume') || name.includes('fragrance') || name.includes('scent')) {
    return 'https://images.unsplash.com/photo-1541641060916-3a5db5cda6c6?w=400&h=300&fit=crop&auto=format';
  }
  if (name.includes('shampoo') || name.includes('hair') || name.includes('conditioner')) {
    return 'https://images.unsplash.com/photo-1522337360788-8b13dee73837?w=400&h=300&fit=crop&auto=format';
  }
  if (name.includes('soap') || name.includes('wash') || name.includes('clean')) {
    return 'https://images.unsplash.com/photo-1586999796404-6355e0d53b8e?w=400&h=300&fit=crop&auto=format';
  }
  if (name.includes('cream') || name.includes('lotion') || name.includes('moisturizer')) {
    return 'https://images.unsplash.com/photo-1522337360788-8b13dee73837?w=400&h=300&fit=crop&auto=format';
  }
  if (name.includes('razor') || name.includes('shave') || name.includes('groom')) {
    return 'https://images.unsplash.com/photo-1596755094512-f5e84b55938d?w=400&h=300&fit=crop&auto=format';
  }
  if (name.includes('brush') || name.includes('comb') || name.includes('hair')) {
    return 'https://images.unsplash.com/photo-1522337360788-8b13dee73837?w=400&h=300&fit=crop&auto=format';
  }
  if (name.includes('toothbrush') || name.includes('toothpaste') || name.includes('dental')) {
    return 'https://images.unsplash.com/photo-1607613005375-6c8c906a76aa?w=400&h=300&fit=crop&auto=format';
  }
  
  // Office & School - Real office images
  if (name.includes('pen') || name.includes('pencil') || name.includes('marker')) {
    return 'https://images.unsplash.com/photo-1585277143929-6a328d98d157?w=400&h=300&fit=crop&auto=format';
  }
  if (name.includes('paper') || name.includes('notebook') || name.includes('journal')) {
    return 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop&auto=format';
  }
  if (name.includes('scissors') || name.includes('cutter') || name.includes('trimmer')) {
    return 'https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=400&h=300&fit=crop&auto=format';
  }
  if (name.includes('stapler') || name.includes('clip') || name.includes('binder')) {
    return 'https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=400&h=300&fit=crop&auto=format';
  }
  if (name.includes('calculator') || name.includes('math') || name.includes('compute')) {
    return 'https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=400&h=300&fit=crop&auto=format';
  }
  if (name.includes('ruler') || name.includes('measure') || name.includes('tape')) {
    return 'https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=400&h=300&fit=crop&auto=format';
  }
  if (name.includes('glue') || name.includes('adhesive') || name.includes('stick')) {
    return 'https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=400&h=300&fit=crop&auto=format';
  }
  if (name.includes('folder') || name.includes('file') || name.includes('document')) {
    return 'https://images.unsplash.com/photo-1586953208448-b95a79798f07:400&h=300&fit=crop&auto=format';
  }
  
  // Tools & Hardware - Real tool images
  if (name.includes('hammer') || name.includes('nail') || name.includes('tool')) {
    return 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop&auto=format';
  }
  if (name.includes('screwdriver') || name.includes('screw') || name.includes('drill')) {
    return 'https://images.unsplash.com/photo-1580984969071-a8da5656c2fb?w=400&h=300&fit=crop&auto=format';
  }
  if (name.includes('wrench') || name.includes('plier') || name.includes('spanner')) {
    return 'https://images.unsplash.com/photo-1580984969071-a8da5656c2c6:400&h=300&fit=crop&auto=format';
  }
  if (name.includes('saw') || name.includes('cut') || name.includes('blade')) {
    return 'https://images.unsplash.com/photo-1580984969071-a8da5656c2c6:400&h=300&fit=crop&auto=format';
  }
  if (name.includes('ladder') || name.includes('step') || name.includes('climb')) {
    return 'https://images.unsplash.com/photo-1580984969071-a8da5656c2c6:400:300&fit=crop&auto=format';
  }
  if (name.includes('paint') || name.includes('brush') || name.includes('color')) {
    return 'https://images.unsplash.com/photo-1580984969071-a8da5656c2c6:400:300&fit=crop&auto=format';
  }
  if (name.includes('lock') || name.includes('key') || name.includes('secure')) {
    return 'https://images.unsplash.com/photo-1580984969071-a8da5656c2c6:400:300&fit=crop&auto=format';
  }
  
  // Toys & Games - Real toy images
  if (name.includes('toy') || name.includes('play') || name.includes('game')) {
    return 'https://images.unsplash.com/photo-1566576912326-dfdd73d05b28?w=400&h=300&fit=crop&auto=format';
  }
  if (name.includes('puzzle') || name.includes('jigsaw') || name.includes('brain')) {
    return 'https://images.unsplash.com/photo-1580984969071-a8da5656c2c6:400:300&fit=crop&auto=format';
  }
  if (name.includes('doll') || name.includes('figure') || name.includes('action')) {
    return 'https://images.unsplash.com/photo-1580984969071-a8da5656c2c6:400:300&fit=crop&auto=format';
  }
  if (name.includes('car') || name.includes('vehicle') || name.includes('toy car')) {
    return 'https://images.unsplash.com/photo-1580984969071-a8da5656c2c6:400:300&fit=crop&auto=format';
  }
  if (name.includes('lego') || name.includes('block') || name.includes('build')) {
    return 'https://images.unsplash.com/photo-1580984969071-a8da5656c2c6:400:300&fit=crop&auto=format';
  }
  
  // Health & Medical - Real medical images
  if (name.includes('medicine') || name.includes('pill') || name.includes('tablet')) {
    return 'https://images.unsplash.com/photo-1584464491033-06622f118f4b?w=400&h=300&fit=crop&auto=format';
  }
  if (name.includes('bandage') || name.includes('plaster') || name.includes('first aid')) {
    return 'https://images.unsplash.com/photo-1584464491033-06622f118f4b?w=400&h=300&fit=crop&auto=format';
  }
  if (name.includes('thermometer') || name.includes('temperature') || name.includes('fever')) {
    return 'https://images.unsplash.com/photo-1584464491033-06622f118f4b?w=400&h=300&fit=crop&auto=format';
  }
  if (name.includes('mask') || name.includes('face') || name.includes('protection')) {
    return 'https://images.unsplash.com/photo-1584464491033-06622f118f4b?w=400&h=300&fit=crop&auto=format';
  }
  if (name.includes('vitamin') || name.includes('supplement') || name.includes('health')) {
    return 'https://images.unsplash.com/photo-1584464491033-06622f118f4b?w=400&h=300&fit=crop&auto=format';
  }
  
  // Travel & Outdoor - Real travel images
  if (name.includes('suitcase') || name.includes('luggage') || name.includes('travel')) {
    return 'https://images.unsplash.com/photo-1555421689-d68471e189f2?w=400&h=300&fit=crop&auto=format';
  }
  if (name.includes('tent') || name.includes('camping') || name.includes('outdoor')) {
    return 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=400&h=300&fit=crop&auto=format';
  }
  if (name.includes('backpack') || name.includes('hiking') || name.includes('trail')) {
    return 'https://images.unsplash.com/photo-1555421689-d68471e189f2?w=400&h=300&fit=crop&auto=format';
  }
  if (name.includes('compass') || name.includes('navigation') || name.includes('direction')) {
    return 'https://images.unsplash.com/photo-1555421689-d68471e189f2?w=400&h=300&fit=crop&auto=format';
  }
  if (name.includes('map') || name.includes('guide') || name.includes('atlas')) {
    return 'https://images.unsplash.com/photo-1555421689-d68471e189f2?w=400&h=300&fit=crop&auto=format';
  }
  
  // Default fallback - generic product image
  const generalItems = [
    { keywords: ['premium', 'quality', 'deluxe'], url: 'https://images.unsplash.com/photo-1605348532760-75e3f1379e7e?w=400&h=300&fit=crop&auto=format' },
    { keywords: ['new', 'fresh', 'latest'], url: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=300&fit=crop&auto=format' },
    { keywords: ['smart', 'intelligent', 'automatic'], url: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=300&fit=crop&auto=format' },
    { keywords: ['eco', 'green', 'sustainable'], url: 'https://images.unsplash.com/photo-1540206395-68808572332f?w=400&h=300&fit=crop&auto=format' },
    { keywords: ['wireless', 'cordless', 'bluetooth'], url: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop&auto=format' },
    { keywords: ['digital', 'electronic', 'tech'], url: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&h=300&fit=crop&auto=format' },
    { keywords: ['portable', 'compact', 'mini'], url: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=300&fit=crop&auto=format' },
    { keywords: ['professional', 'business', 'office'], url: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&h=300&fit=crop&auto=format' },
    { keywords: ['home', 'house', 'living'], url: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=400&h=300&fit=crop&auto=format' },
    { keywords: ['gift', 'present', 'surprise'], url: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=400&h=300&fit=crop&auto=format' }
  ];
  
  for (const item of generalItems) {
    if (item.keywords.some(keyword => name.includes(keyword))) {
      return item.url;
    }
  }
  
  // Final fallback - generic product image
  return 'https://images.unsplash.com/photo-1605348532760-75e3f1379e7e?w=400&h=300&fit=crop&auto=format';
};

export const getProductCategory = (productName) => {
  const name = productName.toLowerCase();
  
  if (name.includes('phone') || name.includes('laptop') || name.includes('computer') || 
      name.includes('headphone') || name.includes('watch') || name.includes('tablet') ||
      name.includes('camera') || name.includes('speaker') || name.includes('electronics')) {
    return 'Electronics';
  }
  
  if (name.includes('shirt') || name.includes('pants') || name.includes('dress') ||
      name.includes('shoes') || name.includes('hat') || name.includes('bag') ||
      name.includes('fashion') || name.includes('clothing')) {
    return 'Fashion';
  }
  
  if (name.includes('chair') || name.includes('table') || name.includes('bed') ||
      name.includes('lamp') || name.includes('plant') || name.includes('home') ||
      name.includes('kitchen') || name.includes('furniture')) {
    return 'Home';
  }
  
  if (name.includes('ball') || name.includes('bicycle') || name.includes('weights') ||
      name.includes('yoga') || name.includes('running') || name.includes('sports') ||
      name.includes('fitness') || name.includes('exercise')) {
    return 'Sports';
  }
  
  if (name.includes('coffee') || name.includes('food') || name.includes('pizza') ||
      name.includes('bottle') || name.includes('cake') || name.includes('fruit') ||
      name.includes('drink') || name.includes('snack')) {
    return 'Food';
  }
  
  if (name.includes('makeup') || name.includes('perfume') || name.includes('shampoo') ||
      name.includes('soap') || name.includes('cream') || name.includes('beauty') ||
      name.includes('cosmetic') || name.includes('personal')) {
    return 'Beauty';
  }
  
  if (name.includes('pen') || name.includes('paper') || name.includes('book') ||
      name.includes('notebook') || name.includes('office') || name.includes('school') ||
      name.includes('stationery') || name.includes('study')) {
    return 'Office';
  }
  
  if (name.includes('hammer') || name.includes('tool') || name.includes('drill') ||
      name.includes('screwdriver') || name.includes('wrench') || name.includes('hardware') ||
      name.includes('diy') || name.includes('repair')) {
    return 'Tools';
  }
  
  if (name.includes('toy') || name.includes('game') || name.includes('puzzle') ||
      name.includes('doll') || name.includes('lego') || name.includes('play') ||
      name.includes('fun') || name.includes('kids')) {
    return 'Toys';
  }
  
  if (name.includes('medicine') || name.includes('health') || name.includes('vitamin') ||
      name.includes('medical') || name.includes('wellness') || name.includes('fitness')) {
    return 'Health';
  }
  
  if (name.includes('suitcase') || name.includes('travel') || name.includes('tent') ||
      name.includes('backpack') || name.includes('outdoor') || name.includes('adventure')) {
    return 'Travel';
  }
  
  return 'General';
};
