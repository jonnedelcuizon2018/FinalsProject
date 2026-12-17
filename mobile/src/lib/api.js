import Constants from "expo-constants";
import * as SecureStore from "expo-secure-store";
import { Platform } from "react-native";

let onExpired = () => {};
export const setOnExpired = (fn) => {
  onExpired = fn;
};

/**
 * Work out where the app was loaded from, so every phone finds the API
 * without any per-device or per-network configuration.
 *
 * - Expo Go over LAN:      hostUri "192.168.1.40:8081" -> http://192.168.1.40:8081
 * - Expo Go over tunnel:   hostUri "xxx.on.expo.app"   -> https://xxx.on.expo.app
 * - Expo web (dev):        same origin as the page.
 * - Production builds:     EXPO_PUBLIC_API_URL if provided.
 *
 * The dev server exposes a proxy at /api/* that forwards to Laravel on the
 * computer (see src/app/api/[...path]+api.ts).
 */
function resolveApiBase() {
  const configured = (process.env.EXPO_PUBLIC_API_URL ?? "").trim().replace(/\/+$/, "");
  if (configured) return configured;

  if (Platform.OS === "web" && typeof window !== "undefined" && window.location?.origin) {
    return window.location.origin;
  }

  const hostUri =
    Constants.expoConfig?.hostUri ??
    Constants.expoGoConfig?.debuggerHost ??
    Constants.manifest2?.extra?.expoClient?.hostUri;

  if (!hostUri) return "";

  // hostUri looks like "192.168.1.40:8081", "localhost:8081" or "xxx.on.expo.app".
  const raw = String(hostUri).replace(/^[a-z]+:\/\//i, "").replace(/\/.*$/, "");
  if (!raw) return "";

  const host = raw.replace(/:\d+$/, "");
  const isPublicTunnel = /\.(expo\.app|exp\.direct|ngrok\.io|ngrok-free\.app|trycloudflare\.com)$/i.test(host);

  // Tunnel URLs are HTTPS (no port needed); LAN hosts and localhost use plain HTTP.
  return isPublicTunnel ? `https://${host}` : `http://${raw}`;
}

const BASE = resolveApiBase();

export async function api(path, { method = "GET", body } = {}) {
  const token = await SecureStore.getItemAsync("token");
  let res;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 15000);
  try {
    res = await fetch(`${BASE}/api${path}`, {
      method,
      signal: controller.signal,
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        ...(token && { Authorization: `Bearer ${token}` }),
      },
      body: body && JSON.stringify(body),
    });
  } catch {
    throw {
      message:
        "Cannot reach the Northgate server. Check your internet connection and that the Expo dev server and Laravel API are running.",
    };
  } finally {
    clearTimeout(timer);
  }
  const data = await res.json().catch(() => null);
  if (!res.ok) {
    if (res.status === 401 && token) {
      await SecureStore.deleteItemAsync("token");
      onExpired();
    }
    // Laravel sends validation problems as { errors: { field: [messages] } }
    const details = Object.values(data?.errors ?? {})
      .flat()
      .join("\n");
    throw {
      status: res.status,
      message: details || data?.message || "Request failed.",
    };
  }
  return data;
}
