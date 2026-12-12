import { IVisitor } from "@/types";
import { formatVisitWindow } from "./visitorUtils";

const WIDTH = 600;
const HEIGHT = 860;
const NAVY = "#082554";
const BLUE = "#155dfc";
const MUTED = "#475569";

const fitText = (ctx: CanvasRenderingContext2D, text: string, maxWidth: number) => {
  if (ctx.measureText(text).width <= maxWidth) return text;
  let trimmed = text;
  while (trimmed.length > 1 && ctx.measureText(`${trimmed}…`).width > maxWidth) {
    trimmed = trimmed.slice(0, -1);
  }
  return `${trimmed}…`;
};

export const getVisitorPassFileName = (visitor: IVisitor) =>
  `visitor-pass-${visitor.pass_number || visitor.pass_code}.png`;

export const getVisitorPassText = (visitor: IVisitor) =>
  [
    `Visitor gate pass for ${visitor.full_name}`,
    formatVisitWindow(visitor),
    `Gate passcode: ${visitor.pass_code}`,
  ].join("\n");

// Draws the pass as a shareable card: header, visitor, visit window, QR and gate passcode.
export const buildVisitorPassImage = (
  visitor: IVisitor,
  qrCanvas: HTMLCanvasElement,
): Promise<Blob> => {
  const canvas = document.createElement("canvas");
  const scale = 2;
  canvas.width = WIDTH * scale;
  canvas.height = HEIGHT * scale;
  const ctx = canvas.getContext("2d");
  if (!ctx) return Promise.reject(new Error("Canvas is not supported."));

  const font = getComputedStyle(document.body).fontFamily || "sans-serif";
  ctx.scale(scale, scale);
  ctx.textAlign = "center";
  ctx.textBaseline = "alphabetic";

  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, WIDTH, HEIGHT);

  ctx.fillStyle = NAVY;
  ctx.fillRect(0, 0, WIDTH, 110);
  ctx.fillStyle = "#ffffff";
  ctx.font = `700 30px ${font}`;
  ctx.fillText("Gemini Secure", WIDTH / 2, 56);
  ctx.font = `500 16px ${font}`;
  ctx.fillText("VISITOR GATE PASS", WIDTH / 2, 86);

  ctx.fillStyle = "#000000";
  ctx.font = `700 28px ${font}`;
  ctx.fillText(fitText(ctx, visitor.full_name, WIDTH - 80), WIDTH / 2, 170);
  ctx.fillStyle = MUTED;
  ctx.font = `500 17px ${font}`;
  ctx.fillText(fitText(ctx, formatVisitWindow(visitor), WIDTH - 80), WIDTH / 2, 202);

  const qrSize = 340;
  const qrX = (WIDTH - qrSize) / 2;
  const qrY = 236;
  ctx.strokeStyle = "#e2e8f0";
  ctx.lineWidth = 2;
  ctx.strokeRect(qrX - 14, qrY - 14, qrSize + 28, qrSize + 28);
  ctx.drawImage(qrCanvas, qrX, qrY, qrSize, qrSize);

  ctx.fillStyle = MUTED;
  ctx.font = `600 15px ${font}`;
  ctx.fillText("GATE PASSCODE", WIDTH / 2, 650);
  ctx.fillStyle = "#000000";
  ctx.font = `600 48px ui-monospace, SFMono-Regular, Menlo, monospace`;
  ctx.fillText(visitor.pass_code.split("").join(" "), WIDTH / 2, 708);

  if (visitor.pass_number) {
    ctx.fillStyle = MUTED;
    ctx.font = `500 15px ${font}`;
    ctx.fillText(`Pass No. ${visitor.pass_number}`, WIDTH / 2, 746);
  }

  ctx.fillStyle = BLUE;
  ctx.font = `600 16px ${font}`;
  ctx.fillText("Show this QR code or passcode at the gate", WIDTH / 2, 812);

  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => (blob ? resolve(blob) : reject(new Error("Could not create the image."))),
      "image/png",
    );
  });
};
