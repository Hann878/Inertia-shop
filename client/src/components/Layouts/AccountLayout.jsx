import { IconLogout, IconMap2, IconTruck, IconUser } from "@tabler/icons-react";
import Cart from "components/Features/Cart/Cart";
import Footer from "components/UI/Footer";
import Header from "components/UI/Header";
import useAuthStore from "hooks/stores/useAuthStore";
import { createPortal } from "react-dom";
import { Link, useLocation, useNavigate } from "react-router-dom";

export default function AccountLayout({ children, hideFooter = false }) {
  const navigate = useNavigate();

  const { isLoggedIn, handleLogout } = useAuthStore();
  const location = useLocation();

  const onPageActive = (path) => {
    return path === location.pathname
      ? true
      : path === location.pathname.split("/")[2];
  };

  return (
    <>
      <Header isLoggedIn={isLoggedIn} />
      <div className="main-content pt-12 md:pt-20 z-40">
        <div className="custom-container flex gap-4 mt-12">
          <div className="side-menu w-1/3">
            <ul className="max-w-[300px] space-y-3">
              <li>
                <Link
                  to="/my-account/orders"
                  className={[
                    "px-4 py-3 rounded-xl flex items-center gap-2 transition-all",
                    onPageActive("orders")
                      ? "bg-black text-white"
                      : "hover:bg-base-300",
                  ].join(" ")}
                >
                  <IconTruck />
                  <span className="font-medium">My Orders</span>
                </Link>
              </li>
              <li>
                <Link
                  to="/my-account/addresses"
                  className={[
                    "px-4 py-3 rounded-xl flex items-center gap-2 transition-all",
                    onPageActive("addresses")
                      ? "bg-black text-white"
                      : "hover:bg-base-300",
                  ].join(" ")}
                >
                  <IconMap2 />
                  <span className="font-medium">My Addresses</span>
                </Link>
              </li>
              <li>
                <Link
                  to="/my-account"
                  className={[
                    "px-4 py-3 rounded-xl flex items-center gap-2 transition-all",
                    onPageActive("/my-account")
                      ? "bg-black text-white"
                      : "hover:bg-base-300",
                  ].join(" ")}
                >
                  <IconUser />
                  <span className="font-medium">My Account</span>
                </Link>
              </li>
              <li>
                <button
                  onClick={async () => {
                    await handleLogout();
                    navigate("/auth/login");
                  }}
                  className="px-4 py-3 rounded-xl flex items-center gap-2 hover:bg-base-300 transition-all block w-full"
                >
                  <IconLogout />
                  <span className="font-medium">Logout</span>
                </button>
              </li>
            </ul>
          </div>
          <div className="w-2/3 pb-12">{children}</div>
        </div>
      </div>
      {createPortal(<Cart />, document.body)}
      {!hideFooter && <Footer />}
    </>
  );
}
