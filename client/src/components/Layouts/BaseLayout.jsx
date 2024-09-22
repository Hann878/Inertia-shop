import Cart from "components/Features/Cart/Cart";
import Footer from "components/UI/Footer";
import Header from "components/UI/Header";
import { createPortal } from "react-dom";
import { useSelector } from "react-redux";

export default function BaseLayout({ children, hideFooter = false }) {
  const auth = useSelector((state) => state.auth);

  const isLoggedIn = auth.user && auth.token && auth.loading === false;

  return (
    <>
      <Header isLoggedIn={isLoggedIn} />
      <div className="main-content pt-12 md:pt-20 z-40">{children}</div>
      {createPortal(<Cart />, document.body)}
      {!hideFooter && <Footer />}
    </>
  );
}
