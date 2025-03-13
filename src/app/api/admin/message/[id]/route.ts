import connectToDB from "@/configs/db";
import Message from "@/models/Message"

export async function DELETE(_, { params }){
    try {
        await connectToDB()
        const id = params.id

        if (!id) {
            return Response.json({ message: "شناسه معتبر نیست!" }, { status: 400 });
        }

        const foundedMessage = await Message.findById(id)

        if(!foundedMessage){
            return Response.json({message: "یافت نشد!"}, {status: 400})
        }

        await Message.deleteOne({_id: id})

        return Response.json({message: "پیام با موفقیت حذف شد"}, {status: 200})
    }catch (e) {
        return Response.json({message: e}, {status: 500})
    }
}