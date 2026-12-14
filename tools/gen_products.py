"""Sinh data/products.js từ san_pham.docx + mapping.json + mo_ta_doanh_nghiep.md.
Chạy: python tools/gen_products.py <thư mục gói giao việc>
Giá không gõ tay: luôn đọc từ file nguồn."""
import json, re, sys, zipfile, pathlib
import xml.etree.ElementTree as ET
sys.stdout.reconfigure(encoding='utf-8')
ROOT = pathlib.Path(__file__).resolve().parent.parent
PKG = pathlib.Path(sys.argv[1])
W = '{http://schemas.openxmlformats.org/wordprocessingml/2006/main}'

def lines(cell):
    out = []
    for p in cell.iter(W + 'p'):
        s = ''.join((t.text or '') if t.tag == W + 't' else '\n' for t in p.iter() if t.tag in (W + 't', W + 'br'))
        out += [re.sub(r'\s+', ' ', x).strip() for x in s.split('\n')]
    return [x for x in out if x]

body = ET.fromstring(zipfile.ZipFile(PKG / 'du-lieu/san_pham.docx').read('word/document.xml')).find(W + 'body')
rows = {}
for t in body.findall(W + 'tbl'):
    for r in t.findall(W + 'tr')[1:]:
        c = [lines(x) for x in r.findall(W + 'tc')]
        if len(c) == 5: name, desc, price = c[2], c[3], c[4]
        else: name, desc, price = c[0], c[1], c[3]
        if name: rows[name[0].rstrip(':')] = (name, desc, price)

# ---- bảng giá + bảo quản trong file mô tả
price_md, keep_md = {}, {}
for ln in (PKG / 'du-lieu/mo_ta_doanh_nghiep.md').read_text('utf-8').splitlines():
    if not ln.startswith('|') or ln.startswith('|--'): continue
    c = [x.strip().replace('**', '') for x in ln.strip().strip('|').split('|')]
    if len(c) == 4 and c[3].endswith('đ'): price_md[c[1]] = (c[2], c[3])
    elif len(c) == 4 and c[2] and c[0] != 'Sản phẩm': keep_md[c[0]] = (c[2], c[3])

KEEP = {'banh-kem-trai-cay-tuoi': 'Bánh kem trái cây (18cm)', 'banh-kem-red-velvet': 'Bánh kem red velvet (18cm)',
 'tiramusu-hop': 'Tiramisu hộp', 'cupcake-kem-vani': 'Cupcake kem vani', 'croissant-banh-dan-mach': 'Croissant bơ',
 'bong-lan-cuon': 'Bông lan cuộn', 'banh-flan-caramel': 'Bánh flan caramel (hộp 4 cái)', 'bong-lan-trung-muoi': 'Bông lan trứng muối',
 'banh-chuoi-nuong': 'Bánh chuối nướng', 'banh-da-lon': 'Bánh da lợn', 'banh-bo-nuong': 'Bánh bò nướng',
 'banh-lanh-matcha': 'Bánh lạnh matcha', 'banh-lanh-oreo': 'Bánh lạnh oreo', 'basque-cheesecake': 'Basque cheesecake',
 'mochi-kem-dau-hop-4-cai': 'Mochi kem dâu (hộp 4 cái)', 'souffle-pancake': 'Soufflé pancake', 'mousse': 'Mousse xoài',
 'banh-su-kem-trai-cay': 'Su kem nhân vani', 'banh-su-dai': 'Su kem nhân vani', 'banh-mousse-socola-cao-cap': 'Bánh kem socola (18cm)'}
EXTRA = [('banh-kem-dau-tuoi', 'Bánh kem dâu tươi (18cm)', 'banh-kem', 'Size 18'), ('banh-kem-socola', 'Bánh kem socola (18cm)', 'banh-kem', 'Size 18'),
 ('mousse-xoai', 'Mousse xoài', 'banh-an-vat', '1 phần'), ('croissant-bo', 'Croissant bơ', 'banh-an-vat', '1 cái'),
 ('su-kem-nhan-vani', 'Su kem nhân vani', 'banh-an-vat', 'Hộp 4 cái'), ('banh-bento', 'Bánh bento (10cm)', 'banh-hot-trend', 'Size 10')]
FLAVORS = {'tiramusu-hop': ['Socola', 'Vani', 'Matcha'], 'mousse': ['Socola', 'Matcha', 'Dâu', 'Việt quất', 'Chanh dây', 'Phô mai']}
ADDONS = {'banh-kem-ve-hinh': [['Hình vẽ nhiều chi tiết', 15000], ['Trang trí thêm phụ kiện', 20000]],
 'banh-kem-trai-cay-tuoi': [['Thêm trái cây', 20000], ['Trang trí trái cây đặc biệt', 30000]],
 'banh-kem-chocorum': [['Trái cây trang trí ít', 20000], ['Trái cây trang trí vừa', 30000], ['Nhiều loại trái cây', 45000], ['Trái cây cao cấp', 60000]]}
