#!/usr/bin/env python3
"""Scene briefs for MeuGrana blog covers.

Published files are 1200x700 JPEGs in public/images/blog/<slug>.jpg.
Each scene is a different place, subject, palette, and light. Do not
reuse the wooden-desk layout (notebook + card + coffee + coins).

Shipped photographs were generated as camera-style images, then fit to
JPEG. This script can re-roll one slug on the spark ComfyUI server.
Flux still invents text at cfg 1.0 — keep cards, screens, and paper blank,
and do not ask for hands.
"""
import json, time, urllib.request, urllib.parse, sys, os

# ComfyUI on the spark. The default is right for the Hermes blog job, which runs
# on the spark itself. From a Mac set
# COMFY_URL=http://spark-231c.tail7196c.ts.net:8188 (the old spark-72aa box is gone).
HOST = os.environ.get("COMFY_URL", "http://localhost:8188").rstrip("/")
OUT = os.path.dirname(os.path.abspath(__file__)) + "/covers"
PUBLIC = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))),
                      "public", "images", "blog")
os.makedirs(OUT, exist_ok=True)

STYLE = ("Photorealistic documentary photograph, real camera, natural grain, "
         "correct perspective, real contact shadows, believable materials, "
         "not an illustration, not a 3D render, not a flat lay of a wooden desk, "
         "no notebook, no coffee cup, no coin stacks, no succulent, "
         "no people, no hands, no text, no letters, no numbers, no logos. Scene: ")

