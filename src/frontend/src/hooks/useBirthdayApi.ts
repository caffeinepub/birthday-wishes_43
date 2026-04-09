import { ExternalBlob, createActor } from "@/backend";
import {
  createActorWithConfig,
  useActor,
} from "@caffeineai/core-infrastructure";
import type { createActorFunction } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { Birthday, Sticker, Wish } from "../types";

type BackendActor = {
  listMyBirthdays: () => Promise<Birthday[]>;
  getBirthdayByToken: (t: string) => Promise<Birthday | null>;
  getWishesByToken: (t: string) => Promise<Wish[]>;
  getStickersByToken: (t: string) => Promise<Sticker[]>;
  createBirthday: (a: {
    name: string;
    month: bigint;
    day: bigint;
  }) => Promise<Birthday>;
  updateBirthday: (a: {
    id: bigint;
    name: string;
    month: bigint;
    day: bigint;
  }) => Promise<Birthday>;
  deleteBirthday: (id: bigint) => Promise<void>;
  postWish: (t: string, n: string, tx: string) => Promise<Wish>;
  uploadSticker: (birthdayId: bigint, image: ExternalBlob) => Promise<Sticker>;
  deleteSticker: (bId: bigint, sId: bigint) => Promise<void>;
};

const typedCreateActor =
  createActor as unknown as createActorFunction<BackendActor>;

function useBackendActor() {
  return useActor<BackendActor>(typedCreateActor);
}

/** Creates an actor using the anonymous identity — works without login. */
function getAnonActor(): Promise<BackendActor> {
  return createActorWithConfig(typedCreateActor) as Promise<BackendActor>;
}

export function useListMyBirthdays() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<Birthday[]>({
    queryKey: ["myBirthdays"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listMyBirthdays();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetBirthdayByToken(token: string) {
  return useQuery<Birthday | null>({
    queryKey: ["birthday", token],
    queryFn: async () => {
      const actor = await getAnonActor();
      return actor.getBirthdayByToken(token);
    },
    enabled: !!token,
  });
}

export function useGetWishesByToken(token: string) {
  return useQuery<Wish[]>({
    queryKey: ["wishes", token],
    queryFn: async () => {
      const actor = await getAnonActor();
      return actor.getWishesByToken(token);
    },
    enabled: !!token,
    refetchInterval: 10000,
  });
}

export function useGetStickersByToken(token: string) {
  return useQuery<Sticker[]>({
    queryKey: ["stickers", token],
    queryFn: async () => {
      const actor = await getAnonActor();
      return actor.getStickersByToken(token);
    },
    enabled: !!token,
  });
}

export function useCreateBirthday() {
  const { actor } = useBackendActor();
  const queryClient = useQueryClient();
  return useMutation<
    Birthday,
    Error,
    { name: string; month: bigint; day: bigint }
  >({
    mutationFn: async (args) => {
      if (!actor) throw new Error("Not connected");
      return actor.createBirthday(args);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["myBirthdays"] });
    },
  });
}

export function useUpdateBirthday() {
  const { actor } = useBackendActor();
  const queryClient = useQueryClient();
  return useMutation<
    Birthday,
    Error,
    { id: bigint; name: string; month: bigint; day: bigint }
  >({
    mutationFn: async (args) => {
      if (!actor) throw new Error("Not connected");
      return actor.updateBirthday(args);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["myBirthdays"] });
    },
  });
}

export function useDeleteBirthday() {
  const { actor } = useBackendActor();
  const queryClient = useQueryClient();
  return useMutation<void, Error, bigint>({
    mutationFn: async (id) => {
      if (!actor) throw new Error("Not connected");
      return actor.deleteBirthday(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["myBirthdays"] });
    },
  });
}

export function usePostWish() {
  const queryClient = useQueryClient();
  return useMutation<
    Wish,
    Error,
    { token: string; posterName: string; text: string }
  >({
    mutationFn: async ({ token, posterName, text }) => {
      const actor = await getAnonActor();
      return actor.postWish(token, posterName, text);
    },
    onSuccess: (_, { token }) => {
      queryClient.invalidateQueries({ queryKey: ["wishes", token] });
    },
  });
}

export function useUploadSticker() {
  const { actor } = useBackendActor();
  const queryClient = useQueryClient();
  return useMutation<
    Sticker,
    Error,
    {
      birthdayId: bigint;
      file: File;
      token: string;
      onProgress?: (pct: number) => void;
    }
  >({
    mutationFn: async ({ birthdayId, file, onProgress }) => {
      if (!actor) throw new Error("Not connected");
      const bytes = new Uint8Array(await file.arrayBuffer());
      let blob = ExternalBlob.fromBytes(bytes);
      if (onProgress) {
        blob = blob.withUploadProgress(onProgress);
      }
      return actor.uploadSticker(birthdayId, blob);
    },
    onSuccess: (_, { token }) => {
      queryClient.invalidateQueries({ queryKey: ["stickers", token] });
    },
  });
}

export function useDeleteSticker() {
  const { actor } = useBackendActor();
  const queryClient = useQueryClient();
  return useMutation<
    void,
    Error,
    { birthdayId: bigint; stickerId: bigint; token: string }
  >({
    mutationFn: async ({ birthdayId, stickerId }) => {
      if (!actor) throw new Error("Not connected");
      return actor.deleteSticker(birthdayId, stickerId);
    },
    onSuccess: (_, { token }) => {
      queryClient.invalidateQueries({ queryKey: ["stickers", token] });
    },
  });
}