NOEL = {'banh-kem-red-velvet', 'banh-kem-chocomin', 'banh-kem-chocorum', 'banh-mousse-socola-cao-cap', 'cupcake-kem-vani', 'set-thap-cupcake', 'cloud-cake', 'mochi-kem-dau-hop-4-cai'}
HOT = {'banh-kem-red-velvet', 'banh-kem-trai-cay-tuoi', 'tiramusu-hop', 'cupcake-kem-vani', 'banh-lanh-oreo'}
STOCK = {'souffle-pancake': 0, 'banh-da-lon': 0, 'basque-cheesecake': 4, 'banh-kem-red-velvet': 3, 'mochi-kem-dau-hop-4-cai': 2}
NOTE = {'banh-kem-nhan-mut': 'Giá có thể thay đổi tùy mẫu', 'banh-kem-tao-hinh': 'Giá có thể thay đổi tùy độ phức tạp, kích thước và chi tiết tạo hình',
 'banh-kem-chocorum': 'Mức phụ thu có thể thay đổi tùy loại trái cây, số lượng và mùa vụ', 'mousse': 'Ảnh minh họa',
 'banh-cuoi-doi-thien-nga': 'Kích thước: ngang 30 cm, dọc 80 cm, cao 20 cm', 'banh-cuoi-dang-dai-no-trang': 'Kích thước: 20 x 60 x 10 cm',
 'souffle-pancake': 'Làm tươi, chờ 15–20 phút. Chỉ nhận tại tiệm hoặc giao trong bán kính 3 km'}
RENAME = {'tiramusu-hop': 'Tiramisu hộp', 'banh-kem-chocorum': 'Bánh kem Chocorum', 'souffle-pancake': 'Soufflé pancake'}
# Chữ sửa lỗi gõ trong mô tả
FIX = [('Tiramusu', 'Tiramisu'), ('đồ đề co', 'đồ decor'), ('đặt biệt', 'đặc biệt'), ('bánh mền', 'bánh mềm'), ('béo ngây', 'béo ngậy'), ('Hợp tiệc', 'Hợp với tiệc'),
 ('kem xen ,', 'kem xen kẽ,'), ('socola,vani', 'socola, vani'), ('thích,rắc', 'thích, rắc'), ('cacao,socola', 'cacao, socola'), ('sôcôla', 'socola'), ('"quốc Dân"', '"quốc dân"'),
 ('kỉ niệm', 'kỷ niệm'), ('Bánh Croissant một', 'Bánh croissant là một'), ('thanh. được', 'thanh, được'), ('gelatin. nên', 'gelatin. Món này nên'),
 ('hương vị tươi mới, thanh mát mang lại cảm giác', 'hương vị tươi mới, mang lại cảm giác'), ('yêu thích socola', 'yêu thích socola')]
QUOTE = {'set-tiec', 'nhan-cot-banh', 'phu-kien-sinh-nhat'}
DEF_COLD = ('Ngăn mát 2–6°C', 'Tối đa 2–3 ngày'); DEF_DRY = ('Nhiệt độ phòng, đậy kín', 'Tối đa 2 ngày')
DRY = {'banh-mi-bo-toi-pho-mai', 'banh-donut', 'croissant-banh-dan-mach', 'croissant-bo', 'tart-trung-trai-cay'}
COLD_PACK = re.compile(r'banh-lanh|tiramusu|mousse|panna|mochi|cloud|basque')

def money(s): return int(re.sub(r'\D', '', s))
def fix(ds):
    s = '\n'.join(x.lstrip('. ').strip() for x in ds)
    s = re.sub(r' +', ' ', s)
    for a, b in FIX: s = s.replace(a, b)
    return s.strip()
UNIT = {'cái': '1 cái', 'ly': '1 ly', 'cuộn': '1 cuộn', 'bánh': '1 cái', '1 hộp': '1 hộp', 'hộp 4': 'Hộp 4 cái', 'nữa ổ': 'Nửa ổ', '1 ổ': '1 ổ', 'bánh size 8cm': 'Size 8 (8 cm)'}

def variants(ls):
    out, pend, pre = [], '', ''
    for l in ls:
        if re.match(r'(Phụ thu|Lưu ý)', l): break
        l = l.lstrip('- ').strip()
        m = re.search(r'(\d{1,3}(?:\.\d{3})+)\s*(?:đ|ss|/)?', l)
        if l.startswith('Donut có nhân'): pre = 'Nhân '; continue
        if not m: pend = l.rstrip(': ') ; continue
        head = l[:m.start()].strip(' :'); tail = l[m.end():].strip(' /.')
        lab = head or (pend if re.match(r'(?i)cốt|côt', pend) else '') or UNIT.get(tail, tail) or '1 phần'
        pend = ''
        lab = re.sub(r'(?i)c[ốô]t thiệt', 'Cốt thật', lab); lab = re.sub(r'(?i)^donut ', '', lab)
        lab = (pre + lab) if pre else lab[0].upper() + lab[1:]
        out.append({'label': lab, 'price': int(m[1].replace('.', ''))})
    return out

