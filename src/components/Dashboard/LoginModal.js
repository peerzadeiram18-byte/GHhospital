import React, { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { useNavigate, Link } from "react-router-dom";
import { Eye, EyeOff, X, LogIn } from "lucide-react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import axios from "axios";
import logoIcon from "../../assets/logo-icon (1).png";
import "./LoginModal.css";

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])';

const LoginModal = ({ isOpen, onClose }) => {
  const [email, setEmail] = useState(
    () => localStorage.getItem("rememberedEmail") || ""
  );
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(
    () => !!localStorage.getItem("rememberedEmail")
  );
  const [submitting, setSubmitting] = useState(false);

  const emailRef = useRef(null);
  const modalRef = useRef(null);
  const onCloseRef = useRef(onClose);
  const navigate = useNavigate();
  const BASE_URL = process.env.REACT_APP_BASE_URL;

  // Always call the latest onClose without re-running the effect below
  // (an inline onClose from the parent would otherwise re-focus the email
  // field and re-lock scroll on every parent render).
  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  // Esc to close, Tab focus trap, scroll lock, initial focus, focus restore
  useEffect(() => {
    if (!isOpen) return;

    const previouslyFocused = document.activeElement;

    const onKey = (e) => {
      if (e.key === "Escape") {
        onCloseRef.current?.();
        return;
      }
      if (e.key !== "Tab" || !modalRef.current) return;

      const items = modalRef.current.querySelectorAll(FOCUSABLE);
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);

    // Lock page scroll without the layout "jump" caused by the scrollbar
    // disappearing on desktop.
    const body = document.body;
    const prevOverflow = body.style.overflow;
    const prevPadding = body.style.paddingRight;
    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth;
    body.style.overflow = "hidden";
    if (scrollbarWidth > 0) body.style.paddingRight = `${scrollbarWidth}px`;

    emailRef.current?.focus({ preventScroll: true });

    return () => {
      document.removeEventListener("keydown", onKey);
      body.style.overflow = prevOverflow;
      body.style.paddingRight = prevPadding;
      previouslyFocused?.focus?.();
    };
  }, [isOpen]);

  // ---- Login logic: identical to Login.js ----
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return; // ignore double clicks / Enter spam
    setSubmitting(true);

    try {
      const response = await axios.post(`${BASE_URL}/api/auth/login`, {
        email,
        password,
      });

      const { token, user, staff } = response.data;

      localStorage.setItem("jwt", token);
      localStorage.setItem("user", JSON.stringify(user));
      localStorage.setItem("staff", JSON.stringify(staff));

      if (remember) localStorage.setItem("rememberedEmail", email);
      else localStorage.removeItem("rememberedEmail");

      toast.success("Login Successful");

      if (user.role === "ADMIN") navigate("/admin-dashboard");
      else if (user.designation === "Receptionist")
        navigate("/receptionist-dashboard");
      else if (user.role === "DOCTOR") navigate("/doctor-dashboard");
      else if (
        user.designation === "Metron" ||
        user.designation === "O.T. Attendant"
      )
        navigate("/nurse-dashboard");
      else if (user.designation === "Pathologist") navigate("/lab-dashboard");
      else if (user.role === "PATIENT") navigate("/patient-dashboard");
      else if (user.designation === "Pharmacists")
        navigate("/inventoryManager-dashboard");
      else if (user.designation === "Sonography Assist")
        navigate("/sonography-dashboard");
      else if (user.designation === "Radiology")
        navigate("/radiology-dashboard");
      else {
        toast.error("Unknown Role");
        setSubmitting(false);
      }
    } catch (err) {
      console.log(err);
      toast.error(err.response?.data?.message || "Invalid Email or Password");
      setSubmitting(false);
    }
  };

  const modal = isOpen
    ? createPortal(
        <div
          className="lm-overlay"
          onMouseDown={(e) => {
            // close only when the dark backdrop itself is clicked
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <div
            ref={modalRef}
            className="lm-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="lm-title"
          >
            <button
              type="button"
              className="lm-close"
              aria-label="Close login"
              onClick={onClose}
            >
              <X size={20} />
            </button>

            <div className="lm-brand">
              <img
                src={logoIcon}
                alt="Kloud InnovisionZ logo"
                className="lm-logo"
              />
              <div className="lm-brand-text">
                <span className="lm-brand-name">Kloud InnovisionZ</span>
                <span className="lm-brand-tag">
                  Transforming Client's Vision
                </span>
              </div>
            </div>

            <h2 id="lm-title" className="lm-title">
              Welcome Back
            </h2>
            <p className="lm-sub">
              Sign in to your Hospital Management System{" "}
              <span className="lm-hms">(HMS)</span>
            </p>

            <form className="lm-body" onSubmit={handleSubmit}>
              <div className="lm-field">
                <label className="lm-label" htmlFor="lm-email">
                  Email
                </label>
                <input
                  ref={emailRef}
                  id="lm-email"
                  className="lm-input"
                  type="email"
                  inputMode="email"
                  autoCapitalize="none"
                  spellCheck={false}
                  placeholder="Enter your email"
                  autoComplete="username"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="lm-field">
                <label className="lm-label" htmlFor="lm-password">
                  Password
                </label>
                <div className="lm-input-wrap">
                  <input
                    id="lm-password"
                    className="lm-input lm-input--has-action"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                  <button
                    type="button"
                    className="lm-toggle"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    aria-pressed={showPassword}
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <div className="lm-row">
                <label className="lm-remember">
                  <input
                    type="checkbox"
                    checked={remember}
                    onChange={(e) => setRemember(e.target.checked)}
                  />
                  <span>Remember me</span>
                </label>
                <Link
                  to="/forgot-password"
                  className="lm-forgot"
                  onClick={onClose}
                >
                  Forgot password?
                </Link>
              </div>

              <button
                className="lm-submit"
                type="submit"
                disabled={submitting}
                aria-busy={submitting}
              >
                <LogIn size={20} aria-hidden="true" />
                <span>{submitting ? "Signing in…" : "Login"}</span>
              </button>
            </form>

            <p className="lm-help">
              New patient?{" "}
              <Link
                to="/patient-register"
                className="lm-link"
                onClick={onClose}
              >
                Register here
              </Link>
            </p>
          </div>
        </div>,
        document.body
      )
    : null;

  return (
    <>
      {modal}
      {/* Kept mounted so the "Login Successful" toast survives the modal
          closing. Best practice: move this single <ToastContainer /> to
          App.js and delete it here. */}
      <ToastContainer />
    </>
  );
};

export default LoginModal;