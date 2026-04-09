import Common "common";
import Principal "mo:core/Principal";
import Storage "mo:caffeineai-object-storage/Storage";

module {
  public type BirthdayMonth = Nat; // 1–12
  public type BirthdayDay   = Nat; // 1–31

  // Mutable internal record
  public type Birthday = {
    id          : Common.BirthdayId;
    owner       : Principal;
    name        : Text;
    month       : BirthdayMonth;
    day         : BirthdayDay;
    inviteToken : Common.InviteToken;
    createdAt   : Common.Timestamp;
  };

  // Shared / public API type (no mutable fields)
  public type BirthdayPublic = {
    id          : Common.BirthdayId;
    owner       : Text; // Principal as Text
    name        : Text;
    month       : BirthdayMonth;
    day         : BirthdayDay;
    inviteToken : Common.InviteToken;
    createdAt   : Common.Timestamp;
  };

  public type CreateBirthdayArgs = {
    name  : Text;
    month : BirthdayMonth;
    day   : BirthdayDay;
  };

  public type UpdateBirthdayArgs = {
    id    : Common.BirthdayId;
    name  : Text;
    month : BirthdayMonth;
    day   : BirthdayDay;
  };

  // Wish
  public type Wish = {
    id         : Common.WishId;
    birthdayId : Common.BirthdayId;
    posterName : Text; // "Anonymous" if not provided
    text       : Text;
    timestamp  : Common.Timestamp;
  };

  // Sticker
  public type Sticker = {
    id         : Common.StickerId;
    birthdayId : Common.BirthdayId;
    image      : Storage.ExternalBlob;
    uploadedAt : Common.Timestamp;
  };

  // Shared sticker for the public API boundary
  public type StickerPublic = {
    id         : Common.StickerId;
    birthdayId : Common.BirthdayId;
    image      : Storage.ExternalBlob;
    uploadedAt : Common.Timestamp;
  };
};
