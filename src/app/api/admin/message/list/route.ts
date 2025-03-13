import connectToDB from "@/configs/db";
import Message from "@/models/Message"

export async function GET() {
    try {
        await connectToDB()
        const messagesList = await Message.find().select("-__v -updatedAt")

        return Response.json({data: messagesList}, {status: 200})

    } catch (e: any) {
        return Response.json({message: e}, {status: 500})
    }
}