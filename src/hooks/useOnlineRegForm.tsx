import create from 'zustand';
import { UploadFile } from 'antd/es/upload/interface';
import { idbStorage } from '../idb-storage';

import { createJSONStorage, persist } from 'zustand/middleware';

type DraftState = {
  draftId: number | undefined;
  draftStatus: 'ACTIVE' | 'INACTIVE';
  setDraftId: (id: number | undefined) => void;
  setDraftStatus: (status: DraftState['draftStatus']) => void;
  resetDraftId: () => void;
};

export const useDraftStore = create<DraftState>((set) => ({
  draftId: undefined,
  draftStatus: 'ACTIVE',
  setDraftId: (id) => set({ draftId: id }),
  setDraftStatus: (newState) => set({ draftStatus: newState }),
  resetDraftId: () => set({ draftId: undefined })
}));

interface PersonalDetailsProps {
  salutation: string;

  first_name: string;
  middle_name: string;
  other_names: string;

  primary_identification_type: string;
  primary_identification: string;
  religion: string

  date_of_birth: string;
  gender: string;
  marital_status: string;
  member_class: string

  nationality: string;
  county: string;
  kra_pin_number: string;
  contribution_amount: number;
  date_of_contribution_commencement: string;

  current_address: string;
  permanent_address: string;

  email_address: string;
  transactional_mobile_no: string;

  /*recruited_by_type: string
  recruited_by: string*/

  employment_status: string;
  employer_name: string;
  payroll_no: string;
  terms_of_employment: string;
}

interface DocumentProps {
  signature_photo_file: UploadFile[],
  member_photo_file: UploadFile[]
  national_id_back: UploadFile[]
  national_id_front: UploadFile[]
  kra_pin: UploadFile[]
}

export interface SelfRegistrationState {
  draftId: undefined | number
  personalDetails: PersonalDetailsProps
  nominees: {
    identification_type: string
    identification_value: string
    full_names: string
    relationship: string
    date_of_birth: string
    address: string
    mobile_number: string
    is_next_of_kin: boolean
    is_beneficiary: boolean
    is_contact_person: boolean
    is_nominee: boolean
    email_address: string
    allocation: number
  }[]
  lastExpenseBeneficiaries: any[]
  documents: DocumentProps
  verified: 'YES' | 'NO',
  feeAccNo: string | undefined
  feePayBillNo: string | undefined
  paymentStatus: 'PENDING' | 'COMPLETED'
  paymentReference: string
}

interface Actions {
  initialize: (newState: SelfRegistrationState) => void;
  setPersonalDetails: (newValues: SelfRegistrationState['personalDetails']) => void;
  setNominees: (newValues: SelfRegistrationState['nominees']) => void;
  setLastExpenseBeneficiaries: (newValues: SelfRegistrationState['lastExpenseBeneficiaries']) => void;
  setDocuments: (newValues: SelfRegistrationState['documents']) => void;
  setIsVerified: (newValues: SelfRegistrationState['verified']) => void;
  setFeeAccNo: (newValues: string) => void;
  setFeePayBillNo: (newValues: string) => void;
  setPaymentStatus: (newValues: SelfRegistrationState['paymentStatus']) => void;
  setPaymentReference: (newValues: SelfRegistrationState['paymentReference']) => void;
  reset: () => void;
}

type UseOnlineRegFormStoreProps = SelfRegistrationState & Actions;

const initialState: SelfRegistrationState = {
  draftId: undefined,
  personalDetails: {
    salutation: '',
    first_name: '',
    middle_name: '',
    other_names: '',
    primary_identification_type: '',
    primary_identification: '',
    religion: "",
    date_of_birth: '',
    gender: '',
    marital_status: '',
    nationality: '',
    county: '',
    kra_pin_number: '',
    contribution_amount: 0,
    date_of_contribution_commencement: "",
    current_address: '',
    permanent_address: '',
    email_address: '',
    transactional_mobile_no: '',
    employment_status: '',
    employer_name: '',
    payroll_no: '',
    terms_of_employment: '',
  },
  nominees: [],
  lastExpenseBeneficiaries: [],
  documents: {
    signature_photo_file: [],
    member_photo_file: [],
    national_id_bank: [],
    national_id_front: [],
    kra_pin: []
  },
  verified: 'NO',
  feeAccNo: undefined,
  feePayBillNo: undefined,
  paymentStatus: 'PENDING',
  paymentReference: '',
};


// Middleware to persist data to an API
const apiMiddleware = (config) => (set, get, api) => config((args) => {
  set(args);
  const state: SelfRegistrationState = get();

  if(useDraftStore.getState().draftStatus === 'ACTIVE'){

  }
}, get, api);

