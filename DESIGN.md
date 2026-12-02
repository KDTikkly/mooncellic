# DESIGN.md — Mooncellic · 月格旅行 Design System

> **FIELD NOTES · v2.2** — Restrained editorial calm (*Paper, Ink & Terracotta Clay*). One unmistakable brand color, zero heavy black slabs, and China-first payment hierarchy.

## 1. Design Principles

1. **One Unmistakable Brand Accent**: Mooncellic uses **Terracotta Clay (`#CC785C`)** as its sole brand accent color. Everything else lives in a quiet neutral scale of **Warm Paper (`#FAF9F5`)**, **Gallery White (`#FFFFFF`)**, **Soft Sand (`#F4F1EA`)**, and **Charcoal Ink (`#1C1B19`)**. No competing rainbow pastels, no yellow highlighters, no loud secondary reds/greens competing for attention.

2. **Light Editorial Continuity (No Heavy Black Slabs)**: Cards, wallets, checkout sheets, and pricing tiers stay on light paper and white surfaces separated by `1px solid #E8E5DE` hairlines. Dark fills are avoided for large containers so the entire workspace breathes like a printed magazine.

3. **Typography with Optical Restraint**:

   * **Display Serif**: `Newsreader` + `Noto Serif SC` at **weight 400** (`letter-spacing: -0.028em`) for headlines.

   * **UI & Body Sans**: `Plus Jakarta Sans` + `Noto Sans SC` (`400 / 500 / 600`) for clean legibility.

   * **Tabular Mono**: `JetBrains Mono` for flight codes, prices, and timestamps.

4. **China-First Payment Hierarchy (`zh` Default)**:

   * **Primary**: **微信支付、支付宝、银联云闪付** sit front-and-center as the top-priority single-share authorization channels.

   * **Secondary**: **银行卡 / 信用卡（虚拟卡号保护）** sits cleanly below as an optional card vault for international bookings, hotels, and dual-currency cardholders (preserving the GPT Wallet-style per-purchase approval and virtual checkout card number).

   * **Global (`en`)**: Switches to card-first Mooncellic Wallet with USD pricing and international travel templates.

## 2. Color Tokens (Strict Discipline)

| Role | Token | Hex | Usage | 
| ----- | ----- | ----- | ----- | 
| **Paper Canvas** | `--paper` | `#FAF9F5` | Primary page background | 
| **Warm Surface** | `--paper-alt` | `#F4F1EA` | Secondary rails, subtle metric cells | 
| **Gallery White** | `--surface` | `#FFFFFF` | Cards, wallet sheets, modals, inputs | 
| **Primary Ink** | `--ink` | `#1C1B19` | Headlines, body text, strong labels | 
| **Muted Ink** | `--muted` | `#6E6A63` | Captions, metadata, secondary text | 
| **Hairline Rule** | `--line` | `#E8E5DE` | 1px card borders & dividers | 
| **Brand Accent (Primary)** | `--clay` | `#CC785C` | Primary CTAs, active tabs, editorial italic emphasis, key numbers | 
| **Brand Accent (Hover)** | `--clay-dark` | `#B26045` | Hover state for primary Terracotta Clay actions | 
| **Brand Tint** | `--clay-soft` | `#FDF4F0` | Subtle warm tint for active selection & focal metric cell | 
| **Semantic Status** | `--status-ok` | `#2E7D5B` | Quiet sage green strictly for small "已确认 / 在线" status text | 

## 3. Payment & Wallet UX Specification

* **China Mainland (`zh`)**:

  1. **微信支付** (Default selected channel) — 单人份额确认授权，支持微信小程序一键核验

  2. **支付宝** — 单笔确认，支持余额/花呗/储蓄卡

  3. **银联云闪付** — 62 开头银联卡快捷授权

  4. **银行卡 / 信用卡（次级入口）** — 填写卡号、有效期、CVC，结账时自动生成独立虚拟卡号保护原始卡号隐私

* **Global (`en`)**:

  * Card-first **Mooncellic Wallet** with light editorial sheet, *"You approve each purchase"* & *"Your card number stays private"*.