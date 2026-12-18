export type GalleryCategory =
  | 'All'
  | 'Classic'
  | 'Romantic Floral'
  | 'Rustic'
  | 'Modern'
  | 'Luxury'
  | 'Fantasy'
  | 'Behind the Scenes';

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  'All',
  'Classic',
  'Romantic Floral',
  'Rustic',
  'Modern',
  'Luxury',
  'Fantasy',
  'Behind the Scenes',
];

export interface CakeGalleryItem {
  id: string;
  filename: string;
  src: string;
  title: string;
  caption: string;
  alt: string;
  categories: Exclude<GalleryCategory, 'All'>[];
  isHeroHighRes?: boolean;
  recommendedThemeId?: string;
}

export const WEDDING_CAKES: CakeGalleryItem[] = [
  {
    id: '01',
    filename: '01-hero-ivory-rose-baker-piping.jpg',
    src: '/images/wedding-cakes/01-hero-ivory-rose-baker-piping.jpg',
    title: 'Atelier Ivory Filigree & Garden Roses',
    caption:
      'Our pastry chef piping delicate ivory scroll filigree onto a three-tier celebration cake finished with cream garden roses.',
    alt: 'Pastry chef in white coat hand-piping ivory scrollwork onto a three-tier wedding cake adorned with cream roses',
    categories: ['Classic', 'Romantic Floral', 'Behind the Scenes'],
    isHeroHighRes: true,
    recommendedThemeId: 'classic-romance',
  },
  {
    id: '02',
    filename: '02-blush-rose-three-tier-baker.jpg',
    src: '/images/wedding-cakes/02-blush-rose-three-tier-baker.jpg',
    title: 'Blush Rose & Pearl Three-Tier',
    caption:
      'Hand-arranged blush and ivory roses placed atop textured ivory buttercream scrollwork with fine pearl borders.',
    alt: 'Cake artist placing blush and ivory roses onto a three-tier wedding cake with piped pearls and filigree',
    categories: ['Romantic Floral', 'Behind the Scenes'],
    recommendedThemeId: 'classic-romance',
  },
  {
    id: '03',
    filename: '03-rustic-sunflower-naked-cake.jpg',
    src: '/images/wedding-cakes/03-rustic-sunflower-naked-cake.jpg',
    title: 'Golden Hour Sunflower Semi-Naked Tier',
    caption:
      'Three airy sponge tiers lightly veiled in Swiss meringue buttercream and crowned with golden sunflowers, daisies, and wild lavender.',
    alt: 'Three-tier semi-naked rustic wedding cake on a wooden slab decorated with bright sunflowers, daisies, and lavender',
    categories: ['Rustic'],
    recommendedThemeId: 'rustic-wedding',
  },
  {
    id: '04',
    filename: '04-red-rose-cascade-cake.jpg',
    src: '/images/wedding-cakes/04-red-rose-cascade-cake.jpg',
    title: 'Crimson Velvet Rose Cascade',
    caption:
      'Four crisp ivory tiers draped with an abundant diagonal cascade of deep crimson roses and delicate baby’s breath.',
    alt: 'Four-tier ivory wedding cake on a silver pedestal with a cascading arrangement of deep red roses and baby’s breath',
    categories: ['Romantic Floral', 'Classic'],
    recommendedThemeId: 'royal-wedding',
  },
  {
    id: '05',
    filename: '05-fairytale-castle-cake-blue.jpg',
    src: '/images/wedding-cakes/05-fairytale-castle-cake-blue.jpg',
    title: 'Midnight Spire Fairytale Castle',
    caption:
      'An architectural multi-turret fairytale castle confection framed in illuminated sugar archways and cream floral garlands.',
    alt: 'Sculpted fairytale castle wedding cake with slate-blue turrets, warm glowing windows, and white roses at the base',
    categories: ['Fantasy', 'Luxury'],
    recommendedThemeId: 'fairytale-fantasy',
  },
  {
    id: '06',
    filename: '06-baker-piping-rosette-cake.jpg',
    src: '/images/wedding-cakes/06-baker-piping-rosette-cake.jpg',
    title: 'Hand-Piped Ivory Rosette Study',
    caption:
      'Close-range piping mastery creating velvet-soft buttercream rosettes across a signature single-tier tasting centerpiece.',
    alt: 'Pastry chef piping creamy buttercream rosettes onto a round ivory wedding cake in the kitchen',
    categories: ['Classic', 'Behind the Scenes'],
    recommendedThemeId: 'classic-romance',
  },
  {
    id: '07',
    filename: '07-draped-ivory-blush-cake.jpg',
    src: '/images/wedding-cakes/07-draped-ivory-blush-cake.jpg',
    title: 'Couture Draped Ivory & Blush',
    caption:
      'Three luminous tiers dressed in hand-pleated silk-effect fondant draping, pearl trim, and soft blush-ivory garden roses.',
    alt: 'Three-tier couture wedding cake with draped ivory fondant swags and blush pink and cream roses on a silver stand',
    categories: ['Classic', 'Luxury', 'Romantic Floral'],
    recommendedThemeId: 'classic-romance',
  },
  {
    id: '08',
    filename: '08-chocolate-berry-drip-baker.jpg',
    src: '/images/wedding-cakes/08-chocolate-berry-drip-baker.jpg',
    title: 'Artisanal Couverture Drip & Berries',
    caption:
      'Rich chocolate buttercream finished with glossy dark ganache drip and seasonal orchard strawberries and blueberries.',
    alt: 'Baker finishing a two-tier chocolate drip wedding cake topped with fresh strawberries and blueberries',
    categories: ['Rustic', 'Behind the Scenes'],
    recommendedThemeId: 'bohemian',
  },
  {
    id: '09',
    filename: '09-blush-four-tier-cake.jpg',
    src: '/images/wedding-cakes/09-blush-four-tier-cake.jpg',
    title: 'Champagne Shimmer Four-Tier',
    caption:
      'Satin champagne-ivory tiers brushed with subtle edible pearl dust and accented by clusters of dusty blush roses.',
    alt: 'Four-tier champagne ivory wedding cake with delicate sugar pearls and clusters of blush pink roses',
    categories: ['Classic', 'Romantic Floral'],
    recommendedThemeId: 'classic-romance',
  },
  {
    id: '10',
    filename: '10-marble-gold-square-cake.jpg',
    src: '/images/wedding-cakes/10-marble-gold-square-cake.jpg',
    title: 'Architectural Carrara & Gold Geometric',
    caption:
      'Sharp square tiers finished in hand-veined Carrara marble fondant, geometric 24k gold inlay lines, and ivory blooms.',
    alt: 'Four-tier square wedding cake with grey marble veining, geometric gold trim, and white roses on a gold frame stand',
    categories: ['Modern', 'Luxury'],
    recommendedThemeId: 'modern-luxury',
  },
  {
    id: '11',
    filename: '11-navy-gold-marble-baker.jpg',
    src: '/images/wedding-cakes/11-navy-gold-marble-baker.jpg',
    title: 'Midnight Indigo & Gilded Gold Leaf',
    caption:
      'Our pastry artist applying edible gold leaf veins over deep navy and ivory marbled tiers for dramatic evening receptions.',
    alt: 'Pastry chef applying gold leaf accents to a two-tier navy blue and ivory marbled wedding cake with white roses',
    categories: ['Modern', 'Luxury', 'Behind the Scenes'],
    recommendedThemeId: 'modern-luxury',
  },
  {
    id: '12',
    filename: '12-baker-piping-white-rose-cake.jpg',
    src: '/images/wedding-cakes/12-baker-piping-white-rose-cake.jpg',
    title: 'Textured Ribbed Buttercream & White Roses',
    caption:
      'Delicate horizontal combing paired with hand-piped final details and crisp white floral clusters in the studio.',
    alt: 'Baker piping buttercream detail onto a two-tier textured white wedding cake adorned with white roses',
    categories: ['Classic', 'Behind the Scenes'],
    recommendedThemeId: 'minimalist',
  },
  {
    id: '13',
    filename: '13-draped-red-rose-cake.jpg',
    src: '/images/wedding-cakes/13-draped-red-rose-cake.jpg',
    title: 'Grand Ballroom Draped Crimson & Brooch',
    caption:
      'Four opulent ivory tiers featuring sculpted satin drapery, vintage crystal brooches, and cascading crimson roses.',
    alt: 'Four-tier ivory wedding cake with pleated fondant drapery, crystal brooches, and deep red roses on an ornate stand',
    categories: ['Romantic Floral', 'Luxury', 'Classic'],
    recommendedThemeId: 'royal-wedding',
  },
  {
    id: '14',
    filename: '14-rustic-berry-naked-cake-baker.jpg',
    src: '/images/wedding-cakes/14-rustic-berry-naked-cake-baker.jpg',
    title: 'Harvest Berry Semi-Naked Creation',
    caption:
      'Warm vanilla sponge layered with whipped mascarpone and crowned with hand-selected strawberries, blackberries, and blueberries.',
    alt: 'Baker arranging fresh berries onto a two-tier semi-naked rustic wedding cake',
    categories: ['Rustic', 'Behind the Scenes'],
    recommendedThemeId: 'bohemian',
  },
  {
    id: '15',
    filename: '15-fairytale-castle-cake-night.jpg',
    src: '/images/wedding-cakes/15-fairytale-castle-cake-night.jpg',
    title: 'Starlit Palace Fairytale Creation',
    caption:
      'An enchanted ivory and gilded spire castle cake glowing softly beneath evening stars and framed by garden roses.',
    alt: 'Illuminated ivory and gold fairytale castle wedding cake framed by flowers against a starry night backdrop',
    categories: ['Fantasy', 'Luxury'],
    recommendedThemeId: 'fairytale-fantasy',
  },
  {
    id: '16',
    filename: '16-pastel-pink-lavender-baker.jpg',
    src: '/images/wedding-cakes/16-pastel-pink-lavender-baker.jpg',
    title: 'Ombré Blush & Lavender Atelier Cake',
    caption:
      'Soft gradient tiers transitioning from dusty lavender to pastel rose, speckled with delicate sugar pearls and silk blooms.',
    alt: 'Pastry chef smiling while placing floral accents on a three-tier pastel pink and lavender ombré wedding cake',
    categories: ['Romantic Floral', 'Behind the Scenes'],
    recommendedThemeId: 'floral-elegance',
  },
  {
    id: '17',
    filename: '17-black-purple-gothic-cake.jpg',
    src: '/images/wedding-cakes/17-black-purple-gothic-cake.jpg',
    title: 'Noir Baroque Lace & Plum Roses',
    caption:
      'Four matte charcoal-noir tiers embellished with raised baroque filigree lace and dramatic plum velvet roses.',
    alt: 'Four-tier matte black wedding cake with ornate black lace relief and deep purple roses',
    categories: ['Fantasy', 'Modern', 'Luxury'],
    recommendedThemeId: 'modern-luxury',
  },
  {
    id: '18',
    filename: '18-couple-cutting-wedding-cake.jpg',
    src: '/images/wedding-cakes/18-couple-cutting-wedding-cake.jpg',
    title: 'First Slice — Ivory Cascade Celebration',
    caption:
      'The timeless celebratory moment beside a three-tier smooth ivory wedding cake dressed with cascading white roses.',
    alt: 'Newlywed couple cutting a three-tier ivory wedding cake decorated with cascading white roses under warm reception lights',
    categories: ['Classic', 'Romantic Floral'],
    recommendedThemeId: 'classic-romance',
  },
  {
    id: '19',
    filename: '19-rustic-sunflower-just-married.jpg',
    src: '/images/wedding-cakes/19-rustic-sunflower-just-married.jpg',
    title: 'Barn Meadow Sunflower & Wood Slice',
    caption:
      'Two rustic semi-naked tiers resting on stacked bark-edge wood rounds with glowing sunflowers and a bespoke wooden plaque.',
    alt: 'Two-tier rustic semi-naked wedding cake with sunflowers, baby’s breath, and a wooden Just Married sign',
    categories: ['Rustic'],
    recommendedThemeId: 'rustic-wedding',
  },
  {
    id: '20',
    filename: '20-marble-orchid-gold-cake.jpg',
    src: '/images/wedding-cakes/20-marble-orchid-gold-cake.jpg',
    title: 'Gilded Marble & Phalaenopsis Orchid',
    caption:
      'Four sculptural tiers featuring hand-brushed stone marbling, luminous gold-leaf fissures, and cascading white orchids.',
    alt: 'Four-tier white marble wedding cake with gold leaf fissures and cascading white orchids on a gold stand',
    categories: ['Modern', 'Luxury'],
    recommendedThemeId: 'modern-luxury',
  },
  {
    id: '21',
    filename: '21-chocolate-berry-drip-baker-man.jpg',
    src: '/images/wedding-cakes/21-chocolate-berry-drip-baker-man.jpg',
    title: 'Espresso Ganache & Woodland Berries',
    caption:
      'Crafted in small batches with warm caramel buttercream, dark chocolate drips, and wild seasonal berries on a bark plinth.',
    alt: 'Pastry chef garnishing a two-tier caramel and chocolate drip wedding cake with fresh berries on a wood slab',
    categories: ['Rustic', 'Behind the Scenes'],
    recommendedThemeId: 'bohemian',
  },
  {
    id: '22',
    filename: '22-baker-piping-rosette-cake-woman.jpg',
    src: '/images/wedding-cakes/22-baker-piping-rosette-cake-woman.jpg',
    title: 'Atelier Swirl Rosette Finishing',
    caption:
      'Precision hand-piped vanilla bean rosettes crafted one petal-turn at a time in our sunlit pastry studio.',
    alt: 'Female baker piping ivory buttercream rosettes onto a round celebration cake in the bakery',
    categories: ['Classic', 'Behind the Scenes'],
    recommendedThemeId: 'vintage',
  },
  {
    id: '23',
    filename: '23-red-rose-cascade-three-tier.jpg',
    src: '/images/wedding-cakes/23-red-rose-cascade-three-tier.jpg',
    title: 'Candlelit Crimson Rose Four-Tier',
    caption:
      'A classic ballroom silhouette veiled in smooth ivory buttercream with a rich garland of crimson roses and delicate greens.',
    alt: 'Four-tier ivory wedding cake with cascading red roses and baby’s breath surrounded by candlelight',
    categories: ['Romantic Floral', 'Classic'],
    recommendedThemeId: 'royal-wedding',
  },
  {
    id: '24',
    filename: '24-mr-mrs-berry-naked-cake.jpg',
    src: '/images/wedding-cakes/24-mr-mrs-berry-naked-cake.jpg',
    title: 'Garden Orchard Berry & Timber Crest',
    caption:
      'Three bohemian sponge tiers layered with fresh seasonal berries, garden herbs, and a natural carved heart topper.',
    alt: 'Three-tier semi-naked wedding cake topped with fresh berries, foliage, and a wooden Mr and Mrs heart topper',
    categories: ['Rustic'],
    recommendedThemeId: 'bohemian',
  },
  {
    id: '25',
    filename: '25-baker-finishing-ivory-floral-cake.jpg',
    src: '/images/wedding-cakes/25-baker-finishing-ivory-floral-cake.jpg',
    title: 'Delicate Sugar Magnolia Placement',
    caption:
      'Our pastry director positioning sculpted ivory blooms atop hand-textured bas-relief buttercream brushwork.',
    alt: 'Male pastry chef wearing glasses gently placing white flowers atop a textured ivory two-tier wedding cake',
    categories: ['Classic', 'Behind the Scenes'],
    recommendedThemeId: 'classic-romance',
  },
  {
    id: '26',
    filename: '26-blue-winter-castle-cake.jpg',
    src: '/images/wedding-cakes/26-blue-winter-castle-cake.jpg',
    title: 'Frost & Sapphire Fairytale Spire',
    caption:
      'Three shimmering cobalt-ice tiers adorned with piped sugar snowflakes, glacial icicle drips, and a towering castle crown.',
    alt: 'Three-tier blue winter fairytale castle wedding cake with white snowflakes, icicle piping, and castle spires',
    categories: ['Fantasy'],
    recommendedThemeId: 'fairytale-fantasy',
  },
  {
    id: '27',
    filename: '27-gold-drip-macaron-cake.jpg',
    src: '/images/wedding-cakes/27-gold-drip-macaron-cake.jpg',
    title: 'Champagne Gold Drip & Parisian Macarons',
    caption:
      'Two velvety ivory tiers crowned with hand-painted gold ganache drips, artisan vanilla macarons, and cream roses.',
    alt: 'Two-tier ivory wedding cake with metallic gold drip, champagne macarons, and cream roses on a gold stand',
    categories: ['Modern', 'Luxury'],
    recommendedThemeId: 'modern-luxury',
  },
  {
    id: '28',
    filename: '28-baker-decorating-pastel-floral-cake.jpg',
    src: '/images/wedding-cakes/28-baker-decorating-pastel-floral-cake.jpg',
    title: 'Botanical Tweezing — Pastel Rose Study',
    caption:
      'Meticulous petal-by-petal placement of lilac and blush garden roses onto a pearlescent single-tier cutting cake.',
    alt: 'Pastry chef using precision tweezers to arrange pastel pink and lavender roses onto a white wedding cake',
    categories: ['Romantic Floral', 'Behind the Scenes'],
    recommendedThemeId: 'floral-elegance',
  },
  {
    id: '29',
    filename: '29-black-gold-luxury-cake.jpg',
    src: '/images/wedding-cakes/29-black-gold-luxury-cake.jpg',
    title: 'Obsidian & Gilded Rose Couture',
    caption:
      'Three matte black fondant tiers sculpted with relief gold leaf botanicals and hand-burnished metallic sugar roses.',
    alt: 'Three-tier matte black wedding cake decorated with gold leaf motifs and metallic gold sugar roses',
    categories: ['Modern', 'Luxury'],
    recommendedThemeId: 'modern-luxury',
  },
  {
    id: '30',
    filename: '30-purple-rose-cascade-cake.jpg',
    src: '/images/wedding-cakes/30-purple-rose-cascade-cake.jpg',
    title: 'Amethyst & Lilac Ombré Rose Cascade',
    caption:
      'Four luminous ivory tiers traced by an ombré ribbon of plum, orchid, and soft lavender roses against crystal drapery.',
    alt: 'Four-tier ivory wedding cake with a diagonal cascade of purple, lilac, and blush roses on a silver stand',
    categories: ['Romantic Floral', 'Luxury'],
    recommendedThemeId: 'floral-elegance',
  },
  {
    id: '31',
    filename: '31-baker-love-topper-blush-cake.jpg',
    src: '/images/wedding-cakes/31-baker-love-topper-blush-cake.jpg',
    title: 'Studio Ribbon Texture & Script Crest',
    caption:
      'Finishing touches on a softly combed two-tier blush floral cake crowned with a gilded calligraphy script topper.',
    alt: 'Baker arranging pink roses and greenery on a textured two-tier white wedding cake with a gold Love topper',
    categories: ['Romantic Floral', 'Behind the Scenes'],
    recommendedThemeId: 'classic-romance',
  },
  {
    id: '32',
    filename: '32-birch-pinecone-winter-cake.jpg',
    src: '/images/wedding-cakes/32-birch-pinecone-winter-cake.jpg',
    title: 'Alpine Birch Bark & Evergreen Pine',
    caption:
      'Three white-birch-textured fondant tiers nestled on raw cedar with frosted pinecones and winter evergreen sprigs.',
    alt: 'Three-tier wedding cake textured like white birch bark and decorated with pinecones and evergreen branches',
    categories: ['Rustic'],
    recommendedThemeId: 'seasonal-wedding',
  },
  {
    id: '33',
    filename: '33-pink-rose-four-tier-cake.jpg',
    src: '/images/wedding-cakes/33-pink-rose-four-tier-cake.jpg',
    title: 'Petal Silk Four-Tier in Rose Blush',
    caption:
      'Four softly waved blush buttercream tiers dressed with a sweeping cascade of pale pink English garden roses.',
    alt: 'Four-tier blush pink textured buttercream wedding cake covered in cascading pale pink roses',
    categories: ['Romantic Floral'],
    recommendedThemeId: 'floral-elegance',
  },
  {
    id: '34',
    filename: '34-baker-chocolate-drip-cake.jpg',
    src: '/images/wedding-cakes/34-baker-chocolate-drip-cake.jpg',
    title: 'Sculpted Chocolate Crown & Dark Drip',
    caption:
      'Precision-tempered chocolate ganache poured over ivory buttercream and topped with a gold-dusted dark chocolate crown.',
    alt: 'Pastry chef inspecting a two-tier ivory wedding cake with dark chocolate drip and a sculpted chocolate crown',
    categories: ['Modern', 'Behind the Scenes'],
    recommendedThemeId: 'modern-luxury',
  },
  {
    id: '35',
    filename: '35-blue-white-rose-cake.jpg',
    src: '/images/wedding-cakes/35-blue-white-rose-cake.jpg',
    title: 'Porcelain Ivory & Cobalt Rose Five-Tier',
    caption:
      'Five grand ivory tiers accented by a serene diagonal sweep of porcelain-white and deep cobalt garden roses.',
    alt: 'Five-tier textured ivory wedding cake with cascading deep blue and white roses on a silver pedestal',
    categories: ['Classic', 'Romantic Floral'],
    recommendedThemeId: 'minimalist',
  },
  {
    id: '36',
    filename: '36-cupcake-display-heart-topper.jpg',
    src: '/images/wedding-cakes/36-cupcake-display-heart-topper.jpg',
    title: 'Heirloom Cutting Cake & Cupcake Tower',
    caption:
      'An intimate candlelit cutting tier crowned with intertwined gold hearts above a curated tier of vanilla bean cupcakes.',
    alt: 'Single-tier ivory wedding cutting cake with intertwined gold hearts atop a tiered display of piped vanilla cupcakes',
    categories: ['Classic', 'Luxury'],
    recommendedThemeId: 'vintage',
  },
];

