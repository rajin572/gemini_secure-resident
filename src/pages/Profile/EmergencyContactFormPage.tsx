import { useParams } from "react-router-dom";
import PageWraper from "@/Components/ui/CustomUi/PageWraper";
import ReuseBackLink from "@/Components/ui/CustomUi/ReuseBackLink";
import EmergencyContactForm from "@/Components/Dashboard/Profile/EmergencyContactForm";
import { getDummyEmergencyContact } from "@/Components/Dashboard/Profile/profileDummyData";
// import { useGetEmergencyContactDetailsQuery } from "@/redux/features/profile/profileApi";
// import SpinLoader from "@/Components/ui/CustomUi/SpinLoader";

const EmergencyContactFormPage = () => {
  const { contactId } = useParams<{ contactId: string }>();

  // TODO: wire to useGetEmergencyContactDetailsQuery once the endpoint exists.
  // const { data, isFetching } = useGetEmergencyContactDetailsQuery(contactId ?? "", {
  //   skip: !contactId,
  //   refetchOnMountOrArgChange: true,
  // });
  // if (contactId && (isFetching || !data?.data)) {
  //   return <div className="flex justify-center py-20"><SpinLoader /></div>;
  // }
  // const contact = data?.data;
  const contact = getDummyEmergencyContact(contactId);

  return (
    <PageWraper className="min-h-0 space-y-5 p-4 sm:p-6 lg:p-8">
      <ReuseBackLink
        to="/admin/profile/emergency-contacts"
        label="Back to Emergency Contacts"
      />
      <EmergencyContactForm key={contact?._id ?? "new"} contact={contact} />
    </PageWraper>
  );
};

export default EmergencyContactFormPage;
