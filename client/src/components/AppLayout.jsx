import Navbar from "./Navbar";

export default function AppLayout({ children }) {
  return (
    <>
      <Navbar />
      <main className="app-main">{children}</main>
      <footer className="site-footer">
        <span>© {new Date().getFullYear()} SecureDesk</span>
        <span>
          <span className="footer-dot" /> Your account, securely managed
        </span>
      </footer>
    </>
  );
}
