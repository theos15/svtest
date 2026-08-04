import { useEffect, useMemo, useState } from "react";
import { useStore } from "@nanostores/react";
import { AnimatePresence, motion } from "framer-motion";
import { HelpCircle, Sparkles } from "lucide-react";
import SectionCard from "@/qualification/components/SectionCard";
import RadioCard from "@/qualification/components/RadioCard";
import ConfirmationDialog from "@/qualification/components/ConfirmationDialog";
import LinkedPeopleList from "@/qualification/components/LinkedPeopleList";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import {
  qualificationStore,
  loadQualificationFromStorage,
  updateContact,
  updateSeller,
  updateSellerOwner,
  updateSellerBusiness,
  updateCapacity,
  updateContactDetails,
  updateLinkedPeople,
  setQualified,
} from "@/qualification/stores/qualificationStore";
import {
  defaultQualificationState,
  regions,
  sellerOptions,
  capacityOptions,
} from "@/qualification/types";
import { getLinkedPeople, getSectionCompleteState, hasText } from "@/qualification/selectors";
import { hasContactInfo } from "@/qualification/validation";

const qualificationState = qualificationStore;

type SellerType = "own" | "friend" | "business";

type FormValues = {
  contactName: string;
  sellerType?: SellerType;
  ownerFirstName: string;
  ownerLastName: string;
  ownerPhone: string;
  ownerEmail: string;
  ownerRelationship: string;
  actingForOwner: boolean;
  ownerActingForContact: boolean;
  businessName: string;
  businessPhone: string;
  businessEmail: string;
  businessVatRegistered: "yes" | "no" | "unknown";
  capacityType?: string;
  capacityVatRegistered: "yes" | "no" | "unknown";
  contactPhone: string;
  contactEmail: string;
  contactWhatsapp: "yes" | "no" | "unknown";
  contactRegion?: string;
};

function useDebouncedSave(state: typeof qualificationState) {
  useEffect(() => {
    const unsubscribe = qualificationState.listen(() => {
      localStorage.setItem("qualification-crm", JSON.stringify(qualificationState.get()));
    });
    return () => unsubscribe();
  }, []);
}

