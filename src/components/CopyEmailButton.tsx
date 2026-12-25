import { useCopyToClipboard } from "@/hooks/useCopyToClipboard";

const labels = {
  idle: "Copy email",
  copied: "Copied",
  failed: "Couldn’t copy. Select it instead"
};

export function CopyEmailButton({ email }: { email: string }) {
  const { copy, status } = useCopyToClipboard(email);

  return (
    <button className="button" type="button" onClick={copy}>
      <span aria-live="polite">{labels[status]}</span>
    </button>
  );
}
