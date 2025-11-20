import { Link } from "react-router-dom";
import { useState } from "react";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      {/* TOP BAR */}
      <header className="bg-white border-bottom py-2">
        <div className="container d-flex align-items-center justify-content-between">

          {/* Logo + Deliver */}
          <div className="d-flex align-items-center gap-3">
            <Link to="/">
              <img src="/logo.png" alt="ShopStore" style={{ height: "42px" }} />
            </Link>

            <div className="d-none d-md-flex align-items-center gap-2">
              <i className="bi bi-geo-alt fs-5"></i>
              <div>
                <div className="small text-muted">Deliver to</div>
                <div className="fw-semibold">all</div>
              </div>
            </div>
          </div>

          {/* Search Bar (desktop) */}
          <div className="d-none d-md-flex flex-grow-1 mx-3 position-relative">
            <input
              type="text"
              placeholder="Search for products, categories or brands..."
              className="form-control rounded-pill ps-3 pe-5"
              style={{ background: "#f6f7f8" }}
            />
            <i className="bi bi-search position-absolute end-0 me-3 top-50 translate-middle-y"></i>
          </div>

          {/* Icons */}
          <div className="d-none d-md-flex align-items-center gap-3">

            <div className="d-flex align-items-center gap-2">
              <i className="bi bi-person fs-4"></i>
              <span className="small lh-sm">Sign In<br />Account</span>
            </div>

            <div className="position-relative">
              <i className="bi bi-heart fs-4"></i>
              <span className="badge bg-danger rounded-circle position-absolute top-0 end-0">0</span>
            </div>

            <div className="position-relative">
              <i className="bi bi-cart fs-4"></i>
              <span className="badge bg-danger rounded-circle position-absolute top-0 end-0">0</span>
            </div>
          </div>

          {/* MOBILE MENU BUTTON */}
          <button
            className="btn d-md-none border-0"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <i className="bi bi-list fs-1"></i>
          </button>

        </div>

        {/* MOBILE SEARCH */}
        <div className="container d-md-none mt-2">
          <input
            type="text"
            placeholder="Search for products..."
            className="form-control rounded-pill"
            style={{ background: "#f6f7f8" }}
          />
        </div>
      </header>

      {/* FULL MENU BAR WITH TOGGLE */}
      <nav className="bg-white border-bottom py-2">
        <div className="container">
          <div className={`d-flex flex-column flex-md-row justify-content-between gap-3 ${menuOpen ? "d-flex" : "d-none d-md-flex"}`}>

            {/* LEFT MENU */}
            <div className="d-flex flex-column flex-md-row align-items-start align-items-md-center gap-3">
              <span className="menu-item">Home <i className="bi bi-chevron-down"></i></span>
              <span className="menu-item">Shop <i className="bi bi-chevron-down"></i></span>
              <span className="menu-item">Fruits & Vegetables</span>
              <span className="menu-item">Beverages</span>
              <span className="menu-item">Blog</span>
              <span className="menu-item">Contact</span>
            </div>

            {/* RIGHT MENU */}
            <div className="d-flex flex-column flex-md-row align-items-start align-items-md-center gap-3">
              <span className="menu-item">Trending Products <i className="bi bi-chevron-down"></i></span>

              <span className="d-flex align-items-center gap-2 text-danger fw-semibold">
                Almost Finished
                <span className="badge bg-danger">SALE</span>
                <i className="bi bi-chevron-down"></i>
              </span>
            </div>

          </div>
        </div>
      </nav>
    </>
  );
}

/* ---------------- STYLES ---------------- */

const styles = {
  header: {
    background: "#fff",
    padding: "12px 0",
    borderBottom: "1px solid #eee"
  },

  container: {
    maxWidth: "1350px",
    margin: "0 auto",
    padding: "0 20px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between"
  },

  logo: {
    height: "42px",
    marginRight: "20px"
  },

  leftSection: {
    display: "flex",
    alignItems: "center",
    gap: "22px"
  },

  deliverBox: {
    display: "flex",
    alignItems: "center",
    gap: "10px"
  },

  locationIcon: {
    fontSize: "20px",
    marginTop: "2px"
  },

  deliverLabel: {
    fontSize: "12px",
    color: "#666"
  },

  deliverValue: {
    fontSize: "14px",
    fontWeight: "600"
  },

  searchWrapper: {
    position: "relative",
    flexGrow: 1,
    marginLeft: "30px",
    marginRight: "30px"
  },

  searchInput: {
    width: "100%",
    padding: "12px 45px 12px 18px",
    borderRadius: "30px",
    border: "1px solid #e3e3e3",
    fontSize: "15px",
    background: "#f6f7f8"
  },

  searchIcon: {
    position: "absolute",
    right: "18px",
    top: "50%",
    transform: "translateY(-50%)",
    fontSize: "18px",
    color: "#333"
  },

  rightIcons: {
    display: "flex",
    alignItems: "center",
    gap: "30px"
  },

  iconGroup: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    cursor: "pointer"
  },

  iconLabel: {
    fontSize: "12px",
    lineHeight: "13px"
  },

  iconWrapper: {
    position: "relative",
    cursor: "pointer"
  },

  icon: {
    fontSize: "22px"
  },

  countBadge: {
    position: "absolute",
    top: "-5px",
    right: "-10px",
    background: "red",
    color: "#fff",
    borderRadius: "50%",
    width: "18px",
    height: "18px",
    fontSize: "11px",
    display: "flex",
    justifyContent: "center",
    alignItems: "center"
  },

  /* -------- MENU BAR -------- */

  menuBar: {
    background: "#fff",
    borderBottom: "1px solid #eee",
    padding: "10px 0"
  },

  menuContainer: {
    maxWidth: "1350px",
    margin: "0 auto",
    padding: "0 20px",
    display: "flex",
    justifyContent: "space-between"
  },

  menuLeft: {
    display: "flex",
    alignItems: "center",
    gap: "32px"
  },

  menuRight: {
    display: "flex",
    alignItems: "center",
    gap: "32px"
  },

  menuItem: {
    fontSize: "15px",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    gap: "6px"
  },

  almostFinished: {
    fontSize: "15px",
    color: "#e74c3c",
    display: "flex",
    alignItems: "center",
    gap: "8px",
    cursor: "pointer"
  },

  saleBadge: {
    background: "#ff3d00",
    color: "white",
    padding: "2px 8px",
    fontSize: "11px",
    borderRadius: "4px"
  }
};
