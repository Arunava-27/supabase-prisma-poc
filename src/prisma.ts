import { PrismaClient } from "@prisma/client";

const client = new PrismaClient();

const main = async () => {
  const posts = await client.post.findFirst({
    where: {
        title: "Fourth Post",
    },
    include: {
      author: true,
      comments: true,
    },
  });
  console.log(posts);
};

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await client.$disconnect();
  });
