import PageWraper from "@/Components/ui/CustomUi/PageWraper";
import ReuseBackLink from "@/Components/ui/CustomUi/ReuseBackLink";
import ReuseCard from "@/Components/ui/CustomUi/ReuseCard";
import AutoPayHeader from "@/Components/Dashboard/Dues/AutoPayHeader";
import AutoPayInfoTiles from "@/Components/Dashboard/Dues/AutoPayInfoTiles";
import SavedCardsSection from "@/Components/Dashboard/Dues/SavedCardsSection";
import {
  DUMMY_AUTOPAY,
  DUMMY_PAYMENT_CARDS,
} from "@/Components/Dashboard/Dues/duesDummyData";
// import {
//   useGetAutoPaySettingsQuery,
//   useGetPaymentCardsQuery,
//   useUpdateAutoPayMutation,
// } from "@/redux/features/dues/duesApi";
// import { tryCatchWrapper } from "@/utils/tryCatchWrapper";
// import SpinLoader from "@/Components/ui/CustomUi/SpinLoader";

const AutoPaySettingsPage = () => {
  // TODO: wire to useGetAutoPaySettingsQuery, useGetPaymentCardsQuery and useUpdateAutoPayMutation once the endpoints exist.
  // const { data: autoPayData, isFetching: isAutoPayFetching } = useGetAutoPaySettingsQuery(undefined, {
  //   refetchOnMountOrArgChange: true,
  // });
  // const { data: cardsData, isFetching: isCardsFetching } = useGetPaymentCardsQuery(undefined, {
  //   refetchOnMountOrArgChange: true,
  // });
  // const [updateAutoPay] = useUpdateAutoPayMutation();
  // if (isAutoPayFetching || isCardsFetching || !autoPayData?.data) {
  //   return <div className="flex justify-center py-20"><SpinLoader /></div>;
  // }
  // const settings = autoPayData.data;
  // const cards = cardsData?.data ?? [];
  const settings = DUMMY_AUTOPAY;
  const cards = DUMMY_PAYMENT_CARDS;

  const handleToggleAutoPay = async (_enabled: boolean) => {
    // await tryCatchWrapper(
    //   updateAutoPay,
    //   { body: { enabled: _enabled } },
    //   { toastLoadingMessage: "Updating AutoPay..." }
    // );
  };

  return (
    <PageWraper className="min-h-0 space-y-5 p-4 sm:p-6 lg:p-8">
      <ReuseBackLink to="/admin/dues" label="Back to Community Dues" />
      <ReuseCard className="max-w-3xl p-5 sm:p-6">
        <AutoPayHeader
          enabled={settings.enabled}
          onToggle={handleToggleAutoPay}
        />
        <AutoPayInfoTiles settings={settings} />
        <SavedCardsSection cards={cards} />
      </ReuseCard>
    </PageWraper>
  );
};

export default AutoPaySettingsPage;
