import {
  IconMenu,
  IconMenu2,
  IconShoppingCart,
  IconUser,
} from "@tabler/icons-react";
import { useUI } from "contexts/UIProvider";
import useCartStore from "hooks/stores/useCartStore";
import { Link } from "react-router-dom";

export default function NavAction({ showMenu, setShowMenu, isLoggedIn }) {
  const { setToggleCart } = useUI();
  const { cart } = useCartStore();
  return (
    <div className="nav-action">
      <button
        onClick={() => setToggleCart(true)}
        className="scale-effect relative"
      >
        {cart?.length > 0 && (
          <span className="absolute w-5 h-5 text-[10px] flex items-center justify-center rounded-full bg-error text-white left-[-50%] top-[-10%]">
            {cart?.length}
          </span>
        )}

        <IconShoppingCart stroke={1} />
      </button>
      <button
        className="md:hidden scale-effect"
        onClick={() => setShowMenu(!showMenu)}
      >
        <IconMenu2 stroke={1} />
      </button>
      {isLoggedIn ? (
        <>
          <Link to="/my-account" className="scale-effect">
            <IconUser stroke={1} />
          </Link>
        </>
      ) : (
        <>
          <Link to="/auth/login">
            <button
              to="/auth/login"
              className="btn btn-primary btn-outline hidden md:inline-block"
            >
              Login
            </button>
          </Link>
          <Link to="/auth/register">
            <button className="btn btn-primary hidden md:inline-block">
              Register
            </button>
          </Link>
        </>
      )}
    </div>
  );
}
