import List "mo:core/List";
import AccessControl "mo:caffeineai-authorization/access-control";
import MixinAuthorization "mo:caffeineai-authorization/MixinAuthorization";
import MixinObjectStorage "mo:caffeineai-object-storage/Mixin";
import InviteLinksModule "mo:caffeineai-invite-links/invite-links-module";
import Types "types/birthday";
import BirthdayMixin "mixins/birthday-api";

actor {
  // ── Authorization ────────────────────────────────────────────────────────────
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // ── Object Storage ────────────────────────────────────────────────────────────
  include MixinObjectStorage();

  // ── Invite Links ─────────────────────────────────────────────────────────────
  let inviteState = InviteLinksModule.initState();

  // ── Domain State ─────────────────────────────────────────────────────────────
  let birthdays = List.empty<Types.Birthday>();
  let wishes    = List.empty<Types.Wish>();
  let stickers  = List.empty<Types.Sticker>();

  // Boxed counters so the mixin can mutate them
  let nextBirthdayId = { var value : Nat = 0 };
  let nextWishId     = { var value : Nat = 0 };
  let nextStickerId  = { var value : Nat = 0 };

  // ── Birthday API ─────────────────────────────────────────────────────────────
  include BirthdayMixin(
    accessControlState,
    birthdays,
    wishes,
    stickers,
    inviteState,
    nextBirthdayId,
    nextWishId,
    nextStickerId,
  );
};