# One unique scene per cover. Primary prop layouts must not repeat.
SCENES = {
    "vale-refeicao-orcamento-mensal":
        "a stainless-steel cafeteria tray with real rice, black beans, grilled chicken "
        "and a small salad, beside one blank emerald meal card on a steel counter, "
        "cool fluorescent light, three-quarter angle",
    "cartao-adicional-controlar-gastos-familia":
        "exactly two blank cards on a wrinkled teal tablecloth: a large charcoal card "
        "and a smaller pink card, each with only a chip, nothing else in the frame",
    "como-planejar-o-13-salario":
        "a plain sealed white envelope on an apartment windowsill at night, one "
        "clementine and a small unglazed ceramic house, city lights bokeh outside",
    "mobills-ou-organizze-qual-escolher":
        "two smartphones side by side on white marble, screens blurred to solid blue "
        "and amber, a glass of water between them, north daylight, low angle",
    "vale-a-pena-parcelar":
        "a plain white air fryer with no branding on a scratched glass shop counter, "
        "a long thermal receipt curling to the floor, cool track lights",
    "fechamento-da-fatura-como-funciona":
        "a blank paper calendar grid on a hallway wall with one red circle and no digits, "
        "a numeral-free analog clock and house keys, late-afternoon sun",
    "como-sair-do-rotativo-do-cartao":
        "a dark room lit only by a desk lamp on crumpled blank paper, a glass of water "
        "and a calculator with a dark display",
    "app-de-financas-sem-conectar-banco":
        "a smartphone face down on oatmeal linen with one brass house key, morning "
        "window light, bedroom door in the background",
    "quantos-cartoes-de-credito-ter":
        "macro of an open dark leather wallet on a black bar top holding three blank "
        "cards in navy, cream and forest green, low warm light",
    "como-controlar-gastos-com-assinaturas":
        "a living room at night in blue television light: logo-free headphones, a remote, "
        "a streaming dongle and a phone with blurred colorful tiles",
    "parcelamento-com-juros-ou-sem-juros":
        "macro of a brass-rim magnifying glass on tracing paper with only blurred gray "
        "streaks, cool white light, no price tags",
    "como-evitar-compras-por-impulso":
        "an unused canvas tote on a hook by a frosted front door, a plain wristwatch "
        "and keys on an oak console, sage wall, late afternoon",
    "como-anotar-gastos-no-celular":
        "a phone propped on a city-bus window ledge, screen a blurred checklist, "
        "an unmarked bakery bag beside it, morning commute",
    "parcelas-ocupam-limite-do-cartao":
        "three sealed blank cardboard boxes stacked on a concrete floor with only the "
        "corner of a blank charcoal card peeking out, overhead ceiling light",
    "minimo-do-cartao-o-que-oculta":
        "extreme macro of a cream paper corner, most of the page in hard shadow, "
        "one unmarked coin half in the dark",
    "limite-baixo-cartao-credito":
        "a rainy ATM vestibule at night, a blank charcoal card halfway in the slot, "
        "blue-green fluorescent light and wet floor",
    "quando-pedir-aumento-de-limite-do-cartao":
        "a bank waiting room in daylight, a closed manila folder on an orange plastic "
        "chair, terrazzo floor and glass partitions",
    "reserva-de-emergencia-para-quem-vive-de-parcelas":
        "a glass jar of folded blank paper notes on a pantry shelf beside a sack of "
        "rice and an unlabeled can, side window light",
    "como-organizar-compras-parceladas":
        "a corkboard with five blank receipts pinned in a row by red, blue, yellow, "
        "green and orange pins, connected by a thin red string",
    "fatura-do-cartao-veio-alta-o-que-fazer":
        "a long thermal receipt snaking across white kitchen tiles from a small gray "
        "card terminal on the floor, night, no people",
    "planilha-de-gastos-mensais-alternativa":
        "a white fridge door with an empty spreadsheet grid held by fruit magnets "
        "and a pencil, morning kitchen light",
    "melhor-app-para-controlar-parcelas":
        "three phones standing on a white windowsill, screens blurred to green, blue "
        "and orange, foliage outside, bright daylight",
    "quanto-da-fatura-esta-comprometida":
        "a cream cake on dark slate with one large slice cut and set on a side plate, "
        "warm side light, food photography",
    # seed: 777024 (777001 + index 23) — envelopes through the mail slot, clean render
    "compensa-pagar-divida":
        "a stack of plain pale unmarked envelopes pushed through a brass mail slot "
        "onto a worn tile entry floor, front door ajar, warm morning light, low angle",
    # seed: 777302 — two doors, ochre + pale blue, clean render
    "meus-cartoes-ou-meugrana":
        "two plain closed wooden doors side by side in a whitewashed colonial "
        "wall, the left door painted solid ochre and the right door painted "
        "solid pale blue, simple iron hinges, no signs, no lettering, no house "
        "numbers, soft morning light, straight-on view",
    # seed: 777410 — car key fob on a stack of blank paper + ceramic dish/cup,
    # on a light-oak hallway console by the window, plants behind, clean render
    "parcela-de-emprestimo-no-orcamento":
        "a plain black car key with blank unmarked fob buttons resting on a "
        "neat bundle of blank unmarked paper sheets, beside a ceramic dish and "
        "a cup, on a light-oak hallway console under a soft window light in the "
        "morning, potted plants in the background, side view",
    # seed: 904213 — brass two-pan balance scale (pans tilted) on a dark slate
    # slab by a bright window, no text/no people, clean render
    "orcamento-com-renda-variavel":
        "a brass two-pan balance scale with its pans tilted to one side, the "
        "empty pans plain and unmarked, standing on a polished dark slate stone "
        "slab on a tiled floor, tall bright window behind, soft morning light, "
        "three-quarter angle, plain unmarked surfaces, no numbers, no letters, "
        "no coins, no paper, no notebook, no desk",
    # seed: 777028 (777001 + index 27) — plain green hardcover book on oak table,
    # potted plant left, green mug + small dish right, radiator behind, clean render
    "assinatura-mensal-ou-anual":
        "a single thick hardcover book with a plain deep-green unmarked cloth "
        "cover lying flat on a light oak coffee table in a quiet living room, "
        "a small brass bookend beside it, soft window daylight, three-quarter "
        "angle, plain unmarked surfaces, no letters, no numbers, no title on "
        "the cover",
    # seed: 777029 (777001 + index 28) — blank ruled sheet + pencil + brass clip,
    # clean render, no text
    "anotar-gastos-no-papel":
        "a single blank sheet of ruled paper with plain empty lines and no "
        "printed words, held at the top-left corner by one small brass clip, "
        "a wooden pencil lying diagonally across the empty paper, on a worn "
        "light-wood kitchen counter, warm window daylight from the left, "
        "three-quarter angle, plain unmarked surfaces, no letters, no "
        "numbers, no handwritten marks, no coffee, no notebook",
    # seed: 904522 — two ceramic piggy banks (work vs house) on a white-painted
    # windowsill, plants at both sides, clean render (904521 rejected: coin with a "2")
    "separar-pix-do-trabalho-da-casa":
        "two small ceramic piggy banks standing side by side on a narrow "
        "concrete windowsill inside a room, one solid matte blue and the "
        "other solid off-white, both with open empty coin slots on top and "
        "no coins anywhere, soft late-afternoon window light, shallow depth "
        "of field, plain unmarked surfaces, no letters, no numbers, no paper, "
        "no notebook",
    # seed: 777031 — chrome electric shower head on white ceramic tiles,
    # clean render, no text (checked)
    "conta-de-luz-alta-orcamento":
        "close-up of a round chrome electric shower head mounted on a wall of "
        "small white ceramic tiles in a Brazilian bathroom, a few water "
        "droplets sliding down the tiles, soft morning window light from the "
        "left, slight low angle, plain unmarked surfaces, no letters, no "
        "numbers, no stickers",
    # seed: 777033 — three ceramic bowls, descending sizes, clean render
    # (777034 rejected: bowls came out equal-sized, lost the 50/30/20 read)
    "regra-50-30-20":
        "three plain glazed ceramic bowls standing side by side on a bright "
        "white marble kitchen counter, the bowls in solid colors and descending "
        "size from left to right: a large terracotta bowl, a medium sage-green "
        "bowl and a small cream bowl, all empty with plain unmarked surfaces, "
        "morning window light from the left, shallow depth of field, no food, "
        "no paper, no notebook, no letters, no numbers",
    # not rendered yet — tried seeds: 777032 rejected (unwanted spiral
    # notebook under the card, banned prop), 904631 rejected (wrong scene:
    # notebook + pen, no speaker). Render with:
    # python3 scripts/gen_blog_covers.py parcelar-assinatura-no-cartao
    "parcelar-assinatura-no-cartao":
        "a plain blank credit card in solid navy blue, showing only a small "
        "chip, no embossing and no text, standing directly on the shelf "
        "surface with its bottom edge resting on the shelf itself, leaning at "
        "an angle against a small cylindrical smart speaker wrapped in plain "
        "off-white fabric with no screen and no visible buttons, a small "
        "green plant in a ceramic pot at the left end of the shelf, all on a "
        "narrow white-painted wooden shelf, soft evening window light, "
        "three-quarter angle, plain unmarked surfaces, no letters, no "
        "numbers, no logos, no paper, no book, no notebook",
    # not rendered yet — tried seeds: 777034 rejected (pseudo-text on the meter
    # panel, mug/plant/table in the foreground, lopsided), 777035 rejected (same
    # defects). Render with:
    # python3 scripts/gen_blog_covers.py como-ler-medidor-de-luz
    "como-ler-medidor-de-luz":
        "an open gray metal utility meter box mounted on a rough bare concrete "
        "wall, inside it a digital electricity meter whose display screen is "
        "completely dark and turned off, thick black cables entering from "
        "below through a conduit pipe, strong direct late-afternoon sunlight "
        "casting hard shadows of the open door on the wall, nothing else in "
        "the frame, no foreground objects, no plants, no mug, no table, no "
        "floor, straight-on angle, plain unmarked surfaces, no letters, no "
        "numbers, no stickers",
    # not rendered yet — tried seeds: 777035 (default) rejected (books/notebook
    # left, mug right — banned props despite "no notebook, no mug"), 812345
    # rejected (two plants, coin stack + scattered coins, book — banned
    # flat-lay family). The cards themselves render clean every time (5 upright
    # mustard cards, no text) — Flux keeps adding staging props around them.
    # Render with:
    # python3 scripts/gen_blog_covers.py parcelar-fatura-no-banco
    "parcelar-fatura-no-banco":
        "five identical plain blank credit cards standing upright in a neat "
        "evenly-spaced row like dominoes on a bare bright white shelf, each "
        "card in solid mustard yellow showing only a small chip, no embossing "
        "and no text, nothing else on the shelf, plain unmarked white wall "
        "behind, soft morning window light from the left, shallow depth of "
        "field, three-quarter angle, no letters, no numbers, no logos, no "
        "paper, no notebook, no books, no mug, no cup, no plant",
}

