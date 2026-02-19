import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface JobDetails {
    title: string;
    description: string;
    salaryRange?: [bigint, bigint];
    requiredSkills: Array<string>;
    location: Address;
}
export interface Job {
    id: bigint;
    createdAtTimestamp: bigint;
    employer: Principal;
    details: JobDetails;
}
export interface WorkerProfile {
    locationAvailable?: string;
    fullName: string;
    email?: string;
    phoneNumber?: string;
    skills: Array<string>;
    location: Address;
}
export interface EmployerProfile {
    locationAvailable?: string;
    contactPerson?: string;
    email?: string;
    address: Address;
    companyName: string;
    phoneNumber?: string;
}
export interface UserProfile {
    employerProfile?: EmployerProfile;
    workerProfile?: WorkerProfile;
}
export interface Address {
    country: string;
    city: string;
    district: string;
    state?: string;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    createJob(details: JobDetails): Promise<bigint>;
    filterJobsByCity(city: string): Promise<Array<Job>>;
    filterJobsBySkill(skill: string): Promise<Array<Job>>;
    getAllJobs(): Promise<Array<Job>>;
    getCallerEmployerProfile(): Promise<EmployerProfile | null>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getCallerWorkerProfile(): Promise<WorkerProfile | null>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    saveCallerEmployerProfile(profile: EmployerProfile): Promise<void>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    saveCallerWorkerProfile(profile: WorkerProfile): Promise<void>;
}
