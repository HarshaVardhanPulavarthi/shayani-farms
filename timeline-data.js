/**
 * Shayani Farms — Site Configuration, Timeline & Gallery Data
 * -----------------------------------------------------------
 * Update this single file to customize your links, Google Form,
 * timeline milestones, and gallery photos.
 */

const SITE_CONFIG = {
  farmName: "Shayani Farms",
  instagramUrl: "https://www.instagram.com/shayanifarmdiary/",
  instagramHandle: "@shayanifarmdiary",
  whatsappNumber: "919902246827",
  whatsappDisplay: "+91 99022 46827",
  locationName: "Bommarasanpalli, Tamil Nadu (80 km from Bangalore)",
  mapsUrl: "https://share.google/yjkT4Gs2w3VkMr5Vi",
  // Google Form -> Send -> <> Embed HTML -> paste the src="..." URL below
  googleFormEmbedUrl: "https://docs.google.com/forms/d/e/YOUR_FORM_ID/viewform?embedded=true",
  googleFormDirectUrl: "https://docs.google.com/forms/d/e/YOUR_FORM_ID/viewform"
};

/**
 * 1. Chronological Timeline (Our Story)
 * Swap assets/images/timeline-1.jpg .. timeline-5.jpg with your real photos.
 */
const TIMELINE_EVENTS = [
  {
    title: "Bought the Farm",
    description:
      "Six years ago, we acquired this 8-acre farm in Bommarasanpalli, Tamil Nadu—beginning our experiment in growing a food forest by observing and trusting nature.",
    image: "assets/images/timeline-1.jpg"
  },
  {
    title: "Built Our Natural Red-Bricked House",
    description:
      "We built a natural red bricked house on the land so we could live close to nature and tend the farm every morning.",
    image: "assets/images/timeline-2.jpg"
  },
  {
    title: "Bought Our Native Cows",
    description:
      "We welcomed gentle desi cows onto the farm. Their natural manure and traditional bio-preparations became the living backbone of our soil fertility.",
    image: "assets/images/timeline-3.jpg"
  },
  {
    title: "Experimented With Ragi, Rice & Pulses",
    description:
      "We experimented with growing ragi, traditional rice, and pulses in seasonal patches—nurturing crop diversity and bringing home our own organic grains.",
    image: "assets/images/timeline-4.jpg",
    position: "center 22%"
  },
  {
    title: "Organic Mango Harvest",
    description:
      "Years of natural cow-based soil care keep our mango trees, grains, amla, and tamarind thriving in organic balance.",
    image: "assets/images/timeline-5.jpg"
  }
];

/**
 * 2. Small-Batch Farm Pantry (Our Products)
 * Edit categories, items, or descriptions here.
 */
