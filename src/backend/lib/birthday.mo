import Common "../types/common";
import Types "../types/birthday";
import List "mo:core/List";
import Principal "mo:core/Principal";
import Time "mo:core/Time";

module {
  // ── Birthday helpers ────────────────────────────────────────────────────────

  /// Create a new Birthday record.
  public func newBirthday(
    id    : Common.BirthdayId,
    owner : Principal,
    args  : Types.CreateBirthdayArgs,
    token : Common.InviteToken,
    now   : Common.Timestamp,
  ) : Types.Birthday {
    {
      id;
      owner;
      name        = args.name;
      month       = args.month;
      day         = args.day;
      inviteToken = token;
      createdAt   = now;
    };
  };

  /// Convert internal Birthday to public shared type.
  public func toPublicBirthday(b : Types.Birthday) : Types.BirthdayPublic {
    {
      id          = b.id;
      owner       = b.owner.toText();
      name        = b.name;
      month       = b.month;
      day         = b.day;
      inviteToken = b.inviteToken;
      createdAt   = b.createdAt;
    };
  };

  /// Find a birthday by id.
  public func findById(
    birthdays : List.List<Types.Birthday>,
    id        : Common.BirthdayId,
  ) : ?Types.Birthday {
    birthdays.find(func(b) { b.id == id });
  };

  /// Find a birthday by invite token.
  public func findByToken(
    birthdays : List.List<Types.Birthday>,
    token     : Common.InviteToken,
  ) : ?Types.Birthday {
    birthdays.find(func(b) { b.inviteToken == token });
  };

  /// Return all birthdays owned by a principal.
  public func listOwned(
    birthdays : List.List<Types.Birthday>,
    owner     : Principal,
  ) : [Types.BirthdayPublic] {
    birthdays
      .filter(func(b) { Principal.equal(b.owner, owner) })
      .map<Types.Birthday, Types.BirthdayPublic>(func(b) { toPublicBirthday(b) })
      .toArray();
  };

  // ── Wish helpers ────────────────────────────────────────────────────────────

  /// Create a new Wish record.
  public func newWish(
    id         : Common.WishId,
    birthdayId : Common.BirthdayId,
    posterName : Text,
    text       : Text,
    now        : Common.Timestamp,
  ) : Types.Wish {
    {
      id;
      birthdayId;
      posterName = if (posterName == "") "Anonymous" else posterName;
      text;
      timestamp = now;
    };
  };

  /// Return all wishes for a birthday.
  public func listWishesForBirthday(
    wishes     : List.List<Types.Wish>,
    birthdayId : Common.BirthdayId,
  ) : [Types.Wish] {
    wishes
      .filter(func(w) { w.birthdayId == birthdayId })
      .toArray();
  };

  // ── Sticker helpers ─────────────────────────────────────────────────────────

  /// Return all stickers for a birthday.
  public func listStickersForBirthday(
    stickers   : List.List<Types.Sticker>,
    birthdayId : Common.BirthdayId,
  ) : [Types.StickerPublic] {
    stickers
      .filter(func(s) { s.birthdayId == birthdayId })
      .map<Types.Sticker, Types.StickerPublic>(func(s) {
        { id = s.id; birthdayId = s.birthdayId; image = s.image; uploadedAt = s.uploadedAt }
      })
      .toArray();
  };
};
