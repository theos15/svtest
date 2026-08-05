import type { QualificationState } from "./types";

export function hasText(value?: string) {
  return Boolean(value?.trim());
}

export function hasOwnerContact(owner: QualificationState["seller"]["owner"]) {
  return hasText(owner.firstName) || hasText(owner.lastName) || hasText(owner.phone) || hasText(owner.email) || hasText(owner.relationship);
}

export function hasCompleteOwner(owner: QualificationState["seller"]["owner"]) {
  return (
    hasText(owner.firstName) &&
    hasText(owner.lastName) &&
    hasText(owner.phone) &&
    hasText(owner.email) &&
    hasText(owner.relationship)
  );
}

export function hasBusinessContact(business: QualificationState["seller"]["business"]) {
  return hasText(business.businessName) || hasText(business.phone) || hasText(business.email) || Boolean(business.vatRegistered);
}

export function hasCompleteBusiness(business: QualificationState["seller"]["business"]) {
  return (
    hasText(business.businessName) &&
    hasText(business.phone) &&
    hasText(business.email) &&
    business.vatRegistered !== "unknown"
  );
}

export function getLinkedPeople(state: QualificationState) {
  const entries: Array<{ id: string; name: string; role: string }> = [];

  if (state.seller.type === "friend" && hasText(state.seller.owner.firstName)) {
    const ownerName = [state.seller.owner.firstName, state.seller.owner.lastName]
      .filter((value): value is string => typeof value === "string" && value.trim().length > 0)
      .join(" ");

    entries.push({
      id: "owner",
      name: ownerName || "Owner",
      role: "Owner",
    });
  }

  if (state.seller.type === "business" && hasText(state.seller.business.businessName)) {
    entries.push({
      id: "business",
      name: state.seller.business.businessName || "Business representative",
      role: "Business representative",
    });
  }

  if (state.capacity.type === "broker") {
    entries.push({
      id: "broker",
      name: state.contact.name || "Broker contact",
      role: "Broker",
    });
  }

  return entries.filter((entry) => !state.linkedPeople.hiddenIds.includes(entry.id));
}

function hasValidVatNumber(value?: string) {
  return typeof value === "string" && /^\d{10}$/.test(value.trim());
}

export function getSectionCompleteState(state: QualificationState) {
  return {
    contact: hasText(state.contact.name),
    seller:
      state.seller.type === "own"
        ? true
        : state.seller.type === "friend"
        ? hasCompleteOwner(state.seller.owner)
        : state.seller.type === "business"
        ? hasCompleteBusiness(state.seller.business)
        : false,
    owner: state.seller.type === "friend" ? hasCompleteOwner(state.seller.owner) : true,
    business: state.seller.type === "business" ? hasCompleteBusiness(state.seller.business) : true,
    capacity:
      state.capacity.type !== undefined &&
      (state.capacity.vatRegistered !== "yes" || hasValidVatNumber(state.capacity.vatNumber)),
    contactDetails: hasText(state.contactDetails.phone) || hasText(state.contactDetails.email),
    linkedPeople: getLinkedPeople(state).length > 0,
  };
}
