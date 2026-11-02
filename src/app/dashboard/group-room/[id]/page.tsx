import GroupRoomIdPage from "@/components/dashboard/group-room/main_id";
import Policy from "@/components/pop/policy";

export default async function GroupRoomId({ params }: { params: Promise<{ id: string }> }) {
  return (
    <>
      <Policy />
      <GroupRoomIdPage params={params} />
    </>
  );
}
