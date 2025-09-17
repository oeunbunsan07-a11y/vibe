
import { prisma } from "@/lib/db";

export default async function Home() {
  const posts = await prisma.post.findMany();
  return (
    <div>
        {JSON.stringify(posts, null, 2)}
    </div>
  );
}
