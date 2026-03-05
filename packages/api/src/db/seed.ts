import { drizzle } from 'drizzle-orm/postgres-js'
import postgres from 'postgres'
import * as schema from './schema.js'

const connectionString = process.env['DATABASE_URL']
if (!connectionString) throw new Error('DATABASE_URL is required')

const client = postgres(connectionString)
const db = drizzle(client, { schema })

// ─── Customers ────────────────────────────────────────────────────────────────

const customerData: schema.NewCustomer[] = [
  {
    firstName: 'Sarah',
    lastName: 'Mitchell',
    email: 'sarah.mitchell@email.com',
    phone: '555-201-4821',
    address: '142 Maple Street',
    city: 'Portland',
    state: 'OR',
    zipCode: '97201',
    loyaltyPoints: 1250,
  },
  {
    firstName: 'James',
    lastName: 'Thornton',
    email: 'jthornton@gmail.com',
    phone: '555-304-7732',
    address: '87 Oak Avenue',
    city: 'Seattle',
    state: 'WA',
    zipCode: '98101',
    loyaltyPoints: 3400,
  },
  {
    firstName: 'Maria',
    lastName: 'Gonzalez',
    email: 'maria.g@outlook.com',
    phone: '555-412-9903',
    address: '2301 Cedar Lane',
    city: 'Denver',
    state: 'CO',
    zipCode: '80202',
    loyaltyPoints: 750,
  },
  {
    firstName: 'Derek',
    lastName: 'Okafor',
    email: 'derek.okafor@work.com',
    phone: '555-519-1147',
    address: '56 Birch Road',
    city: 'Austin',
    state: 'TX',
    zipCode: '78701',
    loyaltyPoints: 5200,
  },
  {
    firstName: 'Linda',
    lastName: 'Chung',
    email: 'lindachung@yahoo.com',
    phone: '555-623-8864',
    address: '990 Willow Court',
    city: 'San Francisco',
    state: 'CA',
    zipCode: '94102',
    loyaltyPoints: 2100,
  },
  {
    firstName: 'Ryan',
    lastName: 'Patel',
    email: 'rpatel@fastmail.com',
    phone: '555-718-3352',
    address: '33 Elm Street',
    city: 'Chicago',
    state: 'IL',
    zipCode: '60601',
    loyaltyPoints: 0,
  },
  {
    firstName: 'Tanya',
    lastName: 'Williams',
    email: 'tanya.w@email.com',
    phone: '555-824-6609',
    address: '415 Pine Blvd',
    city: 'Nashville',
    state: 'TN',
    zipCode: '37201',
    loyaltyPoints: 920,
  },
  {
    firstName: 'Carlos',
    lastName: 'Rivera',
    email: 'carlos.r@proton.me',
    phone: '555-931-2278',
    address: '7 Spruce Drive',
    city: 'Miami',
    state: 'FL',
    zipCode: '33101',
    loyaltyPoints: 1875,
  },
  {
    firstName: 'Heather',
    lastName: 'Nakamura',
    email: 'hnakamura@icloud.com',
    phone: '555-037-5514',
    address: '122 Redwood Terrace',
    city: 'Phoenix',
    state: 'AZ',
    zipCode: '85001',
    loyaltyPoints: 650,
  },
  {
    firstName: 'Marcus',
    lastName: 'Benson',
    email: 'marcus.benson@email.com',
    phone: '555-142-8831',
    address: '678 Aspen Way',
    city: 'Boulder',
    state: 'CO',
    zipCode: '80301',
    loyaltyPoints: 4100,
  },
  {
    firstName: 'Priya',
    lastName: 'Sharma',
    email: 'priya.sharma@gmail.com',
    phone: '555-256-7743',
    address: '204 Cottonwood Ave',
    city: 'Minneapolis',
    state: 'MN',
    zipCode: '55401',
    loyaltyPoints: 310,
  },
  {
    firstName: 'Tom',
    lastName: 'Hartley',
    email: 'tom.hartley@me.com',
    phone: '555-361-4420',
    address: '851 Sequoia Circle',
    city: 'Portland',
    state: 'OR',
    zipCode: '97202',
    loyaltyPoints: 2780,
  },
]

// ─── Products ─────────────────────────────────────────────────────────────────

