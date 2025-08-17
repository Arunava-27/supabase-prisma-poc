import { PrismaClient, Prisma, user, post } from "@prisma/client";

//* Prisma Client initialization
const prisma = new PrismaClient();

//* User creation
const getUsers = (): Prisma.userCreateInput[] => [
  // {
  //   name: "Alice",
  //   email: "alice@example.com",
  // },
  // {
  //   name: "Bob",
  //   email: "bob@example.com",
  // },
  // {
  //   name: "Charlie",
  //   email: "charlie@example.com",
  // },
  {
    name: "David",
    email: "david@example.com",
  }
];

//* Post creation
const getPosts = (users: user[]): Prisma.postCreateInput[] => [
  // {
  //   title: "First Post",
  //   content: "This is the content of the first post.",
  //   author: {
  //     connect: { id: users[0].id },
  //   },
  // },
  // {
  //   title: "Second Post",
  //   content: "This is the content of the second post.",
  //   author: {
  //     connect: { id: users[1].id },
  //   },
  // },
  // {
  //   title: "Third Post",
  //   content: "This is the content of the third post.",
  //   author: {
  //     connect: { id: users[2].id },
  //   },
  // },
  {
    title: "Fourth Post",
    content: "This is the content of the fourth post.",
    author: {
      connect: { id: users[0].id },
    },
  }
];

//* Comment creation
const getComments = (
  users: user[],
  posts: post[]
): Prisma.commentCreateInput[] => [
  // {
  //   content: "This is a comment on the first post.",
  //   creator: {
  //     connect: { id: users[0].id },
  //   },
  //   post: {
  //     connect: { id: posts[0].id },
  //   },
  // },
  // {
  //   content: "This is a comment on the second post.",
  //   creator: {
  //     connect: { id: users[1].id },
  //   },
  //   post: {
  //     connect: { id: posts[1].id },
  //   },
  // },
  // {
  //   content: "This is a comment on the third post.",
  //   creator: {
  //     connect: { id: users[2].id },
  //   },
  //   post: {
  //     connect: { id: posts[2].id },
  //   },
  // },
  {
    content: "This is a comment on the fourth post.",
    creator: {
      connect: { id: users[0].id },
    },
    post: {
      connect: { id: posts[0].id },
    },
  }
];

//* Main function
const main = async () => {
  const users = await Promise.all(
    getUsers().map((user) => prisma.user.create({ data: user }))
  );
  const posts = await Promise.all(
    getPosts(users).map((post) => prisma.post.create({ data: post }))
  );
  const comments = await Promise.all(
    getComments(users, posts).map((comment) =>
      prisma.comment.create({ data: comment })
    )
  );
};

main().catch((e) => {
  console.error(e);
  process.exit(1);
});