export const useOnlineRegFormStore = create<UseOnlineRegFormStoreProps>()(
  persist(
  apiMiddleware(
    (set) => ({
      ...initialState,
      initialize: (newState) => set((state) => {
        return {
          ...newState
        };
      }),
      setPersonalDetails: (newValues) => set((state) => {
        return { personalDetails: newValues };
      }),
      /* Nominees */
      setNominees: (newValues) => set((state) => {
        return { nominees: newValues };
      }),
      /* Last Expense Beneficiaries */
      setLastExpenseBeneficiaries: (newValues) => set((state) => {
        return { lastExpenseBeneficiaries: newValues };
      }),
      setDocuments: (newValues) => set((state) => {
        return { documents: newValues };
      }),
      setIsVerified: (newValues) => set((state) => {
        return { verified: newValues };
      }),
      setFeeAccNo: (newValues) => set((state) => {
        return { feeAccNo: newValues };
      }),
      setFeePayBillNo: (newValues) => set((state) => {
        return { feePayBillNo: newValues };
      }),
      setPaymentStatus: (newValues) => set((state) => {
        return { paymentStatus: newValues };
      }),
      setPaymentReference: (newValues) => set((state) => {
        return { paymentReference: newValues };
      }),
      reset: () => set((state) => {
        return {
          ...initialState
        };
      })
    })),
  {
      name: 'sr-data', // name of the item in the storage (must be unique)

    storage: idbStorage, // (optional) by default, 'localStorage' is used
  },
)
);


export interface UseNomineesStoreProps {
  nominees: SelfRegistrationState['nominees'];
  addNominee: (newNominee: any) => void;
  editNominee: (id: string, updatedNominee: any) => void;
  deleteNominee: (id: string) => void;
}

export const useNomineesStore = (): UseNomineesStoreProps => {
  const nominees = useOnlineRegFormStore((state) => state.nominees);
  const setNominees = useOnlineRegFormStore((state) => state.setNominees);

  const addNominee = (newNominee: any) => {
    const oldNominees = [...nominees];
    oldNominees.push(newNominee);
    setNominees(oldNominees);
  };

  const editNominee = (id: string, updatedNominee: any) => {
    const oldNominees = [...nominees];
    const nomineeIndex = oldNominees.findIndex((nominee) => nominee.id === id);

    if (nomineeIndex > -1) {
      oldNominees.splice(nomineeIndex, 1, updatedNominee);
      setNominees(oldNominees);
    }
  };

  const deleteNominee = (id: string) => {
    const oldNominees = [...nominees];
    const nomineeIndex = oldNominees.findIndex((nominee) => nominee.id === id);

    if (nomineeIndex > -1) {
      oldNominees.splice(nomineeIndex, 1);
      setNominees(oldNominees);
    }
  };

  return {
    nominees,
    addNominee,
    editNominee,
    deleteNominee
  };
};


export interface UseLastExpenseBeneficiariesStoreProps {
  lastExpenseBeneficiaries: SelfRegistrationState['lastExpenseBeneficiaries'];
  addLastExpenseBeneficiary: (newLastExpenseBeneficiary: any) => void;
  editLastExpenseBeneficiary: (id: string, updatedLastExpenseBeneficiary: any) => void;
  deleteLastExpenseBeneficiary: (id: string) => void;
}


export const useLastExpenseBeneficiariesStore = (): UseLastExpenseBeneficiariesStoreProps => {
  const lastExpenseBeneficiaries = useOnlineRegFormStore((state) => state.lastExpenseBeneficiaries);
  const setLastExpenseBeneficiaries = useOnlineRegFormStore((state) => state.setLastExpenseBeneficiaries);

  const addLastExpenseBeneficiary = (newLastExpenseBeneficiary: any) => {
    const oldLastExpenseBeneficiaries = [...lastExpenseBeneficiaries];
    oldLastExpenseBeneficiaries.push(newLastExpenseBeneficiary);
    setLastExpenseBeneficiaries(oldLastExpenseBeneficiaries);
  };

  const editLastExpenseBeneficiary = (id: string, updatedLastExpenseBeneficiary: any) => {
    const oldLastExpenseBeneficiaries = [...lastExpenseBeneficiaries];
    const lastExpenseBeneficiaryIndex = oldLastExpenseBeneficiaries.findIndex((lastExpenseBeneficiary) => lastExpenseBeneficiary.id === id);

    if (lastExpenseBeneficiaryIndex > -1) {
      oldLastExpenseBeneficiaries.splice(lastExpenseBeneficiaryIndex, 1, updatedLastExpenseBeneficiary);
      setLastExpenseBeneficiaries(oldLastExpenseBeneficiaries);
    }
  };

  const deleteLastExpenseBeneficiary = (id: string) => {
    const oldLastExpenseBeneficiaries = [...lastExpenseBeneficiaries];
    const lastExpenseBeneficiaryIndex = oldLastExpenseBeneficiaries.findIndex((lastExpenseBeneficiary) => lastExpenseBeneficiary.id === id);

    if (lastExpenseBeneficiaryIndex > -1) {
      oldLastExpenseBeneficiaries.splice(lastExpenseBeneficiaryIndex, 1);
      setLastExpenseBeneficiaries(oldLastExpenseBeneficiaries);
    }
  };


  return {
    lastExpenseBeneficiaries,
    addLastExpenseBeneficiary,
    editLastExpenseBeneficiary,
    deleteLastExpenseBeneficiary
  };
};