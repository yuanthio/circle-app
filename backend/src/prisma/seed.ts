import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  await prisma.replies.deleteMany();

  await prisma.replies.createMany({
    data: [
      {
        user_id: 1,             
        thread_id: 1,
        content: "Setuju banget! Cuacanya enak buat jalan-jalan 😎",
        image: null,
        created_by: 1,
        updated_by: 1,
      },
      {
        user_id: 2,             
        thread_id: 1,
        content: "Iya nih, panas tapi ga nyengat banget hari ini.",
        image: "/uploads/reply-1.jpg",
        created_by: 2,
        updated_by: 2,
      },
      {
        user_id: 2,
        thread_id: 1,
        content: "BTW itu foto yang kamu post keren juga!",
        image: null,
        created_by: 2,
        updated_by: 2,
      },
      {
        user_id: 1,
        thread_id: 2,
        content: "Semangat broo! Kerjaannya lagi banyak ya? 💪",
        image: null,
        created_by: 1,
        updated_by: 1,
      },
      {
        user_id: 2,
        thread_id: 2,
        content: "Woke bang! Jalanin aja pelan-pelan yang penting fokus.",
        image: "/uploads/reply-2.png",
        created_by: 2,
        updated_by: 2,
      },
      {
        user_id: 1,
        thread_id: 2,
        content: "Bener, jangan lupa istirahat juga. Kalo capek ya rehat dulu.",
        image: null,
        created_by: 1,
        updated_by: 1,
      },
    ],
  });
}

main()
  .then(() => {
    console.log("Seeding replies berhasil");
  })
  .catch((err) => {
    console.error(err);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
