import { useGetMeQuery } from "@/redux/features/auth/authApi";

const useResidentId = (): number | undefined => {
  const { data } = useGetMeQuery();
  return data?.data?.resident?.id;
};

export default useResidentId;
