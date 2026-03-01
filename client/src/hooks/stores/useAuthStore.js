import { useDispatch, useSelector } from "react-redux";
import {
  performLogin,
  performLogout,
  performRegister,
} from "../../services/auth.services";
import { setLoading, setToken, setUser } from "../../store/features/authSlice";

export default function useAuthStore() {
  const dispatch = useDispatch();
  const auth = useSelector((state) => state.auth);
  const INERTIA_SHOP_TOKEN = localStorage.getItem("INERTIA_SHOP_TOKEN");

  const setAuthToken = (token) => {
    dispatch(setToken(token));
  };

  const setAuthUser = (user) => {
    dispatch(setUser(user));
  };

  const setAuthLoading = (loading) => {
    dispatch(setLoading(loading));
  };

  const setAuthData = (response) => {
    localStorage.setItem("INERTIA_SHOP_TOKEN", response.data.access_token);
    setAuthUser(response.data.user);
    setAuthToken(response.data.access_token);
    setAuthLoading(false);
  };

  const handleLogin = async (values) => {
    const response = await performLogin(values);
    setAuthData(response);
  };

  const handleRegister = async (values) => {
    const response = await performRegister(values);
    setAuthData(response);
  };

  const handleLogout = async () => {
    try {
      await performLogout();
      localStorage.removeItem("INERTIA_SHOP_TOKEN");
      setAuthToken(null);
      setAuthUser(null);
      setAuthLoading(false);
    } catch (error) {
      console.error(error);
    }
  };

  const isLoggedIn =
    auth?.loading === false && auth?.user !== null && auth?.token !== null;

  return {
    ...auth,
    setAuthToken,
    setAuthUser,
    setAuthLoading,
    handleLogin,
    handleRegister,
    handleLogout,
    INERTIA_SHOP_TOKEN,
    isLoggedIn,
  };
}
