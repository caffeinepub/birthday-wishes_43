import type { ExternalBlob } from "./backend";

export interface Birthday {
  id: bigint;
  owner: string;
  name: string;
  month: bigint;
  day: bigint;
  inviteToken: string;
  createdAt: bigint;
}

export interface Wish {
  id: bigint;
  birthdayId: bigint;
  posterName: string;
  text: string;
  timestamp: bigint;
}

export interface Sticker {
  id: bigint;
  birthdayId: bigint;
  image: ExternalBlob;
  uploadedAt: bigint;
}

export interface InviteToken {
  token: string;
  birthdayId: bigint;
}

export type ToastType = "success" | "error" | "info";

export interface ToastMessage {
  id: string;
  type: ToastType;
  message: string;
}
