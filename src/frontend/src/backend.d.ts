import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface MembershipApplication {
    occupation: string;
    status: MembershipStatus;
    dateSubmitted: Time;
    fullName: string;
    email: string;
    nationalId: string;
    address: string;
    phone: string;
}
export interface NewsletterSubscription {
    name: string;
    email: string;
    dateSubscribed: Time;
}
export type Time = bigint;
export interface ContactSubmission {
    subject: string;
    name: string;
    email: string;
    message: string;
    timestamp: Time;
    phone: string;
}
export interface LoanApplication {
    status: LoanStatus;
    dateSubmitted: Time;
    fullName: string;
    email: string;
    loanType: LoanType;
    phone: string;
    employmentStatus: string;
    amountRequested: bigint;
    purpose: string;
}
export enum LoanType {
    emergency = "emergency",
    agricultural = "agricultural",
    business = "business",
    schoolFees = "schoolFees"
}
export enum MembershipStatus {
    pending = "pending",
    approved = "approved",
    rejected = "rejected"
}
export interface backendInterface {
    applyLoan(fullName: string, email: string, phone: string, loanType: LoanType, amountRequested: bigint, purpose: string, employmentStatus: string): Promise<void>;
    applyMembership(fullName: string, email: string, phone: string, nationalId: string, occupation: string, address: string): Promise<void>;
    getContacts(): Promise<Array<ContactSubmission>>;
    getLoans(): Promise<Array<LoanApplication>>;
    getMemberships(): Promise<Array<MembershipApplication>>;
    getSubscriptions(): Promise<Array<NewsletterSubscription>>;
    submitContact(name: string, email: string, phone: string, subject: string, message: string): Promise<void>;
    subscribeNewsletter(email: string, name: string): Promise<void>;
    updateLoanStatus(index: bigint, status: LoanStatus): Promise<void>;
    updateMembershipStatus(index: bigint, status: MembershipStatus): Promise<void>;
}
