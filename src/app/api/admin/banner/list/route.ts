import connectToDB from "@/configs/db";
import Banner from "@/models/Banner";

export async function GET() {
  try {
    await connectToDB();
    const bannersList = await Banner.find().select("-__v -updatedAt");

    return Response.json({ data: bannersList }, { status: 200 });
  } catch (e) {
    return Response.json({ message: e }, { status: 500 });
  }
}
