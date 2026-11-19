"""Genera stickers de WhatsApp 512x512 (WebP <100 KB + PNG) con emoji 3D + marca DiraSmart."""
import sys, os
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageChops

S = os.path.dirname(os.path.abspath(__file__))
EMOJI = os.path.join(S, "emoji")
OUT = os.path.join(S, "out")
os.makedirs(OUT, exist_ok=True)
LOGO = "/home/claude/Otros/dirasmart-clone-replica/src/assets/dirasmart-logo.png"
FONT = os.path.join(S, "fonts", "Poppins-800.ttf")

BLUE = (20, 163, 222)
GREEN = (85, 181, 110)
DARK = (17, 24, 39)
SIZE = 512
SS = 2  # supersampling


def logo_dark(width):
    """Logo con el texto blanco recoloreado a oscuro, icono intacto."""
    im = Image.open(LOGO).convert("RGBA")
    px = im.load()
    for y in range(im.height):
        for x in range(im.width):
            r, g, b, a = px[x, y]
            if a and r > 200 and g > 200 and b > 200:
                px[x, y] = (*DARK, a)
    im = im.crop(im.getbbox())
    h = round(width * im.height / im.width)
    return im.resize((width, h), Image.LANCZOS)


def rounded(w, h, r, fill):
    im = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    ImageDraw.Draw(im).rounded_rectangle((0, 0, w - 1, h - 1), r, fill=fill)
    return im