const productData: schema.NewProduct[] = [
  // Road Bikes
  {
    sku: 'BK-RD-001',
    name: 'Trek Domane SL 6',
    description: 'Endurance road bike with IsoSpeed decoupler for all-day comfort on rough roads.',
    category: 'bike',
    brand: 'Trek',
    price: '3499.99',
    stockQuantity: 4,
  },
  {
    sku: 'BK-RD-002',
    name: 'Specialized Roubaix Comp',
    description: 'Roubaix geometry road bike with Future Shock 2.0 suspension stem.',
    category: 'bike',
    brand: 'Specialized',
    price: '4200.00',
    stockQuantity: 2,
  },
  {
    sku: 'BK-RD-003',
    name: 'Cannondale Synapse Carbon 3',
    description: 'Lightweight carbon endurance road bike with Shimano 105 groupset.',
    category: 'bike',
    brand: 'Cannondale',
    price: '2799.99',
    stockQuantity: 6,
  },
  // Mountain Bikes
  {
    sku: 'BK-MT-001',
    name: 'Trek Marlin 7',
    description: 'Versatile hardtail mountain bike with 1x drivetrain and hydraulic disc brakes.',
    category: 'bike',
    brand: 'Trek',
    price: '999.99',
    stockQuantity: 8,
  },
  {
    sku: 'BK-MT-002',
    name: 'Specialized Stumpjumper Alloy',
    description: 'Full-suspension trail bike with 130mm travel and SRAM SX Eagle 12-speed.',
    category: 'bike',
    brand: 'Specialized',
    price: '2499.99',
    stockQuantity: 3,
  },
  {
    sku: 'BK-MT-003',
    name: 'Giant Talon 1',
    description: 'Entry-level hardtail with ALUXX aluminum frame and 27.5" wheels.',
    category: 'bike',
    brand: 'Giant',
    price: '649.99',
    stockQuantity: 10,
  },
  // E-Bikes
  {
    sku: 'BK-EB-001',
    name: 'Trek Allant+ 7',
    description: 'Bosch Performance Line Speed motor, 625Wh battery, hydraulic disc brakes.',
    category: 'bike',
    brand: 'Trek',
    price: '4599.99',
    stockQuantity: 3,
  },
  {
    sku: 'BK-EB-002',
    name: 'Specialized Turbo Vado SL 4.0',
    description: 'Lightweight e-bike with SL 1.1 motor at just 320Wh battery.',
    category: 'bike',
    brand: 'Specialized',
    price: '3799.99',
    stockQuantity: 2,
  },
  {
    sku: 'BK-EB-003',
    name: 'Giant Explore E+ 2',
    description: 'SyncDrive Sport motor, EnergyPak 500Wh, built for commuting and touring.',
    category: 'bike',
    brand: 'Giant',
    price: '2999.99',
    stockQuantity: 5,
  },
  // Helmets
  {
    sku: 'AC-HM-001',
    name: 'Giro Syntax MIPS',
    description: 'Road helmet with MIPS protection, 25 vents, and integrated sunglasses dock.',
    category: 'accessory',
    brand: 'Giro',
    price: '149.99',
    stockQuantity: 15,
  },
  {
    sku: 'AC-HM-002',
    name: 'Smith Trace MIPS',
    description: 'Aero road helmet with Koroyd and MIPS for optimal impact protection.',
    category: 'accessory',
    brand: 'Smith',
    price: '249.99',
    stockQuantity: 12,
  },
  {
    sku: 'AC-HM-003',
    name: 'Bell Super Air R MIPS',
    description: 'Trail helmet with removable chin bar — one helmet for XC and enduro.',
    category: 'accessory',
    brand: 'Bell',
    price: '199.99',
    stockQuantity: 9,
  },
  // Locks
  {
    sku: 'AC-LK-001',
    name: 'Kryptonite Evolution Mini-7',
    description: 'Gold-rated U-lock with 13mm hardened steel shackle.',
    category: 'accessory',
    brand: 'Kryptonite',
    price: '59.99',
    stockQuantity: 25,
  },
  {
    sku: 'AC-LK-002',
    name: 'Hiplok Gold Chain Lock',
    description: '10mm square chain with wearable design and Gold security rating.',
    category: 'accessory',
    brand: 'Hiplok',
    price: '89.99',
    stockQuantity: 18,
  },
  // Apparel
  {
    sku: 'AP-JS-001',
    name: 'Pearl Izumi Attack Jersey',
    description: 'Men\'s short-sleeve road jersey with 3 rear pockets and full-length zipper.',
    category: 'apparel',
    brand: 'Pearl Izumi',
    price: '79.99',
    stockQuantity: 20,
  },
  {
    sku: 'AP-BB-001',
    name: 'Castelli Free Aero RC Bib Short',
    description: 'Race-fit bib short with Progetto X2 Air Seat chamois.',
    category: 'apparel',
    brand: 'Castelli',
    price: '189.99',
    stockQuantity: 14,
  },
  {
    sku: 'AP-GV-001',
    name: 'Specialized Body Geometry Grail Gloves',
    description: 'Road cycling gloves with BG Dual-Core padding and SuperFabric knuckles.',
    category: 'apparel',
    brand: 'Specialized',
    price: '44.99',
    stockQuantity: 30,
  },
  // Parts
  {
    sku: 'PT-TU-001',
    name: 'Continental Grand Prix 5000 Tire',
    description: '700x25c folding road tire with BlackChili compound and Active Comfort.',
    category: 'parts',
    brand: 'Continental',
    price: '64.99',
    stockQuantity: 40,
  },
  {
    sku: 'PT-TU-002',
    name: 'Schwalbe Marathon Plus Tire',
    description: '700x35c touring tire with SmartGuard puncture protection.',
    category: 'parts',
    brand: 'Schwalbe',
    price: '49.99',
    stockQuantity: 35,
  },
  {
    sku: 'PT-BD-001',
    name: 'Shimano 105 R7000 Brake Set',
    description: 'Dual-pivot rim brake calipers, front and rear pair.',
    category: 'parts',
    brand: 'Shimano',
    price: '74.99',
    stockQuantity: 22,
  },
  {
    sku: 'PT-CH-001',
    name: 'SRAM Rival AXS Rear Derailleur',
    description: 'Wireless electronic rear derailleur for SRAM AXS ecosystem.',
    category: 'parts',
    brand: 'SRAM',
    price: '299.99',
    stockQuantity: 7,
  },
  {
    sku: 'PT-PD-001',
    name: 'Shimano PD-R550 SPD-SL Pedals',
    description: 'Entry road clipless pedals with 6° float and wide platform.',
    category: 'parts',
    brand: 'Shimano',
    price: '54.99',
    stockQuantity: 28,
  },
  {
    sku: 'PT-SD-001',
    name: 'Selle Italia X-LR Air Cross Saddle',
    description: 'Ultralight carbon-railed saddle with titanium alloy rails.',
    category: 'parts',
    brand: 'Selle Italia',
    price: '249.99',
    stockQuantity: 11,
  },
  {
    sku: 'AC-CP-001',
    name: 'Garmin Edge 530 Computer',
    description: 'GPS cycling computer with mapping, performance metrics, and 20-hour battery.',
    category: 'accessory',
    brand: 'Garmin',
    price: '299.99',
    stockQuantity: 8,
  },
  {
    sku: 'AC-BT-001',
    name: 'Lezyne Super Drive 1800XXL Light',
    description: 'Front light with 1800-lumen output and multiple modes.',
    category: 'accessory',
    brand: 'Lezyne',
    price: '89.99',
    stockQuantity: 16,
  },
]

