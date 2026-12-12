import { useState } from "react";
import PageWraper from "@/Components/ui/CustomUi/PageWraper";
import ReuseBackLink from "@/Components/ui/CustomUi/ReuseBackLink";
import HelpContactBanner from "@/Components/Dashboard/Profile/HelpContactBanner";
import FaqSection from "@/Components/Dashboard/Profile/FaqSection";
import { HELP_CONTACTS } from "@/Components/Dashboard/Profile/profileConstants";
import { useGetFaqsQuery } from "@/redux/features/profile/profileApi";

const HelpPage = () => {
  const [search, setSearch] = useState("");
  const { data, isFetching } = useGetFaqsQuery();

  // The FAQ endpoint has no search parameter, so the list is filtered here.
  const term = search.trim().toLowerCase();
  const faqs = (data?.data ?? []).filter(
    (faq) =>
      !term ||
      faq.question.toLowerCase().includes(term) ||
      faq.answer.toLowerCase().includes(term),
  );

  return (
    <PageWraper className="min-h-0 space-y-4 p-4 sm:p-6 lg:p-8">
      <div className="space-y-2">
        <ReuseBackLink to="/admin/profile" label="Back to My Profile" />
        <h1 className="text-2xl font-semibold tracking-tight text-black">
          Get Help
        </h1>
      </div>
      <div className="max-w-3xl space-y-3">
        {HELP_CONTACTS.map((contact) => (
          <HelpContactBanner key={contact.id} contact={contact} />
        ))}
        <FaqSection faqs={faqs} isFetching={isFetching} onSearch={setSearch} />
      </div>
    </PageWraper>
  );
};

export default HelpPage;
