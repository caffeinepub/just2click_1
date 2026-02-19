import Map "mo:core/Map";
import Array "mo:core/Array";
import Text "mo:core/Text";
import Order "mo:core/Order";
import Runtime "mo:core/Runtime";
import Iter "mo:core/Iter";
import Principal "mo:core/Principal";
import Time "mo:core/Time";
import Migration "migration";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

(with migration = Migration.run)
actor {
  // Initialize the user system state
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // Types
  public type Address = {
    city : Text;
    state : ?Text;
    country : Text;
    district : Text;
  };

  public type EmployerProfile = {
    companyName : Text;
    contactPerson : ?Text;
    email : ?Text;
    phoneNumber : ?Text;
    address : Address;
    locationAvailable : ?Text;
  };

  public type WorkerProfile = {
    fullName : Text;
    email : ?Text;
    phoneNumber : ?Text;
    skills : [Text];
    location : Address;
    locationAvailable : ?Text;
  };

  public type UserProfile = {
    employerProfile : ?EmployerProfile;
    workerProfile : ?WorkerProfile;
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
    employer : Principal;
    details : JobDetails;
    createdAtTimestamp : Int;
  };

  module Job {
    public func compare(job1 : Job, job2 : Job) : Order.Order {
      if (job1.details.title != job2.details.title) {
        return Text.compare(job1.details.title, job2.details.title);
      };
      if (job1.details.location.city != job2.details.location.city) {
        return Text.compare(job1.details.location.city, job2.details.location.city);
      };
      switch (job1.createdAtTimestamp < job2.createdAtTimestamp, job1.createdAtTimestamp > job2.createdAtTimestamp) {
        case (true, _) { #less };
        case (_, true) { #greater };
        case (false, false) { #equal };
      };
    };
  };

  // Internal state
  let employerProfiles = Map.empty<Principal, EmployerProfile>();
  let workerProfiles = Map.empty<Principal, WorkerProfile>();
  let jobs = Map.empty<Nat, Job>();
  var jobIdCounter = 0;

  // Required profile functions per instructions
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can view profiles");
    };
    ?{
      employerProfile = employerProfiles.get(caller);
      workerProfile = workerProfiles.get(caller);
    };
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    ?{
      employerProfile = employerProfiles.get(user);
      workerProfile = workerProfiles.get(user);
    };
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    switch (profile.employerProfile) {
      case (?ep) { employerProfiles.add(caller, ep) };
      case null { employerProfiles.remove(caller) };
    };
    switch (profile.workerProfile) {
      case (?wp) { workerProfiles.add(caller, wp) };
      case null { workerProfiles.remove(caller) };
    };
  };

  // Employer-specific profile functions
  public query ({ caller }) func getCallerEmployerProfile() : async ?EmployerProfile {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can perform this action");
    };
    employerProfiles.get(caller);
  };

  public shared ({ caller }) func saveCallerEmployerProfile(profile : EmployerProfile) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can perform this action");
    };
    employerProfiles.add(caller, profile);
  };

  // Worker-specific profile functions
  public query ({ caller }) func getCallerWorkerProfile() : async ?WorkerProfile {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can perform this action");
    };
    workerProfiles.get(caller);
  };

  public shared ({ caller }) func saveCallerWorkerProfile(profile : WorkerProfile) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can perform this action");
    };
    workerProfiles.add(caller, profile);
  };

  // Job browsing - accessible to everyone including guests for job discovery
  public query ({ caller }) func getAllJobs() : async [Job] {
    jobs.values().toArray();
  };

  public query ({ caller }) func filterJobsBySkill(skill : Text) : async [Job] {
    jobs.values().toArray().filter(
      func(job) { job.details.requiredSkills.indexOf(skill) != null }
    );
  };

  public query ({ caller }) func filterJobsByCity(city : Text) : async [Job] {
    jobs.values().toArray().filter(
      func(job) { job.details.location.city.contains(#text city) }
    );
  };

  // Job creation - only authenticated users with employer profiles can create jobs
  public shared ({ caller }) func createJob(details : JobDetails) : async Nat {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can perform this action");
    };

    // Verify caller has an employer profile
    switch (employerProfiles.get(caller)) {
      case null {
        Runtime.trap("Unauthorized: Only employers can create jobs");
      };
      case (?_) {
        // Employer profile exists, proceed with job creation
      };
    };

    let newJob = {
      id = jobIdCounter;
      employer = caller;
      details;
      createdAtTimestamp = Time.now();
    };

    jobs.add(jobIdCounter, newJob);
    jobIdCounter += 1;
    newJob.id;
  };
};

