import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { logoutUser, updateUserRole as updateUserRoleAction } from "@/store/slices/authSlice";
import { useLocation } from "wouter";

export function useAuth() {
  const dispatch = useAppDispatch();
  const { user, users, isLoading } = useAppSelector((state) => state.auth);
  const [, setLocation] = useLocation();

  const logout = () => {
    dispatch(logoutUser());
    setLocation("/");
  };

  const updateUserRole = (id: number, role: 'admin' | 'user') => {
    dispatch(updateUserRoleAction({ id, role }));
  };

  return {
    user,
    users,
    isLoading,
    logout,
    updateUserRole
  };
}
