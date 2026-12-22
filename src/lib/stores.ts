import type { Store } from "./types";
import { aurelia } from "../data/stores/aurelia";
export const stores: Store[] = [aurelia];
export const getStore = (slug: string) => stores.find((s) => s.slug === slug);