prods = []
def build(slug, name, cat, desc, ls, imgs, extra=False):
    q = cat in QUOTE
    p = {'id': slug, 'name': RENAME.get(slug, name), 'category': cat, 'description': desc, 'images': imgs,
         'saleMode': 'quote' if q else 'buy', 'stockType': 'made-to-order' if cat in ('banh-kem', 'banh-cuoi') or slug == 'banh-bento' else 'ready'}
    n = len(prods)
    if q:
        p.update(stock=None, leadDays=2, deposit=False, variants=[], quoteNote='')
        txt = ' '.join(ls)
        if cat == 'set-tiec': p['quoteNote'] = f"Phí decor từ {re.search(r'[\d.]+đ', txt)[0]} + bánh theo số lượng"
        elif cat == 'nhan-cot-banh': p['quoteNote'] = 'Giá theo mẫu bánh'
        else:
            a, b = re.findall(r'\d+\.\d{3}', txt)[:2]; u = re.search(r'/ *(\S+)$', txt)
            p['quoteNote'] = f'Tham khảo {a}–{b}đ' + (f'/{u[1]}' if u else '')
        p['storage'], p['shelfLife'] = (None, None) if cat == 'phu-kien-sinh-nhat' else DEF_COLD
    else:
        mto = p['stockType'] == 'made-to-order'
        p['stock'] = STOCK.get(slug, 6 if cat == 'banh-cuoi' else (6 + n * 5 % 7) if mto else (8 + n * 7 % 21))
        p['leadDays'] = 3 if cat == 'banh-cuoi' else 1 if mto else 0
        p['deposit'] = mto; p['variants'] = variants(ls) if not extra else ls
        p['storage'], p['shelfLife'] = keep_md.get(KEEP.get(slug) or name) or (DEF_DRY if slug in DRY else DEF_COLD)
    p['flavors'] = FLAVORS.get(slug, [])
    if slug == 'banh-kem-nhan-mut': p['flavors'] = [x.lstrip('- ').capitalize() for x in rows[name][0][1:]]
    p['addons'] = [{'label': a, 'price': b} for a, b in ADDONS.get(slug, [])]
    if slug == 'banh-kem-chocorum': p['addonSingle'] = True
    p['allowMessage'] = cat in ('banh-kem', 'banh-cuoi') or slug == 'banh-bento'
    p['coldPack'] = bool(COLD_PACK.search(slug)) and cat != 'set-tiec'
    p['nearOnly'] = slug == 'souffle-pancake'
    p['noel'] = slug in NOEL; p['badges'] = ['Bán chạy'] if slug in HOT else []; p['priceNote'] = NOTE.get(slug, '')
    LABEL = {'banh-cuoi-nhieu-tang': 'Size 16 x 18 x 22', 'mochi-kem-dau-hop-4-cai': 'Hộp 4 cái', 'tiramusu-hop': '1 hộp'}
    if slug in LABEL: p['variants'][0]['label'] = LABEL[slug]
    if not q: assert p['variants'], (slug, ls)
    prods.append(p)

for m in json.loads((PKG / 'assets/products/mapping.json').read_text('utf-8')):
    key = next(k for k in rows if re.sub(r'\W', '', k.lower()) == re.sub(r'\W', '', m['name'].lower()))
    _, d, pr = rows[key]
    # Bỏ ảnh có tên/số điện thoại của shop khác (đã xóa khỏi assets) -> web dùng ảnh giữ chỗ
    imgs = ['assets/products/' + i for i in m['images'] if (ROOT / 'assets/products' / i).exists()]
    if m['slug'] == 'banh-kem-trai-cay-tuoi': imgs.append(imgs.pop(2))   # ảnh 3 trùng bánh nhân mứt -> cuối
    rows[m['name']] = rows[key]
    build(m['slug'], m['name'], m['category'], fix(d), pr, imgs)
for slug, name, cat, lab in EXTRA:
    d, pr = price_md[name]
    build(slug, name, cat, d, [{'label': lab, 'price': money(pr)}], [], True)
out = ROOT / 'data/products.js'
out.write_text('/* Sinh tự động bởi tools/gen_products.py, không sửa tay */\nwindow.PRODUCTS = ' + json.dumps(prods, ensure_ascii=False, indent=1) + ';\n', 'utf-8')
for p in prods: print(p['id'], '|', p['stock'], p['leadDays'], '|', ', '.join(f"{v['label']}={v['price']}" for v in p['variants']) or p['quoteNote'], '|', p['flavors'] or '', '|', p['storage'], '/', p['shelfLife'], '| ảnh', len(p['images']))
print(len(prods))