export interface OrderThemeOption {
  id: string;
  name: string;
  tagline: string;
  image: string;
  imageAlt: string;
  surcharge: number;
}

export const ORDER_THEMES: OrderThemeOption[] = [
  {
    id: 'classic-romance',
    name: 'Classic Romance',
    tagline: 'Hand-draped ivory silk, fine pearls, and blush garden roses.',
    image: '/images/wedding-cakes/07-draped-ivory-blush-cake.jpg',
    imageAlt: 'Classic Romance three-tier draped ivory and blush wedding cake',
    surcharge: 180,
  },
  {
    id: 'rustic-wedding',
    name: 'Rustic Wedding',
    tagline: 'Airy semi-naked sponge tiers, warm wood plinths, and sun-kissed florals.',
    image: '/images/wedding-cakes/19-rustic-sunflower-just-married.jpg',
    imageAlt: 'Rustic Wedding semi-naked sunflower wedding cake on wood slices',
    surcharge: 120,
  },
  {
    id: 'floral-elegance',
    name: 'Floral Elegance',
    tagline: 'Cascading botanical blooms sweeping gracefully across luminous tiers.',
    image: '/images/wedding-cakes/30-purple-rose-cascade-cake.jpg',
    imageAlt: 'Floral Elegance four-tier ivory cake with cascading purple and lilac roses',
    surcharge: 220,
  },
  {
    id: 'modern-luxury',
    name: 'Modern Luxury',
    tagline: 'Hand-veined stone marbling, 24k gold leaf fissures, and sculptural orchids.',
    image: '/images/wedding-cakes/20-marble-orchid-gold-cake.jpg',
    imageAlt: 'Modern Luxury four-tier marble wedding cake with gold leaf and white orchids',
    surcharge: 280,
  },
  {
    id: 'fairytale-fantasy',
    name: 'Fairytale Fantasy',
    tagline: 'Architectural spires, illuminated sugar archways, and storybook silhouette.',
    image: '/images/wedding-cakes/15-fairytale-castle-cake-night.jpg',
    imageAlt: 'Fairytale Fantasy illuminated ivory and gold castle wedding cake',
    surcharge: 460,
  },
  {
    id: 'royal-wedding',
    name: 'Royal Wedding',
    tagline: 'Pleated ballroom drapery, crystal brooch accents, and crimson velvet roses.',
    image: '/images/wedding-cakes/13-draped-red-rose-cake.jpg',
    imageAlt: 'Royal Wedding four-tier draped ivory cake with red roses and crystal brooches',
    surcharge: 310,
  },
  {
    id: 'bohemian',
    name: 'Bohemian',
    tagline: 'Organic sponge texture, fresh orchard berries, and hand-carved timber crest.',
    image: '/images/wedding-cakes/24-mr-mrs-berry-naked-cake.jpg',
    imageAlt: 'Bohemian three-tier semi-naked berry wedding cake with wooden heart topper',
    surcharge: 140,
  },
  {
    id: 'minimalist',
    name: 'Minimalist',
    tagline: 'Architectural clean lines, subtle hand-combed buttercream, and curated florals.',
    image: '/images/wedding-cakes/35-blue-white-rose-cake.jpg',
    imageAlt: 'Minimalist five-tier white textured wedding cake with blue and white roses',
    surcharge: 150,
  },
  {
    id: 'vintage',
    name: 'Vintage',
    tagline: 'Intimate heirloom cutting tier paired with piped buttercream cupcake towers.',
    image: '/images/wedding-cakes/36-cupcake-display-heart-topper.jpg',
    imageAlt: 'Vintage cutting cake with gold heart topper and tiered vanilla cupcakes',
    surcharge: 160,
  },
  {
    id: 'seasonal-wedding',
    name: 'Seasonal Wedding',
    tagline: 'Hand-textured birch bark tiers, alpine pinecones, and seasonal botanicals.',
    image: '/images/wedding-cakes/32-birch-pinecone-winter-cake.jpg',
    imageAlt: 'Seasonal Wedding three-tier birch bark cake with pinecones and evergreens',
    surcharge: 190,
  },
];

