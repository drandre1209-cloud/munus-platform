import { AlertTriangle, Check, RotateCw } from "lucide-react";
import type { ReactNode } from "react";

export type MunusLoaderState = "loading" | "success" | "error";
export type MunusLoaderVariant = "fullscreen" | "panel" | "inline";

interface MunusLoaderProps {
  state?: MunusLoaderState;
  variant?: MunusLoaderVariant;
  label?: string;
  detail?: string;
  errorTitle?: string;
  errorDetail?: string;
  retryLabel?: string;
  onRetry?: () => void;
  children?: ReactNode;
}

const stateLabels: Record<MunusLoaderState, string> = {
  loading: "Loading",
  success: "Ready",
  error: "Something went wrong",
};

export function MunusLoader({
  state = "loading",
  variant = "panel",
  label,
  detail,
  errorTitle = "That took a little longer than expected.",
  errorDetail = "The request did not finish. Nothing is stuck in the background.",
  retryLabel = "Try again",
  onRetry,
  children,
}: MunusLoaderProps) {
  const isLoading = state === "loading";
  const defaultLabel = isLoading
    ? "Connecting people. Making life easier."
    : state === "success"
      ? "You’re all set."
      : errorTitle;
  const defaultDetail = isLoading
    ? "MUNUS is getting things ready."
    : state === "success"
      ? "The MUNUS experience is ready when you are."
      : errorDetail;

  return (
    <section
      className={`munus-loader munus-loader--${variant} munus-loader--${state}`}
      aria-label={stateLabels[state]}
      aria-live="polite"
      aria-busy={isLoading}
    >
      <div className="munus-loader__field">
        <div className="munus-loader__halo" aria-hidden="true" />
        <div className="munus-loader__logo-wrap">
          <img
            className="munus-loader__logo"
            src="/assets/munus-mark.png"
            alt="MUNUS"
          />
        </div>
      </div>

      <div className="munus-loader__copy">
        <p className="munus-loader__eyebrow">
          <span className={`munus-status-dot munus-status-dot--${state}`} aria-hidden="true" />
          {stateLabels[state]}
        </p>
        <h2>{label ?? defaultLabel}</h2>
        <p className="munus-loader__detail">{detail ?? defaultDetail}</p>
      </div>

      {isLoading ? (
        <div className="munus-loader__signal" aria-label="Loading" role="progressbar">
          <span />
          <span />
          <span />
          <span />
          <span />
        </div>
      ) : state === "success" ? (
        <div className="munus-loader__result munus-loader__result--success" aria-hidden="true">
          <Check size={15} strokeWidth={2.5} />
        </div>
      ) : (
        <div className="munus-loader__error-actions">
          <div className="munus-loader__result munus-loader__result--error" aria-hidden="true">
            <AlertTriangle size={15} strokeWidth={2.5} />
          </div>
          {onRetry && (
            <button className="button button--dark" type="button" onClick={onRetry}>
              <RotateCw size={15} aria-hidden="true" />
              {retryLabel}
            </button>
          )}
        </div>
      )}

      {children}
    </section>
  );
}
