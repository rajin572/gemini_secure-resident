import { useGetMeQuery } from "@/redux/features/auth/authApi";

const useCommunityId = (): number | undefined => {
  const { data } = useGetMeQuery();
  return data?.data?.resident?.community_id;
};

export default useCommunityId;
