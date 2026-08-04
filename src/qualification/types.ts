export type SellerType = "own" | "friend" | "business";
export type CapacityType = "individual" | "business" | "broker" | "trust" | "estate" | "unknown";
export type YesNoUnknown = "yes" | "no" | "unknown";
export type VatValue = "yes" | "no" | "unknown";
export type Region =
  | "Western Cape"
  | "Eastern Cape"
  | "Northern Cape"
  | "Free State"
  | "KwaZulu-Natal"
  | "North West"
  | "Gauteng"
  | "Mpumalanga"
  | "Limpopo";

export interface ContactInfo {
  name?: string;
}

export interface OwnerInfo {
  firstName?: string;
  lastName?: string;
  phone?: string;
  email?: string;
  relationship?: string;
  actingForOwner?: boolean;
  ownerActingForContact?: boolean;
}

export interface BusinessInfo {
  businessName?: string;
  phone?: string;
  email?: string;
  vatRegistered?: VatValue;
}

export interface ContactDetails {
  phone?: string;
  email?: string;
  whatsapp?: YesNoUnknown;
  region?: Region;
}

export interface LinkedPeopleState {
  hiddenIds: string[];
}

export interface OutcomeState {
  qualified: boolean;
  qualifiedAt?: string;
}

export interface QualificationState {
  contact: ContactInfo;
  seller: {
    type?: SellerType;
    owner: OwnerInfo;
    business: BusinessInfo;
  };
  capacity: {
    type?: CapacityType;
    vatRegistered?: VatValue;
    vatNumber?: string;
  };
  contactDetails: ContactDetails;
  linkedPeople: LinkedPeopleState;
  outcome: OutcomeState;
}

export const capacityOptions: CapacityType[] = [
  "individual",
  "business",
  "broker",
  "trust",
  "estate",
  "unknown",
];

export const sellerOptions: { value: SellerType; label: string; description: string }[] = [
  { value: "own", label: "Own items", description: "Seller is offering their own jewellery." },
  { value: "friend", label: "Friend / family", description: "Someone else is selling on their behalf." },
  { value: "business", label: "Business", description: "A company or store is moving inventory." },
];

export const regions: Region[] = [
  "Western Cape",
  "Eastern Cape",
  "Northern Cape",
  "Free State",
  "KwaZulu-Natal",
  "North West",
  "Gauteng",
  "Mpumalanga",
  "Limpopo",
];

export const defaultQualificationState: QualificationState = {
  contact: {
    name: "",
  },
  seller: {
    type: undefined,
    owner: {
      firstName: "",
      lastName: "",
      phone: "",
      email: "",
      relationship: "",
      actingForOwner: false,
      ownerActingForContact: false,
    },
    business: {
      businessName: "",
      phone: "",
      email: "",
      vatRegistered: "unknown",
    },
  },
  capacity: {
    type: undefined,
    vatRegistered: "unknown",
    vatNumber: "",
  },
  contactDetails: {
    phone: "",
    email: "",
    whatsapp: "unknown",
    region: undefined,
  },
  linkedPeople: {
    hiddenIds: [],
  },
  outcome: {
    qualified: false,
  },
};