const PANTRY_CATEGORIES = [
  {
    id: "pickles",
    title: "Pickles & Relishes",
    subtitle: "Andhra Godavari Style Mango Pickles & Authentic Maharashtrian Relishes",
    items: [
      {
        name: "Avakaya",
        image: "assets/images/product-avakaya.jpg",
        desc: "Fiery Andhra Godavari-style raw mango pickle made in cold-pressed oil.",
        fullDesc:
          "Shayani Farms Godavari-style Andhra Avakaya pickle is an authentic, spicy, and tangy raw mango pickle made using traditional recipes from the region, featuring handpicked farm mangoes and premium spices like mustard and fenugreek seeds in cold-pressed oil. This homemade-style pickle is renowned for its bold, natural flavor, as it contains no artificial preservatives, colors, or additives, offering a rich culinary experience that is a staple with various Indian meals.",
        shelfLife: "12 months",
        storage: "Dry"
      },
      {
        name: "Magaya",
        image: "assets/images/product-magaya.jpg",
        desc: "Sun-dried, thinly sliced Godavari-style mango pickle with bold spices.",
        fullDesc:
          "Shayani Farms Andhra Magaya Pickle, Godavari Style, is a tangy, spicy, and sweet traditional pickle made from sun-dried, thinly sliced raw mangoes, infused with aromatic spices like fenugreek, mustard, and chili powder, and prepared with generational, homemade techniques for a vibrant, authentic taste. The unique tang comes from the mango's natural juices, extracted during salting and turmeric marination before the slices are sun-dried to achieve a soft, chewy texture that is neither mushy nor dry.",
        shelfLife: "12 months",
        storage: "Dry"
      },
      {
        name: "Methamba",
        image: "assets/images/product-methamba.jpg",
        desc: "Authentic Maharashtrian sweet-and-tangy raw mango relish with jaggery.",
        fullDesc:
          "Shayani Farms' Methamba relish is a traditional Maharashtrian sweet and tangy mango pickle or chutney, cherished as an all-season side dish. It offers a complex blend of flavors—sweetness from jaggery, tanginess from raw mangoes, and a subtle bitterness from fenugreek seeds.",
        shelfLife: "6 months",
        storage: "Refrigerated"
      },
      {
        name: "Bellam Avakaya (Sweet Avakaya)",
        image: "assets/images/product-bellam-avakaya.jpg",
        desc: "Sweet and tangy Godavari mango pickle also known as Theepi Avakaya.",
        fullDesc:
          "Godavari-style Bellam Avakaya is a sweet and tangy Andhra-style mango pickle made with high-quality raw mangoes, natural jaggery, and aromatic spices like fenugreek, mustard, garlic, chili powder, and turmeric. This traditional pickle, also known as Theepi Avakaya, offers a unique sweet-spicy flavor with a rich texture, perfect for adding a distinct taste to meals and known for its immunity-boosting properties and iron content from jaggery.",
        shelfLife: "12 months",
        storage: "Dry"
      }
    ]
  },
  {
    id: "concentrates",
    title: "Concentrates, Spreads & Sweets",
    subtitle: "Made from our farm's raw mangos, organic tamarind, and traditional recipes",
    items: [
      {
        name: "Aam Panna Concentrate",
        image: "assets/images/product-aam-panna.jpg",
        desc: "Tangy-sweet syrup made from raw mangos, mint, cumin, and spices—dilute with water or soda for a refreshing summer cooler (3-month refrigerated shelf life)."
      },
      {
        name: "Tamarind Paste",
        desc: "Rich, pure paste created from organic tamarind grown right on our farm (6-month refrigerated shelf life)."
      },
      {
        name: "Amrakhand (Mango Yogurt)",
        desc: "Classic Maharashtrian Mango Shrikhand dessert crafted with strained yogurt and farm mangos."
      },
      {
        name: "Aam Papad",
        desc: "Naturally sun-dried mango leather made from our farm-grown mangos."
      },
      {
        name: "Mango Jelly",
        desc: "Vibrant, natural fruit preserve crafted from handpicked, ripe organic mangoes.",
        fullDesc:
          "Shayani Farms mango jelly is a vibrant and natural fruit preserve crafted from handpicked, ripe organic mangoes. It captures the lush, tropical flavor of fresh mangoes and is free from artificial colors, flavors, and preservatives. Made with simple, clean ingredients, it provides a purer taste that health-conscious consumers and families can enjoy with confidence.",
        shelfLife: "12 months",
        storage: "Dry"
      }
    ]
  },
  {
    id: "masalas",
    title: "Farm Masalas",
    subtitle: "Sun-dried and stone-style blended from farm harvests and home recipes",
    items: [
      {
        name: "Sambar Powder",
        desc: "Traditional Natti sambar powder made from our farm help's own time-tested recipe."
      },
      {
        name: "Turmeric Powder",
        desc: "Grown, harvested, and sun-dried right on the farm—you only have to smell it to understand the difference from packaged powders."
      },
      {
        name: "Aamchur Powder",
        desc: "Tangy, citrusy dry mango powder crafted from unripe green mangoes.",
        fullDesc:
          "Aamchur powder, also known as dry mango powder or amchur, is a tangy, fruity spice made from unripe green mangoes. It is a staple in Indian cuisine, particularly in North Indian and Rajasthani cooking, where it is used to add a sour, citrusy flavor to dishes.",
        shelfLife: "12 months",
        storage: "Dry"
      }
    ]
  }
];

/**
 * 3. Photo Gallery
 * Add or replace photos in assets/images/ and list them here.
 */
const GALLERY_PHOTOS = [
  {
    src: "assets/images/bhoomi-santhe.jpg",
    caption: "Shayani Farms stall at Bhoomi Santhe"
  },
  {
    src: "assets/images/timeline-3.jpg",
    caption: "Our native desi cows on the farm"
  },
  {
    src: "assets/images/milking.jpg",
    caption: "Morning milking beneath the orchard shade",
    position: "center 32%"
  },
  {
    src: "assets/images/timeline-2.jpg",
    caption: "Our natural red-bricked farmhouse among the trees"
  },
  {
    src: "assets/images/timeline-4.jpg",
    caption: "Harvesting traditional rice with the hills behind",
    position: "center 22%"
  },
  {
    src: "assets/images/timeline-1.jpg",
    caption: "Our 8-acre farm with the Bommarasanpalli hills in the backdrop"
  },
  {
    src: "assets/images/peacock.jpg",
    caption: "One of the many peacocks we often spot around the farm"
  },
  {
    src: "assets/images/cow-and-calf.jpg",
    caption: "Mother cow and calf resting under the orchard shade"
  },
  {
    src: "assets/images/farm-sunset.jpg",
    caption: "Golden dusk settling over the hills and red soil",
    position: "center 58%"
  },
  {
    src: "assets/images/pond-lily.jpg",
    caption: "Fresh water lilies blooming in the farm pond",
    position: "center 32%"
  }
];
