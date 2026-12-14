# -*- coding: utf-8 -*-
"""
(주)미래세상환경연구소 (MS ENVIRONMENT RESEARCH INSTITUTE Co.,LTD)
완전 편집 가능한 네이티브 파워포인트 화면정의서 생성기 (.pptx)
- 캡처 이미지가 아닌 실제 PowerPoint 도형, 텍스트 상자, 표(Table), 버튼 요소로
  전체 사이트(메인 + 14개 서브페이지)를 그대로 재현하여 모든 텍스트를 자유롭게 클릭해 수정할 수 있습니다.
"""

import os
from pptx import Presentation
from pptx.util import Inches, Pt
from pptx.dml.color import RGBColor
from pptx.enum.text import PP_ALIGN, MSO_ANCHOR
from pptx.enum.shapes import MSO_SHAPE

# Design System Palette (matching global.css & dh82.co.kr concept)
C_BLUE = RGBColor(0x00, 0x71, 0xE3)       # #0071E3 Brand Blue
C_BLUE_DARK = RGBColor(0x0A, 0x4F, 0xA3)  # #0A4FA3 Deep Blue
C_BLUE_SOFT = RGBColor(0xF0, 0xF6, 0xFF)  # #F0F6FF Soft Blue Surface
C_BLUE_LINE = RGBColor(0xCF, 0xE3, 0xFF)  # #CFE3FF Soft Blue Border
C_MINT = RGBColor(0x3B, 0xF0, 0xC2)       # #3BF0C2 Hero Accent Mint
C_INK = RGBColor(0x1D, 0x1D, 0x1F)        # #1D1D1F Graphite
C_STEEL = RGBColor(0x42, 0x42, 0x45)      # #424245 Body Ink
C_MUTED = RGBColor(0x6E, 0x6E, 0x73)      # #6E6E73 Secondary Ink
C_CLOUD = RGBColor(0xF5, 0xF5, 0xF7)      # #F5F5F7 Light Surface
C_LINE = RGBColor(0xE2, 0xE8, 0xF0)       # #E2E8F0 Border
C_DARK_HERO = RGBColor(0x08, 0x18, 0x2B)  # #08182B Deep Navy
C_FOOTER = RGBColor(0x1D, 0x1D, 0x1F)     # #1D1D1F Footer Dark
C_WHITE = RGBColor(0xFF, 0xFF, 0xFF)      # #FFFFFF Pure White

FONT_KR = "맑은 고딕"
IMG_DIR = r"C:\Users\gram\Desktop\mseri\public\images"
OUT_PPTX = r"C:\Users\gram\Desktop\mseri\(주)미래세상환경연구소_화면정의서.pptx"


def img_path(name):
    p = os.path.join(IMG_DIR, name)
    return p if os.path.exists(p) else None


def set_font(run, size_pt, bold=False, color=C_INK, font_name=FONT_KR):
    run.font.name = font_name
    run.font.size = Pt(size_pt)
    run.font.bold = bold
    run.font.color.rgb = color


def add_rect(slide, left, top, width, height, fill_color=None, border_color=None, border_pt=0.75, rounded=False):
    shape_type = MSO_SHAPE.ROUNDED_RECTANGLE if rounded else MSO_SHAPE.RECTANGLE
    shape = slide.shapes.add_shape(shape_type, Inches(left), Inches(top), Inches(width), Inches(height))
    if rounded and len(shape.adjustments) > 0:
        shape.adjustments[0] = 0.08
    if fill_color is not None:
        shape.fill.solid()
        shape.fill.fore_color.rgb = fill_color
    else:
        shape.fill.background()
    if border_color is not None:
        shape.line.color.rgb = border_color
        shape.line.width = Pt(border_pt)
    else:
        shape.line.fill.background()
    return shape


def add_pill(slide, left, top, width, height, label, fill_color=C_BLUE, text_color=C_WHITE,
             border_color=None, size_pt=8.5, bold=True):
    shape = slide.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(left), Inches(top), Inches(width), Inches(height))
    if len(shape.adjustments) > 0:
        shape.adjustments[0] = 0.5
    if fill_color is not None:
        shape.fill.solid()
        shape.fill.fore_color.rgb = fill_color
    else:
        shape.fill.background()
    if border_color is not None:
        shape.line.color.rgb = border_color
        shape.line.width = Pt(0.9)
    else:
        shape.line.fill.background()
    add_text(slide, left, top, width, height, label, size_pt=size_pt, bold=bold, color=text_color,
             align=PP_ALIGN.CENTER, valign=MSO_ANCHOR.MIDDLE, line_space_pt=0)
    return shape


def add_text(slide, left, top, width, height, text, size_pt=9.5, bold=False, color=C_INK,
             align=PP_ALIGN.LEFT, valign=MSO_ANCHOR.TOP, font_name=FONT_KR, line_space_pt=2.0):
    tb = slide.shapes.add_textbox(Inches(left), Inches(top), Inches(width), Inches(height))
    tf = tb.text_frame
    tf.word_wrap = True
    tf.vertical_anchor = valign
    tf.margin_left = tf.margin_right = tf.margin_top = tf.margin_bottom = Pt(2)
    lines = str(text).split("\n")
    for idx, line in enumerate(lines):
        p = tf.paragraphs[0] if idx == 0 else tf.add_paragraph()
        p.alignment = align
        p.space_after = Pt(line_space_pt)
        r = p.add_run()
        r.text = line
        set_font(r, size_pt, bold=bold, color=color, font_name=font_name)
    return tb


def add_pic_safe(slide, filename, left, top, width, height):
    p = img_path(filename)
    if p:
        try:
            return slide.shapes.add_picture(p, Inches(left), Inches(top), width=Inches(width), height=Inches(height))
        except Exception:
            pass
    add_rect(slide, left, top, width, height, fill_color=C_CLOUD, border_color=C_LINE, rounded=True)
    add_text(slide, left, top, width, height, f"[이미지: {filename}]", size_pt=8, color=C_MUTED,
             align=PP_ALIGN.CENTER, valign=MSO_ANCHOR.MIDDLE)


def add_slide_meta_bar(slide, screen_id, screen_name, route_path, page_num, total_pages):
    """화면정의서 상단 메타 헤더 바 (문서 관리용, 클릭 수정 가능)"""
    add_rect(slide, 0, 0, 13.333, 0.34, fill_color=C_INK)
    add_text(slide, 0.25, 0.04, 1.5, 0.26, f"ID: {screen_id}", size_pt=8, bold=True, color=C_MINT, valign=MSO_ANCHOR.MIDDLE)
    add_text(slide, 1.65, 0.04, 5.2, 0.26, f"화면명: {screen_name}", size_pt=8.5, bold=True, color=C_WHITE, valign=MSO_ANCHOR.MIDDLE)
    add_text(slide, 6.9, 0.04, 4.6, 0.26, f"경로: {route_path}", size_pt=8, color=RGBColor(0xCB, 0xD5, 0xE1), valign=MSO_ANCHOR.MIDDLE)
    add_text(slide, 11.8, 0.04, 1.3, 0.26, f"{page_num} / {total_pages}", size_pt=8, bold=True, color=C_WHITE,
             align=PP_ALIGN.RIGHT, valign=MSO_ANCHOR.MIDDLE)


def draw_site_header(slide, y=0.34, active_menu="", dark=False):
    """공통 4대 GNB 헤더 (회사소개 · 사업분야 · 기술연구 · 고객지원)"""
    bg = C_DARK_HERO if dark else C_WHITE
    fg = C_WHITE if dark else C_INK
    sub_fg = RGBColor(0xBF, 0xDB, 0xFE) if dark else C_MUTED
    border = None if dark else C_LINE

    add_rect(slide, 0, y, 13.333, 0.56, fill_color=bg, border_color=border, border_pt=0.75)

    # MS Vector Logo (네이비·블루 공식 컬러 통일 적용)
    add_rect(slide, 0.55, y + 0.11, 0.34, 0.34, fill_color=C_BLUE_SOFT,
             border_color=C_BLUE, border_pt=1.1, rounded=True)
    add_text(slide, 0.55, y + 0.11, 0.34, 0.34, "MS", size_pt=8.5, bold=True,
             color=C_BLUE_DARK, align=PP_ALIGN.CENTER, valign=MSO_ANCHOR.MIDDLE, line_space_pt=0)
    add_text(slide, 0.96, y + 0.08, 2.3, 0.22, "(주)미래세상환경연구소", size_pt=9.5, bold=True, color=fg, line_space_pt=0)
    add_text(slide, 0.96, y + 0.30, 2.5, 0.18, "MS ENVIRONMENT RESEARCH INSTITUTE", size_pt=6.0, color=sub_fg, line_space_pt=0)

    # 4 Top Menus
    menus = ["회사소개", "사업분야", "기술연구", "고객지원"]
    mx = 4.35
    for m in menus:
        is_act = (m == active_menu)
        add_text(slide, mx, y + 0.12, 1.15, 0.32, m, size_pt=10, bold=True,
                 color=C_BLUE if is_act else fg, align=PP_ALIGN.CENTER, valign=MSO_ANCHOR.MIDDLE, line_space_pt=0)
        if is_act:
            add_rect(slide, mx + 0.25, y + 0.52, 0.65, 0.04, fill_color=C_BLUE)
        mx += 1.25

    # Hamburger 2-bar icon
    bar_c = C_WHITE if dark else C_INK
    add_rect(slide, 12.42, y + 0.21, 0.32, 0.025, fill_color=bar_c)
    add_rect(slide, 12.42, y + 0.31, 0.32, 0.025, fill_color=bar_c)


