#!/usr/bin/env python3
"""Render BookEase portfolio images (cover + screenshots) with Pillow.

The images mirror preview/index.html exactly (same screens, colors and demo
data) so they can be regenerated without an emulator or a browser:
    python3 scripts/render_images.py
Requires: Pillow (pip install Pillow) and Noto Sans / DejaVu Sans fonts.
All services, prices and ratings drawn here are fictional demo data.
"""
import os
from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
IMG = os.path.join(ROOT, "images")
os.makedirs(IMG, exist_ok=True)

NAVY = (11, 31, 58); NAVY2 = (20, 49, 92); GOLD = (201, 162, 39)
GOLD_SOFT = (243, 229, 184); TEAL = (14, 159, 138); CORAL = (255, 122, 89)
BG = (244, 246, 251); CARD = (255, 255, 255); INK = (22, 35, 58)
MUTED = (107, 122, 144); LINE = (227, 233, 242); WHITE = (255, 255, 255)
PALE = (199, 211, 230); RED = (192, 57, 43)

S = 2  # supersample factor for antialiasing

def font(size, bold=False, icon=False):
    if icon:
        path = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf" if bold \
            else "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"
    else:
        path = "/usr/share/fonts/truetype/noto/NotoSans-Bold.ttf" if bold \
            else "/usr/share/fonts/truetype/noto/NotoSans-Regular.ttf"
    return ImageFont.truetype(path, int(size * S))

