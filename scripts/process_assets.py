#!/usr/bin/env python3
"""
Process raw MOV3 assets from ./raw_assets into ./public/images:
1. Copy logo-tondo.svg -> public/images/logo-circle.svg
2. Extract black & blue wordmarks from wordmark.jpeg with halo-free alpha transparency
3. Detect & remove Instagram white header from team portraits and save uniform 4:5 WebP
"""

import os
import shutil
from pathlib import Path
import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
RAW_DIR = ROOT / "raw_assets"
OUT_DIR = ROOT / "public" / "images"
TEAM_DIR = OUT_DIR / "team"

OUT_DIR.mkdir(parents=True, exist_ok=True)
TEAM_DIR.mkdir(parents=True, exist_ok=True)


def copy_circle_logo():
    src = RAW_DIR / "logo-tondo.svg"
    dst = OUT_DIR / "logo-circle.svg"
    shutil.copy2(src, dst)
    print(f"[OK] Copied {src.name} -> {dst.relative_to(ROOT)}")


def extract_monochrome_wordmark(band_rgb: np.ndarray, target_rgb: tuple[int, int, int], noise_floor: float = 0.05) -> Image.Image:
    """
    Convert a monochrome logo on pure white background to crisp RGBA with zero white halo.
    Computes exact alpha by projecting pixel distance from white along the target color vector.
    """
    arr = band_rgb.astype(np.float32)
    white = np.array([255.0, 255.0, 255.0], dtype=np.float32)
    target = np.array(target_rgb, dtype=np.float32)

    # Direction vector from white to target color
    vec = white - target  # positive components
    denom = float(np.dot(vec, vec))

    # Project (white - pixel) onto vec to get alpha in [0, 1]
    diff = white - arr
    alpha = np.tensordot(diff, vec, axes=([2], [0])) / denom

    # Clean up JPEG compression noise near 0 and near 1
    alpha = np.clip((alpha - noise_floor) / (1.0 - noise_floor - 0.03), 0.0, 1.0)
    alpha_u8 = (alpha * 255.0).round().astype(np.uint8)

    h, w = alpha_u8.shape
    rgba = np.zeros((h, w, 4), dtype=np.uint8)
    rgba[..., 0] = target_rgb[0]
    rgba[..., 1] = target_rgb[1]
    rgba[..., 2] = target_rgb[2]
    rgba[..., 3] = alpha_u8

    img = Image.fromarray(rgba, mode="RGBA")
    bbox = img.getbbox()
    if bbox:
        img = img.crop(bbox)
    return img


def process_wordmarks():
    # Support both .jpeg and .jpg
    src = RAW_DIR / "wordmark.jpeg"
    if not src.exists():
        src = RAW_DIR / "wordmark.jpg"

    im = Image.open(src).convert("RGB")
    arr = np.array(im)
    h, w, _ = arr.shape
    print(f"[INFO] Wordmark source: {src.name} ({w}x{h})")

    # Detect non-white horizontal bands programmatically
    non_white = np.any(arr < 240, axis=2)
    row_has_ink = np.any(non_white, axis=1)

    bands = []
    in_band = False
    start = 0
    for y, has_ink in enumerate(row_has_ink):
        if has_ink and not in_band:
            start = y
            in_band = True
        elif not has_ink and in_band:
            if y - start > 20:  # ignore tiny speckles
                bands.append((start, y))
            in_band = False
    if in_band and h - start > 20:
        bands.append((start, h))

    print(f"[INFO] Detected {len(bands)} wordmark bands: {bands}")
    assert len(bands) >= 2, f"Expected at least 2 wordmark bands, got {bands}"

    # Band 0: Black wordmark
    y0, y1 = bands[0]
    pad = 8
    black_band = arr[max(0, y0 - pad):min(h, y1 + pad), :]
    black_img = extract_monochrome_wordmark(black_band, target_rgb=(15, 23, 42))  # Clinical Slate 900 / deep black
    black_out = OUT_DIR / "wordmark-black.png"
    black_img.save(black_out, format="PNG", optimize=True)
    print(f"[OK] Saved {black_out.relative_to(ROOT)} ({black_img.size[0]}x{black_img.size[1]})")

    # Band 1: Blue wordmark — sample median RGB of strongly colored blue pixels
    y0, y1 = bands[1]
    blue_band = arr[max(0, y0 - pad):min(h, y1 + pad), :]
    strong_blue_mask = (blue_band[..., 2] > 180) & (blue_band[..., 0] < 100)
    sampled_rgb = tuple(int(np.median(blue_band[strong_blue_mask, c])) for c in range(3))
    print(f"[INFO] Sampled blue wordmark RGB: {sampled_rgb}")
    # Use sampled blue (or official #185CFF = (24, 92, 255) which is virtually identical)
    blue_img = extract_monochrome_wordmark(blue_band, target_rgb=(24, 92, 255))
    blue_out = OUT_DIR / "wordmark-blue.png"
    blue_img.save(blue_out, format="PNG", optimize=True)
    print(f"[OK] Saved {blue_out.relative_to(ROOT)} ({blue_img.size[0]}x{blue_img.size[1]})")