def draw_subpage_hero(slide, depth1, page_title, banner_img, y=0.90):
    """dh82.co.kr 스타일 서브페이지 상단 타이틀 + 필(Pill) LNB + 라운드 배너"""
    add_text(slide, 0.55, y + 0.08, 3.0, 0.22, depth1, size_pt=9, bold=True, color=C_BLUE)
    add_text(slide, 0.55, y + 0.28, 5.2, 0.44, page_title, size_pt=20, bold=True, color=C_INK)

    # LNB Pill Bar (Home Circle + 1-Depth Pill + 2-Depth Pill)
    add_pill(slide, 8.15, y + 0.28, 0.38, 0.38, "H", fill_color=C_BLUE, text_color=C_WHITE, size_pt=9)
    add_pill(slide, 8.63, y + 0.28, 1.95, 0.38, f"{depth1}   ▾", fill_color=C_WHITE, text_color=C_INK,
             border_color=C_LINE, size_pt=8.5, bold=True)
    add_pill(slide, 10.68, y + 0.28, 2.10, 0.38, f"{page_title}   ▾", fill_color=C_WHITE, text_color=C_INK,
             border_color=C_LINE, size_pt=8.5, bold=True)

    # Rounded wide banner image
    add_pic_safe(slide, banner_img, 0.55, y + 0.80, 12.23, 1.10)


def draw_site_footer(slide, y=6.58):
    """공통 다크 푸터 (#1D1D1F) + 네이비·블루 MS 벡터 로고 + Family Site 버튼"""
    h = 7.5 - y
    add_rect(slide, 0, y, 13.333, h, fill_color=C_FOOTER)
    add_rect(slide, 0.55, y + 0.08, 0.30, 0.30, fill_color=C_BLUE_SOFT, border_color=C_BLUE, border_pt=1.0, rounded=True)
    add_text(slide, 0.55, y + 0.08, 0.30, 0.30, "MS", size_pt=7.5, bold=True, color=C_BLUE_DARK,
             align=PP_ALIGN.CENTER, valign=MSO_ANCHOR.MIDDLE, line_space_pt=0)
    add_text(slide, 0.92, y + 0.09, 2.8, 0.26, "(주)미래세상환경연구소", size_pt=10, bold=True, color=C_WHITE)
    add_text(slide, 0.55, y + 0.41, 8.8, 0.22,
             "주소: 인천광역시 남동구 은봉로 52 1동 907호~909호(논현동, NIC지식산업센터)  |  TEL: 032-818-2300  |  FAX: 032-818-2400  |  E-mail: mseri@mseri.co.kr",
             size_pt=7.5, color=RGBColor(0xD1, 0xD5, 0xDB))
    add_text(slide, 0.55, y + 0.65, 8.8, 0.22,
             "개인정보처리방침   |   © 2026. (주)미래세상환경연구소 (MS ENVIRONMENT RESEARCH INSTITUTE Co.,LTD). All Rights Reserved.",
             size_pt=7.0, color=RGBColor(0x86, 0x86, 0x8B))
    add_pill(slide, 10.45, y + 0.24, 1.85, 0.36, "Family Site   ▴", fill_color=C_FOOTER, text_color=C_WHITE,
             border_color=RGBColor(0x6E, 0x6E, 0x73), size_pt=8, bold=False)
    add_pill(slide, 12.42, y + 0.22, 0.44, 0.44, "TOP", fill_color=RGBColor(0x00, 0x00, 0x00), text_color=C_WHITE,
             border_color=RGBColor(0x42, 0x42, 0x45), size_pt=7, bold=True)


def style_table_cell(cell, text, size_pt=7.8, bold=False, color=C_INK, fill_color=None, align=PP_ALIGN.LEFT):
    if fill_color is not None:
        cell.fill.solid()
        cell.fill.fore_color.rgb = fill_color
    cell.vertical_anchor = MSO_ANCHOR.MIDDLE
    tf = cell.text_frame
    tf.word_wrap = True
    tf.margin_left = tf.margin_right = Pt(5)
    tf.margin_top = tf.margin_bottom = Pt(2)
    p = tf.paragraphs[0]
    p.alignment = align
    r = p.add_run()
    r.text = str(text)
    set_font(r, size_pt, bold=bold, color=color)


