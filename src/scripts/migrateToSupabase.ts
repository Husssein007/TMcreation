/**
 * Migration Script: Push existing collections to Supabase
 * 
 * Run this once to migrate your static data to Supabase database
 * 
 * Usage:
 * 1. Make sure .env.local has your Supabase credentials
 * 2. Run: npx tsx src/scripts/migrateToSupabase.ts
 */

import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.VITE_SUPABASE_URL || ''
const supabaseAnonKey = process.env.VITE_SUPABASE_ANON_KEY || ''

if (!supabaseUrl || !supabaseAnonKey) {
  console.error('❌ Missing Supabase credentials in .env.local')
  console.error('Please add:')
  console.error('  VITE_SUPABASE_URL=your-url')
  console.error('  VITE_SUPABASE_ANON_KEY=your-key')
  process.exit(1)
}

const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Define collections with image paths as strings
const collections = [
  {
    slug: "soltana",
    name: "Soltana",
    tagline_fr: "La Reine en Vous",
    tagline_en: "The Queen Within",
    description_fr: "Une collection royale inspirée des traditions nuptiales tunisiennes. Tissus luxueux, broderies dorées et silhouettes majestueuses pour que chaque femme se sente reine.",
    description_en: "A regal collection inspired by Tunisian bridal traditions. Luxurious fabrics, intricate gold embroidery, and majestic silhouettes designed to make every woman feel like a queen.",
    image: "/src/assets/collection-amazigh.jpg",
    gallery_images: [],
    background_color: "#1a1008",
    text_color: "light",
    sections: [
      { id: "s1", type: "hero", title: "Soltana", subtitle: "La Reine en Vous" },
      { id: "s2", type: "text-block", title: "The Story", description: { fr: "Enracinée dans la grandeur de l'héritage nuptial tunisien, la collection Soltana réinvente les tenues de cérémonie traditionnelles pour la femme moderne. Chaque pièce est confectionnée à la main avec une attention méticuleuse aux détails.", en: "Rooted in the grandeur of Tunisian bridal heritage, the Soltana collection reimagines traditional ceremonial wear for the modern woman. Every piece is handcrafted with meticulous attention to detail." } },
      { id: "s3", type: "image-grid", title: "The Collection" },
      { id: "s4", type: "quote", description: { fr: "Chaque femme mérite de se sentir reine — Soltana rend ce moment éternel.", en: "Every woman deserves to feel like royalty — Soltana makes that moment eternal." } },
    ],
    featured: true,
    piece_count: 12,
  },
  {
    slug: "ramadan",
    name: "Ramadan",
    tagline_fr: "Élégance Lumineuse",
    tagline_en: "Luminous Elegance",
    description_fr: "Célébrez le mois sacré avec style. Kaftans fluides, abayas brodées et pièces en soie aux tons de pierres précieuses avec des détails dorés. Là où la pudeur rencontre la magnificence.",
    description_en: "Celebrate the holy month in style. Flowing kaftans, embroidered abayas, and silk pieces in rich jewel tones with intricate gold detailing. Where modesty meets magnificence.",
    image: "/src/assets/collection-ramadan.jpg",
    gallery_images: [],
    background_color: "#0d0618",
    text_color: "light",
    sections: [
      { id: "s1", type: "hero", title: "Ramadan", subtitle: "Luminous Elegance" },
      { id: "s2", type: "text-block", title: "Sacred Beauty", description: { fr: "Une collection qui célèbre l'élégance de la pudeur. Kaftans fluides, abayas brodées et foulards en soie aux tons de pierres précieuses qui brillent de grâce spirituelle.", en: "A collection that celebrates the elegance of modesty. Flowing kaftans, embroidered abayas, and silk scarves in jewel tones that shimmer with spiritual grace." } },
      { id: "s3", type: "image-grid", title: "The Pieces" },
    ],
    featured: true,
    piece_count: 8,
  },
  {
    slug: "sahara",
    name: "Sahara",
    tagline_fr: "Rêves du Désert",
    tagline_en: "Desert Dreams",
    description_fr: "Tons terreux et tissus fluides inspirés par la vaste beauté du Sahara. Une collection où la chaleur du soleil du désert est tissée dans chaque fil.",
    description_en: "Earth tones and flowing fabrics inspired by the vast beauty of the Sahara. A collection where the warmth of the desert sun is woven into every thread.",
    image: "/src/assets/collection-sahara.jpg",
    gallery_images: [],
    background_color: "#2a1a0a",
    text_color: "light",
    sections: [
      { id: "s1", type: "hero", title: "Sahara", subtitle: "Desert Dreams" },
      { id: "s2", type: "text-block", title: "The Essence", description: { fr: "Inspirée des teintes chaudes des couchers de soleil du désert et des formes fluides des dunes de sable, cette collection capture la beauté sauvage du Sahara dans chaque pièce.", en: "Drawn from the warm hues of desert sunsets and the flowing forms of sand dunes, this collection captures the untamed beauty of the Sahara in every piece." } },
      { id: "s3", type: "image-grid", title: "Explore" },
    ],
    featured: true,
    piece_count: 10,
  },
  {
    slug: "nuit",
    name: "Nuit",
    tagline_fr: "Après la Tombée du Jour",
    tagline_en: "After Dark",
    description_fr: "Le glamour du soir à son apogée. Bleus de minuit, ornements argentés et silhouettes dramatiques pour la femme qui domine la nuit.",
    description_en: "Evening glamour at its finest. Midnight blues, silver embellishments, and dramatic silhouettes for the woman who owns the night.",
    image: "/src/assets/collection-nuit.jpg",
    gallery_images: [],
    background_color: "#050a18",
    text_color: "light",
    sections: [
      { id: "s1", type: "hero", title: "Nuit", subtitle: "After Dark" },
      { id: "s2", type: "text-block", title: "The Night", description: { fr: "Quand le soleil se couche, l'élégance s'élève. Cette collection est pour la femme qui domine chaque pièce qu'elle entre, drapée de bleus de minuit et d'argents célestes.", en: "When the sun sets, elegance rises. This collection is for the woman who commands every room she enters, draped in midnight blues and celestial silvers." } },
      { id: "s3", type: "image-grid", title: "The Gowns" },
    ],
    featured: false,
    piece_count: 6,
  },
  {
    slug: "a-la-une",
    name: "À La Une",
    tagline_fr: "Chic Sans Effort",
    tagline_en: "Effortless Chic",
    description_fr: "Élégance intemporelle au quotidien. Lignes épurées, tissus luxueux et coupes impeccables pour la femme tunisienne moderne.",
    description_en: "Timeless everyday elegance. Clean lines, luxurious fabrics, and impeccable tailoring for the modern Tunisian woman.",
    image: "/src/assets/collection-essentials.jpg",
    gallery_images: [],
    background_color: "#f5f0eb",
    text_color: "dark",
    sections: [
      { id: "s1", type: "hero", title: "À La Une", subtitle: "Effortless Chic" },
      { id: "s2", type: "text-block", title: "Modern Classics", description: { fr: "La pierre angulaire de toute garde-robe. Des pièces conçues pour transcender les saisons, confectionnées à partir des matériaux les plus fins avec une attention méticuleuse aux détails.", en: "The cornerstone of every wardrobe. Pieces designed to transcend seasons, crafted from the finest materials with meticulous attention to detail." } },
      { id: "s3", type: "image-grid", title: "Discover" },
    ],
    featured: false,
    piece_count: 15,
  },
]

