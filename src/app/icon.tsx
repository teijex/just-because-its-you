import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#873D55",
          borderRadius: 8,
        }}
      >
        <svg width="20" height="20" viewBox="0 0 24 24">
          <path
            d="M12 21s-7-4.5-9.5-9C.8 8.6 2.6 5 6 5c2 0 3.4 1.1 6 3.6C14.6 6.1 16 5 18 5c3.4 0 5.2 3.6 3.5 7-2.5 4.5-9.5 9-9.5 9z"
            fill="#FFFCF9"
          />
        </svg>
      </div>
    ),
    { ...size }
  );
}
