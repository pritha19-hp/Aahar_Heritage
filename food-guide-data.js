const defaultFoods = (()=>{const foods=[
 {dish:'Kathi roll',place:'Nizam’s',area:'New Market · Esplanade',kind:'street',about:'A lively old-school stop often linked with the rise of Kolkata’s rolled kebab. Try a flaky paratha wrapped around a freshly grilled filling.',search:'Nizam’s Kolkata'},
 {dish:'Kolkata biryani',place:'Arsalan',area:'Park Circus',kind:'heritage',about:'A popular biryani house for the city’s fragrant rice, tender meat and signature potato. A hearty meal rooted in Kolkata’s Mughlai food culture.',search:'Arsalan Park Circus Kolkata'},
 {dish:'Chelo kebab',place:'Peter Cat',area:'Park Street',kind:'heritage',about:'A Park Street institution with a lively, nostalgic dining room. Its signature platter pairs kebabs with buttered rice and a baked egg.',search:'Peter Cat Park Street Kolkata'},
 {dish:'Kosha mangsho',place:'Golbari',area:'Shyambazar · North Kolkata',kind:'bengali',about:'A no-frills North Kolkata landmark, best known for slow-cooked Bengali mutton curry with a deep, spiced gravy.',search:'Golbari Shyambazar Kolkata'},
 {dish:'Fish fry',place:'Mitra Cafe',area:'Shobhabazar · North Kolkata',kind:'bengali',about:'A long-running neighbourhood cafe known for Bengali-style fish fry: crumb-coated, crisp outside and served hot with kasundi.',search:'Mitra Cafe Shobhabazar Kolkata'},
 {dish:'Mughlai paratha',place:'Anadi Cabin',area:'Esplanade',kind:'street',about:'A much-loved, modest cabin near the city centre. Look for the rich, egg-filled Mughlai paratha and classic cabin-style comfort food.',search:'Anadi Cabin Esplanade Kolkata'},
 {dish:'Baked rosogolla',place:'Balaram Mullick & Radharaman Mullick',area:'Multiple Kolkata outlets',kind:'sweets',about:'A Kolkata sweet-shop name known for traditional mishti and inventive desserts. Check the outlet finder for the branch nearest you.',search:'Balaram Mullick Radharaman Mullick Kolkata'},
 {dish:'Rosogolla & mishti doi',place:'K.C. Das',area:'Esplanade · Central Kolkata',kind:'sweets',about:'A historic sweet-maker associated with the city’s rosogolla story. A classic stop for syrupy rosogolla and chilled mishti doi.',search:'K C Das Esplanade Kolkata'},
 {dish:'Plum cake & patties',place:'Nahoum & Sons',area:'New Market',kind:'heritage',about:'A century-old Jewish bakery tucked inside New Market, loved for its old-fashioned cakes, bakes and savoury patties.',search:'Nahoum and Sons New Market Kolkata'},
 {dish:'Anglo-Indian & Continental classics',place:'Mocambo',area:'Park Street',kind:'heritage',about:'A Park Street dining-room classic with a mid-century feel and a menu shaped by the city’s Anglo-Indian and Continental traditions.',search:'Mocambo Park Street Kolkata'},
 {dish:'Tiretti Bazaar breakfast',place:'Sei Vui',area:'Tiretti Bazaar · Central Kolkata',kind:'chinese',about:'A family-run restaurant in the old Chinese quarter, serving Chinese community favourites in a historic neighbourhood setting.',search:'Sei Vui Tiretti Bazaar Kolkata'},
 {dish:'Tangra-style chilli pork & noodles',place:'D’Ley Chinese Eating House',area:'Tiretti Bazaar · Central Kolkata',kind:'chinese',about:'A cosy Chinese eatery in the Tiretti area. Explore the chilli-forward, generous-portion cooking that makes Kolkata’s Chinese food scene distinctive.',search:'D Ley Chinese Eating House Tiretti Bazaar Kolkata'}
];foods.push(
 {dish:'Phuchka',place:'Vivekananda Park phuchka stalls',area:'Southern Kolkata',kind:'street',about:'Crisp, hollow puris filled with spiced potato and tangy tamarind water. This park-side stretch is a well-known local stop for the Kolkata version of pani puri.',search:'Vivekananda Park phuchka Kolkata'},
 {dish:'Shingara',place:'Putiram',area:'College Street',kind:'street',about:'A classic College Street sweet shop and snack stop. Try the crisp Bengali shingara alongside a cup of tea while exploring the book district.',search:'Putiram College Street Kolkata'},
 {dish:'Nolen gur sandesh',place:'Girish Chandra Dey & Nakur Chandra Nandy',area:'Hatibagan · North Kolkata',kind:'sweets',about:'A heritage sweet shop celebrated for delicate sandesh. In winter, look for sweets made with fragrant date-palm jaggery (nolen gur).',search:'Girish Chandra Dey Nakur Chandra Nandy Kolkata'},
 {dish:'Luchi & alur dom',place:'Bhojohori Manna',area:'Multiple Kolkata outlets',kind:'bengali',about:'A Bengali restaurant group serving familiar home-style dishes. Luchi with spiced potato curry makes a comforting, filling meal.',search:'Bhojohori Manna Kolkata'}
);return foods})();

