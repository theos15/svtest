import { atom } from "nanostores";
import type { QualificationState } from "../types";
import { defaultQualificationState } from "../types";

export const qualificationStore = atom<QualificationState>(defaultQualificationState);

export function loadQualificationFromStorage() {
  if (typeof window === "undefined") return;

  try {
    const persisted = window.localStorage.getItem("qualification-crm");
    if (persisted) {
      qualificationStore.set(JSON.parse(persisted) as QualificationState);
    }
  } catch {
    // Ignore invalid local data.
  }
}

export function updateContact(update: Partial<QualificationState["contact"]>) {
  const current = qualificationStore.get();
  qualificationStore.set({
    ...current,
    contact: {
      ...current.contact,
      ...update,
    },
  });
}

export function updateSeller(update: Partial<QualificationState["seller"]>) {
  const current = qualificationStore.get();
  qualificationStore.set({
    ...current,
    seller: {
      ...current.seller,
      ...update,
    },
  });
}

export function updateSellerOwner(update: Partial<QualificationState["seller"]["owner"]>) {
  const current = qualificationStore.get();
  qualificationStore.set({
    ...current,
    seller: {
      ...current.seller,
      owner: {
        ...current.seller.owner,
        ...update,
      },
    },
  });
}

export function updateSellerBusiness(update: Partial<QualificationState["seller"]["business"]>) {
  const current = qualificationStore.get();
  qualificationStore.set({
    ...current,
    seller: {
      ...current.seller,
      business: {
        ...current.seller.business,
        ...update,
      },
    },
  });
}

export function updateCapacity(update: Partial<QualificationState["capacity"]>) {
  const current = qualificationStore.get();
  qualificationStore.set({
    ...current,
    capacity: {
      ...current.capacity,
      ...update,
    },
  });
}

export function updateContactDetails(update: Partial<QualificationState["contactDetails"]>) {
  const current = qualificationStore.get();
  qualificationStore.set({
    ...current,
    contactDetails: {
      ...current.contactDetails,
      ...update,
    },
  });
}

export function updateLinkedPeople(update: Partial<QualificationState["linkedPeople"]>) {
  const current = qualificationStore.get();
  qualificationStore.set({
    ...current,
    linkedPeople: {
      ...current.linkedPeople,
      ...update,
    },
  });
}

export function setQualified() {
  const current = qualificationStore.get();
  qualificationStore.set({
    ...current,
    outcome: {
      qualified: true,
      qualifiedAt: new Date().toISOString(),
    },
  });
}

export function resetQualification() {
  qualificationStore.set(defaultQualificationState);
}
