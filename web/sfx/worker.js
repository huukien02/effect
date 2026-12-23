// Tạo âm thanh trong luồng riêng để trang không bị giật.
import { SOUNDS, render } from "./all.js";

const byId = new Map(SOUNDS.map((s) => [s.id, s]));
onmessage = ({ data: { id } }) => {
  try {
    const b = render(byId.get(id));
    postMessage({ id, b }, [b.buffer]);
  } catch (err) {
    postMessage({ id, error: String(err?.message ?? err) });
  }
};