def make(emoji_file, caption, out_name, emoji_scale=1.0, caption_color=BLUE):
    W = SIZE * SS
    canvas = Image.new("RGBA", (W, W), (0, 0, 0, 0))

    # --- emoji 3D ---
    em = Image.open(os.path.join(EMOJI, emoji_file)).convert("RGBA")
    em = em.crop(em.getbbox())
    target = int(265 * SS * emoji_scale)
    k = target / max(em.size)
    em = em.resize((round(em.width * k), round(em.height * k)), Image.LANCZOS)

    # --- tarjeta blanca con caption + logo ---
    tmp = ImageDraw.Draw(Image.new("RGBA", (1, 1)))
    fs = 42 * SS
    while True:  # ajuste automático: el texto no puede superar 330 px de ancho
        font = ImageFont.truetype(FONT, fs)
        tb = tmp.textbbox((0, 0), caption, font=font)
        tw, th = tb[2] - tb[0], tb[3] - tb[1]
        if tw <= 330 * SS or fs <= 24 * SS:
            break
        fs -= 2 * SS
    lg = logo_dark(int(215 * SS))
    pad = 20 * SS
    gap = 14 * SS
    cw = max(tw, lg.width) + pad * 2
    ch = pad + th + gap + lg.height + pad
    card = rounded(cw, ch, 26 * SS, (255, 255, 255, 255))
    d = ImageDraw.Draw(card)
    d.text(((cw - tw) // 2 - tb[0], pad - tb[1]), caption, font=font, fill=caption_color)
    card.alpha_composite(lg, ((cw - lg.width) // 2, pad + th + gap))

    # --- composición vertical centrada ---
    overlap = 26 * SS  # la tarjeta monta un poco sobre el emoji
    total_h = em.height + ch - overlap
    margin = 40 * SS
    top = (W - total_h) // 2 - 6 * SS
    ex = (W - em.width) // 2
    cx = (W - cw) // 2
    content = Image.new("RGBA", (W, W), (0, 0, 0, 0))
    content.alpha_composite(em, (ex, top))
    content.alpha_composite(card, (cx, top + em.height - overlap))

    # --- borde blanco troquelado + sombra ---
    alpha = content.getchannel("A")
    # dilatación rápida: blur + umbral (equivale a ~9 px de borde)
    hard = alpha.point(lambda v: 255 if v > 40 else 0)
    outline = hard.filter(ImageFilter.GaussianBlur(7 * SS)).point(lambda v: 255 if v > 14 else 0)
    outline = outline.filter(ImageFilter.GaussianBlur(0.7 * SS))
    white = Image.new("RGBA", (W, W), (255, 255, 255, 255))
    white.putalpha(outline)
    shadow_a = outline.filter(ImageFilter.GaussianBlur(10 * SS)).point(lambda v: int(v * 0.45))
    shadow = Image.new("RGBA", (W, W), (0, 0, 0, 255))
    shadow.putalpha(shadow_a)
    canvas.alpha_composite(shadow, (0, 8 * SS))
    canvas.alpha_composite(white)
    canvas.alpha_composite(content)

    out = canvas.resize((SIZE, SIZE), Image.LANCZOS)
    # margen de 16 px exigido por WhatsApp: comprobar
    bb = out.getbbox()
    assert bb[0] >= 16 and bb[1] >= 16 and bb[2] <= SIZE - 16 and bb[3] <= SIZE - 16, (out_name, bb)
    out.save(os.path.join(OUT, out_name + ".png"))
    q = 90
    while True:
        p = os.path.join(OUT, out_name + ".webp")
        out.save(p, "WEBP", quality=q, method=6)
        if os.path.getsize(p) < 100_000 or q <= 50:
            break
        q -= 5
    return os.path.getsize(p)


STICKERS = [
    # (emoji, caption, nombre, escala)
    ("thumbs_up.png", "¡Perfecto!", "01_perfecto", 1.0),
    ("folded_hands.png", "¡Gracias!", "02_gracias", 1.0),
    ("check.png", "Pago recibido", "03_pago_recibido", 0.92),
    ("money_bag.png", "¡Pago recibido!", "04_pago_recibido_2", 0.95),
    ("clapping.png", "¡Excelente!", "05_excelente", 1.0),
    ("hearts_face.png", "¡Mil gracias!", "06_mil_gracias", 1.0),
    ("raising_hands.png", "¡Listo!", "07_listo", 1.0),
    ("party.png", "¡Felicidades!", "08_felicidades", 1.0),
    ("ok_hand.png", "Con gusto", "09_con_gusto", 1.0),
    ("handshake.png", "Un placer", "10_un_placer", 1.0),
    ("heart.png", "Gracias por confiar", "11_gracias_confiar", 0.9),
    ("fire.png", "¡Vamos!", "12_vamos", 0.95),
    ("rocket.png", "¡En camino!", "13_en_camino", 1.0),
    ("wave.png", "¡Hola!", "14_hola", 1.0),
    ("salute.png", "A la orden", "15_a_la_orden", 1.0),
    ("biceps.png", "¡Hecho!", "16_hecho", 1.0),
    ("starstruck.png", "¡Wow!", "17_wow", 1.0),
    ("cool.png", "Todo bajo control", "18_bajo_control", 1.0),
    ("hundred.png", "¡100 %!", "19_cien", 0.95),
    ("trophy.png", "¡Lo logramos!", "20_lo_logramos", 1.0),
    ("house.png", "Casa inteligente", "21_casa_inteligente", 1.0),
    ("bulb.png", "Buena idea", "22_buena_idea", 0.95),
    ("sparkles.png", "¡Quedó increíble!", "23_increible", 0.95),
    ("hug.png", "¡Un abrazo!", "24_abrazo", 1.0),
    ("victory.png", "¡Nos vemos!", "25_nos_vemos", 1.0),
    ("partyface.png", "¡Bienvenido!", "26_bienvenido", 1.0),
    ("callme.png", "Llámame", "27_llamame", 1.0),
    ("star.png", "5 estrellas", "28_cinco_estrellas", 0.95),
]

if __name__ == "__main__":
    only = sys.argv[1:]
    for em, cap, name, sc in STICKERS:
        if only and name not in only:
            continue
        if not os.path.exists(os.path.join(EMOJI, em)):
            print("falta", em); continue
        sz = make(em, cap, name, sc)
        print(f"{name:28s} {sz/1024:6.1f} KB")
