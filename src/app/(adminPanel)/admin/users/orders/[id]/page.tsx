import AdminUserOrderTable from "@/components/templates/AdminUserOrderTable";

async function UserOrders({params}: { params: Promise<{ id: string }>
}) {
    const { id } = await params

    return (
        <div className="flex flex-col gap-4">
            <AdminUserOrderTable id={id}/>
        </div>
    );
}

export default UserOrders;