export interface OptionCardItem {
  id: string;
  label: string;
  detail: string;
  priceDelta: number;
}

export const GUEST_COUNTS: OptionCardItem[] = [
  { id: '30-50', label: '30 – 50 Guests', detail: 'Intimate salon celebration', priceDelta: 0 },
  { id: '51-90', label: '51 – 90 Guests', detail: 'Classic estate reception', priceDelta: 240 },
  { id: '91-140', label: '91 – 140 Guests', detail: 'Grand conservatory gathering', priceDelta: 480 },
  { id: '141-220', label: '141 – 220 Guests', detail: 'Ballroom celebration', priceDelta: 760 },
  { id: '220+', label: '220+ Guests', detail: 'Couture multi-station gala', priceDelta: 1050 },
];

export const CAKE_SIZES: OptionCardItem[] = [
  { id: 'petite', label: 'Petite Couture (6" / 8")', detail: 'Approx. 40–55 celebratory slices', priceDelta: 420 },
  { id: 'classic', label: 'Classic Atelier (6" / 8" / 10")', detail: 'Approx. 75–95 celebratory slices', priceDelta: 680 },
  { id: 'grand', label: 'Grand Estate (6" / 8" / 10" / 12")', detail: 'Approx. 120–150 celebratory slices', priceDelta: 980 },
  { id: 'statement', label: 'Monumental (5" / 7" / 9" / 11" / 14")', detail: 'Approx. 180–220 celebratory slices', priceDelta: 1380 },
];

