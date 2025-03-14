import connectToDB from "@/configs/db";

export async function POST(req: Request) {
  try {
    await connectToDB();
    const formData = await req.formData();
    const file = formData.get("image") as File;
    const link = formData.get("link") as string;
    const type = formData.get("type") as string;


  } catch (error) {
    return Response.json({ message: error }, { status: 500 });
  }
}
