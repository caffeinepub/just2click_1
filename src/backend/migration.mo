import Map "mo:core/Map";
import Nat "mo:core/Nat";
import Array "mo:core/Array";
import Principal "mo:core/Principal";

module {
  public type Address = {
    city : Text;
    state : ?Text;
    country : Text;
    district : Text;
  };

  public type JobDetails = {
    title : Text;
    description : Text;
    requiredSkills : [Text];
    location : Address;
    salaryRange : ?(Nat, Nat);
  };

  public type Job = {
    id : Nat;
    employer : Principal.Principal;
    details : JobDetails;
    createdAtTimestamp : Int;
  };

  // Old
  public type OldEmployerProfile = {
    companyName : Text;
    contactPerson : ?Text;
    email : ?Text;
    phoneNumber : ?Text;
    address : Address;
    locationAvailable : ?Bool;
  };

  public type OldWorkerProfile = {
    fullName : Text;
    email : ?Text;
    phoneNumber : ?Text;
    skills : [Text];
    location : Address;
    locationAvailable : ?Bool;
  };

  public type OldActor = {
    employerProfiles : Map.Map<Principal.Principal, OldEmployerProfile>;
    workerProfiles : Map.Map<Principal.Principal, OldWorkerProfile>;
    jobs : Map.Map<Nat, Job>;
    jobIdCounter : Nat;
  };

  // New
  public type NewEmployerProfile = {
    companyName : Text;
    contactPerson : ?Text;
    email : ?Text;
    phoneNumber : ?Text;
    address : Address;
    locationAvailable : ?Text;
  };

  public type NewWorkerProfile = {
    fullName : Text;
    email : ?Text;
    phoneNumber : ?Text;
    skills : [Text];
    location : Address;
    locationAvailable : ?Text;
  };

  public type NewActor = {
    employerProfiles : Map.Map<Principal.Principal, NewEmployerProfile>;
    workerProfiles : Map.Map<Principal.Principal, NewWorkerProfile>;
    jobs : Map.Map<Nat, Job>;
    jobIdCounter : Nat;
  };

  public func run(old : OldActor) : NewActor {
    let newEmployerProfiles = old.employerProfiles.map<Principal.Principal, OldEmployerProfile, NewEmployerProfile>(
      func(_p, e) {
        { e with locationAvailable = oldToNewLocationAvailable(e.locationAvailable) };
      }
    );
    let newWorkerProfiles = old.workerProfiles.map<Principal.Principal, OldWorkerProfile, NewWorkerProfile>(
      func(_p, w) {
        { w with locationAvailable = oldToNewLocationAvailable(w.locationAvailable) };
      }
    );
    {
      old with
      employerProfiles = newEmployerProfiles;
      workerProfiles = newWorkerProfiles;
    };
  };

  func oldToNewLocationAvailable(l : ?Bool) : ?Text {
    switch (l) {
      case (null) { null };
      case (?true) { ?"No specific location. Working from home." };
      case (?false) { null };
    };
  };
};
