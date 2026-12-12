import { useParams } from "react-router-dom";
import PageWraper from "@/Components/ui/CustomUi/PageWraper";
import ReuseBackLink from "@/Components/ui/CustomUi/ReuseBackLink";
import SpinLoader from "@/Components/ui/CustomUi/SpinLoader";
import EmergencyContactForm from "@/Components/Dashboard/Profile/EmergencyContactForm";
import { useGetEmergencyContactDetailsQuery } from "@/redux/features/profile/profileApi";

const EmergencyContactFormPage = () => {
  const { contactId } = useParams<{ contactId: string }>();

  const { data, isFetching } = useGetEmergencyContactDetailsQuery(contactId ?? "", {
    skip: !contactId,
    refetchOnMountOrArgChange: true,
  });
  const contact = data?.data;

  return (
    <PageWraper className="min-h-0 space-y-5 p-4 sm:p-6 lg:p-8">
      <ReuseBackLink
        to="/admin/profile/emergency-contacts"
        label="Back to Emergency Contacts"
      />
      {contactId && (isFetching || !contact) ? (
        <div className="flex justify-center py-20">
          <SpinLoader />
        </div>
      ) : (
        <EmergencyContactForm key={contact?.id ?? "new"} contact={contact} />
      )}
    </PageWraper>
  );
};

export default EmergencyContactFormPage;