// ─── Seed ─────────────────────────────────────────────────────────────────────

async function seed() {
  console.log('Seeding database...')

  // Clear in reverse dependency order
  await db.delete(schema.orderItems)
  await db.delete(schema.orders)
  await db.delete(schema.products)
  await db.delete(schema.customers)
  console.log('Cleared existing data.')

  // Insert customers
  const insertedCustomers = await db.insert(schema.customers).values(customerData).returning()
  console.log(`Inserted ${insertedCustomers.length} customers.`)

  // Insert products
  const insertedProducts = await db.insert(schema.products).values(productData).returning()
  console.log(`Inserted ${insertedProducts.length} products.`)

  // Helper to get customer/product by index
  const c = (i: number) => insertedCustomers[i]!
  const p = (sku: string) => insertedProducts.find((p) => p.sku === sku)!

  // ─── Orders ─────────────────────────────────────────────────────────────────

  type OrderSeed = {
    customerId: string
    status: schema.NewOrder['status']
    shippingAddress: string
    notes?: string
    items: Array<{ productId: string; quantity: number; unitPrice: string }>
  }

  const orderSeeds: OrderSeed[] = [
    {
      customerId: c(0).id,
      status: 'delivered',
      shippingAddress: '142 Maple Street, Portland, OR 97201',
      items: [
        { productId: p('BK-RD-001').id, quantity: 1, unitPrice: p('BK-RD-001').price },
        { productId: p('AC-HM-001').id, quantity: 1, unitPrice: p('AC-HM-001').price },
        { productId: p('AC-LK-001').id, quantity: 1, unitPrice: p('AC-LK-001').price },
      ],
    },
    {
      customerId: c(1).id,
      status: 'delivered',
      shippingAddress: '87 Oak Avenue, Seattle, WA 98101',
      items: [
        { productId: p('BK-EB-001').id, quantity: 1, unitPrice: p('BK-EB-001').price },
        { productId: p('AC-CP-001').id, quantity: 1, unitPrice: p('AC-CP-001').price },
      ],
    },
    {
      customerId: c(1).id,
      status: 'shipped',
      shippingAddress: '87 Oak Avenue, Seattle, WA 98101',
      items: [
        { productId: p('AP-JS-001').id, quantity: 2, unitPrice: p('AP-JS-001').price },
        { productId: p('AP-BB-001').id, quantity: 1, unitPrice: p('AP-BB-001').price },
        { productId: p('AP-GV-001').id, quantity: 1, unitPrice: p('AP-GV-001').price },
      ],
    },
    {
      customerId: c(2).id,
      status: 'processing',
      shippingAddress: '2301 Cedar Lane, Denver, CO 80202',
      items: [
        { productId: p('BK-MT-001').id, quantity: 1, unitPrice: p('BK-MT-001').price },
        { productId: p('AC-HM-003').id, quantity: 1, unitPrice: p('AC-HM-003').price },
      ],
    },
    {
      customerId: c(3).id,
      status: 'delivered',
      shippingAddress: '56 Birch Road, Austin, TX 78701',
      items: [
        { productId: p('BK-RD-002').id, quantity: 1, unitPrice: p('BK-RD-002').price },
        { productId: p('PT-TU-001').id, quantity: 2, unitPrice: p('PT-TU-001').price },
        { productId: p('PT-BD-001').id, quantity: 1, unitPrice: p('PT-BD-001').price },
        { productId: p('PT-PD-001').id, quantity: 1, unitPrice: p('PT-PD-001').price },
      ],
    },
    {
      customerId: c(3).id,
      status: 'delivered',
      shippingAddress: '56 Birch Road, Austin, TX 78701',
      notes: 'Please use back door for delivery.',
      items: [
        { productId: p('BK-MT-002').id, quantity: 1, unitPrice: p('BK-MT-002').price },
      ],
    },
    {
      customerId: c(4).id,
      status: 'confirmed',
      shippingAddress: '990 Willow Court, San Francisco, CA 94102',
      items: [
        { productId: p('BK-EB-002').id, quantity: 1, unitPrice: p('BK-EB-002').price },
        { productId: p('AC-HM-002').id, quantity: 1, unitPrice: p('AC-HM-002').price },
        { productId: p('AC-BT-001').id, quantity: 1, unitPrice: p('AC-BT-001').price },
      ],
    },
    {
      customerId: c(5).id,
      status: 'pending',
      shippingAddress: '33 Elm Street, Chicago, IL 60601',
      items: [
        { productId: p('BK-MT-003').id, quantity: 1, unitPrice: p('BK-MT-003').price },
        { productId: p('AC-LK-002').id, quantity: 1, unitPrice: p('AC-LK-002').price },
      ],
    },
    {
      customerId: c(6).id,
      status: 'shipped',
      shippingAddress: '415 Pine Blvd, Nashville, TN 37201',
      items: [
        { productId: p('PT-CH-001').id, quantity: 1, unitPrice: p('PT-CH-001').price },
        { productId: p('PT-SD-001').id, quantity: 1, unitPrice: p('PT-SD-001').price },
      ],
    },
    {
      customerId: c(7).id,
      status: 'delivered',
      shippingAddress: '7 Spruce Drive, Miami, FL 33101',
      items: [
        { productId: p('BK-EB-003').id, quantity: 1, unitPrice: p('BK-EB-003').price },
        { productId: p('AC-CP-001').id, quantity: 1, unitPrice: p('AC-CP-001').price },
        { productId: p('AC-LK-001').id, quantity: 1, unitPrice: p('AC-LK-001').price },
      ],
    },
    {
      customerId: c(8).id,
      status: 'cancelled',
      shippingAddress: '122 Redwood Terrace, Phoenix, AZ 85001',
      notes: 'Customer requested cancellation.',
      items: [
        { productId: p('BK-RD-003').id, quantity: 1, unitPrice: p('BK-RD-003').price },
      ],
    },
    {
      customerId: c(9).id,
      status: 'delivered',
      shippingAddress: '678 Aspen Way, Boulder, CO 80301',
      items: [
        { productId: p('BK-RD-001').id, quantity: 1, unitPrice: p('BK-RD-001').price },
        { productId: p('PT-TU-001').id, quantity: 2, unitPrice: p('PT-TU-001').price },
        { productId: p('AP-JS-001').id, quantity: 1, unitPrice: p('AP-JS-001').price },
        { productId: p('AP-BB-001').id, quantity: 1, unitPrice: p('AP-BB-001').price },
      ],
    },
    {
      customerId: c(9).id,
      status: 'processing',
      shippingAddress: '678 Aspen Way, Boulder, CO 80301',
      items: [
        { productId: p('AC-HM-002').id, quantity: 1, unitPrice: p('AC-HM-002').price },
        { productId: p('AP-GV-001').id, quantity: 2, unitPrice: p('AP-GV-001').price },
      ],
    },
    {
      customerId: c(10).id,
      status: 'pending',
      shippingAddress: '204 Cottonwood Ave, Minneapolis, MN 55401',
      items: [
        { productId: p('BK-MT-001').id, quantity: 1, unitPrice: p('BK-MT-001').price },
        { productId: p('AC-HM-001').id, quantity: 1, unitPrice: p('AC-HM-001').price },
        { productId: p('AC-LK-001').id, quantity: 1, unitPrice: p('AC-LK-001').price },
      ],
    },
    {
      customerId: c(11).id,
      status: 'delivered',
      shippingAddress: '851 Sequoia Circle, Portland, OR 97202',
      items: [
        { productId: p('BK-RD-003').id, quantity: 1, unitPrice: p('BK-RD-003').price },
        { productId: p('PT-TU-002').id, quantity: 2, unitPrice: p('PT-TU-002').price },
        { productId: p('PT-PD-001').id, quantity: 1, unitPrice: p('PT-PD-001').price },
        { productId: p('AC-BT-001').id, quantity: 1, unitPrice: p('AC-BT-001').price },
      ],
    },
    {
      customerId: c(11).id,
      status: 'shipped',
      shippingAddress: '851 Sequoia Circle, Portland, OR 97202',
      items: [
        { productId: p('BK-EB-001').id, quantity: 1, unitPrice: p('BK-EB-001').price },
      ],
    },
    {
      customerId: c(0).id,
      status: 'confirmed',
      shippingAddress: '142 Maple Street, Portland, OR 97201',
      items: [
        { productId: p('AP-JS-001').id, quantity: 1, unitPrice: p('AP-JS-001').price },
        { productId: p('AP-GV-001').id, quantity: 1, unitPrice: p('AP-GV-001').price },
      ],
    },
    {
      customerId: c(4).id,
      status: 'delivered',
      shippingAddress: '990 Willow Court, San Francisco, CA 94102',
      items: [
        { productId: p('PT-CH-001').id, quantity: 1, unitPrice: p('PT-CH-001').price },
        { productId: p('PT-SD-001').id, quantity: 1, unitPrice: p('PT-SD-001').price },
        { productId: p('PT-BD-001').id, quantity: 1, unitPrice: p('PT-BD-001').price },
      ],
    },
  ]

  let orderCount = 0
  let itemCount = 0

  for (const seed of orderSeeds) {
    const subtotal = seed.items
      .reduce((sum, item) => sum + parseFloat(item.unitPrice) * item.quantity, 0)

    const tax = parseFloat((subtotal * 0.08).toFixed(2))
    const shippingCost = subtotal > 500 ? 0 : 19.99
    const totalAmount = parseFloat((subtotal + tax + shippingCost).toFixed(2))

    const [order] = await db.insert(schema.orders).values({
      customerId: seed.customerId,
      status: seed.status,
      subtotal: subtotal.toFixed(2),
      tax: tax.toFixed(2),
      shippingCost: shippingCost.toFixed(2),
      totalAmount: totalAmount.toFixed(2),
      shippingAddress: seed.shippingAddress,
      notes: seed.notes,
    }).returning()

    if (!order) throw new Error('Failed to insert order')

    const items = seed.items.map((item) => ({
      orderId: order.id,
      productId: item.productId,
      quantity: item.quantity,
      unitPrice: item.unitPrice,
      subtotal: (parseFloat(item.unitPrice) * item.quantity).toFixed(2),
    }))

    await db.insert(schema.orderItems).values(items)
    orderCount++
    itemCount += items.length
  }

  console.log(`Inserted ${orderCount} orders with ${itemCount} line items.`)
  console.log('Seed complete.')
}

seed()
  .catch((err) => {
    console.error('Seed failed:', err)
    process.exit(1)
  })
  .finally(() => client.end())
