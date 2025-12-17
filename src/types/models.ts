export interface Condominium {
    id?: number;
    name: string;
    address: string;
    contactPhone?: string;
}

export interface Unit {
    id?: number;
    unitNumber: string;
    type: string;
    status: string;
    condominiumId: number;
}

export interface Resident {
    id?: number;
    firstname: string;
    lastname: string;
    email: string;
    phone?: string;
    unitId?: number;
}

export interface Incident {
    id?: number;
    title: string;
    description: string;
    reportedDate?: string;
    resolvedDate?: string;
    status: string;
    type: string;
    resolutionNotes?: string;
    unitId: number;
    unitNumber?: string;
    residentId: number;
    residentName?: string;
}

export interface Admin {
    id?: number;
    firstname: string;
    lastname: string;
    email: string;
    phone?: string;
}
