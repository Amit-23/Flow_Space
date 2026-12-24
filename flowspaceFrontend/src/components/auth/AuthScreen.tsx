import { useState } from "react";
import { useNavigate } from "react-router-dom";
import SignUp from "../signup";

type AuthScreenProps = {
  mode: "signin" | "signup";
};

function FlowSpaceLogo() {
  return (
    <div className="flex items-center gap-2.5">
      <span
        aria-hidden="true"
        className="flex size-[34px] -rotate-3 flex-col justify-center gap-[3px] rounded-[9px] bg-[#235440] px-[7px]"
      >
        <span className="h-1 w-full rounded-full bg-[#dbf1cc]" />
        <span className="h-1 w-3/4 rounded-full bg-[#dbf1cc]" />
        <span className="h-1 w-1/2 rounded-full bg-[#dbf1cc]" />
      </span>

      <span className="text-2xl font-bold tracking-[-0.06em] text-[#19382d]">
        FlowSpace
      </span>
    </div>
  );
}

function WorkspaceIllustration() {
  const cardClass =
    "absolute flex h-[63%] w-[58%] flex-col justify-between rounded-xl " +
    "p-[5%] text-[#214332] shadow-[0_10px_25px_#08221b32]";

  const titleClass =
    "font-[Georgia,serif] text-[7.3cqw] leading-[0.98] tracking-[-0.06em]";

  const ticketClass =
    "font-mono text-[max(11px,2.7cqw)] font-semibold tracking-widest";

  const statusClass =
    "w-fit rounded-full bg-white/45 px-2.5 py-0.5 " +
    "text-[max(11px,2.8cqw)] font-semibold";

  return (
    <aside
      aria-label="FlowSpace project board illustration"
      className="hidden min-h-[580px] min-w-0 flex-col justify-between overflow-hidden rounded-[18px] bg-[#183e33] bg-[radial-gradient(#42705c_1px,transparent_1.5px)] bg-[length:19px_19px] p-[clamp(24px,3.3vw,54px)] text-[#eaf4e8] md:flex"
    >
      <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-widest">
        <span
          aria-hidden="true"
          className="size-3.5 border border-[#c9dcbc] shadow-[3px_3px_0_#64866c]"
        />
        Workspace preview
      </div>

      {/* The card sizes and type scale together with the illustration width. */}
      <div
        aria-hidden="true"
        className="relative mx-auto my-12 aspect-[5/4] w-full max-w-[500px] [container-type:inline-size]"
      >
        <div className="absolute right-[6%] top-[3%] h-[54%] w-[63%] rounded-[32px] border-2 border-dashed border-[#91b295]" />
        <div className="absolute bottom-[3%] left-[5%] h-[54%] w-[63%] rounded-[32px] border-2 border-dashed border-[#91b295]" />

        <div
          className={`${cardClass} left-[2%] top-[3%] rotate-[-10deg] bg-[#edcbab]`}
        >
          <span className={ticketClass}>FS–018</span>
          <span className={titleClass}>
            Sketch the
            <br />
            first screens
          </span>
          <span className={statusClass}>To do</span>
        </div>

        <div
          className={`${cardClass} left-[37%] top-[28%] rotate-[8deg] bg-[#d4e8bb]`}
        >
          <div className="flex items-center justify-between">
            <span className={ticketClass}>FS–019</span>
            <span className="text-[5cqw] leading-none">✳</span>
          </div>

          <span className={titleClass}>
            Build the
            <br />
            sign-in flow
          </span>

          <div className="flex items-center justify-between">
            <span className={statusClass}>In progress</span>
            <span className="grid size-[2.2em] place-items-center rounded-full bg-[#426b51] text-[max(11px,2.8cqw)] font-semibold text-white">
              AS
            </span>
          </div>
        </div>

        <div className="absolute bottom-[-3%] left-[7%] -rotate-[4deg] rounded-full bg-[#fffefa] px-[4%] py-[2%] text-[max(11px,2.8cqw)] font-semibold text-[#345040] shadow-lg">
          <span className="mr-1 text-[#477a47]">✓</span>
          Design reviewed
        </div>
      </div>

      <div className="flex items-center gap-3 font-mono text-xs">
        <span
          aria-hidden="true"
          className="h-3 w-6 bg-[repeating-linear-gradient(90deg,#bfd2b5_0_2px,transparent_2px_4px)]"
        />
        FlowSpace project board
      </div>
    </aside>
  );
}