# Inline photos. Different scenes from the covers above.
INLINE_SCENES = {
    "fatura-alta-inline":
        "a phone with a blurred red glow on a wooden nightstand next to a blank-faced "
        "alarm clock, dark bedroom",
    "organizar-inline":
        "an open shoebox of kraft envelopes with colored tabs on a blue checkered cloth",
    "fatura-inline":
        "an open laptop on a balcony table at sunset, screen a blurred line chart, city behind",
    "planilha-inline":
        "a gray calculator on empty grid paper in a beige cubicle under fluorescent light",
    "app-features-inline":
        "one phone on a moss-green sofa, screen showing only green check marks and no words",
}

def workflow(prompt_text, seed):
    return {
        "1": {"class_type": "CheckpointLoaderSimple",
              "inputs": {"ckpt_name": "FLUX1/flux1-dev-fp8.safetensors"}},
        "2": {"class_type": "CLIPTextEncode",
              "inputs": {"text": prompt_text, "clip": ["1", 1]}},
        "3": {"class_type": "FluxGuidance",
              "inputs": {"conditioning": ["2", 0], "guidance": 3.5}},
        "4": {"class_type": "CLIPTextEncode",
              "inputs": {"text": "", "clip": ["1", 1]}},
        "5": {"class_type": "EmptySD3LatentImage",
              "inputs": {"width": 1216, "height": 704, "batch_size": 1}},
        "6": {"class_type": "KSampler",
              "inputs": {"model": ["1", 0], "positive": ["3", 0], "negative": ["4", 0],
                         "latent_image": ["5", 0], "seed": seed, "steps": 24, "cfg": 1.0,
                         "sampler_name": "euler", "scheduler": "simple", "denoise": 1.0}},
        "7": {"class_type": "VAEDecode", "inputs": {"samples": ["6", 0], "vae": ["1", 2]}},
        "8": {"class_type": "SaveImage",
              "inputs": {"images": ["7", 0], "filename_prefix": "meugrana_blog2"}},
    }