export const TIER_OPTIONS: OptionCardItem[] = [
  { id: '2-tiers', label: '2 Tiers', detail: 'Understated architectural proportion', priceDelta: 0 },
  { id: '3-tiers', label: '3 Tiers', detail: 'Signature balanced silhouette', priceDelta: 160 },
  { id: '4-tiers', label: '4 Tiers', detail: 'Elevated reception centerpiece', priceDelta: 340 },
  { id: '5-tiers', label: '5 Tiers', detail: 'Grand theatrical height', priceDelta: 560 },
];

export const FLAVOR_OPTIONS: OptionCardItem[] = [
  { id: 'vanilla-bean', label: 'Madagascar Vanilla Bean', detail: 'Cultured butter sponge steeped with whole vanilla pods', priceDelta: 0 },
  { id: 'belgian-chocolate', label: '70% Dark Couverture', detail: 'Velvet cocoa crumb with espresso warmth', priceDelta: 45 },
  { id: 'lemon-elderflower', label: 'Amalfi Lemon & Elderflower', detail: 'Bright citrus zest brushed with floral syrup', priceDelta: 55 },
  { id: 'champagne-berry', label: 'Pink Champagne Sponge', detail: 'Delicate bubbly crumb with macerated berry note', priceDelta: 75 },
  { id: 'pistachio-rose', label: 'Roasted Pistachio & Rosewater', detail: 'Nutty Sicilian pistachio folded with subtle botanicals', priceDelta: 85 },
  { id: 'red-velvet', label: 'Heritage Cocoa Velvet', detail: 'Traditional buttermilk cocoa sponge', priceDelta: 45 },
];