const defaultFoodImages = {
 'Kathi roll':'https://crazymasalafood.com/wp-content/images/top-20-street-foods-in-kolkata/kathi-roll.jpg',
 'Kolkata biryani':'https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy%2Cf_auto%2Cq_auto/kvhigq3sqmiowpapcr5j',
 'Chelo kebab':'https://upload.wikimedia.org/wikipedia/commons/b/b5/Chelow_Kabab%2C_Peter_Cat%2C_Park_Street%2C_Kolkata%2C_West_Bengal%2C_IMG_20210410_131018800.jpg',
 'Kosha mangsho':'https://assets.st-note.com/production/uploads/images/206662884/rectangle_large_type_2_54f1f6a03277fff34b5cb5ce58ef6bc7.jpeg',
 'Fish fry':'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/0f/47/51/cb/img-20170515-173016-largejpg.jpg?h=1200&s=1&w=1200',
 'Mughlai paratha':'https://im.whatshot.in/img/2020/Dec/mp5-1608191472.jpg?wp=1',
 'Baked rosogolla':'https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy%2Cf_auto%2Cq_auto%2Cw_400/RX_THUMBNAIL/IMAGES/VENDOR/2024/4/24/655bb0a9-9473-4c35-9ed5-b1abd4030b89_3227.jpg',
 'Rosogolla & mishti doi':'https://justmyroots.com/cdn/shop/files/WhatsAppImage2026-02-19at10.50.12AM.jpg?v=1771478432',
 'Plum cake & patties':'https://b.zmtcdn.com/data/pictures/chains/1/21211/6ec231f8ce97bcd03c99761dd3798955.jpg?crop=960%3A500%3B%2A%2C%2A&fit=around%7C960%7C500',
 'Anglo-Indian & Continental classics':'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=80',
 'Tiretti Bazaar breakfast':'https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=900&q=80',
 'Tangra-style chilli pork & noodles':'https://b.zmtcdn.com/data/reviews_photos/4b8/f37eb84bdac70999a3136fbfbff8b4b8_1759982181.jpg',
 'Phuchka':'https://media-assets.swiggy.com/swiggy/image/upload/f_auto%2Cq_auto%2Cfl_lossy/RX_THUMBNAIL/IMAGES/VENDOR/2024/9/9/911edf06-27bf-4044-8a3d-820c43f3b5bc_952391.jpg',
 'Shingara':'https://assets.telegraphindia.com/abp/2023/Sep/1695719885_untitled-design-94.jpg',
 'Nolen gur sandesh':'https://kitchenofdebjani.com/wp-content/uploads/2015/12/Nolen-Gurer-Sandesh.jpg',
 'Luchi & alur dom':'https://img-global.cpcdn.com/recipes/975266133b0afea9/1200x630cq80/photo.jpg'
};

if(typeof window!=='undefined'){window.AAHAR_DEFAULT_FOODS=defaultFoods;window.AAHAR_DEFAULT_FOOD_IMAGES=defaultFoodImages}
if(typeof module!=='undefined'&&module.exports)module.exports={foods:defaultFoods,images:defaultFoodImages};