def api(path, data=None):
    req = urllib.request.Request(HOST + path,
        data=json.dumps(data).encode() if data else None,
        headers={"Content-Type": "application/json"} if data else {})
    with urllib.request.urlopen(req, timeout=120) as r:
        return json.loads(r.read())

def gen(slug, scene, seed):
    pid = api("/prompt", {"prompt": workflow(STYLE + scene, seed),
                          "client_id": "claude-blog-batch2"})["prompt_id"]
    print(f"[{slug}] queued {pid}", flush=True)
    for _ in range(240):  # up to 20 min per image
        time.sleep(5)
        hist = api(f"/history/{pid}")
        if pid in hist:
            entry = hist[pid]
            status = entry.get("status", {})
            if status.get("status_str") == "error":
                print(f"[{slug}] ERROR: {json.dumps(status)[:500]}", flush=True)
                return False
            for node in entry.get("outputs", {}).values():
                for img in node.get("images", []):
                    q = urllib.parse.urlencode({"filename": img["filename"],
                        "subfolder": img.get("subfolder", ""), "type": img["type"]})
                    with urllib.request.urlopen(f"{HOST}/view?{q}", timeout=300) as r:
                        data = r.read()
                    path = f"{OUT}/{slug}.png"
                    open(path, "wb").write(data)
                    print(f"[{slug}] saved {path} ({len(data)//1024} KB)", flush=True)
                    return True
    print(f"[{slug}] TIMEOUT", flush=True)
    return False

def publish(src, dst, size=(1200, 700), quality=82):
    """Fit a raw render to the site format: centre-crop to 1200x700, RGB JPEG.
    A flag of this script rather than a `python3 -c` one-liner, because the
    Hermes agent's terminal can block `-c`, and a helper script must not be
    committed. Pillow is in the Hermes container; ImageMagick is not."""
    from PIL import Image, ImageOps
    with Image.open(src) as im:
        ImageOps.fit(im, size, Image.LANCZOS).convert("RGB").save(dst, quality=quality)
    return dst

if __name__ == "__main__":
    if sys.argv[1:2] == ["--publish"]:
        # --publish SLUG: scripts/covers/SLUG.png -> public/images/blog/SLUG.jpg
        for slug in sys.argv[2:] or sys.exit("usage: --publish SLUG [SLUG ...]"):
            print("published", publish(f"{OUT}/{slug}.png", f"{PUBLIC}/{slug}.jpg"), flush=True)
        sys.exit(0)
    only = sys.argv[1:] or list(SCENES)
    # MEUGRANA_SEED overrides the per-slug seed — used to re-roll a weak render
    # (garbled text, broken composition) without touching other covers.
    seed_override = os.environ.get("MEUGRANA_SEED")
    base_seed = 777001
    ok = 0
    for i, slug in enumerate(SCENES):
        if slug not in only:
            continue
        if gen(slug, SCENES[slug], int(seed_override) if seed_override else base_seed + i):
            ok += 1
    print(f"DONE {ok}/{len(only)}", flush=True)
