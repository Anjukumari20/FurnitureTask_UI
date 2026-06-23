from PIL import Image, ImageDraw, ImageFont
import os

BASE = "/home/claude/furnibiz/public/images"

NAVY = (26, 39, 68)
GOLD = (200, 155, 60)
LIGHT_BG = (238, 241, 246)
GRAY_BG = (244, 245, 247)
TEXT_GRAY = (107, 114, 128)

def get_font(size):
    try:
        return ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", size)
    except Exception:
        return ImageFont.load_default()

def draw_furniture_icon(draw, cx, cy, scale, color):
    # simple armchair-like icon made of rectangles
    w = 90 * scale
    h = 60 * scale
    draw.rounded_rectangle([cx - w/2, cy - h/2, cx + w/2, cy + h/2], radius=10*scale, fill=color)
    draw.ellipse([cx - 14*scale, cy - h/2 - 16*scale, cx + 14*scale, cy - h/2 + 12*scale], fill=color)
    leg_w = 6*scale
    for dx in [-w/2 + 10*scale, w/2 - 10*scale]:
        draw.rectangle([cx+dx-leg_w/2, cy+h/2-2*scale, cx+dx+leg_w/2, cy+h/2+18*scale], fill=color)

def make_placeholder(path, label, w=600, h=600, bg=LIGHT_BG, icon_color=(209,213,219), text_color=TEXT_GRAY):
    img = Image.new("RGB", (w, h), bg)
    draw = ImageDraw.Draw(img)
    draw_furniture_icon(draw, w/2, h/2 - 30, scale=w/220, color=icon_color)
    font = get_font(max(14, w // 28))
    text = label
    bbox = draw.textbbox((0, 0), text, font=font)
    tw = bbox[2] - bbox[0]
    draw.text((w/2 - tw/2, h/2 + h*0.18), text, fill=text_color, font=font)
    os.makedirs(os.path.dirname(path), exist_ok=True)
    img.save(path, quality=85)
    print("Created", path)

def make_hero(path, w=1200, h=700):
    img = Image.new("RGB", (w, h), NAVY)
    draw = ImageDraw.Draw(img)
    # subtle gradient-ish bands
    for i in range(0, h, 4):
        shade = int(26 + (i / h) * 20)
        draw.line([(0, i), (w, i)], fill=(shade, shade + 12, shade + 35))
    draw_furniture_icon(draw, w*0.62, h*0.5, scale=w/260, color=(255, 255, 255))
    draw_furniture_icon(draw, w*0.30, h*0.62, scale=w/420, color=GOLD)
    font = get_font(34)
    draw.text((60, 60), "Replace this image —", fill=(255,255,255), font=font)
    draw.text((60, 60+44), "see README for image sources", fill=GOLD, font=font)
    os.makedirs(os.path.dirname(path), exist_ok=True)
    img.save(path, quality=85)
    print("Created", path)

# Generic placeholder used as fallback everywhere
make_placeholder(f"{BASE}/products/placeholder.jpg", "Add Product Photo")

# Category images shown on homepage
categories = [
    "office-chairs", "workstations", "office-tables",
    "storage-units", "sofas-lounges", "accessories",
]
for cat in categories:
    label = cat.replace("-", " ").title()
    make_placeholder(f"{BASE}/categories/{cat}.jpg", label, w=400, h=400)

# Hero banner
make_hero(f"{BASE}/hero/hero-banner.jpg")

print("All placeholder images generated.")
