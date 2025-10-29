import AsyncStorage from '@react-native-async-storage/async-storage';

const USER_KEY = '@health_app_user_v1';

export default {
  saveUser: async (user) => {
    try {
      await AsyncStorage.setItem(USER_KEY, JSON.stringify(user));
    } catch(e){
      console.error('saveUser error', e);
    }
  },
  getUser: async () => {
    try {
      const s = await AsyncStorage.getItem(USER_KEY);
      return s ? JSON.parse(s) : null;
    } catch(e){ console.error('getUser', e); return null; }
  },
  clearUser: async () => {
    try { await AsyncStorage.removeItem(USER_KEY); } catch(e){ console.error(e); }
  }
};