export const FILLING_OPTIONS: OptionCardItem[] = [
  { id: 'vanilla-creme', label: 'Whipped Mascarpone Crème', detail: 'Light, silken cream with Madagascar vanilla', priceDelta: 0 },
  { id: 'raspberry-compote', label: 'Wild Raspberry Compote', detail: 'Tart whole-berry reduction balanced with cream', priceDelta: 50 },
  { id: 'salted-caramel', label: 'Fleur de Sel Praline Caramel', detail: 'Toasted hazelnut praline & sea-salt caramel', priceDelta: 65 },
  { id: 'dark-ganache', label: 'Single-Origin Dark Ganache', detail: 'Rich whipped Valrhona-style chocolate emulsion', priceDelta: 60 },
  { id: 'lemon-curd', label: 'Meyer Lemon Curd', detail: 'Silky orchard citrus curd folded with sweet cream', priceDelta: 55 },
  { id: 'passionfruit', label: 'Passionfruit & White Chocolate', detail: 'Bright tropical acidity layered with ivory mousse', priceDelta: 70 },
];

export const FROSTING_OPTIONS: OptionCardItem[] = [
  { id: 'swiss-meringue', label: 'Swiss Meringue Buttercream', detail: 'Feather-light, satin-matte finish with low sweetness', priceDelta: 0 },
  { id: 'silk-fondant', label: 'Couture Rolled Fondant', detail: 'Porcelain-smooth surface suited to architectural draping', priceDelta: 120 },
  { id: 'semi-naked', label: 'Semi-Naked Artisan Veil', detail: 'Lightly troweled buttercream revealing tender sponge', priceDelta: 0 },
  { id: 'whipped-ganache', label: 'Whipped Ivory Ganache', detail: 'Crisp structural edges with rich cocoa butter body', priceDelta: 95 },
];

export const DECORATIVE_ELEMENTS: OptionCardItem[] = [
  { id: 'sugar-roses', label: 'Hand-Sculpted Sugar Roses', detail: 'Lifelike botanical petals wired by hand', priceDelta: 165 },
  { id: 'fresh-botanicals', label: 'Organic Fresh Garden Blooms', detail: 'Food-safe seasonal roses, orchids & eucalyptus', priceDelta: 110 },
  { id: 'gold-leaf', label: '24k Edible Gold Leaf', detail: 'Hand-burnished metallic leafing', priceDelta: 140 },
  { id: 'fondant-draping', label: 'Pleated Silk Swags', detail: 'Sculpted architectural fondant folds', priceDelta: 130 },
  { id: 'pearl-borders', label: 'Hand-Piped Pearl Borders', detail: 'Precision-spaced royal icing & buttercream pearls', priceDelta: 65 },
  { id: 'macarons', label: 'Artisan French Macarons', detail: 'Champagne & vanilla bean shells brushed in gold', priceDelta: 95 },
  { id: 'custom-topper', label: 'Custom Monogram / Script Topper', detail: 'Heirloom laser-cut crest or calligraphy topper', priceDelta: 75 },
];
