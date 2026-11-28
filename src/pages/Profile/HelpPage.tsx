import { useState } from "react";
import PageWraper from "@/Components/ui/CustomUi/PageWraper";
import ReuseBackLink from "@/Components/ui/CustomUi/ReuseBackLink";
import HelpContactBanner from "@/Components/Dashboard/Profile/HelpContactBanner";
import FaqSection from "@/Components/Dashboard/Profile/FaqSection";
import { DUMMY_HELP_CENTER } from "@/Components/Dashboard/Profile/profileDummyData";
// import { useGetHelpCenterQuery } from "@/redux/features/profile/profileApi";

const HelpPage = () => {
  // TODO: change to `const [search, setSearch]` when wiring useGetHelpCenterQuery.
  const [, setSearch] = useState("");

  // TODO: wire to useGetHelpCenterQuery once the endpoint exists.
  // const { data } = useGetHelpCenterQuery(
  //   { searchTerm: search.length > 0 ? search : undefined },
  //   { refetchOnMountOrArgChange: true }
  // );
  // const contacts = data?.data?.contacts ?? [];
  // const faqs = data?.data?.faqs ?? [];
  const contacts = DUMMY_HELP_CENTER.contacts;
  const faqs = DUMMY_HELP_CENTER.faqs;

  return (
    <PageWraper className="min-h-0 space-y-4 p-4 sm:p-6 lg:p-8">
      <div className="space-y-2">
        <ReuseBackLink to="/admin/profile" label="Back to My Profile" />
        <h1 className="text-2xl font-semibold tracking-tight text-black">
          Get Help
        </h1>
      </div>
      <div className="max-w-3xl space-y-3">
        {contacts.map((contact) => (
          <HelpContactBanner key={contact._id} contact={contact} />
        ))}
        <FaqSection faqs={faqs} onSearch={setSearch} />
      </div>
    </PageWraper>
  );
};

export default HelpPage;
