import Common "../types/common";
import Types "../types/birthday";
import BirthdayLib "../lib/birthday";
import List "mo:core/List";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import Random "mo:core/Random";
import Time "mo:core/Time";
import Storage "mo:caffeineai-object-storage/Storage";
import AccessControl "mo:caffeineai-authorization/access-control";
import InviteLinksModule "mo:caffeineai-invite-links/invite-links-module";

mixin (
  accessControlState : AccessControl.AccessControlState,
  birthdays          : List.List<Types.Birthday>,
  wishes             : List.List<Types.Wish>,
  stickers           : List.List<Types.Sticker>,
  inviteState        : InviteLinksModule.InviteLinksSystemState,
  nextBirthdayId     : { var value : Nat },
  nextWishId         : { var value : Nat },
  nextStickerId      : { var value : Nat },
) {

  // ── Birthday Management (authenticated) ─────────────────────────────────────

  /// Create a new birthday entry with a unique invite token.
  public shared ({ caller }) func createBirthday(args : Types.CreateBirthdayArgs) : async Types.BirthdayPublic {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: must be logged in to create a birthday");
    };
    let blob = await Random.blob();
    let token = InviteLinksModule.generateUUID(blob);
    InviteLinksModule.generateInviteCode(inviteState, token);
    let id = nextBirthdayId.value;
    nextBirthdayId.value += 1;
    let birthday = BirthdayLib.newBirthday(id, caller, args, token, Time.now());
    birthdays.add(birthday);
    BirthdayLib.toPublicBirthday(birthday);
  };

  /// List all birthdays belonging to the caller.
  public query ({ caller }) func listMyBirthdays() : async [Types.BirthdayPublic] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: must be logged in to list birthdays");
    };
    BirthdayLib.listOwned(birthdays, caller);
  };

  /// Update name/date of a birthday the caller owns.
  public shared ({ caller }) func updateBirthday(args : Types.UpdateBirthdayArgs) : async Types.BirthdayPublic {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: must be logged in to update a birthday");
    };
    let existing = switch (BirthdayLib.findById(birthdays, args.id)) {
      case (?b) b;
      case null Runtime.trap("Birthday not found");
    };
    if (not Principal.equal(existing.owner, caller)) {
      Runtime.trap("Unauthorized: you do not own this birthday");
    };
    let updated : Types.Birthday = {
      existing with
      name  = args.name;
      month = args.month;
      day   = args.day;
    };
    birthdays.mapInPlace(func(b) {
      if (b.id == args.id) updated else b
    });
    BirthdayLib.toPublicBirthday(updated);
  };

  /// Delete a birthday the caller owns (also removes related wishes and stickers).
  public shared ({ caller }) func deleteBirthday(id : Common.BirthdayId) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: must be logged in to delete a birthday");
    };
    let existing = switch (BirthdayLib.findById(birthdays, id)) {
      case (?b) b;
      case null Runtime.trap("Birthday not found");
    };
    if (not Principal.equal(existing.owner, caller)) {
      Runtime.trap("Unauthorized: you do not own this birthday");
    };
    birthdays.mapInPlace(func(b) { b }); // keep reference valid for filter
    let keep = birthdays.filter(func(b) { b.id != id });
    birthdays.clear();
    birthdays.append(keep);
    let keepWishes = wishes.filter(func(w) { w.birthdayId != id });
    wishes.clear();
    wishes.append(keepWishes);
    let keepStickers = stickers.filter(func(s) { s.birthdayId != id });
    stickers.clear();
    stickers.append(keepStickers);
  };

  // ── Invite Token / Public View ──────────────────────────────────────────────

  /// Public: view a birthday page and its wishes by token.
  public query func getBirthdayByToken(token : Common.InviteToken) : async ?Types.BirthdayPublic {
    switch (BirthdayLib.findByToken(birthdays, token)) {
      case (?b) ?BirthdayLib.toPublicBirthday(b);
      case null null;
    };
  };

  // ── Wish Posting (public, unauthenticated) ───────────────────────────────────

  /// Anyone with the token can post a wish.
  public shared func postWish(
    token      : Common.InviteToken,
    posterName : Text,
    text       : Text,
  ) : async Types.Wish {
    let birthday = switch (BirthdayLib.findByToken(birthdays, token)) {
      case (?b) b;
      case null Runtime.trap("Birthday not found for this token");
    };
    let id = nextWishId.value;
    nextWishId.value += 1;
    let wish = BirthdayLib.newWish(id, birthday.id, posterName, text, Time.now());
    wishes.add(wish);
    wish;
  };

  /// Get all wishes for a birthday by token (public).
  public query func getWishesByToken(token : Common.InviteToken) : async [Types.Wish] {
    let birthday = switch (BirthdayLib.findByToken(birthdays, token)) {
      case (?b) b;
      case null Runtime.trap("Birthday not found for this token");
    };
    BirthdayLib.listWishesForBirthday(wishes, birthday.id);
  };

  // ── Sticker Management (authenticated birthday owner) ──────────────────────

  /// Upload a sticker image to a birthday.
  public shared ({ caller }) func uploadSticker(
    birthdayId : Common.BirthdayId,
    image      : Storage.ExternalBlob,
  ) : async Types.StickerPublic {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: must be logged in to upload stickers");
    };
    let birthday = switch (BirthdayLib.findById(birthdays, birthdayId)) {
      case (?b) b;
      case null Runtime.trap("Birthday not found");
    };
    if (not Principal.equal(birthday.owner, caller)) {
      Runtime.trap("Unauthorized: you do not own this birthday");
    };
    let id = nextStickerId.value;
    nextStickerId.value += 1;
    let sticker : Types.Sticker = {
      id;
      birthdayId;
      image;
      uploadedAt = Time.now();
    };
    stickers.add(sticker);
    { id = sticker.id; birthdayId = sticker.birthdayId; image = sticker.image; uploadedAt = sticker.uploadedAt };
  };

  /// Get all stickers for a birthday by token (public).
  public query func getStickersByToken(token : Common.InviteToken) : async [Types.StickerPublic] {
    let birthday = switch (BirthdayLib.findByToken(birthdays, token)) {
      case (?b) b;
      case null Runtime.trap("Birthday not found for this token");
    };
    BirthdayLib.listStickersForBirthday(stickers, birthday.id);
  };

  /// Delete a sticker from a birthday the caller owns.
  public shared ({ caller }) func deleteSticker(
    birthdayId : Common.BirthdayId,
    stickerId  : Common.StickerId,
  ) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: must be logged in to delete stickers");
    };
    let birthday = switch (BirthdayLib.findById(birthdays, birthdayId)) {
      case (?b) b;
      case null Runtime.trap("Birthday not found");
    };
    if (not Principal.equal(birthday.owner, caller)) {
      Runtime.trap("Unauthorized: you do not own this birthday");
    };
    let keep = stickers.filter(func(s) { not (s.birthdayId == birthdayId and s.id == stickerId) });
    stickers.clear();
    stickers.append(keep);
  };
};
