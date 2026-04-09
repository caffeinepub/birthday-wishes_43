import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export class ExternalBlob {
    getBytes(): Promise<Uint8Array<ArrayBuffer>>;
    getDirectURL(): string;
    static fromURL(url: string): ExternalBlob;
    static fromBytes(blob: Uint8Array<ArrayBuffer>): ExternalBlob;
    withUploadProgress(onProgress: (percentage: number) => void): ExternalBlob;
}
export type Timestamp = bigint;
export type BirthdayDay = bigint;
export type BirthdayId = bigint;
export type StickerId = bigint;
export type BirthdayMonth = bigint;
export type WishId = bigint;
export interface UpdateBirthdayArgs {
    id: BirthdayId;
    day: BirthdayDay;
    month: BirthdayMonth;
    name: string;
}
export interface Wish {
    id: WishId;
    text: string;
    posterName: string;
    timestamp: Timestamp;
    birthdayId: BirthdayId;
}
export type InviteToken = string;
export interface CreateBirthdayArgs {
    day: BirthdayDay;
    month: BirthdayMonth;
    name: string;
}
export interface BirthdayPublic {
    id: BirthdayId;
    day: BirthdayDay;
    month: BirthdayMonth;
    inviteToken: InviteToken;
    owner: string;
    name: string;
    createdAt: Timestamp;
}
export interface StickerPublic {
    id: StickerId;
    image: ExternalBlob;
    birthdayId: BirthdayId;
    uploadedAt: Timestamp;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    createBirthday(args: CreateBirthdayArgs): Promise<BirthdayPublic>;
    deleteBirthday(id: BirthdayId): Promise<void>;
    deleteSticker(birthdayId: BirthdayId, stickerId: StickerId): Promise<void>;
    getBirthdayByToken(token: InviteToken): Promise<BirthdayPublic | null>;
    getCallerUserRole(): Promise<UserRole>;
    getStickersByToken(token: InviteToken): Promise<Array<StickerPublic>>;
    getWishesByToken(token: InviteToken): Promise<Array<Wish>>;
    isCallerAdmin(): Promise<boolean>;
    listMyBirthdays(): Promise<Array<BirthdayPublic>>;
    postWish(token: InviteToken, posterName: string, text: string): Promise<Wish>;
    updateBirthday(args: UpdateBirthdayArgs): Promise<BirthdayPublic>;
    uploadSticker(birthdayId: BirthdayId, image: ExternalBlob): Promise<StickerPublic>;
}
