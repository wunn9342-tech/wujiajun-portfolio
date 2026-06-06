import os
from pathlib import Path

from reportlab.lib.colors import HexColor
from reportlab.lib.pagesizes import A4
from reportlab.lib.units import mm
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfgen import canvas


output = Path(os.environ["RESUME_OUTPUT"])
pdfmetrics.registerFont(
    TTFont("MSYH", r"C:\Windows\Fonts\msyh.ttc", subfontIndex=0)
)
pdfmetrics.registerFont(TTFont("MSYH-Bold", r"C:\Windows\Fonts\msyhbd.ttc"))

width, height = A4
document = canvas.Canvas(str(output), pagesize=A4)
ink = HexColor("#191917")
muted = HexColor("#66635D")
accent = HexColor("#EF6A3D")
line = HexColor("#D9D3C8")
left, right = 18 * mm, width - 18 * mm
y = height - 18 * mm


def text(x, y_pos, value, size=8.4, font="MSYH", color=ink):
    document.setFillColor(color)
    document.setFont(font, size)
    document.drawString(x, y_pos, value)


def wrapped(x, y_pos, value, available, size=7.5, leading=11, color=muted):
    chars = max(1, int(available / (size * 0.95)))
    lines = []
    while value:
        if len(value) <= chars:
            lines.append(value)
            break
        cut = chars
        while cut > max(8, chars - 8) and value[cut - 1] not in "，。；、： ":
            cut -= 1
        if cut <= max(8, chars - 8):
            cut = chars
        lines.append(value[:cut])
        value = value[cut:]

    for index, line_text in enumerate(lines):
        if index == 0:
            document.setFillColor(accent)
            document.circle(x + 1.5, y_pos + 2.2, 1.25, fill=1, stroke=0)
        text(x + 8, y_pos, line_text, size, "MSYH", color)
        y_pos -= leading
    return y_pos


def section(title, y_pos):
    text(left, y_pos, title, 10.5, "MSYH-Bold", ink)
    document.setStrokeColor(accent)
    document.setLineWidth(1.8)
    document.line(left, y_pos - 4, left + 20 * mm, y_pos - 4)
    document.setStrokeColor(line)
    document.setLineWidth(0.5)
    document.line(left + 22 * mm, y_pos - 4, right, y_pos - 4)
    return y_pos - 15


text(left, y, "吴佳俊", 23, "MSYH-Bold", ink)
text(left, y - 18, "运营实习生  /  内容运营  /  用户运营  /  电商运营", 9.5, "MSYH", accent)
text(right - 57 * mm, y - 2, "邮箱  3222629041@qq.com", 8.3, "MSYH", muted)
text(right - 57 * mm, y - 17, "江西农业大学南昌商学院 · 本科在读", 8.3, "MSYH", muted)
y -= 37

document.setFillColor(HexColor("#F1EAE0"))
document.roundRect(left, y - 42, right - left, 39, 7, fill=1, stroke=0)
stats = [
    ("1,000+", "累计订单"),
    ("8w+", "累计成交额"),
    ("500+", "私域用户"),
    ("5w+", "单条播放"),
]
for index, (value, label) in enumerate(stats):
    x = left + 12 * mm + index * (right - left - 24 * mm) / 4
    text(x, y - 18, value, 15, "MSYH-Bold", accent)
    text(x, y - 32, label, 7.2, "MSYH", muted)
y -= 58

y = section("教育经历", y)
text(left, y, "江西农业大学南昌商学院  /  广播电视编导  本科", 9, "MSYH-Bold", ink)
text(right - 35 * mm, y, "2023.09 - 2027.06", 7.7, "MSYH", muted)
y -= 21

y = section("项目经历", y)
projects = [
    (
        "闲鱼教育课程店铺 · 独立运营（个人电商项目）",
        "2024.01 - 2024.06",
        [
            "累计成交 1,000+ 笔订单、成交额 8w+、沉淀私域用户 500+，零预算独立跑通需求调研、选品、引流、转化、售后和私域维护闭环。",
            "基于家长教育资源需求完成选品，优化商品标题、详情页卖点与阶梯定价；建立客服话术和售后 SOP，持续维护口碑与复购。",
            "结合咨询来源、高频问题、成交反馈与售后情况，持续调整商品描述、引流话术和服务流程。",
        ],
    ),
    (
        "校园电视台 · 新媒体运营负责人",
        "2024.09 - 2025.06",
        [
            "负责校园电视台新媒体账号运营，账号增粉 1,000+，单条视频最高播放量突破 50,000+。",
            "主导建立选题策划、脚本、拍摄剪辑、视觉包装、发布复盘的内容生产 SOP，保障每周 1-2 期稳定更新。",
            "持续监测播放量、完播率、互动率和评论反馈，复盘视频前 3 秒、标题封面与剪辑节奏，并协调多角色按期交付。",
        ],
    ),
    (
        "运营增长综合项目 · 内容种草与用户转化方案",
        "2025.09 - 2025.11",
        [
            "围绕教育课程产品设计覆盖用户画像、内容种草、社群触达、转化路径、客服 SOP 与复盘指标的增长方案。",
            "拆解家长、学生与课程资源用户需求，设计痛点科普、资料展示、使用场景、福利引导与私域沉淀内容链路。",
            "设置播放量、互动率、咨询率、成交率、复购率和客服响应时长等指标，并设计周度复盘模板。",
        ],
    ),
]

for title, period, bullets in projects:
    text(left, y, title, 8.8, "MSYH-Bold", ink)
    text(right - 35 * mm, y, period, 7.5, "MSYH", muted)
    y -= 13
    for bullet in bullets:
        y = wrapped(left, y, bullet, right - left, 7.15, 10.2, muted) - 1
    y -= 5

y = section("核心能力与工具", y)
skills = [
    ("商业运营与转化", "选品调研、商品包装、差异化定价、私域 CRM、复购维护"),
    ("内容运营与数据", "选题策划、脚本视觉、拍摄剪辑、完播与互动指标复盘"),
    ("用户与项目协同", "用户需求洞察、服务 SOP、排期管理、多角色协作"),
    (
        "工具",
        "Office、飞书、PR、Photoshop、After Effects、剪映、ChatGPT、Codex、Claude Code",
    ),
]
for index, (label, detail) in enumerate(skills):
    column = index % 2
    row = index // 2
    x = left + column * (right - left) / 2
    y_pos = y - row * 25
    text(x, y_pos, label, 8, "MSYH-Bold", accent)
    text(x, y_pos - 12, detail, 6.9, "MSYH", muted)

document.setStrokeColor(line)
document.line(left, 14 * mm, right, 14 * mm)
text(left, 9 * mm, "公开版简历 · 个人电话已隐藏", 6.5, "MSYH", muted)
text(right - 38 * mm, 9 * mm, "更新于 2026.06", 6.5, "MSYH", muted)
document.showPage()
document.save()

print(output)
print(output.stat().st_size)