async function migrateCollections() {
  console.log('🚀 Starting migration to Supabase...\n')

  try {
    // Check if collections already exist
    const { data: existing, error: checkError } = await supabase
      .from('collections')
      .select('slug')

    if (checkError) {
      console.error('❌ Error checking existing collections:', checkError.message)
      return
    }

    const existingSlugs = new Set(existing?.map((c: any) => c.slug) || [])
    console.log(`📊 Found ${existingSlugs.size} existing collections in Supabase\n`)

    // Migrate each collection
    let added = 0
    let skipped = 0

    for (const collection of collections) {
      if (existingSlugs.has(collection.slug)) {
        console.log(`⏭️  Skipping "${collection.name}" (already exists)`)
        skipped++
        continue
      }

      console.log(`📝 Migrating "${collection.name}"...`)

      const { error } = await supabase
        .from('collections')
        .insert([collection])

      if (error) {
        console.error(`   ❌ Error: ${error.message}`)
      } else {
        console.log(`   ✅ Success!`)
        added++
      }
    }

    console.log('\n' + '='.repeat(50))
    console.log('📊 Migration Summary:')
    console.log(`   ✅ Added: ${added}`)
    console.log(`   ⏭️  Skipped: ${skipped}`)
    console.log(`   📦 Total: ${collections.length}`)
    console.log('='.repeat(50))

    if (added > 0) {
      console.log('\n✨ Migration completed successfully!')
      console.log('🎉 Your collections are now in Supabase!')
      console.log('\n💡 Next steps:')
      console.log('   1. Go to Supabase → Table Editor → collections')
      console.log('   2. Verify your data is there')
      console.log('   3. Run: npm run dev')
      console.log('   4. Test the admin panel')
    } else {
      console.log('\n✨ All collections already migrated!')
    }

  } catch (error) {
    console.error('\n❌ Migration failed:', error)
    process.exit(1)
  }
}

// Run migration
migrateCollections()