class Canvas:
    def __init__(self, w, h, bg):
        self.w, self.h = w, h
        self.img = Image.new("RGB", (w * S, h * S), bg)
        self.d = ImageDraw.Draw(self.img, "RGBA")

    def rr(self, x, y, w, h, r, fill=None, outline=None, width=1):
        self.d.rounded_rectangle([x*S, y*S, (x+w)*S, (y+h)*S], r*S,
                                 fill=fill, outline=outline, width=int(width*S))

    def ellipse(self, x, y, w, h, fill):
        self.d.ellipse([x*S, y*S, (x+w)*S, (y+h)*S], fill=fill)

    def text(self, x, y, s, size=14, color=INK, bold=False, anchor="la", icon=False):
        self.d.text((x*S, y*S), s, font=font(size, bold, icon), fill=color, anchor=anchor)

    def text_w(self, s, size=14, bold=False):
        return self.d.textlength(s, font=font(size, bold)) / S

    def wrap(self, x, y, s, size, color, max_w, lh, bold=False):
        words, line, yy = s.split(), "", y
        for word in words:
            trial = (line + " " + word).strip()
            if self.text_w(trial, size, bold) > max_w and line:
                self.text(x, yy, line, size, color, bold); yy += lh; line = word
            else:
                line = trial
        if line:
            self.text(x, yy, line, size, color, bold); yy += lh
        return yy

    def save(self, name):
        out = self.img.resize((self.w, self.h), Image.LANCZOS)
        path = os.path.join(IMG, name)
        out.save(path, optimize=True)
        print(name, out.size, os.path.getsize(path) // 1024, "KB")

def gradient(c, top, bottom):
    for i in range(c.h):
        t = i / max(c.h - 1, 1)
        col = tuple(int(top[j] + (bottom[j] - top[j]) * t) for j in range(3))
        c.d.line([(0, i*S), (c.w*S, i*S)], fill=col, width=S)

# ---------- phone chrome ----------
PW, PH = 340, 706

def phone(c, x, y, active_tab, badge=2):
    c.rr(x+6, y+16, PW, PH, 46, fill=(11, 31, 58, 46))          # soft shadow
    c.rr(x, y, PW, PH, 46, fill=(10, 20, 36))
    c.rr(x+11, y+11, PW-22, PH-22, 36, fill=BG)
    c.rr(x+PW/2-55, y+11, 110, 24, 12, fill=(10, 20, 36))       # notch
    c.text(x+32, y+24, "9:41", 12, INK, bold=True)
    c.text(x+PW-32, y+24, "▂▄▆ ▰", 11, INK, anchor="ra", icon=True)
    c.text(x+28, y+48, "Book", 21, NAVY, bold=True)
    c.text(x+28+c.text_w("Book", 21, True), y+48, "Ease", 21, GOLD, bold=True)
    c.rr(x+PW-82, y+50, 54, 20, 10, fill=GOLD_SOFT)
    c.text(x+PW-55, y+53, "DEMO", 9.5, NAVY, bold=True, anchor="ma")
    # tab bar
    ty = y + PH - 72
    c.rr(x+11, ty, PW-22, 61, 18, fill=CARD)
    c.d.rectangle([x*S+11*S, ty*S, (x+PW-11)*S, (ty+18)*S], fill=CARD)
    c.d.line([(x+11)*S, ty*S, (x+PW-11)*S, ty*S], fill=LINE, width=S)
    tabs = [("home", "⌂", "Home"), ("services", "▦", "Services"),
            ("bookings", "▤", "My Bookings"), ("profile", "◉", "Profile")]
    for i, (key, ic, label) in enumerate(tabs):
        cx = x + 11 + (PW-22) * (i + 0.5) / 4
        col = NAVY if key == active_tab else MUTED
        c.text(cx, ty+8, ic, 19, col, bold=(key == active_tab), anchor="ma", icon=True)
        c.text(cx, ty+34, label, 10.5, col, bold=(key == active_tab), anchor="ma")
        if key == "bookings" and badge:
            c.ellipse(cx+8, ty+4, 17, 17, CORAL)
            c.text(cx+16.5, ty+6.5, str(badge), 9.5, WHITE, bold=True, anchor="ma")
    return x + 27, y + 84, PW - 54   # content x, y, width

def svc_card(c, x, y, w, icon, tint, name, prov, meta, price, unit):
    c.rr(x, y, w, 76, 16, fill=CARD, outline=LINE)
    c.rr(x+13, y+13, 50, 50, 14, fill=tint)
    c.text(x+38, y+24, icon, 23, WHITE, anchor="ma", icon=True)
    c.text(x+75, y+12, name, 14.5, INK, bold=True)
    c.text(x+75, y+33, prov, 12, MUTED)
    c.text(x+75, y+51, meta, 11.5, MUTED, icon=True)
    c.text(x+w-13, y+10, f"${price}", 17, NAVY, bold=True, anchor="ra")
    c.text(x+w-13, y+32, f"/ {unit}", 10.5, MUTED, anchor="ra")
    c.text(x+w-13, y+50, "Book ›", 12.5, TEAL, bold=True, anchor="ra")
    return y + 86

SERVICES = [
    ("✦", TEAL, "Deep Home Cleaning", "Sparkle Crew (demo)", "★ 4.9 (128) · 2–3 hrs", 49, "visit"),
    ("⚒", (37, 99, 235), "Plumber Visit & Repair", "FixFlow Plumbing (demo)", "★ 4.8 (96) · 60–90 min", 65, "visit"),
    ("✂", GOLD, "Haircut & Styling", "Studio Nine Salon (demo)", "★ 5.0 (214) · 45 min", 35, "session"),
    ("⚡", CORAL, "Electrician Call-Out", "VoltEdge (demo)", "★ 4.7 (73) · 60 min", 59, "visit"),
    ("❀", (139, 92, 246), "At-Home Massage", "Calm Hands (demo)", "★ 4.9 (167) · 60 min", 55, "session"),
]

def screen_home(c, x, y):
    cx, cy, cw = phone(c, x, y, "home")
    c.rr(cx, cy, cw, 190, 22, fill=NAVY)
    c.ellipse(cx+cw-64, cy+16, 44, 44, (201, 162, 39, 60))
    c.text(cx+20, cy+18, "BOOKEASE · SAMPLE APP", 10, GOLD, bold=True)
    c.text(cx+20, cy+40, "Home services,", 26, WHITE, bold=True)
    c.text(cx+20, cy+72, "booked in minutes.", 26, WHITE, bold=True)
    c.wrap(cx+20, cy+110, "Cleaning, repairs, beauty and wellness — pick a pro, choose a time, done.",
           13, PALE, cw-40, 18)
    c.rr(cx+20, cy+146, cw-40, 34, 17, fill=WHITE)
    c.text(cx+36, cy+154, "⌕  Search “deep cleaning”…", 13, MUTED, icon=True)
    cy += 202
    c.rr(cx, cy, cw, 50, 16, fill=GOLD_SOFT)
    c.text(cx+16, cy+8, "UPCOMING", 10, (138, 109, 20), bold=True)
    c.text(cx+16, cy+24, "You have 2 bookings coming up.", 13.5, INK, bold=True)
    cy += 62
    c.text(cx, cy, "Browse by category", 17, INK, bold=True); cy += 32
    for i, (name, n) in enumerate([("Home", 2), ("Repairs", 2), ("Beauty", 2), ("Wellness", 2)]):
        tx, ty2 = cx + (i % 2) * (cw/2 + 5), cy + (i // 2) * 62
        c.rr(tx, ty2, cw/2 - 5, 54, 16, fill=CARD, outline=LINE)
        c.text(tx+14, ty2+12, name, 15, NAVY, bold=True)
        c.text(tx+14, ty2+34, f"{n} services", 12, MUTED)
    cy += 132
    c.text(cx, cy, "Most booked this week", 17, INK, bold=True); cy += 30
    cy = svc_card(c, cx, cy, cw, *SERVICES[2])

def screen_services(c, x, y):
    cx, cy, cw = phone(c, x, y, "services")
    c.text(cx, cy, "Services", 25, INK, bold=True)
    c.text(cx, cy+36, "Tap a service to pick a date and time.", 13.5, MUTED)
    cy += 68
    fx = cx
    for cat in ["All", "Home", "Repairs", "Beauty"]:
        wch = c.text_w(cat, 13, True) + 30
        active = cat == "All"
        c.rr(fx, cy, wch, 34, 17, fill=NAVY if active else CARD, outline=NAVY if active else LINE)
        c.text(fx+wch/2, cy+8, cat, 13, WHITE if active else MUTED, bold=True, anchor="ma")
        fx += wch + 8
    cy += 50
    for svc in SERVICES:
        cy = svc_card(c, cx, cy, cw, *svc)

def screen_booking(c, x, y):
    cx, cy, cw = phone(c, x, y, "services")
    c.text(cx, cy, "‹ Back", 15, NAVY, bold=True); cy += 34
    c.rr(cx, cy, 60, 60, 16, fill=TEAL)
    c.text(cx+30, cy+15, "✦", 28, WHITE, anchor="ma", icon=True)
    c.text(cx+74, cy+2, "Deep Home", 20, INK, bold=True)
    c.text(cx+74, cy+26, "Cleaning", 20, INK, bold=True)
    cy += 70
    c.text(cx, cy, "Sparkle Crew (demo)", 13, MUTED)
    c.text(cx, cy+20, "★ 4.9 (128 demo reviews) · 2–3 hrs", 12, MUTED, icon=True)
    cy += 50
    cy = c.wrap(cx, cy, "Kitchen, bathrooms and living areas, deep-cleaned by a two-person team.",
                13.5, INK, cw, 19) + 8
    c.text(cx, cy, "Choose a day", 17, INK, bold=True); cy += 32
    days = [("Fri", "26"), ("Sat", "27"), ("Sun", "28"), ("Mon", "29"), ("Tue", "30")]
    dw = (cw - 4*8) / 5
    for i, (wd, n) in enumerate(days):
        dx, active = cx + i*(dw+8), i == 1
        c.rr(dx, cy, dw, 54, 14, fill=NAVY if active else CARD, outline=NAVY if active else LINE)
        c.text(dx+dw/2, cy+8, wd, 11, PALE if active else MUTED, bold=True, anchor="ma")
        c.text(dx+dw/2, cy+24, n, 17, WHITE if active else INK, bold=True, anchor="ma")
    cy += 72
    c.text(cx, cy, "Choose a time", 17, INK, bold=True); cy += 32
    slots = ["09:00 AM", "10:30 AM", "12:00 PM", "02:00 PM", "03:30 PM", "05:00 PM"]
    sx, sy = cx, cy
    for slot in slots:
        wch = c.text_w(slot, 13, True) + 28
        if sx + wch > cx + cw:
            sx, sy = cx, sy + 44
        active = slot == "10:30 AM"
        c.rr(sx, sy, wch, 36, 18, fill=NAVY if active else CARD, outline=NAVY if active else LINE)
        c.text(sx+wch/2, sy+9, slot, 13, WHITE if active else INK, bold=True, anchor="ma")
        sx += wch + 8
    cy = sy + 58
    c.rr(cx, cy, cw, 52, 16, fill=CARD, outline=LINE)
    c.text(cx+16, cy+16, "Sat, Dec 27 · 10:30 AM", 13.5, INK, bold=True)
    c.text(cx+cw-16, cy+13, "$49", 19, NAVY, bold=True, anchor="ra")
    cy += 66
    c.rr(cx, cy, cw, 50, 25, fill=GOLD)
    c.text(cx+cw/2, cy+14, "Confirm booking", 15.5, NAVY, bold=True, anchor="ma")


def booking_card(c, x, y, w, name, prov, when, price):
    c.rr(x, y, w, 122, 16, fill=CARD, outline=LINE)
    c.text(x+15, y+13, name, 15, INK, bold=True)
    c.rr(x+w-96, y+11, 81, 24, 12, fill=(227, 245, 240))
    c.text(x+w-55, y+16, "Confirmed", 11, TEAL, bold=True, anchor="ma")
    c.text(x+15, y+38, prov, 12.5, MUTED)
    c.text(x+15, y+60, when, 13.5, NAVY, bold=True)
    c.d.line([(x+15)*S, (y+88)*S, (x+w-15)*S, (y+88)*S], fill=LINE, width=S)
    c.text(x+15, y+96, f"${price}", 16, INK, bold=True)
    c.text(x+w-15, y+98, "Cancel booking", 13, RED, bold=True, anchor="ra")
    return y + 134

def screen_bookings(c, x, y):
    cx, cy, cw = phone(c, x, y, "bookings")
    c.text(cx, cy, "My Bookings", 25, INK, bold=True)
    c.text(cx, cy+36, "2 upcoming bookings", 13.5, MUTED)
    cy += 72
    cy = booking_card(c, cx, cy, cw, "Deep Home Cleaning", "Sparkle Crew (demo)",
                      "Sat, Dec 27 · 10:30 AM", 49)
    cy = booking_card(c, cx, cy, cw, "Haircut & Styling", "Studio Nine Salon (demo)",
                      "Mon, Dec 29 · 02:00 PM", 35)
    c.wrap(cx+6, cy+6, "Confirm a booking and it appears here instantly — in the preview "
           "and in the React Native app. Cancelling removes it.", 12, MUTED, cw-12, 17)

def screen_profile(c, x, y):
    cx, cy, cw = phone(c, x, y, "profile")
    c.text(cx, cy, "Profile", 25, INK, bold=True); cy += 44
    c.rr(cx, cy, cw, 96, 22, fill=NAVY)
    c.ellipse(cx+20, cy+20, 56, 56, GOLD)
    c.text(cx+48, cy+32, "A", 25, NAVY, bold=True, anchor="ma")
    c.text(cx+90, cy+20, "Alex Demo", 18, WHITE, bold=True)
    c.text(cx+90, cy+46, "alex.demo@example.com", 12, PALE)
    c.text(cx+90, cy+66, "Sample account · 2 upcoming", 12, GOLD, bold=True)
    cy += 112
    rows = [("▤", "My bookings", "Upcoming & past"), ("♥", "Saved pros", "Demo list"),
            ("⌖", "Saved addresses", "Home · Office"),
            ("▭", "Payment methods", "Not connected in prototype"),
            ("⚙", "Settings", "Notifications, language"),
            ("?", "Help & support", "FAQs and contact")]
    c.rr(cx, cy, cw, len(rows)*54 + 8, 16, fill=CARD, outline=LINE)
    for i, (ic, label, hint) in enumerate(rows):
        ry = cy + 4 + i*54
        c.rr(cx+16, ry+11, 37, 37, 10, fill=BG)
        c.text(cx+34, ry+19, ic, 16, NAVY, anchor="ma", icon=True)
        c.text(cx+66, ry+11, label, 14.5, INK, bold=True)
        c.text(cx+66, ry+32, hint, 12, MUTED)
        c.text(cx+cw-16, ry+16, "›", 19, MUTED, anchor="ra")
        if i < len(rows)-1:
            c.d.line([(cx+16)*S, (ry+54)*S, (cx+cw-16)*S, (ry+54)*S], fill=LINE, width=S)
    cy += len(rows)*54 + 20
    c.wrap(cx+8, cy, "Sample/concept prototype by Saad Solutions — not published to the "
           "App Store or Google Play. Fictional demo data.", 11.5, MUTED, cw-16, 16)

def caption(c, cx, y, title, sub):
    c.text(cx, y, title, 17, NAVY, bold=True, anchor="ma")
    c.text(cx, y+26, sub, 13.5, MUTED, anchor="ma")

def shot(name, heading, sub, screens):
    c = Canvas(1600, 1080, (238, 242, 248))
    gradient(c, (247, 249, 253), (232, 238, 247))
    c.text(800, 42, heading, 34, NAVY, bold=True, anchor="ma")
    c.text(800, 90, sub, 17, MUTED, anchor="ma")
    total = len(screens)*PW + (len(screens)-1)*44
    x = (1600 - total) / 2
    for fn, title, cap in screens:
        fn(c, x, 150)
        caption(c, x+PW/2, 884, title, cap)
        x += PW + 44
    c.text(800, 1018, "BookEase — sample/concept prototype by Saad Solutions · fictional demo data · not in app stores",
           14.5, MUTED, anchor="ma")
    c.save(name)

def cover():
    c = Canvas(1600, 1200, NAVY)
    gradient(c, NAVY, (27, 64, 118))
    c.ellipse(1150, -260, 720, 720, (201, 162, 39, 52))
    c.ellipse(-260, 820, 620, 620, (14, 159, 138, 44))
    x = 110
    c.text(x, 238, "SAMPLE / CONCEPT PROJECT", 19, GOLD, bold=True)
    c.text(x, 278, "Book", 112, WHITE, bold=True)
    c.text(x + c.text_w("Book", 112, True), 278, "Ease", 112, GOLD, bold=True)
    c.wrap(x, 420, "Service-booking mobile app — browse, book a time slot, and manage bookings in minutes.",
           33, (220, 230, 244), 700, 46)
    fx = x
    for chip in ["Expo", "React Native", "iOS & Android", "Booking Flow"]:
        wch = c.text_w(chip, 18, True) + 40
        c.rr(fx, 580, wch, 46, 23, outline=(255, 255, 255, 120), width=1.5)
        c.text(fx+wch/2, 592, chip, 18, WHITE, bold=True, anchor="ma")
        fx += wch + 14
    c.text(x, 692, "Saad Solutions", 27, WHITE, bold=True)
    c.text(x, 732, "Android & iOS Mobile App Development", 24, PALE)
    c.rr(x, 800, 470, 42, 21, fill=GOLD_SOFT)
    c.text(x+235, 811, "PROTOTYPE · DEMO DATA · NOT IN APP STORES", 14.5, NAVY, bold=True, anchor="ma")
    screen_home(c, 1052, 247)
    c.save("cover.png")

if __name__ == "__main__":
    cover()
    shot("screenshot-home-services.png", "Home & Services",
         "Welcoming home screen plus a filterable service list with prices and ratings",
         [(screen_home, "Home", "Hero, categories, most-booked services"),
          (screen_services, "Services", "Category filter, prices, ratings")])
    shot("screenshot-booking-bookings-profile.png", "Booking, My Bookings & Profile",
         "Pick a day and time, confirm, and the booking lands in My Bookings",
         [(screen_booking, "Booking", "Date & time-slot picker, confirm"),
          (screen_bookings, "My Bookings", "Upcoming bookings, cancel action"),
          (screen_profile, "Profile", "Sample account and settings")])
