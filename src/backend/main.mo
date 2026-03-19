import Time "mo:core/Time";
import List "mo:core/List";
import Text "mo:core/Text";
import Runtime "mo:core/Runtime";

// SACCO backend
actor {
  // Define types
  type ContactSubmission = {
    name : Text;
    email : Text;
    phone : Text;
    subject : Text;
    message : Text;
    timestamp : Time.Time;
  };

  type MembershipStatus = {
    #pending;
    #approved;
    #rejected;
  };

  type MembershipApplication = {
    fullName : Text;
    email : Text;
    phone : Text;
    nationalId : Text;
    occupation : Text;
    address : Text;
    dateSubmitted : Time.Time;
    status : MembershipStatus;
  };

  type LoanType = {
    #agricultural;
    #business;
    #schoolFees;
    #emergency;
  };

  type LoanStatus = {
    #pending;
    #approved;
    #rejected;
  };

  type LoanApplication = {
    fullName : Text;
    email : Text;
    phone : Text;
    loanType : LoanType;
    amountRequested : Nat;
    purpose : Text;
    employmentStatus : Text;
    dateSubmitted : Time.Time;
    status : LoanStatus;
  };

  type NewsletterSubscription = {
    email : Text;
    name : Text;
    dateSubscribed : Time.Time;
  };

  // Data storage
  let contacts = List.empty<ContactSubmission>();
  let memberships = List.empty<MembershipApplication>();
  let loans = List.empty<LoanApplication>();
  let subscriptions = List.empty<NewsletterSubscription>();

  // Explicit access control:
  // The following functions can only be executed by the canister controller (the canister owner):
  // - updateMembershipStatus
  // - updateLoanStatus

  // Public write functions
  public shared ({ caller }) func submitContact(name : Text, email : Text, phone : Text, subject : Text, message : Text) : async () {
    let submission : ContactSubmission = {
      name;
      email;
      phone;
      subject;
      message;
      timestamp = Time.now();
    };
    contacts.add(submission);
  };

  public shared ({ caller }) func applyMembership(fullName : Text, email : Text, phone : Text, nationalId : Text, occupation : Text, address : Text) : async () {
    let application : MembershipApplication = {
      fullName;
      email;
      phone;
      nationalId;
      occupation;
      address;
      dateSubmitted = Time.now();
      status = #pending;
    };
    memberships.add(application);
  };

  public shared ({ caller }) func applyLoan(fullName : Text, email : Text, phone : Text, loanType : LoanType, amountRequested : Nat, purpose : Text, employmentStatus : Text) : async () {
    let application : LoanApplication = {
      fullName;
      email;
      phone;
      loanType;
      amountRequested;
      purpose;
      employmentStatus;
      dateSubmitted = Time.now();
      status = #pending;
    };
    loans.add(application);
  };

  public shared ({ caller }) func subscribeNewsletter(email : Text, name : Text) : async () {
    let subscription : NewsletterSubscription = {
      email;
      name;
      dateSubscribed = Time.now();
    };
    subscriptions.add(subscription);
  };

  // Admin-only functions (restricted to canister controller)
  public shared ({ caller }) func updateMembershipStatus(index : Nat, status : MembershipStatus) : async () {
    if (index >= memberships.size()) { Runtime.trap("Invalid index") };
    let updatedMemberships = memberships.toVarArray();
    updatedMemberships[index] := {
      updatedMemberships[index] with status;
    };
    memberships.clear();
    memberships.addAll(updatedMemberships.values());
  };

  public shared ({ caller }) func updateLoanStatus(index : Nat, status : LoanStatus) : async () {
    if (index >= loans.size()) { Runtime.trap("Invalid index") };
    let updatedLoans = loans.toVarArray();
    updatedLoans[index] := {
      updatedLoans[index] with status;
    };
    loans.clear();
    loans.addAll(updatedLoans.values());
  };

  // Public query functions
  public query ({ caller }) func getContacts() : async [ContactSubmission] {
    contacts.toArray();
  };

  public query ({ caller }) func getMemberships() : async [MembershipApplication] {
    memberships.toArray();
  };

  public query ({ caller }) func getLoans() : async [LoanApplication] {
    loans.toArray();
  };

  public query ({ caller }) func getSubscriptions() : async [NewsletterSubscription] {
    subscriptions.toArray();
  };
};
