import type { ComponentType, ReactNode } from "react";
import PromptBarRaw from "./PromptBar.jsx";
import "./midnight.css";

export {
  ExpandingPromptBar,
  type ExpandingPromptBarProps,
  type ExpandingPromptBarModel,
  type ExpandingPromptBarColors,
} from "./expanding-prompt-bar";

export type PromptBarSource = {
  key: string;
  name: string;
  description?: string;
  icon?: ReactNode | object;
  attach?: boolean;
};
export type PromptBarCommand = { key: string; name: string; description?: string };
export type PromptBarModel = { key: string; name: string; tag?: string };

export type PromptBarProps = {
  placeholder?: string;
  /** Rotating example prompts. */
  placeholders?: readonly string[];
  placeholderPrefix?: string;
  busyPlaceholder?: string;
  rotateMs?: number;
  /** Enables the + button and the @ menu. */
  sources?: readonly PromptBarSource[];
  /** Enables the / menu. */
  commands?: readonly PromptBarCommand[];
  /** Enables the model picker. */
  models?: readonly PromptBarModel[];
  defaultModel?: string;
  /** Enables the level selector. The last level turns on the sparks. */
  efforts?: readonly string[];
  defaultEffort?: string;
  onEffortChange?: (effort: string) => void;
  busy?: boolean;
  onSend?: (
    text: string,
    details: { attachments: string[]; model?: PromptBarModel; effort: string },
  ) => void;
  onStop?: () => void;
  onAttach?: () => string | string[] | undefined | Promise<string | string[] | undefined>;
  /** Enables the microphone button. Resolve with the dictated text. */
  onDictate?: () => string | undefined | Promise<string | undefined>;
  labels?: Partial<Record<"prompt" | "send" | "stop" | "effort" | "faster" | "smarter", string>>;
  background?: string;
  color?: string;
  menuBackground?: string;
  sparkColor?: string;
  /** How strongly typing speeds up the sparks. 0 turns the reaction off. */
  sparkBoost?: number;
  width?: number;
  radius?: number;
  maxRows?: number;
  morphDuration?: number;
  squash?: number;
  tilt?: number;
  pressScale?: number;
  className?: string;
};

export const PromptBar = PromptBarRaw as unknown as ComponentType<PromptBarProps>;

/** The dark glass styling used in the original app. Spread it onto `PromptBar`. */
export const midnightPreset = {
  className: "prompt-bar--midnight",
  background: "rgba(22, 24, 33, 0.82)", /* allow-color: demo prop values for the prompt bar palette */
  color: "#eef1f8", /* allow-color: demo prop values for the prompt bar palette */
  sparkColor: "#7fb2ff", /* allow-color: demo prop values for the prompt bar palette */
  width: 720,
  radius: 18,
  maxRows: 6,
} satisfies PromptBarProps;