def build_ppt():
    prs = Presentation()
    prs.slide_width = Inches(13.333)
    prs.slide_height = Inches(7.5)
    blank = prs.slide_layouts[6]
    TOTAL = 16

    # =========================================================================
    # SLIDE 1: 표지 (COVER)
    # =========================================================================
    s = prs.slides.add_slide(blank)
    add_rect(s, 0, 0, 13.333, 7.5, fill_color=C_DARK_HERO)
    add_rect(s, 0, 0, 13.333, 0.14, fill_color=C_BLUE)
    add_rect(s, 8.75, 0.14, 4.583, 7.36, fill_color=RGBColor(0x0D, 0x22, 0x3B))
    add_pic_safe(s, "hero-poster.jpg", 9.05, 0.95, 3.95, 2.22)
    add_pic_safe(s, "business-rnd.jpg", 9.05, 3.40, 3.95, 2.22)

    add_pill(s, 0.85, 0.95, 3.1, 0.36, "WEBSITE REDESIGN SPECIFICATION", fill_color=C_BLUE, text_color=C_WHITE, size_pt=8.5)
    add_text(s, 0.85, 1.55, 7.6, 1.35, "(주)미래세상환경연구소\n웹사이트 개편 화면정의서", size_pt=34, bold=True, color=C_WHITE, line_space_pt=6)
    add_text(s, 0.85, 3.05, 7.5, 0.45, "MS ENVIRONMENT RESEARCH INSTITUTE Co.,LTD  |  텍스트 완전 편집형 (Native PPTX)",
             size_pt=12, bold=True, color=C_MINT)

    # Meta info box
    add_rect(s, 0.85, 3.80, 7.4, 2.65, fill_color=RGBColor(0x10, 0x24, 0x3E), border_color=RGBColor(0x1E, 0x3A, 0x5F), rounded=True)
    meta_lines = [
        ("기존 사이트", "https://www.mseri.co.kr/  (전체 텍스트·인증·보유장비 원문 반영)"),
        ("참조 사이트", "https://www.dh82.co.kr/  (디자인 컨셉 · 4대 GNB 메뉴 구조 적용)"),
        ("배포 저장소", "https://github.com/xxodud/mseri.git  (main / gh-pages 자동 배포)"),
        ("3대 주력사업", "1. 측정대행   |   2. 대기 · 수질 · 악취   |   3. 환경 연구소 (R&D)"),
        ("메인 영상 파일", "mseri-hero-bg.mp4  (1920×1080 FHD, 30fps, 15초 무한 루프)"),
        ("문서 특징", "캡처 이미지가 아닌 네이티브 도형·텍스트 상자·표 구성 (클릭 즉시 텍스트 수정 가능)"),
    ]
    my = 3.96
    for k, v in meta_lines:
        add_text(s, 1.10, my, 1.55, 0.34, k, size_pt=9.5, bold=True, color=C_MINT)
        add_text(s, 2.70, my, 5.35, 0.34, v, size_pt=9.2, color=C_WHITE)
        my += 0.39

    add_text(s, 9.05, 5.88, 3.95, 1.1,
             "인천광역시 남동구 은봉로 52 1동 907호~909호\n(논현동, NIC지식산업센터)\nTEL : 032-818-2300  /  FAX : 032-818-2400\nE-mail : mseri@mseri.co.kr",
             size_pt=8.5, color=RGBColor(0xCB, 0xD5, 0xE1), line_space_pt=3)

    # =========================================================================
    # SLIDE 2: 정보구조도(IA) & 디자인 시스템
    # =========================================================================
    s = prs.slides.add_slide(blank)
    add_slide_meta_bar(s, "DOC-01", "정보구조도(IA) 및 디자인 시스템", "전체 메뉴 4-Depth · 14개 서브페이지", 2, TOTAL)
    add_text(s, 0.55, 0.55, 8.0, 0.42, "정보구조도 (IA) 및 디자인 시스템 가이드", size_pt=18, bold=True, color=C_INK)
    add_text(s, 0.55, 0.96, 12.2, 0.28, "참조 사이트(dh82.co.kr)의 4대 GNB 메뉴 구조와 Apple 스타일 엔지니어링 톤앤매너를 (주)미래세상환경연구소 콘텐츠에 완벽 매핑했습니다.",
             size_pt=9.5, color=C_MUTED)

    ia_cols = [
        ("01. 회사소개", "/about/*", ["CEO 인사말 (/about/ceo)", "회사연혁 (/about/history)", "조직도 (/about/organization)", "기술인력 (/about/talent)", "오시는 길 (/about/directions)"]),
        ("02. 사업분야", "/business/*", ["측정대행 (/business/agency)", "대기 측정분석 (/business/air)", "수질 측정분석 (/business/water)", "악취 측정분석 (/business/odor)"]),
        ("03. 기술연구", "/rnd/*", ["환경연구소 (/rnd/lab)", "면허 및 인증서 (/rnd/certificates)", "보유장비 (/rnd/equipment)"]),
        ("04. 고객지원", "/support/*", ["영업시간 및 안내 (/support/guide)", "견적 및 상담문의 (/support/contact)"]),
    ]
    cx = 0.55
    for title, route, items in ia_cols:
        add_rect(s, cx, 1.42, 2.92, 3.10, fill_color=C_CLOUD, border_color=C_LINE, rounded=True)
        add_rect(s, cx, 1.42, 2.92, 0.56, fill_color=C_BLUE, rounded=False)
        add_text(s, cx + 0.14, 1.46, 2.64, 0.26, title, size_pt=11, bold=True, color=C_WHITE)
        add_text(s, cx + 0.14, 1.72, 2.64, 0.20, route, size_pt=7.5, color=C_BLUE_LINE)
        iy = 2.12
        for it in items:
            add_rect(s, cx + 0.14, iy, 2.64, 0.38, fill_color=C_WHITE, border_color=C_LINE, rounded=True)
            add_text(s, cx + 0.24, iy + 0.04, 2.44, 0.30, it, size_pt=8.5, bold=True, color=C_INK, valign=MSO_ANCHOR.MIDDLE)
            iy += 0.45
        cx += 3.10

    # Design System Bottom Bar
    add_text(s, 0.55, 4.78, 5.0, 0.30, "디자인 시스템 (Color Palette · Typography · Interaction)", size_pt=12, bold=True, color=C_INK)
    swatches = [
        ("#0071E3", "Brand Blue\n핵심 강조·CTA", C_BLUE, C_WHITE),
        ("#3BF0C2", "Hero Mint\n히어로 그라데이션", C_MINT, C_INK),
        ("#1D1D1F", "Graphite\n타이틀·다크 푸터", C_INK, C_WHITE),
        ("#F5F5F7", "Cloud Surface\n카드·배경 영역", C_CLOUD, C_INK),
        ("#F0F6FF", "Soft Blue\n정보 강조 카드", C_BLUE_SOFT, C_BLUE_DARK),
    ]
    sx = 0.55
    for hex_c, desc, fill_c, txt_c in swatches:
        add_rect(s, sx, 5.18, 1.65, 1.80, fill_color=fill_c, border_color=C_LINE, rounded=True)
        add_text(s, sx + 0.10, 5.32, 1.45, 0.30, hex_c, size_pt=10.5, bold=True, color=txt_c)
        add_text(s, sx + 0.10, 5.72, 1.45, 1.10, desc, size_pt=8.2, color=txt_c)
        sx += 1.78

    add_rect(s, 9.55, 5.18, 3.23, 1.80, fill_color=C_WHITE, border_color=C_BLUE, border_pt=1.0, rounded=True)
    add_text(s, 9.72, 5.30, 2.90, 0.28, "타이포그래피 & 인터랙션 규칙", size_pt=10, bold=True, color=C_BLUE)
    add_text(s, 9.72, 5.64, 2.90, 1.25,
             "• 국문: Pretendard Variable (400~700)\n• 영문: Albert Sans (500~800)\n• 메인: 3섹션 풀스크린 스크롤 스냅 (Our Impact 제외)\n• 헤더/푸터: 네이비·블루 공식 MS 로고 통일\n• 서브: 홈+2단 필(Pill) LNB / 인증서 팝업",
             size_pt=8.3, color=C_STEEL, line_space_pt=3)

    # =========================================================================
    # SLIDE 3: 메인화면 ① — HERO VIDEO SECTION
    # =========================================================================
    s = prs.slides.add_slide(blank)
    add_slide_meta_bar(s, "MAIN-01", "메인화면 ① — 히어로 섹션 (백그라운드 영상)", "/", 3, TOTAL)
    draw_site_header(s, y=0.34, active_menu="", dark=True)

    # Hero Video Area
    add_pic_safe(s, "hero-poster.jpg", 0, 0.90, 13.333, 5.68)
    # Semi-dark card backdrop for crisp editable text
    add_rect(s, 0.85, 2.15, 7.6, 3.55, fill_color=RGBColor(0x07, 0x16, 0x29), border_color=RGBColor(0x28, 0x52, 0x7A), rounded=True)
    add_text(s, 1.15, 2.38, 6.8, 0.28, "MS ENVIRONMENT RESEARCH INSTITUTE", size_pt=10, bold=True, color=C_MINT)
    add_text(s, 1.15, 2.74, 7.0, 1.25, "기업과 함께하는\n깨끗한 환경 구현", size_pt=32, bold=True, color=C_MINT, line_space_pt=4)
    add_text(s, 1.15, 4.10, 6.8, 0.40, "(주)미래세상환경연구소의 첫번째 목표입니다.", size_pt=13, color=C_WHITE)
    add_pill(s, 1.15, 4.72, 1.85, 0.48, "상담문의  →", fill_color=C_BLUE, text_color=C_WHITE, size_pt=10)
    add_pill(s, 3.15, 4.72, 2.15, 0.48, "주력 사업분야 보기", fill_color=RGBColor(0x16, 0x2B, 0x45), text_color=C_WHITE,
             border_color=RGBColor(0x94, 0xA3, 0xB8), size_pt=9.5, bold=False)

    # Right 3-Dot Section Indicator
    add_pill(s, 11.45, 3.10, 1.45, 0.34, "Our Mission  ○", fill_color=C_BLUE, text_color=C_WHITE, size_pt=8)
    for idx in range(2):
        add_pill(s, 12.66, 3.58 + idx * 0.28, 0.16, 0.16, "", fill_color=C_WHITE, border_color=C_BLUE, size_pt=6)

    # Scroll Down indicator
    add_pill(s, 5.95, 5.98, 1.45, 0.36, "SCROLL DOWN ↓", fill_color=C_DARK_HERO, text_color=C_WHITE,
             border_color=RGBColor(0x94, 0xA3, 0xB8), size_pt=7.5)

    # Bottom Spec Annotation Bar
    add_rect(s, 0, 6.58, 13.333, 0.92, fill_color=C_CLOUD, border_color=C_LINE)
    add_text(s, 0.55, 6.66, 12.2, 0.78,
             "[기능 정의 — 히어로 백그라운드 영상]  파일명: public/videos/mseri-hero-bg.mp4 (1920×1080, 30fps, 15초 시ーム리스 루프, autoplay·loop·muted·playsInline)\n"
             "• 3개 환경 시퀀스(청정 자연·대기 → 정밀 환경 R&D 연구실 → 청정 수질 광학) 자동 크로스페이드 재생  |  • 스크롤 시 상단 투명 헤더가 화이트 솔리드 테마로 전환",
             size_pt=8.5, color=C_STEEL, line_space_pt=3)

    # =========================================================================
    # SLIDE 4: 메인화면 ② — CORE BUSINESS AREAS (3대 주력사업 아코디언)
    # =========================================================================
    s = prs.slides.add_slide(blank)
    add_slide_meta_bar(s, "MAIN-02", "메인화면 ② — Core Business Areas (3대 주력사업 아코디언)", "/#section-business", 4, TOTAL)
    draw_site_header(s, y=0.34, active_menu="사업분야", dark=False)

    add_text(s, 0.55, 1.04, 12.23, 0.24, "Business Focus", size_pt=10.5, bold=True, color=C_BLUE, align=PP_ALIGN.CENTER)
    add_text(s, 0.55, 1.28, 12.23, 0.46, "Core Business Areas", size_pt=22, bold=True, color=C_INK, align=PP_ALIGN.CENTER)
    add_text(s, 0.55, 1.78, 12.23, 0.28,
             "측정대행 · 대기·수질·악취 정밀분석 · 환경 연구소 R&D까지 기업의 깨끗한 환경 구현을 지원하는 3대 주력 사업입니다.",
             size_pt=9.5, color=C_MUTED, align=PP_ALIGN.CENTER)

    # Card 1 (Expanded)
    add_rect(s, 0.55, 2.18, 6.45, 4.18, fill_color=C_DARK_HERO, border_color=C_LINE, rounded=True)
    add_pic_safe(s, "business-agency.jpg", 0.55, 2.18, 6.45, 2.35)
    add_pill(s, 6.20, 2.34, 0.58, 0.28, "01", fill_color=C_BLUE, text_color=C_WHITE, size_pt=8)
    add_text(s, 0.80, 4.62, 5.9, 0.24, "Measurement Agency", size_pt=9, bold=True, color=C_MINT)
    add_text(s, 0.80, 4.86, 5.9, 0.36, "측정대행", size_pt=16, bold=True, color=C_WHITE)
    add_text(s, 0.80, 5.24, 5.9, 0.56,
             "2021년 12월 15일 정식 허가(제61·62·63호)를 받은 환경오염물질 자가측정대행 전문기관으로, 정확한 측정과 합리적인 비용의 최적 서비스를 제공합니다.",
             size_pt=8.5, color=RGBColor(0xE2, 0xE8, 0xF0))
    add_pill(s, 0.80, 5.86, 1.45, 0.34, "View More →", fill_color=C_BLUE, text_color=C_WHITE, size_pt=8.5)

    # Card 2 (Collapsed preview with sub-pills info)
    add_rect(s, 7.18, 2.18, 2.72, 4.18, fill_color=C_DARK_HERO, border_color=C_LINE, rounded=True)
    add_pic_safe(s, "business-air-water-odor.jpg", 7.18, 2.18, 2.72, 2.10)
    add_pill(s, 9.18, 2.34, 0.54, 0.26, "02", fill_color=C_BLUE, text_color=C_WHITE, size_pt=7.5)
    add_text(s, 7.36, 4.40, 2.36, 0.22, "Air · Water · Odor", size_pt=8, bold=True, color=C_MINT)
    add_text(s, 7.36, 4.64, 2.36, 0.34, "대기 · 수질 · 악취", size_pt=12.5, bold=True, color=C_WHITE)
    add_text(s, 7.36, 5.02, 2.36, 0.72, "대기 65종 · 수질 61종 · 악취 22종 전 항목 정밀 시료채취 및 분석", size_pt=8, color=RGBColor(0xE2, 0xE8, 0xF0))
    add_pill(s, 7.36, 5.86, 0.68, 0.30, "대기", fill_color=C_BLUE, text_color=C_WHITE, size_pt=7.5)
    add_pill(s, 8.12, 5.86, 0.68, 0.30, "수질", fill_color=C_BLUE, text_color=C_WHITE, size_pt=7.5)
    add_pill(s, 8.88, 5.86, 0.68, 0.30, "악취", fill_color=C_BLUE, text_color=C_WHITE, size_pt=7.5)

    # Card 3
    add_rect(s, 10.06, 2.18, 2.72, 4.18, fill_color=C_DARK_HERO, border_color=C_LINE, rounded=True)
    add_pic_safe(s, "business-rnd.jpg", 10.06, 2.18, 2.72, 2.10)
    add_pill(s, 12.06, 2.34, 0.54, 0.26, "03", fill_color=C_BLUE, text_color=C_WHITE, size_pt=7.5)
    add_text(s, 10.24, 4.40, 2.36, 0.22, "Environmental R&D", size_pt=8, bold=True, color=C_MINT)
    add_text(s, 10.24, 4.64, 2.36, 0.34, "환경 연구소", size_pt=12.5, bold=True, color=C_WHITE)
    add_text(s, 10.24, 5.02, 2.36, 0.72, "8대 전문 분석실과 GC/MS·HPLC·ICP 등 66종 첨단장비 기반 친환경 기술 연구", size_pt=8, color=RGBColor(0xE2, 0xE8, 0xF0))
    add_pill(s, 10.24, 5.86, 1.35, 0.30, "View More →", fill_color=C_BLUE, text_color=C_WHITE, size_pt=7.5)

    add_rect(s, 0, 6.58, 13.333, 0.92, fill_color=C_CLOUD, border_color=C_LINE)
    add_text(s, 0.55, 6.70, 12.2, 0.68,
             "[인터랙션 정의] 데스크톱 마우스 호버/클릭 시 선택한 카드가 flex 3.4 비율로 부드럽게 확장되며, 비활성 카드는 블러 배경 + 세로 타이틀로 전환됩니다.\n"
             "• 모바일(1024px 이하)에서는 3개 카드가 세로 스택 형태로 모두 확장 표시되어 즉시 탐색 가능합니다.",
             size_pt=8.5, color=C_STEEL, line_space_pt=3)

    # =========================================================================
    # SLIDE 5: 메인화면 ③ — OUR SERVICE (MS 3D 지구본) · FOOTER (Our Impact 제거 반영)
    # =========================================================================
    s = prs.slides.add_slide(blank)
    add_slide_meta_bar(s, "MAIN-03", "메인화면 ③ — Our Service (MS 로고 3D 지구본) · 푸터", "/#section-service", 5, TOTAL)
    draw_site_header(s, y=0.34, active_menu="", dark=False)

    # Full-stage Section 3 (Our Service + MS Centered Dotted Globe)
    add_rect(s, 0.55, 1.05, 12.23, 5.36, fill_color=C_BLUE_SOFT, border_color=C_BLUE_LINE, rounded=True)
    add_text(s, 0.85, 1.20, 11.6, 0.24, "< The First Goal >  |  SECTION 03 · OUR SERVICE", size_pt=9.5, bold=True, color=C_BLUE, align=PP_ALIGN.CENTER)
    add_text(s, 0.85, 1.46, 11.6, 0.44, "환경오염물질 자가측정대행업", size_pt=20, bold=True, color=C_INK, align=PP_ALIGN.CENTER)
    add_text(s, 1.65, 1.94, 10.0, 0.92,
             "2021년 12월 15일 환경오염물질 자가측정대행업을 정식으로 허가 받은 자가측정대행 전문업체(등록번호: 제61호, 62호, 63호)입니다. 대기, 수질, 악취 등 환경오염물질 분석업을 위하여 GC, GC/MS, HPLC, IC, ICP, AA, TOC, UV 등 고가의 최신식 환경오염 측정기기들과 최고의 기술진으로 배출업체에서 요구하는 대기, 수질, 악취의 모든 오염물질을 보다 저렴한 비용으로 정확하게 분석하여 최적의 서비스를 제공할 것이니, 많은 성원부탁드립니다.",
             size_pt=8.8, color=C_STEEL, align=PP_ALIGN.CENTER, line_space_pt=2.5)
    add_pill(s, 4.65, 2.94, 2.05, 0.40, "사업분야 자세히 보기 →", fill_color=C_BLUE, text_color=C_WHITE, size_pt=8.5)
    add_pill(s, 6.85, 2.94, 1.85, 0.40, "견적 및 상담문의 →", fill_color=C_WHITE, text_color=C_INK, border_color=C_LINE, size_pt=8.5)

    # 3D Dotted Globe with Centered MS Logo Showcase
    add_rect(s, 1.05, 3.54, 11.23, 2.66, fill_color=C_WHITE, border_color=C_BLUE_LINE, rounded=True)
    add_text(s, 1.25, 4.50, 10.8, 0.80, "MS ENVIRONMENT RESEARCH INSTITUTE", size_pt=34, bold=True,
             color=RGBColor(0xE8, 0xEE, 0xF7), align=PP_ALIGN.CENTER)
    # Circular Globe Center Visual
    globe_circle = s.shapes.add_shape(MSO_SHAPE.OVAL, Inches(5.36), Inches(3.68), Inches(2.60), Inches(2.38))
    globe_circle.fill.solid()
    globe_circle.fill.fore_color.rgb = C_BLUE_SOFT
    globe_circle.line.color.rgb = C_BLUE
    globe_circle.line.width = Pt(1.2)
    add_text(s, 5.56, 4.22, 2.20, 0.85, "MS", size_pt=34, bold=True, color=C_BLUE_DARK, align=PP_ALIGN.CENTER, valign=MSO_ANCHOR.MIDDLE)
    add_text(s, 5.56, 5.02, 2.20, 0.30, "MSERI", size_pt=9, bold=True, color=C_BLUE, align=PP_ALIGN.CENTER)

    add_text(s, 1.30, 3.72, 3.8, 2.2,
             "[인터랙션 정의 — 3D 도트 지구본 & MS 로고]\n"
             "• 440개 3D 피보나치 도트가 회전하는 구체 중심에\n  그라데이션 'MS / MSERI' 심볼이 자연스럽게 부유\n"
             "• 후면·전면 도트가 MS 로고 앞뒤로 교차 회전\n"
             "• 기존 Our Impact 섹션 제거 후 바로 푸터 연결",
             size_pt=8.3, color=C_STEEL, line_space_pt=3)

    add_text(s, 8.35, 3.72, 3.7, 2.2,
             "[메인 스크롤 구성 (총 3섹션 + 푸터)]\n"
             "• 01. Our Mission (백그라운드 영상 히어로)\n"
             "• 02. Business (3대 주력사업 가로 아코디언)\n"
             "• 03. Our Service (The First Goal + MS 지구본)\n"
             "• Footer (네이비·블루 MS 로고 · 연락처 · Family Site)",
             size_pt=8.3, color=C_STEEL, line_space_pt=3)

    draw_site_footer(s, y=6.58)

    # =========================================================================
    # SLIDE 6: 회사소개 — CEO 인사말
    # =========================================================================
    s = prs.slides.add_slide(blank)
    add_slide_meta_bar(s, "SUB-01", "회사소개 — CEO 인사말", "#/about/ceo", 6, TOTAL)
    draw_site_header(s, y=0.34, active_menu="회사소개")
    draw_subpage_hero(s, "회사소개", "CEO 인사말", "banner-about.jpg", y=0.90)

    add_text(s, 0.55, 2.94, 4.0, 0.22, "CEO Greeting", size_pt=9, bold=True, color=C_BLUE)
    add_text(s, 0.55, 3.16, 12.2, 0.38, "지속 가능한 발전과 깨끗한 환경을 향한 약속", size_pt=16, bold=True, color=C_INK)

    # Capsule Quote Banner + Real CEO Portrait Photo
    add_rect(s, 0.55, 3.56, 12.23, 1.06, fill_color=C_CLOUD, border_color=C_LINE, rounded=True)
    add_text(s, 0.80, 3.64, 9.5, 0.48, "“기업과 함께하는 깨끗한 환경 구현 — 지속 가능성이라는 핵심 가치 아래 고객과 함께 성장하는 환경 파트너가 되겠습니다.”",
             size_pt=9.8, bold=True, color=C_INK, valign=MSO_ANCHOR.MIDDLE)
    add_pill(s, 0.80, 4.18, 3.55, 0.32, "(주)미래세상환경연구소 대표이사 장수민", fill_color=C_WHITE, text_color=C_BLUE,
             border_color=C_BLUE_LINE, size_pt=8.5)
    add_rect(s, 11.42, 3.60, 0.82, 0.98, fill_color=C_WHITE, border_color=C_BLUE_LINE, rounded=True)
    add_pic_safe(s, "ceo-photo.jpg", 11.46, 3.63, 0.74, 0.92)

    # Verbatim 2-column greeting text
    left_txt = (
        "안녕하십니까? 환경과 미래를 생각하는 (주)미래세상환경연구소 대표이사 장수민입니다.\n"
        "저희 (주)미래세상환경연구소는 지속 가능한 발전과 깨끗한 환경을 목표로, 혁신적인 기술과 서비스를 통해 지구와 인간이 조화롭게 공존할 수 있는 세상을 만들어가고자 합니다. 오늘날 우리는 기후 변화와 환경오염이라는 도전에 직면해 있습니다. 이에 저희는 단순히 문제를 해결하는 것을 넘어, 새로운 가능성을 제시하는 기업이 되고자 합니다.\n"
        "(주)미래세상환경연구소는 설립 이래, 고객과 사회의 신뢰를 바탕으로 친환경적인 솔루션을 제공하며, 환경 보호와 경제적 가치를 동시에 실현하는 데 앞장서 왔습니다. 저희의 모든 사업은 \"지속 가능성\"이라는 핵심 가치를 중심으로 이루어지며, 이는 우리가 내리는 모든 결정과 행동의 기반이 되고 있습니다."
    )
    right_txt = (
        "저희는 기술력과 전문성을 바탕으로 환경 개선을 위한 다양한 분야에서 솔루션을 제안하고 있으며, 더 나아가 고객 여러분과 함께 더 나은 미래를 만들어가고자 합니다. 이를 위해 항상 열린 마음으로 고객의 의견에 귀 기울이고, 혁신적인 변화를 두려워하지 않겠습니다.\n"
        "앞으로도 (주)미래세상환경연구소는 지속 가능한 지구를 위해 끊임없이 노력하며, 고객 여러분과 함께 성장하는 파트너가 되겠습니다.\n"
        "여러분의 지속적인 관심과 성원을 부탁드립니다. 감사합니다.\n\n"
        "— (주)미래세상환경연구소 대표이사 장수민"
    )
    add_text(s, 0.55, 4.70, 5.95, 1.82, left_txt, size_pt=8.0, color=C_STEEL, line_space_pt=1.8)
    add_text(s, 6.80, 4.70, 5.98, 1.82, right_txt, size_pt=8.0, color=C_STEEL, line_space_pt=1.8)
    draw_site_footer(s, y=6.58)

    # =========================================================================
    # SLIDE 7: 회사소개 — 회사연혁
    # =========================================================================
    s = prs.slides.add_slide(blank)
    add_slide_meta_bar(s, "SUB-02", "회사소개 — 회사연혁", "#/about/history", 7, TOTAL)
    draw_site_header(s, y=0.34, active_menu="회사소개")
    draw_subpage_hero(s, "회사소개", "회사연혁", "banner-about.jpg", y=0.90)

    add_text(s, 0.55, 2.94, 4.0, 0.22, "History", size_pt=9, bold=True, color=C_BLUE)
    add_text(s, 0.55, 3.16, 12.2, 0.38, "신뢰와 전문성으로 걸어온 미래세상환경연구소의 발자취", size_pt=16, bold=True, color=C_INK)

    hist = [
        ("2024", "2024년 4월 23일", "공해방지시설업 추가 등", "환경 종합 솔루션 역량 강화를 위한 공해방지시설업 사업 영역 확장"),
        ("2021", "2021년 12월 15일", "대기, 수질, 악취측정대행기관 등록", "인천광역시 환경오염물질 자가측정대행업 정식 허가 등록 (제61호, 제62호, 제63호)"),
        ("2021", "2021년 3월 5일", "본사 이전", "인천광역시 남동구 은봉로 52 (NIC지식산업센터 907호~909호)"),
        ("2020", "2020년 8월 31일", "(주)미래세상환경연구소 설립", "인천광역시 남동구 은청로 76 법인 설립 및 개업"),
    ]
    hy = 3.66
    for yr, dt, title, desc in hist:
        add_rect(s, 0.55, hy, 12.23, 0.64, fill_color=C_CLOUD, border_color=C_LINE, rounded=True)
        add_text(s, 0.85, hy + 0.08, 1.4, 0.48, yr, size_pt=18, bold=True, color=C_BLUE, valign=MSO_ANCHOR.MIDDLE)
        add_text(s, 2.40, hy + 0.06, 2.0, 0.24, dt, size_pt=8.5, bold=True, color=C_BLUE)
        add_text(s, 4.45, hy + 0.05, 8.1, 0.26, title, size_pt=11, bold=True, color=C_INK)
        add_text(s, 2.40, hy + 0.34, 10.1, 0.24, desc, size_pt=8.5, color=C_MUTED)
        hy += 0.72
    draw_site_footer(s, y=6.58)

    # =========================================================================
    # SLIDE 8: 회사소개 — 조직도
    # =========================================================================
    s = prs.slides.add_slide(blank)
    add_slide_meta_bar(s, "SUB-03", "회사소개 — 조직도", "#/about/organization", 8, TOTAL)
    draw_site_header(s, y=0.34, active_menu="회사소개")
    draw_subpage_hero(s, "회사소개", "조직도", "banner-about.jpg", y=0.90)

    add_text(s, 0.55, 2.94, 4.0, 0.22, "Organization", size_pt=9, bold=True, color=C_BLUE)
    add_text(s, 0.55, 3.16, 12.2, 0.38, "체계적인 전문 조직과 유기적 협업 시스템", size_pt=16, bold=True, color=C_INK)

    add_rect(s, 0.55, 3.62, 12.23, 2.82, fill_color=C_CLOUD, border_color=C_LINE, rounded=True)
    add_pill(s, 5.42, 3.80, 2.50, 0.48, "대표이사", fill_color=C_BLUE, text_color=C_WHITE, size_pt=12)
    add_rect(s, 6.65, 4.28, 0.03, 0.24, fill_color=C_BLUE_LINE)
    add_rect(s, 2.55, 4.50, 8.23, 0.03, fill_color=C_BLUE_LINE)

    divs = [
        ("경영지원부", "Management Support Div.", ["인사팀", "영업팀"]),
        ("측정사업부", "Measurement Business Div.", ["환경측정팀", "분석실험실"]),
        ("환경기술연구소", "Environmental Tech R&D Center", ["환경기술 연구개발", "정도관리 및 시험분석"]),
    ]
    dx = 1.05
    for name, en, teams in divs:
        add_rect(s, dx, 4.66, 3.45, 1.62, fill_color=C_WHITE, border_color=C_LINE, rounded=True)
        add_text(s, dx + 0.15, 4.74, 3.15, 0.20, en, size_pt=7.5, bold=True, color=C_BLUE, align=PP_ALIGN.CENTER)
        add_text(s, dx + 0.15, 4.94, 3.15, 0.30, name, size_pt=12, bold=True, color=C_INK, align=PP_ALIGN.CENTER)
        ty = 5.32
        for t in teams:
            add_rect(s, dx + 0.30, ty, 2.85, 0.36, fill_color=C_BLUE_SOFT, border_color=C_BLUE_LINE, rounded=True)
            add_text(s, dx + 0.30, ty, 2.85, 0.36, t, size_pt=9, bold=True, color=C_INK, align=PP_ALIGN.CENTER, valign=MSO_ANCHOR.MIDDLE)
            ty += 0.44
        dx += 3.90
    draw_site_footer(s, y=6.58)

    # =========================================================================
    # SLIDE 9: 회사소개 — 기술인력
    # =========================================================================
    s = prs.slides.add_slide(blank)
    add_slide_meta_bar(s, "SUB-04", "회사소개 — 기술인력", "#/about/talent", 9, TOTAL)
    draw_site_header(s, y=0.34, active_menu="회사소개")
    draw_subpage_hero(s, "회사소개", "기술인력", "banner-about.jpg", y=0.90)

    add_text(s, 0.55, 2.94, 6.0, 0.22, "Technical Experts", size_pt=9, bold=True, color=C_BLUE)
    add_text(s, 0.55, 3.16, 12.2, 0.38, "최고의 전문성을 갖춘 환경 측정·분석 기술진 (총 29명)", size_pt=16, bold=True, color=C_INK)

    # Summary 3 cards
    stats = [("보유 자격·전문인력 총합", "29명"), ("환경공학 박사 · 석사", "4명"), ("대기 · 수질환경기사", "15명")]
    sx = 0.55
    for lbl, val in stats:
        add_rect(s, sx, 3.60, 3.92, 0.72, fill_color=C_BLUE_SOFT, border_color=C_BLUE_LINE, rounded=True)
        add_text(s, sx + 0.22, 3.68, 2.4, 0.24, lbl, size_pt=8.5, bold=True, color=C_BLUE)
        add_text(s, sx + 2.55, 3.66, 1.2, 0.56, val, size_pt=18, bold=True, color=C_INK, align=PP_ALIGN.RIGHT, valign=MSO_ANCHOR.MIDDLE)
        sx += 4.15

    staff = [
        ("환경공학박사", "1명"), ("환경공학석사", "3명"), ("대기환경기사", "7명"), ("수질환경기사", "8명"),
        ("산업위생관리기사", "1명"), ("화학분석기사", "1명"), ("기상기사", "1명"), ("대기환경산업기사", "2명"),
        ("지형공간정보산업기사", "1명"), ("화학분석기능사", "1명"), ("환경기능사", "3명"),
    ]
    for idx, (role, cnt) in enumerate(staff):
        col = idx % 4
        row = idx // 4
        bx = 0.55 + col * 3.10
        by = 4.48 + row * 0.68
        add_rect(s, bx, by, 2.94, 0.56, fill_color=C_WHITE, border_color=C_LINE, rounded=True)
        add_text(s, bx + 0.16, by + 0.10, 1.95, 0.36, role, size_pt=9, bold=True, color=C_INK, valign=MSO_ANCHOR.MIDDLE)
        add_pill(s, bx + 2.18, by + 0.12, 0.62, 0.32, cnt, fill_color=C_BLUE_SOFT, text_color=C_BLUE, size_pt=8.5)
    draw_site_footer(s, y=6.58)

    # =========================================================================
    # SLIDE 10: 회사소개 — 오시는 길
    # =========================================================================
    s = prs.slides.add_slide(blank)
    add_slide_meta_bar(s, "SUB-05", "회사소개 — 오시는 길", "#/about/directions", 10, TOTAL)
    draw_site_header(s, y=0.34, active_menu="회사소개")
    draw_subpage_hero(s, "회사소개", "오시는 길", "banner-about.jpg", y=0.90)

    add_text(s, 0.55, 2.94, 12.2, 0.22, "Directions", size_pt=9, bold=True, color=C_BLUE)
    add_text(s, 0.55, 3.16, 12.2, 0.36, "인천광역시 남동구 은봉로 52 NIC지식산업센터", size_pt=16, bold=True, color=C_INK)
    add_text(s, 0.55, 3.54, 12.2, 0.28, "인천광역시 남동구 은봉로 52 1동 907호~909호(논현동, NIC지식산업센터)에 위치한 (주)미래세상환경연구소에서 여러분의 방문을 기다립니다!",
             size_pt=9, color=C_MUTED)

    # Interactive Map Placeholder + Info Cards
    add_rect(s, 0.55, 3.92, 7.20, 2.48, fill_color=C_CLOUD, border_color=C_BLUE_LINE, rounded=True)
    add_text(s, 0.85, 4.65, 6.60, 0.90,
             "[임베디드 인터랙티브 지도 영역 — Google Maps / 네이버 지도]\n위치: 인천광역시 남동구 은봉로 52 (지번: 논현동 446-3, 우편번호 21632)\n건물명: 남동 NIC지식산업센터 1동 907호~909호",
             size_pt=9.5, bold=True, color=C_BLUE_DARK, align=PP_ALIGN.CENTER, line_space_pt=4)

    add_rect(s, 7.98, 3.92, 4.80, 1.15, fill_color=C_BLUE_SOFT, border_color=C_BLUE_LINE, rounded=True)
    add_text(s, 8.20, 4.02, 4.35, 0.28, "본사 및 실험실 주소", size_pt=10.5, bold=True, color=C_BLUE)
    add_text(s, 8.20, 4.32, 4.35, 0.68, "인천광역시 남동구 은봉로 52 1동 907호~909호\n(논현동, NIC지식산업센터)\n지번: 인천 남동구 논현동 446-3 (우) 21632",
             size_pt=8.5, color=C_INK, line_space_pt=2)

    add_rect(s, 7.98, 5.20, 4.80, 1.20, fill_color=C_BLUE_SOFT, border_color=C_BLUE_LINE, rounded=True)
    add_text(s, 8.20, 5.30, 4.35, 0.28, "대표 연락처 및 영업시간", size_pt=10.5, bold=True, color=C_BLUE)
    add_text(s, 8.20, 5.60, 4.35, 0.72, "TEL : 032-818-2300  |  FAX : 032-818-2400\nE-mail : mseri@mseri.co.kr\n월 ~ 금 : 오전 8시 30분 ~ 오후 6시 30분 (토·일 휴무)",
             size_pt=8.5, color=C_INK, line_space_pt=2)
    draw_site_footer(s, y=6.58)

    # =========================================================================
    # SLIDE 11: 사업분야 — 측정대행
    # =========================================================================
    s = prs.slides.add_slide(blank)
    add_slide_meta_bar(s, "SUB-06", "사업분야 — 측정대행", "#/business/agency", 11, TOTAL)
    draw_site_header(s, y=0.34, active_menu="사업분야")
    draw_subpage_hero(s, "사업분야", "측정대행", "business-agency.jpg", y=0.90)

    add_text(s, 0.55, 2.94, 12.2, 0.22, "Overview & Core Values", size_pt=9, bold=True, color=C_BLUE)
    add_text(s, 0.55, 3.16, 12.2, 0.36, "환경오염물질 자가측정대행업 (등록번호 제61·62·63호)", size_pt=15.5, bold=True, color=C_INK)

    cards = [
        ("대기 측정분석 (제 61 호)", "대기환경보전법 제39조 자가측정 대행\n대기오염물질 65개 · 특정유해물질 35개 전 항목"),
        ("수질 측정분석 (제 62 호)", "물환경보전법 제46조 수질오염물질 측정 대행\n수질오염물질 61개 · 특정유해물질 33개 전 항목"),
        ("악취 측정분석 (제 63 호)", "악취방지법 제17조 악취 시료채취 및 검사\n복합악취 및 지정악취물질 22개 전 항목"),
        ("국립환경과학원 정도관리 검증", "대기·수질·악취 전 분야 국립환경과학원\n정도관리 적합 검증 (2024.01 ~ 2026.12)"),
    ]
    for idx, (t, d) in enumerate(cards):
        col = idx % 2
        row = idx // 2
        cx = 0.55 + col * 6.22
        cy = 3.60 + row * 0.90
        add_rect(s, cx, cy, 6.00, 0.80, fill_color=C_BLUE_SOFT, border_color=C_BLUE_LINE, rounded=True)
        add_text(s, cx + 0.22, cy + 0.08, 5.55, 0.26, t, size_pt=10, bold=True, color=C_BLUE)
        add_text(s, cx + 0.22, cy + 0.34, 5.55, 0.40, d, size_pt=8.2, color=C_STEEL, line_space_pt=1.5)

    # 4-Step Process
    steps = [
        ("STEP 01", "측정 의뢰 및 상담", "배출시설 파악·맞춤 견적"),
        ("STEP 02", "현장 시료채취", "공정시험기준 준수 채취"),
        ("STEP 03", "연구소 정밀 분석", "66종 첨단장비 정밀 분석"),
        ("STEP 04", "시험성적서 발행", "공인 성적서 발급·자문"),
    ]
    px = 0.55
    for st, t, d in steps:
        add_rect(s, px, 5.52, 2.92, 0.92, fill_color=C_WHITE, border_color=C_LINE, rounded=True)
        add_text(s, px + 0.16, 5.58, 2.60, 0.20, st, size_pt=8, bold=True, color=C_BLUE)
        add_text(s, px + 0.16, 5.80, 2.60, 0.26, t, size_pt=9.5, bold=True, color=C_INK)
        add_text(s, px + 0.16, 6.08, 2.60, 0.28, d, size_pt=8, color=C_MUTED)
        px += 3.10
    draw_site_footer(s, y=6.58)

    # =========================================================================
    # SLIDE 12: 사업분야 — 대기 측정분석
    # =========================================================================
    s = prs.slides.add_slide(blank)
    add_slide_meta_bar(s, "SUB-07", "사업분야 — 대기 측정분석", "#/business/air", 12, TOTAL)
    draw_site_header(s, y=0.34, active_menu="사업분야")
    draw_subpage_hero(s, "사업분야", "대기 측정분석", "banner-air.jpg", y=0.90)

    add_rect(s, 0.55, 2.96, 12.23, 0.96, fill_color=C_CLOUD, border_color=C_BLUE, border_pt=1.2, rounded=True)
    add_text(s, 0.80, 3.04, 11.7, 0.26, "대기환경보전법", size_pt=10.5, bold=True, color=C_BLUE)
    add_text(s, 0.80, 3.32, 11.7, 0.54,
             "제39조(자가측정) ①사업자가 그 배출시설을 운영할 때에는 나오는 오염물질을 자가측정하거나 「환경분야 시험ㆍ검사 등에 관한 법률」 제16조에 따른 측정대행업자에게 측정하게 하여 그 결과를 사실대로 기록하고, 환경부령으로 정하는 바에 따라 보존하여야 한다.",
             size_pt=8.4, color=C_STEEL)

    add_rect(s, 0.55, 4.06, 12.23, 0.60, fill_color=C_BLUE, rounded=True)
    add_text(s, 0.80, 4.12, 8.2, 0.26, "대기오염물질 측정 및 분석항목  |  (주)미래세상환경연구소는 대기오염물질 전 항목 측정 및 분석이 가능합니다.",
             size_pt=9.5, bold=True, color=C_WHITE)
    add_text(s, 0.80, 4.38, 8.2, 0.22, "대기오염물질 65개 전 항목 / 특정대기유해물질 35개 전 항목", size_pt=8.5, color=C_MINT)
    add_pill(s, 9.65, 4.18, 2.90, 0.34, "대기측정대행업 등록번호 제 61 호", fill_color=C_BLUE_DARK, text_color=C_WHITE, size_pt=8)

    add_rect(s, 0.55, 4.80, 12.23, 1.62, fill_color=C_WHITE, border_color=C_LINE, rounded=True)
    add_text(s, 0.80, 4.90, 11.7, 0.24, "[실시간 항목 검색 필터 + 측정·분석 대상 물질 목록 (기존 사이트 원문 100%)]", size_pt=8.5, bold=True, color=C_BLUE)
    add_text(s, 0.80, 5.20, 11.7, 1.15,
             "먼지, 비산먼지, 암모니아, 일산화탄소, 염화수소, 염소, 황산화물, 질소산화물, 이황화탄소, 황화수소, 불소화합물, 시안화수소, 매연, 히드라진, 비소, 카드뮴, 납, 크롬, 구리, 니켈, 아연, 수은, 베릴륨, 철, 폼알데하이드, 아세트알데하이드, 브롬화합물, 페놀류, ★다환족방향탄화수소류, THC, 디클로로메탄, 클로로포름, 1,2-디클로로에탄, 벤젠, 트리클로로에틸렌, 테트라클로로에틸렌, 스타이렌, 에틸벤젠, 1,3-부타디엔, 아크릴로니트릴, 아닐린, 사염화탄소, 염화비닐, 벤지딘",
             size_pt=8.6, color=C_INK, line_space_pt=3.5)
    draw_site_footer(s, y=6.58)

    # =========================================================================
    # SLIDE 13: 사업분야 — 수질 & 악취 측정분석
    # =========================================================================
    s = prs.slides.add_slide(blank)
    add_slide_meta_bar(s, "SUB-08", "사업분야 — 수질 측정분석 · 악취 측정분석", "#/business/water, #/business/odor", 13, TOTAL)
    draw_site_header(s, y=0.34, active_menu="사업분야")

    # Left Column: 수질 측정분석
    add_rect(s, 0.55, 1.06, 6.00, 5.36, fill_color=C_WHITE, border_color=C_BLUE_LINE, rounded=True)
    add_pic_safe(s, "banner-water.jpg", 0.55, 1.06, 6.00, 1.05)
    add_text(s, 0.78, 2.22, 3.6, 0.34, "수질 측정분석", size_pt=14, bold=True, color=C_INK)
    add_pill(s, 4.35, 2.24, 2.00, 0.30, "등록번호 제 62 호", fill_color=C_BLUE, text_color=C_WHITE, size_pt=8)
    add_rect(s, 0.78, 2.66, 5.54, 0.96, fill_color=C_CLOUD, rounded=True)
    add_text(s, 0.92, 2.72, 5.26, 0.84,
             "물환경보전법 제46조(수질오염물질의 측정)\n사업자는 그가 운영하는 배출시설 및 방지시설을 적정하게 운영하기 위하여 배출되는 수질오염물질을 스스로 측정하거나 「환경분야 시험ㆍ검사 등에 관한 법률」 제16조에 따른 측정대행업자로 하여금 측정하게 할 수 있다.",
             size_pt=7.8, color=C_STEEL)
    add_text(s, 0.78, 3.74, 5.54, 0.26, "수질오염물질 61개 전 항목 / 특정수질유해물질 33개 전 항목", size_pt=8.5, bold=True, color=C_BLUE)
    add_text(s, 0.78, 4.04, 5.54, 2.24,
             "노말헥산추출물질, 부유물질, 색도, 생물화학적산소요구량(BOD), 수소이온농도(pH), 용존산소(DO), 총유기탄소(TOC), 클로로필a, 화학적산소요구량(COD), 불소화합물, 시안, 아질산성 질소, 암모니아성 질소, 염소이온, 잔류염소, 냄새, 온도, 탁도, 전기전도도, 음이온계면활성제, 인산염인, 질산성 질소, 총인(T-P), 총질소(T-N), 페놀류, 구리, 납, 니켈, 망간, 바륨, 비소, 셀레늄, 수은, 아연, 안티몬, 주석, 철, 카드뮴, 크롬, 6가 크롬, DEHP, 유기인, PCB, 1,4-다이옥산, 폼알데하이드, 벤젠, 톨루엔, 자일렌, 총대장균군, 분원성대장균군, ★생태독성 등 전 항목",
             size_pt=7.7, color=C_INK, line_space_pt=2.5)

    # Right Column: 악취 측정분석
    add_rect(s, 6.78, 1.06, 6.00, 5.36, fill_color=C_WHITE, border_color=C_BLUE_LINE, rounded=True)
    add_pic_safe(s, "banner-odor.jpg", 6.78, 1.06, 6.00, 1.05)
    add_text(s, 7.01, 2.22, 3.6, 0.34, "악취 측정분석", size_pt=14, bold=True, color=C_INK)
    add_pill(s, 10.58, 2.24, 2.00, 0.30, "등록번호 제 63 호", fill_color=C_BLUE, text_color=C_WHITE, size_pt=8)
    add_rect(s, 7.01, 2.66, 5.54, 1.24, fill_color=C_CLOUD, rounded=True)
    add_text(s, 7.15, 2.72, 5.26, 1.12,
             "악취방지법 제17조(보고ㆍ검사 등)\n① 환경부장관, 시ㆍ도지사 또는 대도시의 장은 악취의 배출로 환경오염 피해가 발생하거나 발생할 우려가 있는 경우 등 환경부령으로 정하는 경우에는 필요한 보고를 명하거나 자료를 제출하게 할 수 있으며, 관계 공무원에게 해당 사업장 등에 출입하여 악취검사를 위한 시료(試料)를 채취하게 하거나 관계 서류ㆍ시설 및 장비 등을 검사하게 할 수 있다.",
             size_pt=7.6, color=C_STEEL)
    add_text(s, 7.01, 4.02, 5.54, 0.26, "복합악취 / 지정악취물질 22개 전 항목 측정 및 분석", size_pt=8.5, bold=True, color=C_BLUE)
    add_text(s, 7.01, 4.32, 5.54, 1.95,
             "(주)미래세상환경연구소는 지정악취물질 전 항목 측정 및 분석이 가능합니다.\n\n"
             "★복합악취 (공기희석관능법), 암모니아, 메틸메르캅탄, 황화수소, 다이메틸설파이드, 다이메틸다이설파이드, 트라이메틸아민, 아세트알데하이드, 스타이렌, 프로피온알데하이드, 뷰틸알데하이드, n-발레르알데하이드, i-발레르알데하이드, 톨루엔, 자일렌, 메틸에틸케톤, 메틸아이소뷰틸케톤, 뷰틸아세테이트, 프로피온산, n-뷰틸산, n-발레르산, i-발레르산, i-뷰틸알코올",
             size_pt=8.0, color=C_INK, line_space_pt=2.5)
    draw_site_footer(s, y=6.58)

    # =========================================================================
    # SLIDE 14: 기술연구 — 환경연구소 (R&D 센터)
    # =========================================================================
    s = prs.slides.add_slide(blank)
    add_slide_meta_bar(s, "SUB-09", "기술연구 — 환경연구소 (R&D 센터)", "#/rnd/lab", 14, TOTAL)
    draw_site_header(s, y=0.34, active_menu="기술연구")
    draw_subpage_hero(s, "기술연구", "환경연구소", "business-rnd.jpg", y=0.90)

    add_text(s, 0.55, 2.94, 12.2, 0.26, "R&D 센터  |  (주)미래세상환경연구소 R&D 센터에 오신 것을 환영합니다!", size_pt=11, bold=True, color=C_BLUE)
    add_text(s, 0.55, 3.22, 12.23, 0.72,
             "우리 (주)미래세상환경연구소 R&D 센터는 지속 가능한 미래를 위한 혁신적인 환경 기술과 솔루션을 연구, 개발하는 전문 기관입니다. 대기, 수질, 악취, 탄소 저감 기술 등 다양한 환경 분야에서 첨단 기술을 연구하고 있으며 “녹색 기술로 여는 미래” 비전 아래 산학협력 및 정부 협력으로 사회적 가치를 실현합니다.",
             size_pt=8.4, color=C_STEEL)

    # 3 Core Values
    vals = [
        ("Sustainability · 지속 가능성", "사람과 지구를 위한 친환경 기술 개발"),
        ("Innovation · 혁신", "창의적이고 과학적인 접근으로 미래를 선도"),
        ("Responsibility · 책임", "환경 보전을 위한 사회적 책임 실천"),
    ]
    vx = 0.55
    for t, d in vals:
        add_rect(s, vx, 3.98, 3.92, 0.68, fill_color=C_BLUE_SOFT, border_color=C_BLUE_LINE, rounded=True)
        add_text(s, vx + 0.16, 4.04, 3.60, 0.24, t, size_pt=9, bold=True, color=C_BLUE)
        add_text(s, vx + 0.16, 4.30, 3.60, 0.28, d, size_pt=8.2, color=C_INK)
        vx += 4.15

    # 8 Specialized Laboratories Grid
    add_text(s, 0.55, 4.78, 12.2, 0.24, "연구소 8개 전문 분석실 및 시설 현황 (기존 사이트 원문 기준)", size_pt=9.5, bold=True, color=C_INK)
    labs = [
        ("01 일반실험실", "General Laboratory"),
        ("02 유기물분석실", "Organic Analysis"),
        ("03 무기물분석실", "Inorganic Analysis"),
        ("04 미생물분석실", "Microbial Analysis"),
        ("05 악취분석실", "Odor Analysis"),
        ("06 저울 및 시약보관실", "Scale & Reagent Storage"),
        ("07 측정장비·가스 보관실", "Equipment & Gas Storage"),
        ("08 스크러버", "SCRUBBER"),
    ]
    for idx, (ko, en) in enumerate(labs):
        col = idx % 4
        row = idx // 4
        lx = 0.55 + col * 3.10
        ly = 5.08 + row * 0.70
        add_rect(s, lx, ly, 2.94, 0.60, fill_color=C_CLOUD, border_color=C_LINE, rounded=True)
        add_text(s, lx + 0.14, ly + 0.08, 2.66, 0.24, ko, size_pt=9, bold=True, color=C_INK)
        add_text(s, lx + 0.14, ly + 0.34, 2.66, 0.20, en, size_pt=7.5, color=C_BLUE)
    draw_site_footer(s, y=6.58)

    # =========================================================================
    # SLIDE 15: 기술연구 — 면허·인증서 & 보유장비 (Native PPT Table)
    # =========================================================================
    s = prs.slides.add_slide(blank)
    add_slide_meta_bar(s, "SUB-10", "기술연구 — 면허 및 인증서 · 보유장비(66종)", "#/rnd/certificates, #/rnd/equipment", 15, TOTAL)
    draw_site_header(s, y=0.34, active_menu="기술연구")

    # Left: 7 Certificates + Layer Popup Spec
    add_text(s, 0.55, 1.00, 5.2, 0.30, "면허 및 인증서 7종 (카드 클릭 시 원본 레이어 팝업)", size_pt=12, bold=True, color=C_INK)
    certs = [
        ("사업자 등록증", "472-87-01767 · 대표자 장수민 (개업 2020.08.31)", "certs/cert-biz.jpg"),
        ("대기측정대행업등록증", "인천광역시 제 61 호 (등록 2021.12.15)", "certs/cert-air.png"),
        ("수질측정대행업등록증", "인천광역시 제 62 호 (등록 2021.12.15)", "certs/cert-water.png"),
        ("악취측정대행업등록증", "인천광역시 제 63 호 · 복합악취 (등록 2021.12.15)", "certs/cert-odor.png"),
        ("정도관리검증서 (대기)", "환경부 국립환경과학원장 (2024.01.01 ~ 2026.12.31)", "certs/cert-qa-air.png"),
        ("정도관리검증서 (수질)", "환경부 국립환경과학원장 (2024.01.01 ~ 2026.12.31)", "certs/cert-qa-water.png"),
        ("정도관리검증서 (악취)", "환경부 국립환경과학원장 (2024.01.01 ~ 2026.12.31)", "certs/cert-qa-odor.png"),
    ]
    cy = 1.34
    for title, info, cimg in certs:
        add_rect(s, 0.55, cy, 4.95, 0.58, fill_color=C_BLUE_SOFT, border_color=C_BLUE_LINE, rounded=True)
        add_pic_safe(s, cimg, 0.63, cy + 0.05, 0.36, 0.48)
        add_text(s, 1.08, cy + 0.05, 3.65, 0.22, title, size_pt=8.5, bold=True, color=C_BLUE)
        add_text(s, 1.08, cy + 0.28, 3.65, 0.22, info, size_pt=7.3, color=C_STEEL)
        add_pill(s, 4.72, cy + 0.16, 0.70, 0.25, "팝업🔍", fill_color=C_WHITE, text_color=C_BLUE, border_color=C_BLUE_LINE, size_pt=7)
        cy += 0.63

    add_rect(s, 0.55, 5.78, 4.95, 0.66, fill_color=C_CLOUD, border_color=C_LINE, rounded=True)
    add_text(s, 0.68, 5.83, 4.70, 0.56,
             "[레이어 팝업 기능] 카드 클릭 시 원본 스캔 이미지 모달 오픈\n• 좌/우 화살표(←/→) 7종 연속 탐색 · ESC 및 닫기(×) 버튼 지원",
             size_pt=7.5, color=C_STEEL, line_space_pt=2)

    # Right: Native Editable Equipment Table (Representative rows from 66 total)
    add_text(s, 5.75, 1.04, 7.0, 0.32, "보유장비 현황 (분석장비 49종 · 측정장비 17종, 탭+검색 지원)", size_pt=13, bold=True, color=C_INK)
    add_pill(s, 5.75, 1.42, 1.75, 0.32, "분석장비 (49종)", fill_color=C_BLUE, text_color=C_WHITE, size_pt=8)
    add_pill(s, 7.62, 1.42, 1.75, 0.32, "측정장비 (17종)", fill_color=C_WHITE, text_color=C_INK, border_color=C_LINE, size_pt=8)
    add_rect(s, 9.65, 1.42, 3.13, 0.32, fill_color=C_CLOUD, border_color=C_LINE, rounded=True)
    add_text(s, 9.78, 1.44, 2.9, 0.26, "장비명 · 모델명 · 제조사 검색...", size_pt=7.8, color=C_MUTED, valign=MSO_ANCHOR.MIDDLE)

    eq_rows = [
        ("구분", "장비명", "모델명", "제조사", "수량"),
        ("분석 1", "가스크로마토그래피-질량분석기", "Clarus 690GC / SQ8T MS", "PerkinElmer", "2"),
        ("분석 3", "열탈착장치 / 헤드스페이스", "TurboMatrix 350 / 40", "PerkinElmer", "2"),
        ("분석 5", "가스크로마토그래피 (ECD/FPD)", "Clarus 690GC", "PerkinElmer", "1"),
        ("분석 6", "고성능액체크로마토그래피(HPLC)", "Flexar", "PerkinElmer", "1"),
        ("분석 7", "유도결합플라즈마 (ICP)", "Avio 220", "PerkinElmer", "1"),
        ("분석 8", "원자흡수분광광도계 (AAS)", "280FS AA", "Agilent", "1"),
        ("분석 9", "자외선/가시선 분광광도계(UV)", "UV-1900i", "SHIMADZU", "1"),
        ("분석 10", "TOC 분석기", "Multi N/C 3100", "Analytikjena", "1"),
        ("분석 46", "이온크로마토그래피 (IC)", "Aquion RFIC", "Thermo Scientific", "1"),
        ("측정 1", "굴뚝시료채취장치(입자상/가스상)", "KXC-572-O / KXC-623", "APEX", "12"),
        ("측정 3", "대기배출가스측정기", "Optima 7 / NOVA", "MRU", "6"),
        ("측정 14", "시료채취차량 (대기·수질·악취)", "스타리아·스타렉스·모닝", "현대·기아", "7"),
    ]
    tbl_shape = s.shapes.add_table(len(eq_rows), 5, Inches(5.75), Inches(1.86), Inches(7.03), Inches(4.56))
    tbl = tbl_shape.table
    col_widths = [0.85, 2.35, 1.95, 1.28, 0.60]
    for ci, cw in enumerate(col_widths):
        tbl.columns[ci].width = Inches(cw)

    for ri, row in enumerate(eq_rows):
        for ci, val in enumerate(row):
            is_hdr = (ri == 0)
            bg = C_INK if is_hdr else (C_CLOUD if ri % 2 == 0 else C_WHITE)
            fg = C_WHITE if is_hdr else (C_BLUE if ci == 0 else C_INK)
            al = PP_ALIGN.CENTER if ci in (0, 4) else PP_ALIGN.LEFT
            style_table_cell(tbl.cell(ri, ci), val, size_pt=7.6, bold=is_hdr or ci == 0, color=fg, fill_color=bg, align=al)

    draw_site_footer(s, y=6.58)

    # =========================================================================
    # SLIDE 16: 고객지원 — 영업시간·입금계좌 & 견적문의
    # =========================================================================
    s = prs.slides.add_slide(blank)
    add_slide_meta_bar(s, "SUB-11", "고객지원 — 영업시간·계좌 안내 & 견적문의", "#/support/guide, #/support/contact", 16, TOTAL)
    draw_site_header(s, y=0.34, active_menu="고객지원")
    draw_subpage_hero(s, "고객지원", "견적 및 상담문의", "banner-support.jpg", y=0.90)

    # Left: Guide + IBK Bank Account
    add_rect(s, 0.55, 2.96, 5.45, 1.38, fill_color=C_CLOUD, border_color=C_LINE, rounded=True)
    add_text(s, 0.78, 3.04, 5.0, 0.26, "영업시간 및 대표 연락처 (/support/guide)", size_pt=10, bold=True, color=C_BLUE)
    add_text(s, 0.78, 3.34, 5.0, 0.92,
             "• TEL : 032-818-2300   /   FAX : 032-818-2400\n"
             "• E-mail : mseri@mseri.co.kr\n"
             "• 월 ~ 금 : 오전 8시 30분 ~ 오후 6시 30분\n"
             "• 토, 일 : 휴무",
             size_pt=8.8, color=C_INK, line_space_pt=2.5)

    add_rect(s, 0.55, 4.48, 5.45, 1.94, fill_color=C_BLUE_SOFT, border_color=C_BLUE_LINE, rounded=True)
    add_text(s, 0.78, 4.58, 5.0, 0.28, "시험분석 수수료 입금 계좌 안내 (IBK 기업은행)", size_pt=10, bold=True, color=C_BLUE)
    add_text(s, 0.78, 4.90, 5.0, 0.52,
             "은행: 중소기업은행   |   예금주: (주)미래세상환경연구소\n계좌번호: 019-504093-04-016",
             size_pt=9.2, bold=True, color=C_INK, line_space_pt=2)
    add_text(s, 0.78, 5.48, 5.0, 0.88,
             "▪ 시험분석 수수료는 성적서 발행 후 입금하여 주시기 바랍니다.\n"
             "▪ 입금시 업체명으로 입금해주시기 바랍니다.\n"
             "▪ 만약 업체명이 상이한 경우 입금 시 전화하여 꼭 확인바랍니다.",
             size_pt=8.0, color=C_STEEL, line_space_pt=2)

    # Right: Editable Inquiry Form Wireframe
    add_rect(s, 6.22, 2.96, 6.56, 3.46, fill_color=C_WHITE, border_color=C_LINE, rounded=True)
    add_text(s, 6.48, 3.04, 6.1, 0.26, "온라인 견적·상담문의 (/support/contact) → 접수 시 mseri@mseri.co.kr 이메일 자동 발송", size_pt=9.2, bold=True, color=C_BLUE)

    fields = [
        (6.48, 3.42, 2.95, "업체명 / 기관명 *"),
        (9.58, 3.42, 2.95, "담당자 성함 *"),
        (6.48, 3.96, 2.95, "연락처 (010-0000-0000) *"),
        (9.58, 3.96, 2.95, "이메일 (example@company.co.kr) *"),
    ]
    for fx, fy, fw, fl in fields:
        add_rect(s, fx, fy, fw, 0.42, fill_color=C_CLOUD, border_color=C_LINE, rounded=True)
        add_text(s, fx + 0.12, fy + 0.06, fw - 0.24, 0.30, fl, size_pt=8.2, color=C_MUTED, valign=MSO_ANCHOR.MIDDLE)

    add_rect(s, 6.48, 4.50, 6.05, 0.38, fill_color=C_CLOUD, border_color=C_LINE, rounded=True)
    add_text(s, 6.60, 4.54, 5.80, 0.30, "문의 분야 선택: 측정대행(통합) / 대기(제61호) / 수질(제62호) / 악취(제63호) / 환경연구소 R&D  ▾",
             size_pt=8.0, color=C_INK, valign=MSO_ANCHOR.MIDDLE)

    add_rect(s, 6.48, 4.98, 6.05, 0.62, fill_color=C_CLOUD, border_color=C_LINE, rounded=True)
    add_text(s, 6.60, 5.04, 5.80, 0.50, "문의 내용 (배출시설 종류, 측정 항목, 배출구 수량, 희망 측정 일정 등 입력) *",
             size_pt=8.0, color=C_MUTED)

    add_text(s, 6.48, 5.68, 3.6, 0.28, "☑ 개인정보 수집 및 이용에 동의합니다. (필수)", size_pt=8.2, bold=True, color=C_INK)
    add_pill(s, 10.15, 5.86, 2.38, 0.42, "견적 및 상담 문의 접수하기 →", fill_color=C_BLUE, text_color=C_WHITE, size_pt=8.5)
    draw_site_footer(s, y=6.58)

    try:
        prs.save(OUT_PPTX)
        saved_path = OUT_PPTX
    except PermissionError:
        saved_path = OUT_PPTX.replace(".pptx", "_v2.pptx")
        prs.save(saved_path)
    print(f"SAVED PPTX: {saved_path} ({os.path.getsize(saved_path) / 1024:.1f} KB, {len(prs.slides)} slides)")


if __name__ == "__main__":
    build_ppt()
