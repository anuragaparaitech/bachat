import * as Keychain from 'react-native-keychain';

type Tokens = { accessToken: string; refreshToken: string };
let cache: Tokens | null = null;

export const tokenStorage = {
  async get(): Promise<Tokens | null> {
    if (cache) return cache;
    const creds = await Keychain.getGenericPassword();
    cache = creds ? (JSON.parse(creds.password) as Tokens) : null;
    return cache;
  },
  async set(accessToken: string, refreshToken: string) {
    cache = { accessToken, refreshToken };
    await Keychain.setGenericPassword('bachat', JSON.stringify(cache));
  },
  async clear() {
    cache = null;
    await Keychain.resetGenericPassword();
  },
};