export default function AuthScreen({ mode }: AuthScreenProps) {
  const isSignUp = mode === "signup";
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    // navigate("/dashboard")

    try{
      const response = await fetch(`http://localhost:8000/auth/${isSignUp ? "register" : "login"}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: event.currentTarget.email.value,
          password: event.currentTarget.password.value,
        }),
      });

      if (!response.ok) {
        throw new Error("Network response was not ok");
      }

      const data = await response.json();
      if (isSignUp) {
        navigate("/signin");
      } else {
        localStorage.setItem("access_token", data.access_token);
        navigate("/workspaces", { replace: true });
      }
    } catch (error) {
      console.error("Error:", error);
    }
  };

  const inputClass =
    "mt-2 block h-[50px] w-full rounded-lg border border-[#aebdb4] " +
    "bg-white px-3.5 text-base text-[#172e27] placeholder:text-[#727c76] " +
    "focus:border-[#235440] focus:outline-none focus:ring-2 focus:ring-[#719b80]/40";

  const linkClass =
    "rounded-sm font-semibold text-[#20543f] underline underline-offset-4 " +
    "hover:text-[#132f25] focus-visible:outline-2 focus-visible:outline-offset-2";

  return (
    <main className="grid min-h-svh w-full bg-[#fcfcf9] text-left font-sans text-[#172e27] md:grid-cols-2 md:gap-4 md:p-4">
      <section
        aria-labelledby="auth-heading"
        className="flex min-h-svh min-w-0 flex-col px-6 py-7 md:min-h-0 md:px-[clamp(20px,4vw,70px)] md:py-[clamp(20px,3vw,52px)]"
      >
        <FlowSpaceLogo />

        <div className="mx-auto my-auto w-full max-w-[405px] py-12 md:py-14">
          <h1
            id="auth-heading"
            className="font-[Georgia,serif] text-[clamp(44px,4.4vw,68px)] font-normal leading-[1.06] tracking-[-0.065em]"
          >
            {isSignUp ? "Create your account." : "Welcome back."}
          </h1>

          <p className="mb-9 mt-3 text-base text-[#596860]">
            {isSignUp
              ? "Start a workspace for your team."
              : "Sign in to your workspace."}
          </p>

          <form onSubmit={handleSubmit}>
            <label htmlFor="email" className="block text-sm font-semibold">
              Email address
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              required
              className={inputClass}
            />

            <div className="mt-5 flex items-baseline justify-between gap-3">
              <label htmlFor="password" className="text-sm font-semibold">
                Password
              </label>

              {!isSignUp && (
                <a href="/forgot-password" className={`${linkClass} text-sm`}>
                  Forgot password?
                </a>
              )}
            </div>

            <div className="relative">
              <input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                autoComplete={isSignUp ? "new-password" : "current-password"}
                placeholder={
                  isSignUp ? "Create a password" : "Enter your password"
                }
                minLength={isSignUp ? 8 : undefined}
                aria-describedby={isSignUp ? "password-hint" : undefined}
                required
                className={`${inputClass} pr-14`}
              />

              <button
                type="button"
                aria-label={showPassword ? "Hide password" : "Show password"}
                onClick={() => setShowPassword((visible) => !visible)}
                className="absolute inset-y-0 right-0 grid w-12 cursor-pointer place-items-center rounded-lg text-[#516658] hover:text-[#19382d] focus-visible:outline-2"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="size-5"
                >
                  <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" />
                  <circle cx="12" cy="12" r="3" />
                  {showPassword && <path d="m3 3 18 18" />}
                </svg>
              </button>
            </div>

            {isSignUp && (
              <p id="password-hint" className="mt-2 text-sm text-[#596860]">
                Use at least 8 characters.
              </p>
            )}

            <button
              type="submit"
              className="mt-6 h-[50px] w-full cursor-pointer rounded-lg bg-[#204f3b] font-semibold text-white transition-colors hover:bg-[#153e2e] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#235440]"
            >
              {isSignUp ? "Create account" : "Sign in"}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-[#596860]">
            {isSignUp ? "Already have an account?" : "New to FlowSpace?"}{" "}
            <a href={isSignUp ? "/signin" : "/signup"} className={linkClass}>
              {isSignUp ? "Sign in" : "Create an account"}
            </a>
          </p>
        </div>
      </section>

      <WorkspaceIllustration />
    </main>
  );
}
