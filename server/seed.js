require('dotenv').config();
const connectDB = require('./config/db');
const User = require('./models/User');
const Product = require('./models/Product');
const Quote = require('./models/Quote');
const Order = require('./models/Order');

async function seed() {
  await connectDB();
  console.log('Clearing existing data...');
  await Promise.all([User.deleteMany({}), Product.deleteMany({}), Quote.deleteMany({}), Order.deleteMany({})]);

  console.log('Seeding users...');
  const admin = await User.create({
    name: 'Amara Hossain',
    email: 'admin@fibreway.com',
    password: 'password123',
    role: 'admin',
    company: 'Fibreway Apparel Sourcing',
  });

  const agent1 = await User.create({
    name: 'Rafiq Islam',
    email: 'rafiq@fibreway.com',
    password: 'password123',
    role: 'agent',
    company: 'Fibreway Apparel Sourcing',
    avatarColor: '#A8714F',
  });

  const agent2 = await User.create({
    name: 'Nadia Karim',
    email: 'nadia@fibreway.com',
    password: 'password123',
    role: 'agent',
    company: 'Fibreway Apparel Sourcing',
    avatarColor: '#8A9A7E',
  });

  const buyer1 = await User.create({
    name: 'James Whitfield',
    email: 'james@northlanebrands.com',
    password: 'password123',
    role: 'buyer',
    company: 'Northlane Brands',
    country: 'United Kingdom',
    assignedAgent: agent1._id,
  });

  const buyer2 = await User.create({
    name: 'Sofia Marchetti',
    email: 'sofia@aldoretail.it',
    password: 'password123',
    role: 'buyer',
    company: 'Aldo Retail Group',
    country: 'Italy',
    assignedAgent: agent2._id,
  });

  console.log('Seeding products...');
  const products = await Product.insertMany([
    {
      name: 'Classic Crewneck Tee',
      category: 'T-Shirts',
      description: 'Combed cotton crewneck, available in 180-220 GSM, ideal for everyday basics and brand staples.',
      minOrderQty: 500,
      leadTimeDays: 35,
      fabricOptions: ['100% Combed Cotton', 'CVC 60/40', 'Tri-blend'],
      isFeatured: true,
    },
    {
      name: 'Performance Polo',
      category: 'Polo Shirts',
      description: 'Moisture-wicking pique polo built for corporate and team-wear programs.',
      minOrderQty: 300,
      leadTimeDays: 40,
      fabricOptions: ['Pique Cotton', 'Performance Mesh'],
      isFeatured: true,
    },
    {
      name: 'Fleece Pullover Hoodie',
      category: 'Hoodies & Sweatshirts',
      description: 'Heavyweight brushed fleece hoodie with reinforced stitching for streetwear and outdoor lines.',
      minOrderQty: 400,
      leadTimeDays: 45,
      fabricOptions: ['320 GSM Fleece', 'Organic Cotton Blend'],
      isFeatured: true,
    },
    {
      name: 'Ribbed Knit Sweater',
      category: 'Knitwear',
      description: 'Fine-gauge ribbed knitwear suitable for transitional and winter retail seasons.',
      minOrderQty: 350,
      leadTimeDays: 50,
      fabricOptions: ['Acrylic Blend', 'Merino Blend'],
    },
    {
      name: 'Tailored Woven Shirt',
      category: 'Woven Garments',
      description: 'Structured woven shirting with precision pattern grading for formal and smart-casual lines.',
      minOrderQty: 400,
      leadTimeDays: 42,
      fabricOptions: ['Oxford Cotton', 'Poplin'],
    },
    {
      name: 'Infant Bodysuit Set',
      category: 'Babywear & Childrenswear',
      description: 'Soft-touch interlock bodysuits, OEKO-TEX compliant fabric sourcing available on request.',
      minOrderQty: 600,
      leadTimeDays: 38,
      fabricOptions: ['Organic Interlock Cotton'],
    },
    {
      name: 'Custom Private Label Program',
      category: 'Private Label',
      description: 'End-to-end private label development: design support, tech packs, sampling, and bulk production under your brand.',
      minOrderQty: 1000,
      leadTimeDays: 60,
      fabricOptions: ['Client-specified'],
      isFeatured: true,
    },
  ]);

  console.log('Seeding quotes...');
  await Quote.insertMany([
    {
      buyer: buyer1._id,
      productCategory: 'Hoodies & Sweatshirts',
      targetQuantity: 2000,
      targetPriceUSD: 8.5,
      details: 'Looking to launch a new streetwear capsule for autumn. Need fleece-weight options and a fast sample turnaround.',
      status: 'reviewing',
      assignedAgent: agent1._id,
    },
    {
      guestName: 'Marcus Lee',
      guestEmail: 'marcus@triadapparel.com',
      guestCompany: 'Triad Apparel Co.',
      productCategory: 'T-Shirts',
      targetQuantity: 5000,
      details: 'Exploring a long-term supplier for our core basics line. Want to understand MOQ flexibility and pricing tiers.',
      status: 'new',
    },
    {
      buyer: buyer2._id,
      productCategory: 'Knitwear',
      targetQuantity: 1500,
      targetPriceUSD: 12,
      details: 'Need a ribbed knit sweater program for our winter 2026 collection, merino blend preferred.',
      status: 'quoted',
      assignedAgent: agent2._id,
      quotedPriceUSD: 11.4,
    },
  ]);

  console.log('Seeding orders...');
  await Order.insertMany([
    {
      orderCode: 'FB-24091',
      buyer: buyer1._id,
      agent: agent1._id,
      product: products[2]._id,
      quantity: 2000,
      unitPriceUSD: 8.2,
      currentStage: 'Produce',
      stageHistory: [
        { stage: 'Source', note: 'Order confirmed, fabric sourcing started' },
        { stage: 'Develop', note: 'Sample approved by buyer' },
        { stage: 'Produce', note: 'Bulk cutting in progress' },
      ],
      estimatedShipDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 18),
      documents: [
        { title: 'Tech Pack v2', type: 'Tech Pack', fileUrl: '#' },
      ],
    },
    {
      orderCode: 'FB-24077',
      buyer: buyer2._id,
      agent: agent2._id,
      product: products[3]._id,
      quantity: 1500,
      unitPriceUSD: 11.4,
      currentStage: 'Inspect',
      stageHistory: [
        { stage: 'Source', note: 'Order confirmed' },
        { stage: 'Develop', note: 'Sample approved' },
        { stage: 'Produce', note: 'Bulk production completed' },
        { stage: 'Inspect', note: 'Final QC inspection scheduled' },
      ],
      estimatedShipDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 6),
      documents: [
        { title: 'QC Report - Pre-final', type: 'QC Report', fileUrl: '#' },
      ],
    },
  ]);

  console.log('Seed complete.');
  console.log('Login credentials (all use password: password123):');
  console.log('  Admin:  admin@fibreway.com');
  console.log('  Agent:  rafiq@fibreway.com / nadia@fibreway.com');
  console.log('  Buyer:  james@northlanebrands.com / sofia@aldoretail.it');
  process.exit(0);
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