export default function QualificationPage() {
  const state = useStore(qualificationState);
  const [showSellerConfirmation, setShowSellerConfirmation] = useState(false);
  const [nextSellerType, setNextSellerType] = useState<SellerType | undefined>(undefined);
  const [undoMessage, setUndoMessage] = useState<string | null>(null);
  const [deletedLinkedId, setDeletedLinkedId] = useState<string | null>(null);
  const [showQualifiedSuccess, setShowQualifiedSuccess] = useState(false);
  const [showOutcomeDialog, setShowOutcomeDialog] = useState(false);
  const [isHydrated, setIsHydrated] = useState(false);

  const sectionComplete = useMemo(() => getSectionCompleteState(state), [state]);
  const linkedPeople = useMemo(() => getLinkedPeople(state), [state]);

  useDebouncedSave(qualificationState);

  useEffect(() => {
    loadQualificationFromStorage();
    setIsHydrated(true);
  }, []);

  const sellerHasDetails = () => {
    if (state.seller.type === "friend") {
      return [
        state.seller.owner.firstName,
        state.seller.owner.lastName,
        state.seller.owner.phone,
        state.seller.owner.email,
        state.seller.owner.relationship,
      ].some(hasText);
    }

    if (state.seller.type === "business") {
      return [state.seller.business.businessName, state.seller.business.phone, state.seller.business.email].some(hasText);
    }

    return false;
  };

  const handleSellerTypeSelect = (type: SellerType) => {
    if (state.seller.type && state.seller.type !== type && sellerHasDetails()) {
      setNextSellerType(type);
      setShowSellerConfirmation(true);
      return;
    }

    updateSeller({ type });
  };

  const confirmSellerChange = () => {
    if (!nextSellerType) return;
    const updatedSeller = {
      type: nextSellerType,
      owner: state.seller.owner,
      business: state.seller.business,
    };

    if (nextSellerType !== "friend") {
      updatedSeller.owner = { ...defaultQualificationState.seller.owner };
    }
    if (nextSellerType !== "business") {
      updatedSeller.business = { ...defaultQualificationState.seller.business };
    }

    updateSeller(updatedSeller);
    setShowSellerConfirmation(false);
    setNextSellerType(undefined);
  };

  const cancelSellerChange = () => {
    setShowSellerConfirmation(false);
    setNextSellerType(undefined);
  };

  const handleRemoveLinkedPerson = (id: string) => {
    updateLinkedPeople({ hiddenIds: [...state.linkedPeople.hiddenIds, id] });
    setDeletedLinkedId(id);
    setUndoMessage("Removed linked person. Undo?");
    window.setTimeout(() => setUndoMessage(null), 4200);
  };

  const undoRemoveLinkedPerson = () => {
    if (!deletedLinkedId) return;
    updateLinkedPeople({ hiddenIds: state.linkedPeople.hiddenIds.filter((hiddenId: string) => hiddenId !== deletedLinkedId) });
    setDeletedLinkedId(null);
    setUndoMessage("Restored linked person.");
    window.setTimeout(() => setUndoMessage(null), 2400);
  };

  const handleQualified = () => {
    setShowOutcomeDialog(true);
  };

  const confirmQualified = () => {
    setQualified();
    setShowOutcomeDialog(false);
    setShowQualifiedSuccess(true);
  };

  const { contact, seller, capacity, contactDetails } = state;
  const ownerContactMissing = seller.type === "friend" && !hasContactInfo(seller.owner);
  const businessContactMissing = seller.type === "business" && !hasContactInfo(seller.business);
  const contactDetailsMissing = !hasContactInfo(contactDetails);

  return (
    <div className="mx-auto max-w-6xl space-y-8 pb-32 text-slate-950">
      <section className="rounded-[2rem] border border-amber-200 bg-white p-8 shadow-[0_20px_60px_-40px_rgba(15,23,42,0.25)] backdrop-blur-xl">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-3xl">
            <p className="text-sm uppercase tracking-[0.28em] text-amber-800">Qualification</p>
            <h1 className="mt-3 text-4xl font-semibold tracking-tight text-slate-950">Capture the customer story while it unfolds</h1>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-600">
              This view is built for the conversation. Enter details in any order, update without friction, and keep the sales narrative visible.
            </p>
          </div>
          <div className="grid gap-3">
            <div className="rounded-3xl bg-slate-50 px-5 py-4 shadow-sm shadow-slate-200/40">
              <p className="text-sm text-slate-500">Current status</p>
              <p className="mt-2 text-2xl font-semibold text-slate-950">{state.outcome.qualified ? "Qualified" : "Open"}</p>
            </div>
            <div className="rounded-3xl bg-slate-50 px-5 py-4 shadow-sm shadow-slate-200/40">
              <p className="text-sm text-slate-500">Saved locally</p>
              <p className="mt-2 text-2xl font-semibold text-slate-950">Autosave enabled</p>
            </div>
          </div>
        </div>
      </section>

      <div className="grid gap-8">
        <SectionCard
          title="Contact"
          description="Who are you speaking with on the call? Update freely as details emerge."
          complete={sectionComplete.contact}
        >
          <div className="space-y-4">
            <Input
              id="contact-name"
              label="Contact name"
              placeholder="Type a name..."
              value={contact.name ?? ""}
              onChange={(event: React.ChangeEvent<HTMLInputElement>) => updateContact({ name: event.target.value })}
              description="This is the person you're talking to, not the seller profile."
            />
          </div>
        </SectionCard>

        <SectionCard
          title="Who is selling"
          description="Capture seller ownership cleanly. Unanswered is valid until you choose one."
          complete={sectionComplete.seller}
        >
          <div className="grid gap-4 md:grid-cols-3">
            {sellerOptions.map((option) => (
              <RadioCard
                key={option.value}
                label={option.label}
                description={option.description}
                selected={seller.type === option.value}
                onSelect={() => handleSellerTypeSelect(option.value)}
                name="sellerType"
                value={option.value}
              />
            ))}
          </div>

          <AnimatePresence initial={false}>
            {seller.type === "friend" ? (
              <motion.div
                className="space-y-6"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.18, ease: "easeOut" }}
              >
                <div className="grid gap-4 md:grid-cols-2">
                  <Input
                    id="owner-first-name"
                    label="Owner first name"
                    value={seller.owner.firstName}
                    onChange={(event: React.ChangeEvent<HTMLInputElement>) => updateSellerOwner({ firstName: event.target.value })}
                    error={!seller.owner.firstName && !seller.owner.lastName ? "First name recommended" : undefined}
                  />
                  <Input
                    id="owner-last-name"
                    label="Owner last name"
                    value={seller.owner.lastName}
                    onChange={(event: React.ChangeEvent<HTMLInputElement>) => updateSellerOwner({ lastName: event.target.value })}
                  />
                </div>
                <div className="grid gap-4 md:grid-cols-2">
                  <Input
                    id="owner-phone"
                    label="Owner phone"
                    type="tel"
                    value={seller.owner.phone}
                    onChange={(event: React.ChangeEvent<HTMLInputElement>) => updateSellerOwner({ phone: event.target.value })}
                    description="Phone or email is required for the owner."
                    error={ownerContactMissing ? "Phone or email required." : undefined}
                  />
                  <Input
                    id="owner-email"
                    label="Owner email"
                    type="email"
                    value={seller.owner.email}
                    onChange={(event: React.ChangeEvent<HTMLInputElement>) => updateSellerOwner({ email: event.target.value })}
                  />
                </div>
                <Input
                  id="owner-relationship"
                  label="Relationship"
                  description="How this contact is related to the owner."
                  value={seller.owner.relationship}
                  onChange={(event: React.ChangeEvent<HTMLInputElement>) => updateSellerOwner({ relationship: event.target.value })}
                />
                <div className="grid gap-3 sm:grid-cols-2">
                  <label className="rounded-3xl border border-slate-200 bg-white px-4 py-4 text-sm text-slate-950">
                    <input
                      type="checkbox"
                      className="mr-3 h-4 w-4 rounded border-slate-300 text-amber-500 focus:ring-amber-300"
                      checked={seller.owner.actingForOwner}
                      onChange={(event) => updateSellerOwner({ actingForOwner: event.target.checked })}
                    />
                    Contact acting on behalf of owner
                  </label>
                  <label className="rounded-3xl border border-slate-200 bg-white px-4 py-4 text-sm text-slate-950">
                    <input
                      type="checkbox"
                      className="mr-3 h-4 w-4 rounded border-slate-300 text-amber-500 focus:ring-amber-300"
                      checked={seller.owner.ownerActingForContact}
                      onChange={(event) => updateSellerOwner({ ownerActingForContact: event.target.checked })}
                    />
                    Owner acting on behalf of contact
                  </label>
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>

          <AnimatePresence initial={false}>
            {seller.type === "business" ? (
              <motion.div
                className="space-y-6"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.18, ease: "easeOut" }}
              >
                <Input
                  id="business-name"
                  label="Business name"
                  value={seller.business.businessName}
                  onChange={(event: React.ChangeEvent<HTMLInputElement>) => updateSellerBusiness({ businessName: event.target.value })}
                  description="Used to surface this seller in linked people and notes."
                />
                <div className="grid gap-4 md:grid-cols-2">
                  <Input
                    id="business-phone"
                    label="Business phone"
                    type="tel"
                    value={seller.business.phone}
                    onChange={(event: React.ChangeEvent<HTMLInputElement>) => updateSellerBusiness({ phone: event.target.value })}
                    error={businessContactMissing ? "Phone or email required." : undefined}
                  />
                  <Input
                    id="business-email"
                    label="Business email"
                    type="email"
                    value={seller.business.email}
                    onChange={(event: React.ChangeEvent<HTMLInputElement>) => updateSellerBusiness({ email: event.target.value })}
                  />
                </div>
                <div className="grid gap-3 sm:grid-cols-3">
                  {(["yes", "no", "unknown"] as const).map((option) => (
                    <label key={option} className={`rounded-3xl border px-4 py-4 text-sm transition ${seller.business.vatRegistered === option ? "border-amber-300 bg-amber-50 text-slate-950" : "border-slate-200 bg-white text-slate-950 hover:border-amber-300"}`}>
                      <input
                        type="radio"
                        name="business-vat"
                        value={option}
                        className="mr-3 h-4 w-4 text-amber-500 focus:ring-amber-300"
                        checked={seller.business.vatRegistered === option}
                        onChange={() => updateSellerBusiness({ vatRegistered: option })}
                      />
                      {option === "unknown" ? "VAT unknown" : `VAT ${option}`}
                    </label>
                  ))}
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </SectionCard>

        <SectionCard
          title="Seller capacity"
          description="Capture the buyer/seller role without losing the current story."
          complete={sectionComplete.capacity}
        >
          <div className="grid gap-3 sm:grid-cols-3">
            {capacityOptions.map((option) => {
              const labels: Record<string, { title: string; detail: string }> = {
                individual: { title: "Individual", detail: "Selling as a single person." },
                business: { title: "Business", detail: "A company is responsible for the sale." },
                broker: { title: "Broker", detail: "A broker is selling on behalf of someone else." },
                trust: { title: "Trust", detail: "Assets held by a trust." },
                estate: { title: "Estate", detail: "Part of an estate settlement." },
                unknown: { title: "Unknown", detail: "We will fill this in later." },
              };

              const optionLabel = labels[option];

              return (
                <button
                  key={option}
                  type="button"
                  className={`rounded-3xl border p-4 text-left transition ${
                    capacity.type === option ? "border-amber-400 bg-amber-50 shadow-sm text-slate-950" : "border-slate-200 bg-white text-slate-950 hover:border-amber-300"
                  }`}
                  onClick={() => updateCapacity({ type: option })}
                >
                  <p className="text-sm font-semibold text-slate-950">{optionLabel.title}</p>
                  <p className="mt-2 text-sm text-slate-500">{optionLabel.detail}</p>
                </button>
              );
            })}
          </div>

          <AnimatePresence initial={false}>
            {(capacity.type === "business" || capacity.type === "trust") ? (
              <motion.div
                className="space-y-4"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.18, ease: "easeOut" }}
              >
                <p className="text-sm text-slate-500">VAT only applies when Business or Trust capacity is selected.</p>
                <div className="grid gap-3 sm:grid-cols-3">
                  {(["yes", "no", "unknown"] as const).map((option) => (
                    <label key={option} className={`rounded-3xl border px-4 py-4 text-sm transition ${capacity.vatRegistered === option ? "border-amber-300 bg-amber-50 text-slate-950" : "border-slate-200 bg-white text-slate-950 hover:border-amber-300"}`}>
                      <input
                        type="radio"
                        name="capacity-vat"
                        value={option}
                        className="mr-3 h-4 w-4 text-amber-500 focus:ring-amber-300"
                        checked={capacity.vatRegistered === option}
                        onChange={() => updateCapacity({ vatRegistered: option })}
                      />
                      {option === "unknown" ? "VAT unknown" : `VAT ${option}`}
                    </label>
                  ))}
                </div>
                {capacity.vatRegistered === "yes" ? (
                  <div className="rounded-3xl border border-slate-200 bg-white p-4">
                    <label className="grid gap-2 text-sm font-medium text-slate-950">
                      VAT number
                      <input
                        type="text"
                        className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-950 outline-none transition focus:border-amber-300 focus:ring-2 focus:ring-amber-300/20"
                        value={capacity.vatNumber ?? ""}
                        onChange={(event) => updateCapacity({ vatNumber: event.target.value })}
                        placeholder="Enter VAT number"
                        aria-describedby="capacity-vat-number-help"
                      />
                    </label>
                    <p id="capacity-vat-number-help" className="mt-2 text-sm text-slate-500">
                      Save the VAT number when the capacity is VAT-registered.
                    </p>
                  </div>
                ) : null}
              </motion.div>
            ) : null}
          </AnimatePresence>
        </SectionCard>

        <SectionCard
          title="Contact details"
          description="Phone or email is enough. Preserve whatever you already know."
          complete={sectionComplete.contactDetails}
        >
          <div className="grid gap-4 md:grid-cols-2">
            <Input
              id="contact-phone"
              label="Phone"
              type="tel"
              value={contactDetails.phone}
              onChange={(event: React.ChangeEvent<HTMLInputElement>) => updateContactDetails({ phone: event.target.value })}
              error={contactDetailsMissing ? "Phone or email required." : undefined}
            />
            <Input
              id="contact-email"
              label="Email"
              type="email"
              value={contactDetails.email}
              onChange={(event: React.ChangeEvent<HTMLInputElement>) => updateContactDetails({ email: event.target.value })}
            />
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            {(["yes", "no", "unknown"] as const).map((option) => (
              <label key={option} className={`rounded-3xl border px-4 py-4 text-sm transition ${contactDetails.whatsapp === option ? "border-amber-300 bg-amber-50 text-slate-950" : "border-slate-200 bg-white text-slate-950 hover:border-amber-300"}`}>
                <input
                  type="radio"
                  name="whatsapp-consent"
                  value={option}
                  className="mr-3 h-4 w-4 text-amber-500 focus:ring-amber-300"
                  checked={contactDetails.whatsapp === option}
                  onChange={() => updateContactDetails({ whatsapp: option })}
                />
                {option === "unknown" ? "WhatsApp unknown" : option === "yes" ? "WhatsApp yes" : "WhatsApp no"}
              </label>
            ))}
          </div>
          <label className="grid gap-2 text-sm font-medium text-slate-950">
            Region
            <select
              className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-950 outline-none transition focus:border-amber-300 focus:ring-2 focus:ring-amber-300/20"
              value={contactDetails.region ?? ""}
              onChange={(event) => {
                const region = event.target.value ? (event.target.value as typeof regions[number]) : undefined;
                updateContactDetails({ region });
              }}
            >
              <option value="">Select a region</option>
              {regions.map((region) => (
                <option key={region} value={region}>{region}</option>
              ))}
            </select>
          </label>
          {!hasContactInfo(contactDetails) ? (
            <p className="text-sm text-rose-500">Phone or email required.</p>
          ) : null}
        </SectionCard>

        <AnimatePresence>
          {linkedPeople.length > 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm shadow-slate-200/40"
            >
              <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                  <h2 className="text-xl font-semibold text-slate-950">Linked people</h2>
                  <p className="text-sm leading-6 text-slate-600">People derived from the seller and capacity details.</p>
                </div>
                <Badge variant={sectionComplete.linkedPeople ? "accent" : "muted"}>Auto-generated</Badge>
              </div>
              <LinkedPeopleList people={linkedPeople} onRemove={handleRemoveLinkedPerson} />
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 px-4 py-4 shadow-2xl shadow-slate-200/40 backdrop-blur-xl sm:px-6">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="text-sm text-slate-500">Ready when you are.</p>
            <p className="flex items-center gap-2 text-sm text-slate-500">
              <HelpCircle className="h-4 w-4 text-amber-400" /> Qualification does not block progress.
            </p>
          </div>
          <Button variant="primary" size="md" onClick={handleQualified} type="button" disabled={state.outcome.qualified}>
            {state.outcome.qualified ? "Qualified" : "Mark Qualified"}
          </Button>
        </div>
      </div>

      <ConfirmationDialog
        open={showSellerConfirmation}
        title="Change seller type?"
        description="Switching the seller type will remove the previously captured owner or business details. The current contact information will remain intact."
        confirmLabel="Continue"
        onCancel={cancelSellerChange}
        onConfirm={confirmSellerChange}
      />

      <ConfirmationDialog
        open={showOutcomeDialog}
        title="Mark this sale qualified?"
        description="Qualification is permanent for this session. You can still review the information before moving on."
        confirmLabel="Confirm qualified"
        onCancel={() => setShowOutcomeDialog(false)}
        onConfirm={confirmQualified}
      />

      <AnimatePresence>
        {showQualifiedSuccess ? (
          <motion.div
            className="fixed bottom-24 right-6 z-50 rounded-3xl bg-amber-500 px-5 py-4 text-slate-950 shadow-2xl shadow-amber-700/30"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
          >
            <div className="flex items-center gap-3">
              <Sparkles className="h-5 w-5" />
              <div>
                <p className="text-sm font-semibold">Sale qualified</p>
                <p className="text-xs text-amber-100">This record is locked from further qualification changes.</p>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <AnimatePresence>
        {undoMessage ? (
          <motion.div
            className="fixed bottom-24 left-6 z-50 flex items-center justify-between gap-4 rounded-3xl border border-slate-200 bg-white px-5 py-4 shadow-2xl shadow-slate-200/40"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
          >
            <p className="text-sm text-slate-950">{undoMessage}</p>
            {deletedLinkedId ? (
              <Button variant="ghost" size="sm" onClick={undoRemoveLinkedPerson} type="button">
                Undo
              </Button>
            ) : null}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