def detect_instagram_header_end(arr: np.ndarray) -> int:
    """
    Programmatically detect where the white Instagram top bar ends and the grey studio wall begins.
    Looks at the row-wise median brightness across the image width (ignoring the left avatar/text).
    The Instagram header has a pure white background (~250-255); the grey wall drops sharply below ~225.
    """
    h, w, _ = arr.shape
    # Sample right half of the image (where the Instagram header is pure white, no text/icon)
    right_strip = arr[: int(h * 0.25), int(w * 0.55) : int(w * 0.95), :]
    row_brightness = np.mean(right_strip, axis=(1, 2))

    # Find the last row in the top 25% that is still white (> 240) before transitioning to the grey wall
    header_end = 0
    for y in range(len(row_brightness)):
        if row_brightness[y] > 240:
            header_end = y + 1
        elif header_end > 20 and row_brightness[y] < 235:
            # Confirm sustained non-white for at least 5 rows
            if y + 5 < len(row_brightness) and np.all(row_brightness[y : y + 5] < 235):
                break

    # Add a 4px safety margin to ensure zero white border or divider line remains
    return header_end + 4


def process_team_portraits():
    # Optional slight top offset (in fraction of remaining height) after header removal
    # to align eye/head levels evenly across the 3 portraits.
    # Riccardo has slightly more wall headroom above his head than Giulio & Fabio.
    top_trim_fraction = {
        "riccardo": 0.032,
        "giulio": 0.0,
        "fabio": 0.0,
    }

    target_w, target_h = 800, 1000  # Crisp 4:5 portrait resolution

    for name in ["riccardo", "giulio", "fabio"]:
        src = RAW_DIR / f"{name}.webp"
        im = Image.open(src).convert("RGB")
        arr = np.array(im)
        h, w, _ = arr.shape

        header_end = detect_instagram_header_end(arr)
        pct = (header_end / h) * 100
        print(f"[INFO] {name}.webp ({w}x{h}) -> header ends at y={header_end} ({pct:.1f}%)")

        # Crop out Instagram header
        body = im.crop((0, header_end, w, h))
        bw, bh = body.size

        # Apply subtle head-alignment top trim if needed
        extra_top = int(bh * top_trim_fraction[name])
        if extra_top > 0:
            body = body.crop((0, extra_top, bw, bh))
            bw, bh = body.size

        # Fit exact 4:5 aspect ratio (w / h = 0.8)
        target_ratio = 4 / 5
        current_ratio = bw / bh

        if current_ratio > target_ratio:
            # Too wide -> crop left & right symmetrically
            new_w = int(round(bh * target_ratio))
            left = (bw - new_w) // 2
            cropped = body.crop((left, 0, left + new_w, bh))
        else:
            # Too tall -> anchor to top (keep head framing consistent) and trim bottom
            new_h = int(round(bw / target_ratio))
            cropped = body.crop((0, 0, bw, new_h))

        resized = cropped.resize((target_w, target_h), Image.Resampling.LANCZOS)
        out_path = TEAM_DIR / f"{name}.webp"
        resized.save(out_path, format="WEBP", quality=92, method=6)
        print(f"[OK] Saved {out_path.relative_to(ROOT)} ({resized.size[0]}x{resized.size[1]})")


if __name__ == "__main__":
    copy_circle_logo()
    process_wordmarks()
    process_team_portraits()
    print("[DONE] All assets processed successfully.")
