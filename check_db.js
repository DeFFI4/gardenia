const { prisma } = require('./lib/prisma');

async function check() {
  const products = await prisma.product.findMany({
    select: { id: true, name: true, isDraft: true }
  });
  console.log('All products in DB:');
  console.log(JSON.stringify(products, null, 2));
  
  const notDraft = await prisma.product.findMany({
    where: { isDraft: false },
    select: { id: true, name: true, isDraft: true }
  });
  console.log('\nProducts with isDraft=false:');
  console.log(JSON.stringify(notDraft, null, 2));
  
  process.exit(0);
}

check().catch(e => {
  console.error(e);
  process.exit(1);
});
